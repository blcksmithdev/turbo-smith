import { Button } from "@repo/ui/components/button";

const features = [
	{
		name: "Three apps, one repo",
		detail: "A marketing website, a webapp and docs, built and cached by Turborepo.",
	},
	{
		name: "Realtime backend",
		detail: "Convex in packages/backend, typed end to end and ready for the webapp.",
	},
	{
		name: "Shared components",
		detail: "shadcn/ui on Base UI in @repo/ui, styled once with Tailwind CSS v4.",
	},
	{
		name: "One linter and formatter",
		detail: "Biome, configured once in @repo/biome and extended by every workspace.",
	},
];

export default function Page() {
	return (
		<main className="mx-auto flex min-h-svh w-full max-w-5xl flex-col gap-16 px-6 py-16 md:py-24">
			<header className="flex flex-col gap-5">
				<p className="font-mono text-xs text-muted-foreground">apps/website</p>
				<h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance md:text-6xl">
					Start with the whole stack, not a blank repo.
				</h1>
				<p className="max-w-xl text-base text-muted-foreground text-pretty">
					turbo-smith is a Turborepo starter with Next.js, Convex, shadcn/ui on Base UI, and Biome.
					Edit <code className="font-mono text-foreground">apps/website/app/page.tsx</code> to get
					started.
				</p>
				<div className="flex flex-wrap gap-2">
					<Button
						size="lg"
						nativeButton={false}
						render={<a href="https://github.com/blcksmithdev/turbo-smith" />}
					>
						View source
					</Button>
					<Button
						size="lg"
						variant="outline"
						nativeButton={false}
						render={<a href="https://turborepo.dev/docs" />}
					>
						Turborepo docs
					</Button>
				</div>
			</header>

			<dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
				{features.map((feature) => (
					<div key={feature.name} className="flex flex-col gap-1 border-t pt-4">
						<dt className="text-sm font-medium">{feature.name}</dt>
						<dd className="text-sm text-muted-foreground">{feature.detail}</dd>
					</div>
				))}
			</dl>

			<footer className="mt-auto font-mono text-xs text-muted-foreground">
				Press <kbd>d</kbd> to toggle dark mode
			</footer>
		</main>
	);
}
