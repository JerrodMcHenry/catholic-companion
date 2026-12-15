import type { Metadata } from "next";
import { ExplorerShell } from "@/components/bible-explorer-shell";
import { ConnectionsExplorer } from "@/components/bible-explorer";
import { linkKinds, themes } from "@/content/bible-explorer";

export const metadata: Metadata = {
  title: "Bible Explorer: Biblical Connections",
  description: "Follow a Catholic belief through the Bible, stop by stop: the Eucharist, the papacy, Mary, Confession, Baptism, salvation and grace, the priesthood, the Church, the Trinity and Jesus Christ.",
};

export default function ConnectionsExplorerPage() {
  return (
    <ExplorerShell
      mode="connections"
      intro={
        <>
          <p>
            Follow a belief through the Bible, from the Old Testament to the New and the first Christians, then to the
            Church&apos;s teaching and the common questions.
          </p>
          <p className="mt-2 text-base text-ink-soft">
            Not every connection is a prophecy or a proof: each stop says what kind of connection it makes.
          </p>
        </>
      }
    >
      <ConnectionsExplorer themes={themes} kinds={linkKinds} />
    </ExplorerShell>
  );
}
