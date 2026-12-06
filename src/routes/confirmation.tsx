import { Link, useLoaderData } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money } from "@/features/store-data";
import { confirmationLoader } from "@/lib/ui.variants";

export default function Confirmation() {
	const receipt = useLoaderData<typeof confirmationLoader>();
	return (
		<main className="legal-page text-center">
			<CheckCircle2 className="mx-auto mb-6 size-14 text-olive" />
			<h1>{receipt ? "Votre commande est enregistrée." : "Aucune confirmation à afficher."}</h1>
			{receipt && (
				<>
					<p className="mb-6">
						Référence : <strong className="text-foreground">{receipt.reference}</strong>
					</p>
					<div className="my-8 border-y border-border py-6 text-left">
						{receipt.items.map((item) => (
							<div key={item.variant} className="mb-3 flex justify-between gap-4 text-sm">
								<span>
									PURE. · {item.name} x {item.quantity}
								</span>
								<span>{money(item.quantity * item.unit_price)}</span>
							</div>
						))}
						<div className="mt-5 flex justify-between font-bold">
							<span>Sous-total</span>
							<span>{money(receipt.subtotal)}</span>
						</div>
						<p className="mt-3 text-xs">
							{receipt.shipping_status === "free"
								? "Livraison gratuite."
								: "Frais de livraison à confirmer."}
						</p>
					</div>
					<p>
						Aucun paiement n’a été effectué. Votre demande est enregistrée ; les modalités de
						règlement et de livraison restent à confirmer.
					</p>
				</>
			)}
			<Button asChild size="lg" className="mt-8">
				<Link to="/">Retour à PURE.</Link>
			</Button>
		</main>
	);
}
