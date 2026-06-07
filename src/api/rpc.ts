import { createRouterClient } from "@orpc/server";
import { router } from "~/router";

export const rpc = createRouterClient(router, { context: { headers: new Headers() } });
