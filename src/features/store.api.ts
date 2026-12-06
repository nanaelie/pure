import { z } from "zod";
import { isSupabaseConfigured, supabase } from "@/integrations/supabase/client";
import { freeShipping, orderSchema, receiptSchema, variants } from "./store-data";

const localProduct = {
	id: "pure-bottle",
	name: "Bouteille isotherme PURE.",
	description:
		"Votre essentiel, naturellement. Une bouteille durable qui vous accompagne du premier café aux dernières aventures.",
	price: 4500,
	provisional_price: false,
};

const LOCAL_ORDERS_KEY = "pure-local-orders";
const localOrderSchema = z.object({
	requestId: z.uuid(),
	receipt: receiptSchema,
});
const localOrdersSchema = z.record(z.uuid(), localOrderSchema);

function readLocalOrders(): z.infer<typeof localOrdersSchema> {
	try {
		const raw = localStorage.getItem(LOCAL_ORDERS_KEY);
		if (!raw) return {};
		const result = localOrdersSchema.safeParse(JSON.parse(raw));
		if (!result.success) throw new Error("Les reçus enregistrés localement sont invalides.");
		return result.data;
	} catch (error) {
		if (
			error instanceof Error &&
			error.message === "Les reçus enregistrés localement sont invalides."
		) {
			throw error;
		}
		throw new Error("Impossible de lire les reçus enregistrés dans ce navigateur.", {
			cause: error,
		});
	}
}

function writeLocalOrders(orders: z.infer<typeof localOrdersSchema>) {
	try {
		localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders));
	} catch (error) {
		throw new Error("Impossible d’enregistrer le reçu dans ce navigateur.", { cause: error });
	}
}

export async function getProduct() {
	if (!isSupabaseConfigured()) return localProduct;

	const { data, error } = await supabase
		.from("products")
		.select("id,name,description,price,provisional_price")
		.eq("id", "pure-bottle")
		.eq("active", true)
		.single();

	if (error || !data) throw new Error("Le produit est momentanément indisponible.");
	return data;
}

export async function submitOrder(input: z.input<typeof orderSchema>) {
	const data = orderSchema.parse(input);
	if (!isSupabaseConfigured()) {
		const orders = readLocalOrders();
		const previous = Object.entries(orders).find(([, order]) => order.requestId === data.requestId);
		if (previous) {
			return { token: previous[0] };
		}

		const items = data.items.map((item) => ({
			variant: item.variant,
			name: variants.find((variant) => variant.id === item.variant)?.name ?? item.variant,
			quantity: item.quantity,
			unit_price: localProduct.price,
		}));
		const total = items.reduce((sum, item) => sum + item.quantity * item.unit_price, 0);
		const token = crypto.randomUUID();
		const receipt = receiptSchema.parse({
			reference: `PURE-${token.slice(0, 8).toUpperCase()}`,
			items,
			subtotal: total,
			shipping_status: freeShipping(total) ? "free" : "to_confirm",
			payment_status: "unpaid",
		});

		writeLocalOrders({ ...orders, [token]: { requestId: data.requestId, receipt } });
		return { token };
	}

	const { data: token, error } = await supabase.rpc("submit_order", {
		p_request_id: data.requestId,
		p_customer: data.customer,
		p_items: data.items,
	});

	if (error || !token) {
		throw new Error(
			"Votre commande n’a pas pu être enregistrée. Vérifiez vos informations ou réessayez plus tard.",
		);
	}
	return { token };
}

export async function getReceipt(token: string) {
	const validatedToken = z.uuid().parse(token);
	if (!isSupabaseConfigured()) {
		const receipt = readLocalOrders()[validatedToken]?.receipt;
		if (!receipt) throw new Error("Cette confirmation est introuvable.");
		return receipt;
	}

	const { data, error } = await supabase.rpc("get_receipt", {
		p_token: validatedToken,
	});

	if (error || !data) throw new Error("Cette confirmation est introuvable.");
	return receiptSchema.parse(data);
}
