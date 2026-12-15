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
            Choose a belief and follow it through the Bible, from the Old Testament to the New and on to the first
            Christians, then to the Church&apos;s teaching and answers to common objections.
          </p>
          <p className="mt-2 text-base text-ink-soft">
            Not every connection is a prophecy or a proof. Each stop is marked with the kind of connection it makes: what a
            passage says itself, where the New Testament reads the Old, a Christian figure or type, the Church&apos;s
            interpretation, or the witness of history.
          </p>
        </>
      }
    >
      <ConnectionsExplorer themes={themes} kinds={linkKinds} />
    </ExplorerShell>
  );
}
