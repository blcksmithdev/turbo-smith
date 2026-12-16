"use client";

import { api } from "@repo/backend/convex/_generated/api";
import { Badge } from "@repo/ui/components/badge";
import { Button } from "@repo/ui/components/button";
import {
	Card,
	CardAction,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@repo/ui/components/card";
import { Checkbox } from "@repo/ui/components/checkbox";
import { Input } from "@repo/ui/components/input";
import { useMutation, useQuery } from "convex/react";
import { Trash2Icon } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useConvexConfigured } from "@/components/convex-client-provider";

export function TaskList() {
	const isConfigured = useConvexConfigured();

	return (
		<Card className="w-full">
			<CardHeader>
				<CardTitle>Tasks</CardTitle>
				<CardDescription>Stored in Convex and synced live to every open tab.</CardDescription>
				<CardAction>
					<Badge variant={isConfigured ? "default" : "outline"}>
						{isConfigured ? "Live" : "Not connected"}
					</Badge>
				</CardAction>
			</CardHeader>
			<CardContent>{isConfigured ? <Tasks /> : <SetupNotice />}</CardContent>
		</Card>
	);
}

function SetupNotice() {
	return (
		<div className="flex flex-col gap-2 text-sm text-muted-foreground">
			<p>
				<code className="font-mono text-foreground">NEXT_PUBLIC_CONVEX_URL</code> is not set, so
				this app has no backend yet.
			</p>
			<p>
				Locally, run <code className="font-mono text-foreground">pnpm dev</code> and follow the
				Convex prompt. On Vercel, add a{" "}
				<code className="font-mono text-foreground">CONVEX_DEPLOY_KEY</code> and redeploy.
			</p>
		</div>
	);
}

function Tasks() {
	const tasks = useQuery(api.tasks.list);
	const addTask = useMutation(api.tasks.add);
	const toggleTask = useMutation(api.tasks.toggle);
	const removeTask = useMutation(api.tasks.remove);
	const [text, setText] = useState("");

	async function onSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const value = text.trim();
		if (value.length === 0) {
			return;
		}
		setText("");
		await addTask({ text: value });
	}

	return (
		<div className="flex flex-col gap-4">
			<form onSubmit={onSubmit} className="flex gap-2">
				<Input
					value={text}
					onChange={(event) => setText(event.target.value)}
					placeholder="Add a task"
					aria-label="New task"
					maxLength={200}
				/>
				<Button type="submit" disabled={text.trim().length === 0}>
					Add
				</Button>
			</form>

			{tasks === undefined ? (
				<p className="text-sm text-muted-foreground">Loading tasks…</p>
			) : tasks.length === 0 ? (
				<p className="text-sm text-muted-foreground">No tasks yet. Add the first one above.</p>
			) : (
				<ul className="flex flex-col divide-y">
					{tasks.map((task) => (
						<li key={task._id} className="flex items-center gap-3 py-2">
							<Checkbox
								id={task._id}
								checked={task.isCompleted}
								onCheckedChange={() => toggleTask({ id: task._id })}
							/>
							<label
								htmlFor={task._id}
								className={
									task.isCompleted
										? "min-w-0 flex-1 truncate text-sm text-muted-foreground line-through"
										: "min-w-0 flex-1 truncate text-sm"
								}
							>
								{task.text}
							</label>
							<Button
								variant="ghost"
								size="icon-sm"
								aria-label={`Delete ${task.text}`}
								onClick={() => removeTask({ id: task._id })}
							>
								<Trash2Icon />
							</Button>
						</li>
					))}
				</ul>
			)}
		</div>
	);
}
