# My Plugin

A starter OrgSDK plugin. Replace this overview with your plugin's documentation.

## What it does

Describe what your plugin does and why an agent would use it.

## Functions

| Function | Purpose |
|---|---|
| `example` | An example function. Replace with your own. |

## Credentials

| Provider | Type | How to get it |
|---|---|---|
| `my-service` | token | Create a key at `example.com`. |

## Using it in a workflow

```typescript
// Send a greeting to the example function in the starter plugin.
const reply = await myPlugin.example({ input: "hello" });

// The starter returns "You sent: hello".
return reply.message;
```
