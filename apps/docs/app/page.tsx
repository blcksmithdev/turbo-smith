import { Button } from "@repo/ui/components/button";

const commands = [
	{ command: "pnpm dev", detail: "Run all three apps and the Convex backend." },
	{ command: "pnpm build", detail: "Build every app, with Turborepo caching." },
	{ command: "pnpm lint", detail: "Lint every workspace with Biome." },
	{ command: "pnpm format", detail: "Format the whole repository with Biome." },
	{ command: "pnpm check-types", detail: "Type-check every workspace." },
];

export default function Page() {
	return (
		<main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col gap-12 px-6 py-16 md:py-24">
			<header className="flex flex-col gap-4">
				<p className="font-mono text-xs text-muted-foreground">apps/docs</p>
				<h1 className="font-heading text-4xl font-semibold tracking-tight text-balance md:text-5xl">
					turbo-smith docs
				</h1>
				<p className="max-w-xl text-base text-muted-foreground text-pretty">
					A Next.js app that shares <code className="font-mono text-foreground">@repo/ui</code> with{" "}
					<code className="font-mono text-foreground">apps/webapp</code>. Edit{" "}
					<code className="font-mono text-foreground">apps/docs/app/page.tsx</code> to get started.
				</p>
				<div>
					<Button
						size="lg"
						nativeButton={false}
						render={<a href="https://github.com/blcksmithdev/turbo-smith#readme" />}
					>
						Read the README
					</Button>
				</div>
			</header>

			<section className="flex flex-col gap-4">
				<h2 className="text-sm font-medium">Commands</h2>
				<dl className="flex flex-col divide-y">
					{commands.map((item) => (
						<div key={item.command} className="flex flex-col gap-1 py-3 sm:flex-row sm:gap-6">
							<dt className="w-44 shrink-0 font-mono text-sm">{item.command}</dt>
							<dd className="text-sm text-muted-foreground">{item.detail}</dd>
						</div>
					))}
				</dl>
			</section>

			<footer className="mt-auto font-mono text-xs text-muted-foreground">
				Press <kbd>d</kbd> to toggle dark mode
			</footer>
		</main>
	);
}
