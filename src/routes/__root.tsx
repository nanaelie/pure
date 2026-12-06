import { useEffect } from "react";
import { Link, Outlet, isRouteErrorResponse, useLocation, useRouteError } from "react-router-dom";
import { StoreShell } from "@/features/store-shell";

const pageMetadata: Record<string, { title: string; description: string }> = {
	"/": {
		title: "La simplicité à l’état pur",
		description:
			"Découvrez PURE., la bouteille isotherme à 4 500 FCFA. Froid 24h, chaud 12h, quatre couleurs et un quotidien plus durable.",
	},
	"/commande": {
		title: "Votre commande",
		description: "Finalisez votre commande PURE. Aucun paiement ne sera effectué à cette étape.",
	},
	"/conditions": {
		title: "Conditions de vente",
		description: "Prix, livraison, garantie et commande des bouteilles PURE.",
	},
	"/confidentialite": {
		title: "Politique de confidentialité",
		description: "Découvrez comment PURE. utilise et protège les informations de votre commande.",
	},
	"/confirmation": {
		title: "Confirmation de commande",
		description: "Votre demande PURE. a été enregistrée. Aucun paiement effectué.",
	},
	"/contact": {
		title: "Nous contacter",
		description: "Informations de contact de PURE. et questions sur votre bouteille.",
	},
};

function updateMeta(selector: string, attribute: string, value: string) {
	const element = document.head.querySelector<HTMLMetaElement>(selector);
	element?.setAttribute(attribute, value);
}

function ScrollToRouteLocation() {
	const location = useLocation();

	useEffect(() => {
		const frame = window.requestAnimationFrame(() => {
			if (location.hash) {
				document.getElementById(location.hash.slice(1))?.scrollIntoView();
			} else {
				window.scrollTo(0, 0);
			}
		});

		return () => window.cancelAnimationFrame(frame);
	}, [location.hash, location.key, location.pathname]);

	return null;
}

export function RootLayout() {
	const location = useLocation();

	useEffect(() => {
		const page = pageMetadata[location.pathname] ?? {
			title: "PURE. — L’essentiel, naturellement",
			description: "Bouteilles isothermes PURE. : un essentiel durable pour votre quotidien.",
		};
		const title = `${page.title} — PURE.`;
		document.title = title;
		updateMeta('meta[name="description"]', "content", page.description);
		updateMeta('meta[property="og:title"]', "content", title);
		updateMeta('meta[property="og:description"]', "content", page.description);
	}, [location.pathname]);

	return (
		<>
			<ScrollToRouteLocation />
			<StoreShell>
				<Outlet />
			</StoreShell>
		</>
	);
}

export function NotFound() {
	return (
		<div className="flex min-h-screen items-center justify-center bg-background px-4">
			<div className="max-w-md text-center">
				<h1 className="text-7xl font-bold text-foreground">404</h1>
				<h2 className="mt-4 text-xl font-semibold text-foreground">Page introuvable</h2>
				<p className="mt-2 text-sm text-muted-foreground">
					La page demandée n’existe pas ou a été déplacée.
				</p>
				<div className="mt-6">
					<Link
						to="/"
						className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
					>
						Retour à l’accueil
					</Link>
				</div>
			</div>
		</div>
	);
}

export function RouteErrorBoundary() {
	const error = useRouteError();

	useEffect(() => {
		console.error(error);
	}, [error]);

	const message = isRouteErrorResponse(error)
		? `${error.status} — ${error.statusText || "Une erreur est survenue."}`
		: "Une erreur est survenue de notre côté. Réessayez ou revenez à l’accueil.";

	return (
		<div className="flex min-h-screen items-center justify-center bg-background px-4">
			<div className="max-w-md text-center">
				<h1 className="text-xl font-semibold tracking-tight text-foreground">
					Cette page ne s’est pas chargée
				</h1>
				<p className="mt-2 text-sm text-muted-foreground">{message}</p>
				<Link
					to="/"
					className="mt-6 inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
				>
					Retour à l’accueil
				</Link>
			</div>
		</div>
	);
}
