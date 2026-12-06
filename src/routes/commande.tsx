import { Link, useNavigate } from "react-router-dom";
import { useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { customerSchema, money, subtotal, freeShipping, variants } from "@/features/store-data";
import { submitOrder } from "@/features/store.api";
import { useStore } from "@/lib/ui.variants";
export default function Checkout() {
	const store = useStore();
	const navigate = useNavigate();
	const [error, setError] = useState("");
	const [busy, setBusy] = useState(false);
	const [requestId, setRequestId] = useState("");
	const total = subtotal(store.lines, store.price);
	async function onSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		setError("");
		const data = Object.fromEntries(new FormData(e.currentTarget));
		const result = customerSchema.safeParse(data);
		if (!result.success) {
			setError(result.error.issues[0]?.message ?? "Vérifiez vos informations.");
			return;
		}
		setBusy(true);
		const id = requestId || crypto.randomUUID();
		setRequestId(id);
		try {
			const { token } = await submitOrder({
				requestId: id,
				customer: result.data,
				items: store.lines,
			});
			store.clear();
			await navigate(`/confirmation?token=${encodeURIComponent(token)}`);
		} catch (err) {
			setError(err instanceof Error ? err.message : "Veuillez réessayer.");
		} finally {
			setBusy(false);
		}
	}
	return (
		<main className="page-width section">
			<Link to="/#acheter" className="mb-8 inline-flex items-center gap-2 text-xs">
				<ArrowLeft size={15} />
				Retour à la boutique
			</Link>
			<h1 className="mb-9 text-3xl font-bold">Votre commande</h1>
			{store.lines.length === 0 ? (
				<div className="py-16">
					<p className="mb-6">Votre panier est vide.</p>
					<Button asChild>
						<Link to="/#acheter">Découvrir PURE.</Link>
					</Button>
				</div>
			) : (
				<div className="story-grid items-start">
					<form onSubmit={onSubmit} className="space-y-5">
						<h2 className="text-xl font-bold">Vos coordonnées</h2>
						{[
							{ name: "name", label: "Nom complet", type: "text", max: 100 },
							{ name: "email", label: "Adresse e-mail", type: "email", max: 254 },
							{ name: "phone", label: "Téléphone", type: "tel", max: 30 },
							{
								name: "address",
								label: "Adresse de livraison",
								type: "text",
								max: 300,
							},
							{ name: "city", label: "Ville", type: "text", max: 100 },
						].map((f) => (
							<label key={f.name} className="block text-xs font-medium">
								{f.label}
								<Input
									name={f.name}
									type={f.type}
									required
									maxLength={f.max}
									autoComplete={
										{
											name: "name",
											email: "email",
											phone: "tel",
											address: "street-address",
											city: "address-level2",
										}[f.name]
									}
									className="mt-2 h-12"
								/>
							</label>
						))}
						<label className="flex items-start gap-3 text-xs leading-6">
							<input type="checkbox" required className="mt-1" />
							J’ai lu les{" "}
							<Link to="/conditions" className="underline">
								conditions de vente
							</Link>{" "}
							et la{" "}
							<Link to="/confidentialite" className="underline">
								politique de confidentialité
							</Link>
							.
						</label>
						{error && (
							<p role="alert" className="text-sm text-destructive">
								{error}
							</p>
						)}
						<Button type="submit" size="lg" disabled={busy || !store.ready} className="w-full">
							{busy ? "Enregistrement…" : "Confirmer ma commande"}
							<ArrowRight />
						</Button>
						<p className="flex items-start gap-2 text-xs leading-6 text-muted-foreground">
							<Lock size={15} className="mt-1 shrink-0" />
							Aucun paiement ne sera demandé en ligne. Les frais et modalités de livraison seront
							confirmés après l’enregistrement de votre commande.
						</p>
					</form>
					<aside className="border-t border-border pt-6">
						<h2 className="mb-6 text-xl font-bold">Votre sélection</h2>
						{store.lines.map((line) => (
							<div
								key={line.variant}
								className="flex items-center gap-4 border-b border-border py-4"
							>
								<img
									src={variants.find((v) => v.id === line.variant)?.image}
									alt="Bouteille PURE."
									className="h-24 w-16 object-contain"
								/>
								<div className="flex-1 text-sm">
									<strong>PURE. · {variants.find((v) => v.id === line.variant)?.name}</strong>
									<p className="mt-2 text-muted-foreground">Quantité : {line.quantity}</p>
								</div>
								<span className="text-sm">{money(line.quantity * store.price)}</span>
							</div>
						))}
						<div className="mt-6 flex justify-between font-bold">
							<span>Sous-total</span>
							<span>{money(total)}</span>
						</div>
						<div className="mt-4 flex justify-between text-xs">
							<span>Livraison</span>
							<span>{freeShipping(total) ? "Gratuite" : "Frais à confirmer"}</span>
						</div>
					</aside>
				</div>
			)}
		</main>
	);
}
