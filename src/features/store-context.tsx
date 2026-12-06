import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import { addCartLine, cartSchema, type CartLine } from "./store-data";
import { productQuery, StoreContext } from "@/lib/ui.variants";

export function StoreProvider({ children }: { children: ReactNode }) {
	const [lines, setLines] = useState<CartLine[]>([]);
	const [hydrated, setHydrated] = useState(false);
	const [open, setOpen] = useState(false);
	const product = useQuery(productQuery);
	useEffect(() => {
		try {
			const raw = localStorage.getItem("pure-cart");
			if (raw) {
				const result = cartSchema.safeParse(JSON.parse(raw));
				if (result.success) setLines(result.data);
			}
		} catch (error) {
			console.warn("Impossible de restaurer le panier depuis le stockage local.", error);
		}
		setHydrated(true);
	}, []);
	useEffect(() => {
		if (hydrated) {
			try {
				localStorage.setItem("pure-cart", JSON.stringify(lines));
			} catch (error) {
				console.warn("Impossible d’enregistrer le panier dans le stockage local.", error);
			}
		}
	}, [lines, hydrated]);
	const add = (variant: CartLine["variant"], quantity: number) => {
		setLines((old) => addCartLine(old, variant, quantity));
		setOpen(true);
	};
	const setQuantity = (variant: string, quantity: number) =>
		setLines((old) =>
			quantity <= 0
				? old.filter((x) => x.variant !== variant)
				: old.map((x) => (x.variant === variant ? { ...x, quantity: Math.min(20, quantity) } : x)),
		);
	return (
		<StoreContext.Provider
			value={{
				lines,
				open,
				setOpen,
				add,
				setQuantity,
				clear: () => setLines([]),
				price: product.data?.price ?? 4500,
				ready: !!product.data,
			}}
		>
			{children}
		</StoreContext.Provider>
	);
}
