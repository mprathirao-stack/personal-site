import { bindings, defineConfig } from "cf/config";

// The Cloudflare side of the site: the Worker, its domains and what it's connected to (bindings).
// Vite builds both the page (static assets) and the Worker; see vite.config.ts.
export default defineConfig({
	worker: {
		name: "mprathi",
		compatibilityDate: "2026-07-11",
		compatibilityFlags: ["nodejs_compat"],
		entrypoint: "worker/index.ts",
		assets: {
			notFoundHandling: "single-page-application",
			// The Worker answers these itself: the contact form API, and the pages AI tools may ask for as Markdown.
			runWorkerFirst: ["/", "/index.html", "/index.md", "/llms.txt", "/api/*"],
		},
		domains: ["mprathi.com", "www.mprathi.com"],
		env: {
			ASSETS: bindings.assets(),
			// Contact-form email. The recipient is the CONTACT_TO secret, so no address is in the code;
			// it must be a verified address under Email Routing.
			SEND_EMAIL: bindings.sendEmail({}),
			CONTACT_TO: bindings.secret(),
		},
	},
});
