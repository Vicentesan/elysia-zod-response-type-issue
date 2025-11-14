import { Elysia } from "elysia";
import z from "zod";

const app = new Elysia()
	.get("/", ({ status }) => status(200, { message: "Hello Elysia" }), {
		response: {
			200: z.object({ message: z.literal("Hello Elysia") }),
		},
	})
	.listen(3000);

type Response = (typeof app)["~Routes"]["get"]["response"];

console.log(
	`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);
