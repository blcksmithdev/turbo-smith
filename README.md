# turbo-smith

A Turborepo starter with three Next.js apps, a Convex backend, shadcn/ui on Base UI, and Biome.

**Demo:** https://turbo-smith.vercel.app

![turbo-smith](.github/thumbnail.png)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fblcksmithdev%2Fturbo-smith&root-directory=apps%2Fwebsite&project-name=turbo-smith&repository-name=turbo-smith&demo-title=turbo-smith&demo-url=https%3A%2F%2Fturbo-smith.vercel.app&demo-image=https%3A%2F%2Fraw.githubusercontent.com%2Fblcksmithdev%2Fturbo-smith%2Fmain%2F.github%2Fthumbnail.png&demo-description=A%20Turborepo%20starter%20with%20Next.js%2C%20Convex%2C%20shadcn%2Fui%20on%20Base%20UI%2C%20and%20Biome.)

## What's inside

| Path                         | Package                   | What it is                                                                                       |
| ---------------------------- | ------------------------- | ------------------------------------------------------------------------------------------------ |
| `apps/website`               | `website`                 | Next.js marketing site (port 3000)                                                               |
| `apps/webapp`                | `webapp`                  | Next.js app (port 3001) with a live task list backed by Convex                                   |
| `apps/docs`                  | `docs`                    | Next.js docs site (port 3002)                                                                    |
| `packages/backend`           | `@repo/backend`           | Convex schema and functions, the Convex Agent component, and Convex's AI files for coding agents |
| `packages/ui`                | `@repo/ui`                | shadcn/ui components built on Base UI, Tailwind CSS v4 styles                                    |
| `packages/biome`             | `@repo/biome`             | Shared Biome lint and format configs (`base`, `next`, `react-internal`)                          |
| `packages/typescript-config` | `@repo/typescript-config` | Shared `tsconfig` bases                                                                          |

Shared dependency versions (Next.js, React, Convex, TypeScript, Tailwind, Biome) live once in the
`catalog:` block of `pnpm-workspace.yaml`.

## Getting started

You need Node.js 22 or newer and pnpm (`corepack enable` picks up the pinned version).

```bash
pnpm install
pnpm dev
```

`pnpm dev` starts all three apps and `convex dev`. The first run asks you to sign in to Convex and
create a project, then writes the deployment URL to `packages/backend/.env.local`. `apps/webapp`
reads that file, so it needs no env file of its own. If the webapp started before Convex
finished setting up, restart `pnpm dev` once.

| Command            | What it does                              |
| ------------------ | ----------------------------------------- |
| `pnpm dev`         | Run all three apps and the Convex backend |
| `pnpm build`       | Build every app                           |
| `pnpm lint`        | Lint every workspace with Biome           |
| `pnpm format`      | Format the repository with Biome          |
| `pnpm check`       | Lint and format check in one pass         |
| `pnpm check-types` | Type-check every workspace                |

## AI agents

`packages/backend` includes the [Convex Agent component](https://docs.convex.dev/agents), which
stores threads and messages for you. `convex/agent.ts` defines an example agent and an internal
`chat` action. Try it from the Convex dashboard or with:

```bash
cd packages/backend
npx convex run agent:chat '{"prompt":"Suggest three tasks for today"}'
```

The example calls models through the Convex AI Gateway, which needs no API key but is available
only on paid Convex plans. On the Free plan, swap in any AI SDK provider and store its key with
`npx convex env set`. `chat` is internal because every call costs model usage: put your own auth
and rate limiting in front of it before calling it from an app.

## Adding UI components

Run the shadcn CLI from an app. Components are written to `packages/ui`:

```bash
cd apps/webapp
pnpm dlx shadcn@latest add dialog
```

```tsx
import { Button } from "@repo/ui/components/button";
```

## Linting and formatting

Each workspace has a small `biome.json` that extends a config from `@repo/biome`:

```json
{
	"root": false,
	"extends": ["@repo/biome/next"]
}
```

## Deploying to Vercel

Create one Vercel project per app. The Deploy button above deploys `apps/website`.

**`apps/webapp`**

1. Set the project's Root Directory to `apps/webapp`.
2. In the Convex dashboard, create a production deploy key and add it to the Vercel project as
   `CONVEX_DEPLOY_KEY` (Production). Add a preview deploy key for the Preview environment if you
   want a fresh backend per branch.
3. Deploy. `apps/webapp/vercel.json` runs `scripts/vercel-build.mjs`, which deploys the Convex
   functions and then builds the app with `NEXT_PUBLIC_CONVEX_URL` set.

Without `CONVEX_DEPLOY_KEY` the build still succeeds and the page shows a setup notice.

**`apps/website` and `apps/docs`**

Set the Root Directory to `apps/website` or `apps/docs`. Neither needs environment variables.

If a project is imported with the Root Directory left at the repo root, the root `vercel.json`
builds and serves `apps/website`, so a default import still works. That is why the root
`package.json` lists `next`: Vercel looks for it there to detect Next.js.

## Coding agents

`packages/backend` includes Convex's AI files (`AGENTS.md`, `CLAUDE.md`, agent skills, and
`convex/_generated/ai/guidelines.md`). Refresh them with:

```bash
cd packages/backend
npx convex ai-files update
```

## License

MIT
