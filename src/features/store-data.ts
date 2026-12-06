import { z } from "zod";
import olive from "@/assets/pure-olive.webp";
import noir from "@/assets/pure-noir.webp";
import beige from "@/assets/pure-beige.webp";
import blanc from "@/assets/pure-blanc.webp";
export const variants = [
	{ id: "olive", name: "Vert olive", image: olive },
	{ id: "noir", name: "Noir", image: noir },
	{ id: "beige", name: "Beige", image: beige },
	{ id: "blanc", name: "Blanc cassé", image: blanc },
];
export const cartSchema = z
	.array(
		z.object({
			variant: z.enum(["olive", "noir", "beige", "blanc"]),
			quantity: z.number().int().min(1).max(20),
		}),
	)
	.max(4);
export type CartLine = z.infer<typeof cartSchema>[number];
export const customerSchema = z.object({
	name: z.string().trim().min(2, "Indiquez votre nom complet.").max(100),
	email: z.email("Indiquez une adresse e-mail valide.").max(254),
	phone: z.string().trim().min(6, "Indiquez un téléphone valide.").max(30),
	address: z.string().trim().min(5, "Indiquez une adresse complète.").max(300),
	city: z.string().trim().min(2, "Indiquez votre ville.").max(100),
});
export const orderSchema = z.object({
	requestId: z.uuid(),
	customer: customerSchema,
	items: cartSchema.min(1),
});
export const receiptSchema = z.object({
	reference: z.string(),
	items: z.array(
		z.object({
			variant: z.string(),
			name: z.string(),
			quantity: z.number(),
			unit_price: z.number(),
		}),
	),
	subtotal: z.number(),
	shipping_status: z.string(),
	payment_status: z.literal("unpaid"),
});
export const money = (value: number) => `${new Intl.NumberFormat("fr-FR").format(value)} FCFA`;
export const subtotal = (lines: CartLine[], price: number) =>
	lines.reduce((sum, line) => sum + line.quantity * price, 0);
export const freeShipping = (value: number) => value >= 20000;
export function addCartLine(
	lines: CartLine[],
	variant: CartLine["variant"],
	quantity: number,
): CartLine[] {
	const found = lines.find((x) => x.variant === variant);
	return found
		? lines.map((x) =>
				x.variant === variant ? { ...x, quantity: Math.min(20, x.quantity + quantity) } : x,
			)
		: [...lines, { variant, quantity: Math.min(20, Math.max(1, quantity)) }];
}
