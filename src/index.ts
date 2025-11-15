import { Elysia } from "elysia";
import z from "zod";

const app = new Elysia().get(
	"/",
	({ status }) => {
		// typescript is allowing the prop data
		return status(200, { message: "Hello Elysia", data: { idk: "test" } });
	},
	{
		response: {
			200: z.object({ message: z.literal("Hello Elysia") }),
		},
	},
);

export type AppResponse = (typeof app)["~Routes"]["get"]["response"];

const app2 = new Elysia().get(
	"/",
	({ status }) => status(201, { message: "Hello Elysia" }),
	{
		response: {
			201: z.object({ message: z.literal("Hello Elysia") }),
		},
	},
);

export type AppTwoResponse = (typeof app2)["~Routes"]["get"]["response"];
