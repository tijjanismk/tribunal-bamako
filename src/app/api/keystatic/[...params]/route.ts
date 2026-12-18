import { makeRouteHandler } from "@keystatic/next/route-handler";
import keystaticConfig from "../../../../../keystatic.config";
import { adminAvailable } from "@/lib/keystatic";

const handler = makeRouteHandler({ config: keystaticConfig });

function guarded(run: (request: Request) => Promise<Response>) {
  return (request: Request) =>
    adminAvailable()
      ? run(request)
      : new Response("Not Found", { status: 404 });
}

export const GET = guarded(handler.GET);
export const POST = guarded(handler.POST);
