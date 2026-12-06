import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import {
	addCartLine,
	freeShipping,
	subtotal,
	cartSchema,
	customerSchema,
} from "@/features/store-data";
import { getProduct, getReceipt, submitOrder } from "@/features/store.api";

beforeEach(() => {
	vi.stubEnv("VITE_SUPABASE_URL", "");
	vi.stubEnv("VITE_SUPABASE_PUBLISHABLE_KEY", "");
	localStorage.clear();
});

afterEach(() => {
	vi.unstubAllEnvs();
	localStorage.clear();
});

describe("PURE. commerce rules", () => {
	it("uses the built-in product when Supabase is not configured", async () => {
		await expect(getProduct()).resolves.toMatchObject({
			id: "pure-bottle",
			price: 4500,
		});
	});

	it("reports incomplete Supabase configuration instead of silently switching modes", async () => {
		vi.stubEnv("VITE_SUPABASE_URL", "https://example.supabase.co");

		await expect(getProduct()).rejects.toThrow(
			"Configurez VITE_SUPABASE_URL et VITE_SUPABASE_PUBLISHABLE_KEY ensemble",
		);
	});

	it("records and retrieves local orders without persisting customer details", async () => {
		const order = {
			requestId: crypto.randomUUID(),
			customer: {
				name: "Test Client",
				email: "test@example.com",
				phone: "123456789",
				address: "12 rue des Tests",
				city: "Dakar",
			},
			items: [{ variant: "olive" as const, quantity: 2 }],
		};

		const { token } = await submitOrder(order);
		await expect(submitOrder(order)).resolves.toEqual({ token });
		await expect(getReceipt(token)).resolves.toMatchObject({
			subtotal: 9000,
			items: [{ variant: "olive", quantity: 2, unit_price: 4500 }],
			payment_status: "unpaid",
		});
		expect(localStorage.getItem("pure-local-orders")).not.toContain("test@example.com");
	});

	it("calculates two bottles at the owner price of 4500 FCFA", () =>
		expect(subtotal([{ variant: "olive", quantity: 2 }], 4500)).toBe(9000));
	it("offers free shipping starting at exactly 20000 FCFA", () => {
		expect(freeShipping(19999)).toBe(false);
		expect(freeShipping(20000)).toBe(true);
	});
	it("merges identical colors and calculates the correct quantity", () =>
		expect(addCartLine([{ variant: "olive", quantity: 2 }], "olive", 3)).toEqual([
			{ variant: "olive", quantity: 5 },
		]));
	it("keeps different colors separate", () =>
		expect(addCartLine([{ variant: "olive", quantity: 2 }], "noir", 1)).toEqual([
			{ variant: "olive", quantity: 2 },
			{ variant: "noir", quantity: 1 },
		]));
	it("rejects invalid order fields", () =>
		expect(
			customerSchema.safeParse({
				name: "A",
				email: "invalid",
				phone: "0",
				address: "a",
				city: "a",
			}).success,
		).toBe(false));
	it("rejects zero quantities and unknown colors", () => {
		expect(cartSchema.safeParse([{ variant: "olive", quantity: 0 }]).success).toBe(false);
		expect(cartSchema.safeParse([{ variant: "pink", quantity: 1 }]).success).toBe(false);
	});
});
