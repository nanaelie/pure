import { QueryClient } from "@tanstack/react-query";
import { createBrowserRouter } from "react-router-dom";
import Checkout from "@/routes/commande";
import Conditions from "@/routes/conditions";
import Privacy from "@/routes/confidentialite";
import Confirmation from "@/routes/confirmation";
import Contact from "@/routes/contact";
import Index from "@/routes/index";
import { NotFound, RootLayout, RouteErrorBoundary } from "@/routes/__root";
import { confirmationLoader, productQuery } from "./lib/ui.variants";

export const queryClient = new QueryClient();

export const routes = [
	{
		path: "/",
		element: <RootLayout />,
		errorElement: <RouteErrorBoundary />,
		children: [
			{
				index: true,
				loader: () => queryClient.ensureQueryData(productQuery),
				element: <Index />,
			},
			{ path: "commande", element: <Checkout /> },
			{ path: "conditions", element: <Conditions /> },
			{ path: "confidentialite", element: <Privacy /> },
			{ path: "confirmation", loader: confirmationLoader, element: <Confirmation /> },
			{ path: "contact", element: <Contact /> },
			{ path: "*", element: <NotFound /> },
		],
	},
];

export const router = createBrowserRouter(routes);
