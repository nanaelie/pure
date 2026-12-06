import { matchRoutes } from "react-router-dom";
import { describe, expect, it } from "vitest";

import { routes } from "@/router";

// Match routes without running loaders, which may depend on the Supabase backend.
describe("App routing", () => {
	it("matches the home route", () => {
		const matches = matchRoutes(routes, "/");
		expect(matches?.at(-1)?.route).toMatchObject({ index: true });
	});

	it("matches every public page", () => {
		for (const path of [
			"/commande",
			"/conditions",
			"/confidentialite",
			"/confirmation",
			"/contact",
		]) {
			expect(matchRoutes(routes, path)).not.toBeNull();
		}
	});

	it("matches unknown paths with the not-found route", () => {
		expect(matchRoutes(routes, "/unknown")?.at(-1)?.route).toMatchObject({ path: "*" });
	});
});
