import type { SafeFunction } from "@orgsdk/plugins";

/** Replace this interface with your function's return type. */
interface ExampleResult {
	message: string;
}

export const safeFunctions: SafeFunction[] = [
	{
		name: "example",
		requiredCredentials: ["my-service"],
		handler: async (
			credentials: { "my-service"?: { secret_apiKey?: string } },
			params: { input: string },
		): Promise<ExampleResult> => {
			// OrgSDK supplies the key saved for this service in the project.
			const apiKey = credentials["my-service"]?.secret_apiKey;
			if (!apiKey) {
				throw new Error(
					"API key not configured. Add it in the dashboard (Credentials tab).",
				);
			}

			// Replace with your actual API call.
			return { message: `You sent: ${params.input}` };
		},
		description: "An example safe function. Replace with your own.",
		returnType: "Promise<ExampleResult>",
		typeDeclarations: `
			interface ExampleResult {
				message: string;
			}
		`,
		parameters: [
			{
				name: "input",
				type: "string",
				description: "The input string to echo back.",
			},
		],
		metadata: {
			category: "utility",
			tags: ["readonly", "discovery"],
			readonly: true,
			discovery: true,
			version: "1.0.0",
		},
		docs: {
			summary:
				"An example function that echoes the input. Replace with your own.",
			parameters: [
				{
					name: "input",
					type: "string",
					description: "The input string to echo back.",
					example: '"hello world"',
				},
			],
			returns: {
				type: "Promise<ExampleResult>",
				description: "An object with a message field.",
			},
			examples: [
				{
					title: "Basic usage",
					code: `// Ask the starter plugin to echo a greeting.
const reply = await myPlugin.example({ input: "hello" });

return reply.message;`,
				},
			],
		},
	},
];
