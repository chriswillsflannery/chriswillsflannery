import { getWritingRules } from "@/util/writingRules";

export const dynamic = "force-static";

export function GET() {
  return new Response(getWritingRules(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
