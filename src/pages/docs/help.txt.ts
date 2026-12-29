// Every published help page in one file. The support assistant answers from it.
import { getCollection } from "astro:content";
import { helpText } from "../../config/help.mjs";

export async function GET() {
  return new Response(helpText(await getCollection("help")));
}
