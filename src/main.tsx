import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { RouterProvider } from "react-router-dom";
import { StoreProvider } from "@/features/store-context";
import { queryClient, router } from "./router";
import "./styles.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Élément racine #root introuvable.");

createRoot(rootElement).render(
	<StrictMode>
		<QueryClientProvider client={queryClient}>
			<StoreProvider>
				<RouterProvider router={router} />
			</StoreProvider>
		</QueryClientProvider>
	</StrictMode>,
);
