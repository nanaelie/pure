import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
export default function Contact() {
	return (
		<main className="legal-page">
			<p className="eyebrow">À VOTRE ÉCOUTE</p>
			<h1>Besoin d’aide ?</h1>
			<p>
				Retrouvez les réponses aux questions les plus fréquentes sur votre bouteille, votre commande
				et la livraison.
			</p>
			<Button asChild className="mt-6">
				<Link to="/#faq">Consulter la FAQ</Link>
			</Button>
		</main>
	);
}
