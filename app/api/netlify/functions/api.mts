import type { Config, Context } from "@netlify/functions";
import { createApiHandler } from "../../src/router.js";
import { NetlifyBlobWorkspaceStore } from "../../src/store.js";

type ContextWithUser = Context & { user?: { id: string } };

export default async (req: Request, context: Context): Promise<Response> => {
  const store = new NetlifyBlobWorkspaceStore(context.deploy?.context);
  const handler = createApiHandler({ store });
  const ctx = context as ContextWithUser;
  const caller = ctx.user
    ? { userId: ctx.user.id, role: "researcher" as const }
    : { userId: "workspace-researcher", role: "researcher" as const };
  return handler(req, caller);
};

export const config: Config = {
  path: "/api/v1/*",
};
