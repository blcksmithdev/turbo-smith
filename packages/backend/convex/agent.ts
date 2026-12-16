import { Agent, createThread, stepCountIs } from "@convex-dev/agent";
import { convexGateway } from "@convex-dev/ai-sdk-provider";
import { v } from "convex/values";
import { components } from "./_generated/api";
import { internalAction } from "./_generated/server";

// An example agent. Its threads and messages are stored by the Agent component,
// so conversations keep their history between calls.
//
// The model goes through the Convex AI Gateway, which needs no API key but is
// only available on paid Convex plans. On the Free plan, swap in any AI SDK
// provider (for example `@ai-sdk/openai`) and store its key with
// `npx convex env set`.
export const assistant = new Agent(components.agent, {
	name: "Assistant",
	languageModel: convexGateway("openai/gpt-5-mini"),
	instructions: "You are a concise, friendly assistant for a todo app.",
	stopWhen: stepCountIs(3),
});

// Internal on purpose: every call costs model usage, so expose it to clients
// only behind your own auth and rate limiting. Try it from the dashboard or with
//   npx convex run agent:chat '{"prompt":"Suggest three tasks for today"}'
export const chat = internalAction({
	args: { prompt: v.string(), threadId: v.optional(v.string()) },
	handler: async (ctx, args) => {
		const threadId = args.threadId ?? (await createThread(ctx, components.agent));
		const result = await assistant.generateText(ctx, { threadId }, { prompt: args.prompt });
		return { threadId, text: result.text };
	},
});
