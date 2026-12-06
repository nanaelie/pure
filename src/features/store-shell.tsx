import { useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, Minus, Plus, Trash2, ArrowRight, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { money, subtotal, freeShipping, variants } from "./store-data";
import { useStore } from "@/lib/ui.variants";
const nav: [string, string][] = [
	["Accueil", "accueil"],
	["Caractéristiques", "caracteristiques"],
	["Acheter", "acheter"],
	["FAQ", "faq"],
];
export function StoreShell({ children }: { children: ReactNode }) {
	const store = useStore();
	const [menu, setMenu] = useState(false);
	const location = useLocation();
	const total = subtotal(store.lines, store.price);
	const count = store.lines.reduce((sum, x) => sum + x.quantity, 0);
	return (
		<>
			<header className="site-header">
				<div className="page-width flex h-full items-center justify-between gap-5">
					<Link to="/" className="brand" aria-label="PURE. — Accueil">
						PURE.
					</Link>
					<nav className="hidden items-center gap-9 md:flex" aria-label="Navigation principale">
						{nav.map(([name, id]) => (
							<Link key={id} to={`/#${id}`} className="text-xs font-medium">
								{name}
							</Link>
						))}
					</nav>
					<div className="flex items-center gap-3">
						<Button
							variant="ghost"
							size="icon"
							aria-label={`Ouvrir le panier, ${count} articles`}
							onClick={() => store.setOpen(true)}
							className="relative"
						>
							<ShoppingBag />
							{count > 0 && (
								<span className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-primary text-[9px] text-primary-foreground">
									{count}
								</span>
							)}
						</Button>
						<Button asChild className="hidden md:inline-flex">
							<Link to="/#acheter">Acheter maintenant</Link>
						</Button>
						<Button
							variant="ghost"
							size="icon"
							className="md:hidden"
							aria-label="Ouvrir le menu"
							onClick={() => setMenu(true)}
						>
							<Menu />
						</Button>
					</div>
				</div>
			</header>
			{children}
			<footer className="footer">
				<div className="page-width">
					<div className="flex flex-wrap justify-between gap-9">
						<div>
							<Link to="/" className="brand">
								PURE.
							</Link>
							<p className="mt-4 max-w-60 text-xs leading-6 text-muted-foreground">
								Moins de superflu. Plus d’essentiel.
								<br />
								Une bouteille, toutes vos aventures.
							</p>
						</div>
						<nav className="flex flex-col gap-3 text-xs" aria-label="Navigation de pied de page">
							{nav.slice(1).map(([name, id]) => (
								<Link key={id} to={`/#${id}`}>
									{name}
								</Link>
							))}
						</nav>
						<div className="flex flex-col gap-3 text-xs">
							<Link to="/contact">Nous contacter</Link>
							<Link to="/confidentialite">Politique de confidentialité</Link>
							<Link to="/conditions">Conditions générales de vente</Link>
						</div>
						<div className="flex items-start gap-2 text-xs text-olive">
							<Leaf size={18} />
							<span>Un choix plus durable.</span>
						</div>
					</div>
					<div className="mt-12 flex flex-wrap justify-between gap-3 border-t border-border pt-5 text-[10px] text-muted-foreground">
						<span>© {new Date().getFullYear()} PURE. Tous droits réservés.</span>
						<span>Conçue pour votre quotidien.</span>
					</div>
				</div>
			</footer>
			<Sheet open={menu} onOpenChange={setMenu}>
				<SheetContent>
					<SheetTitle>PURE.</SheetTitle>
					<SheetDescription>L’essentiel, naturellement.</SheetDescription>
					<nav className="mt-10 flex flex-col gap-6">
						{nav.map(([name, id]) => (
							<Link key={id} to={`/#${id}`} onClick={() => setMenu(false)}>
								{name}
							</Link>
						))}
						<Button asChild>
							<Link to="/#acheter" onClick={() => setMenu(false)}>
								Acheter maintenant
							</Link>
						</Button>
					</nav>
				</SheetContent>
			</Sheet>
			<Sheet open={store.open} onOpenChange={store.setOpen}>
				<SheetContent className="cart-panel">
					<SheetTitle>
						Votre panier <span className="text-muted-foreground">({count})</span>
					</SheetTitle>
					<SheetDescription>Vos essentiels vous attendent.</SheetDescription>
					{store.lines.length === 0 ? (
						<div className="flex flex-1 flex-col items-center justify-center gap-5">
							<ShoppingBag className="size-12 text-olive" />
							<p>Votre panier est encore vide.</p>
							<Button asChild>
								<Link to="/#acheter" onClick={() => store.setOpen(false)}>
									Découvrir PURE. <ArrowRight />
								</Link>
							</Button>
						</div>
					) : (
						<>
							<div className="mt-6 flex-1 overflow-y-auto">
								{store.lines.map((line) => {
									const variant = variants.find((x) => x.id === line.variant);
									return (
										<div key={line.variant} className="flex gap-4 border-b border-border py-5">
											<img
												src={variant?.image}
												alt={`PURE. ${variant?.name}`}
												className="h-28 w-20 rounded-md object-contain bg-muted"
											/>
											<div className="flex-1">
												<h3 className="text-sm font-bold">Bouteille PURE.</h3>
												<p className="mt-1 text-xs text-muted-foreground">{variant?.name}</p>
												<p className="mt-2 text-sm">{money(store.price)}</p>
												<div className="mt-3 flex items-center gap-3">
													<Button
														variant="outline"
														size="icon"
														aria-label={`Diminuer ${variant?.name}`}
														onClick={() => store.setQuantity(line.variant, line.quantity - 1)}
													>
														<Minus />
													</Button>
													<span className="min-w-4 text-center text-sm">{line.quantity}</span>
													<Button
														variant="outline"
														size="icon"
														disabled={line.quantity >= 20}
														aria-label={`Augmenter ${variant?.name}`}
														onClick={() => store.setQuantity(line.variant, line.quantity + 1)}
													>
														<Plus />
													</Button>
													<Button
														variant="ghost"
														size="icon"
														aria-label={`Supprimer ${variant?.name}`}
														onClick={() => store.setQuantity(line.variant, 0)}
													>
														<Trash2 />
													</Button>
												</div>
											</div>
										</div>
									);
								})}
							</div>
							<div className="border-t border-border pt-6">
								<div className="flex justify-between font-bold">
									<span>Sous-total</span>
									<span>{money(total)}</span>
								</div>
								<p className="my-4 text-xs leading-6 text-muted-foreground">
									{freeShipping(total)
										? "Livraison gratuite."
										: `Encore ${money(20000 - total)} pour la livraison gratuite. Frais à confirmer avant paiement.`}
								</p>
								<Button asChild size="lg" className="w-full">
									<Link to="/commande" onClick={() => store.setOpen(false)}>
										Passer commande <ArrowRight />
									</Link>
								</Button>
								<p className="mt-3 text-center text-[10px] text-muted-foreground">
									Aucun paiement ne sera effectué à cette étape.
								</p>
							</div>
						</>
					)}
				</SheetContent>
			</Sheet>
			{location.pathname === "/" && <span className="sr-only">Boutique PURE.</span>}
		</>
	);
}
