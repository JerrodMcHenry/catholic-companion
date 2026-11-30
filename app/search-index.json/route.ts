import { searchEntries } from "@/content/search-entries";
import { splitEntries } from "@/lib/search-data";
export const dynamic = "force-static";
export function GET() { return Response.json(splitEntries(searchEntries()).first); }
