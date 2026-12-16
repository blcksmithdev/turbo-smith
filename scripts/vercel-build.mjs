// Build command for apps that use the Convex backend (see apps/webapp/vercel.json).
//
// With CONVEX_DEPLOY_KEY set, this deploys packages/backend first and then
// builds the app with NEXT_PUBLIC_CONVEX_URL pointing at that deployment.
// Without the key it only builds the app, which then shows a setup notice
// instead of failing the deployment.
import { spawnSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const app = process.argv[2];
if (!app) {
	console.error("Usage: node scripts/vercel-build.mjs <app-name>");
	process.exit(1);
}

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const build = `pnpm --dir "${root}" exec turbo run build --filter=${app}`;

function run(command, cwd) {
	const result = spawnSync(command, { cwd, stdio: "inherit", shell: true });
	process.exit(result.status ?? 1);
}

if (process.env.CONVEX_DEPLOY_KEY) {
	run(
		`pnpm exec convex deploy --cmd '${build}' --cmd-url-env-var-name NEXT_PUBLIC_CONVEX_URL`,
		resolve(root, "packages/backend"),
	);
} else {
	console.warn("CONVEX_DEPLOY_KEY is not set: building without a Convex backend.");
	run(build, root);
}
