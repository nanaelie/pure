import { useSuspenseQuery } from "@tanstack/react-query";
import { useState } from "react";
import {
	ShoppingBag,
	Snowflake,
	Flame,
	Leaf,
	CheckCircle2,
	ShieldCheck,
	Layers,
	Lock,
	Hand,
	Sparkles,
	Truck,
	Minus,
	Plus,
	ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Accordion,
	AccordionItem,
	AccordionTrigger,
	AccordionContent,
} from "@/components/ui/accordion";
import { money, variants, type CartLine } from "@/features/store-data";
import scene from "@/assets/pure-wide.webp";
import detail from "@/assets/pure-detail.png";
import { productQuery, useStore } from "@/lib/ui.variants";
const features = [
	{ icon: Layers, title: "Double paroi", text: "Une isolation thermique pensée pour durer." },
	{
		icon: ShieldCheck,
		title: "Acier inoxydable 18/8",
		text: "Des matériaux robustes au quotidien.",
	},
	{ icon: Snowflake, title: "Froid pendant 24h", text: "Votre fraîcheur vous suit partout." },
	{ icon: Flame, title: "Chaud pendant 12h", text: "Du premier café à la dernière gorgée." },
	{ icon: Lock, title: "Bouchon hermétique", text: "Étanche, pour voyager l’esprit léger." },
	{ icon: Hand, title: "Poignée intégrée", text: "Facile à emporter, où que vous alliez." },
	{ icon: Leaf, title: "Sans BPA", text: "L’essentiel, sans le superflu." },
	{ icon: Sparkles, title: "Nettoyage facile", text: "Un entretien simple, jour après jour." },
];
const questions = [
	[
		"Combien de temps la bouteille conserve-t-elle les boissons froides ?",
		"PURE. conserve vos boissons froides jusqu’à 24 heures.",
	],
	[
		"Combien de temps conserve-t-elle les boissons chaudes ?",
		"La double paroi conserve la chaleur jusqu’à 12 heures.",
	],
	[
		"La bouteille est-elle étanche ?",
		"Oui, son bouchon hermétique est conçu pour éviter les fuites lorsqu’il est correctement fermé.",
	],
	[
		"Comment nettoyer ma bouteille PURE. ?",
		"Nettoyez-la à la main avec de l’eau tiède et du savon doux, puis laissez-la sécher ouverte.",
	],
	[
		"Quels sont les moyens de paiement disponibles ?",
		"Le paiement en ligne n’est pas encore activé. Votre commande est enregistrée sans débit ; les modalités de paiement seront à confirmer.",
	],
	[
		"Quels sont les délais de livraison ?",
		"Les délais dépendent de votre destination et seront confirmés avant le paiement. La livraison est gratuite dès 20 000 FCFA.",
	],
	[
		"Puis-je retourner ma commande ?",
		"La garantie annoncée est de 2 ans. Les conditions de retour et de remboursement doivent être confirmées avant votre achat.",
	],
];
export default function Index() {
	const { data: product } = useSuspenseQuery(productQuery);
	const store = useStore();
	const [color, setColor] = useState<CartLine["variant"]>("olive");
	const [quantity, setQuantity] = useState(1);
	const selected = variants.find((v) => v.id === color) ?? variants[0];
	return (
		<main>
			<section id="accueil" className="hero">
				<img
					src={scene}
					alt="Bouteille PURE. vert olive sur un socle de pierre, avec un décor sauge et végétal"
					className="hero-scene"
					fetchPriority="high"
				/>
				<div className="page-width">
					<div className="hero-copy">
						<h1>
							La simplicité
							<br />à l’état pur.
						</h1>
						<p className="text-muted-foreground">
							PURE est la bouteille isotherme qui garde vos boissons à la température idéale,
							partout et à tout moment.
						</p>
						<Button asChild size="lg" className="hero-cta">
							<a href="#acheter">
								<ShoppingBag />
								Commander maintenant
							</a>
						</Button>
					</div>
				</div>
			</section>
			<div className="page-width benefits">
				{[
					{
						icon: Snowflake,
						title: "Froid 24h",
						text: "Garde vos boissons froides jusqu’à 24 heures.",
					},
					{
						icon: Flame,
						title: "Chaud 12h",
						text: "Conserve la chaleur jusqu’à 12 heures.",
					},
					{
						icon: Leaf,
						title: "Éco-responsable",
						text: "Matériaux durables et sans BPA pour votre santé.",
					},
				].map((x) => (
					<div className="benefit" key={x.title}>
						<span className="icon-circle">
							<x.icon size={25} />
						</span>
						<div>
							<h3>{x.title}</h3>
							<p>{x.text}</p>
						</div>
					</div>
				))}
			</div>
			<section className="section">
				<div className="page-width story-grid">
					<div className="story-copy">
						<p className="eyebrow">CONÇUE POUR VOTRE QUOTIDIEN</p>
						<h2>
							Un compagnon
							<br />
							pour toutes vos
							<br />
							<span className="text-olive">aventures.</span>
						</h2>
						<p>
							Que ce soit au bureau, à la salle ou en randonnée, PURE vous suit partout avec style.
						</p>
						<ul className="mt-7 space-y-3">
							{[
								"Acier inoxydable 18/8",
								"Étanche et anti-fuite",
								"Design minimaliste",
								"Facile à transporter",
							].map((x) => (
								<li className="flex items-center gap-3 text-sm" key={x}>
									<CheckCircle2 className="size-4 text-olive" />
									{x}
								</li>
							))}
						</ul>
					</div>
					<div className="story-image">
						<img
							src={detail}
							alt="Détail de la bouteille PURE. en acier inoxydable au milieu de la végétation"
							loading="lazy"
						/>
						<div className="durable">
							<ShieldCheck size={34} />
							<div>
								<h3 className="text-sm font-bold">Robuste & durable</h3>
								<p className="mt-1 text-xs opacity-80">Conçue pour résister à votre quotidien.</p>
							</div>
						</div>
					</div>
				</div>
			</section>
			<section id="caracteristiques" className="section bg-muted">
				<div className="page-width">
					<p className="eyebrow">LE SENS DU DÉTAIL</p>
					<h2>Pensée dans les moindres détails.</h2>
					<div className="feature-grid">
						{features.map((x) => (
							<article key={x.title} className="feature-item">
								<x.icon size={25} />
								<h3>{x.title}</h3>
								<p>{x.text}</p>
							</article>
						))}
					</div>
				</div>
			</section>
			<section id="acheter" className="section">
				<div className="page-width story-grid">
					<img
						key={color}
						src={selected?.image}
						alt={`Bouteille PURE. — ${selected?.name}`}
						loading="lazy"
						className="product-image"
					/>
					<div>
						<p className="eyebrow">VOTRE NOUVEL ESSENTIEL</p>
						<h2>{product.name}</h2>
						<p className="mt-6 text-sm leading-7 text-muted-foreground">{product.description}</p>
						<p className="my-6 text-3xl font-bold">{money(product.price)}</p>
						<p className="mb-4 text-sm">
							Couleur : <strong>{selected?.name}</strong>
						</p>
						<div className="flex gap-4">
							{variants.map((v) => (
								<Button
									key={v.id}
									variant="ghost"
									className={`swatch swatch-${v.id}`}
									aria-label={v.name}
									title={v.name}
									aria-pressed={color === v.id}
									onClick={() => setColor(v.id as CartLine["variant"])}
								/>
							))}
						</div>
						<div className="mt-7 flex items-center gap-4">
							<span className="text-xs text-muted-foreground">Quantité</span>
							<div className="flex items-center gap-3">
								<Button
									variant="outline"
									size="icon"
									disabled={quantity === 1}
									aria-label="Diminuer la quantité"
									onClick={() => setQuantity((q) => q - 1)}
								>
									<Minus />
								</Button>
								<span className="w-5 text-center text-sm">{quantity}</span>
								<Button
									variant="outline"
									size="icon"
									disabled={quantity === 20}
									aria-label="Augmenter la quantité"
									onClick={() => setQuantity((q) => q + 1)}
								>
									<Plus />
								</Button>
							</div>
						</div>
						<Button className="mt-7 w-full" size="lg" onClick={() => store.add(color, quantity)}>
							<ShoppingBag />
							Ajouter au panier
						</Button>
						<Button
							variant="outline"
							className="mt-3 w-full"
							size="lg"
							onClick={() => {
								store.add(color, quantity);
								store.setOpen(true);
							}}
						>
							Acheter maintenant <ArrowRight />
						</Button>
						<div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
							<ShieldCheck size={16} />
							Garantie 2 ans · Livraison gratuite dès 20 000 FCFA
						</div>
					</div>
				</div>
			</section>
			<section className="assurances">
				<div className="page-width grid md:grid-cols-3">
					{[
						{
							icon: Truck,
							title: "Livraison gratuite",
							text: "À partir de 20 000 FCFA",
						},
						{
							icon: ShieldCheck,
							title: "Garantie 2 ans",
							text: "Satisfait ou remboursé*",
						},
						{
							icon: Lock,
							title: "Commande simple",
							text: "Aucun paiement en ligne requis",
						},
					].map((x) => (
						<div className="benefit" key={x.title}>
							<x.icon className="shrink-0 text-primary" size={28} />
							<div>
								<h3>{x.title}</h3>
								<p>{x.text}</p>
							</div>
						</div>
					))}
				</div>
			</section>
			<section id="faq" className="section">
				<div className="page-width">
					<div className="faq-width">
						<p className="eyebrow">TOUT SIMPLEMENT</p>
						<h2 className="mb-9">Vous avez des questions ?</h2>
						<Accordion type="single" collapsible>
							{questions.map(([q, a], i) => (
								<AccordionItem value={String(i)} key={q}>
									<AccordionTrigger className="py-6 text-sm">{q}</AccordionTrigger>
									<AccordionContent className="leading-7 text-muted-foreground">
										{a}
									</AccordionContent>
								</AccordionItem>
							))}
						</Accordion>
					</div>
				</div>
			</section>
			<section className="final-cta">
				<div className="page-width story-grid py-16">
					<div>
						<h2 className="text-4xl font-bold leading-tight">
							Votre quotidien
							<br />
							mérite PURE.
						</h2>
						<p className="mt-5 text-sm opacity-80">
							Adoptez une nouvelle façon de transporter vos boissons.
						</p>
						<Button asChild variant="cream" size="lg" className="mt-7">
							<a href="#acheter">
								<ShoppingBag />
								Commander maintenant
							</a>
						</Button>
					</div>
					<img
						src={detail}
						alt="PURE., votre compagnon au quotidien"
						loading="lazy"
						className="justify-self-end"
					/>
				</div>
			</section>
		</main>
	);
}
