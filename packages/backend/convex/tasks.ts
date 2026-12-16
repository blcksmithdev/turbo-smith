import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

const MAX_TASKS = 50;
const MAX_TEXT_LENGTH = 200;

export const list = query({
	args: {},
	handler: async (ctx) => {
		return await ctx.db.query("tasks").order("desc").take(MAX_TASKS);
	},
});

export const add = mutation({
	args: { text: v.string() },
	handler: async (ctx, args) => {
		const text = args.text.trim();
		if (text.length === 0) {
			throw new Error("A task needs some text.");
		}
		if (text.length > MAX_TEXT_LENGTH) {
			throw new Error(`A task can be at most ${MAX_TEXT_LENGTH} characters.`);
		}
		return await ctx.db.insert("tasks", { text, isCompleted: false });
	},
});

export const toggle = mutation({
	args: { id: v.id("tasks") },
	handler: async (ctx, args) => {
		const task = await ctx.db.get(args.id);
		if (task === null) {
			throw new Error("Task not found.");
		}
		await ctx.db.patch(args.id, { isCompleted: !task.isCompleted });
	},
});

export const remove = mutation({
	args: { id: v.id("tasks") },
	handler: async (ctx, args) => {
		await ctx.db.delete(args.id);
	},
});
