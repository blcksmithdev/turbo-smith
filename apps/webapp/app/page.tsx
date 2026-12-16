import { Button } from "@repo/ui/components/button";
import { TaskList } from "@/components/task-list";

const stack = [
	{ name: "Turborepo", detail: "Cached builds and tasks across three Next.js apps." },
	{ name: "Convex", detail: "A typed, realtime backend in packages/backend." },
	{ name: "shadcn/ui on Base UI", detail: "Shared components in @repo/ui." },
	{ name: "Biome", detail: "One fast linter and formatter, shared from @repo/biome." },
];

export default function Page() {
	return (
		<main className="mx-auto flex min-h-svh w-full max-w-5xl flex-col gap-12 px-6 py-16 md:py-24">
			<header className="flex flex-col gap-4">
				<p className="font-mono text-xs text-muted-foreground">apps/webapp</p>
				<h1 className="font-heading text-4xl font-semibold tracking-tight text-balance md:text-5xl">
					turbo-smith
				</h1>
				<p className="max-w-xl text-base text-muted-foreground text-pretty">
					A Turborepo starter with Next.js, Convex, shadcn/ui on Base UI, and Biome. Edit{" "}
					<code className="font-mono text-foreground">apps/webapp/app/page.tsx</code> to get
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

			<div className="grid gap-10 md:grid-cols-2">
				<TaskList />
				<dl className="flex flex-col gap-5">
					{stack.map((item) => (
						<div key={item.name} className="flex flex-col gap-1">
							<dt className="text-sm font-medium">{item.name}</dt>
							<dd className="text-sm text-muted-foreground">{item.detail}</dd>
						</div>
					))}
				</dl>
			</div>

			<footer className="mt-auto font-mono text-xs text-muted-foreground">
				Press <kbd>d</kbd> to toggle dark mode
			</footer>
		</main>
	);
}
