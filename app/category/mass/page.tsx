import type { Metadata } from "next";
import MassPage from "../../mass/page";

// /category/mass (The Mass category page until 2026-12-19) is kept as a compatibility alias of The Holy Mass (/mass):
// it renders the same page, so existing links, bookmarks and its anchors keep working without a hosting-specific
// redirect. The navigation marks it as Mass. It asks search engines not to index it, so /mass is the copy they list.
// No canonical link: the app sets no metadataBase, so an absolute canonical address cannot be given (as with /explore).
// The [slug] route leaves "mass" out of its static pages, so the address is generated once, from here.
export const metadata: Metadata = {
  title: "The Holy Mass",
  description: "Understand the Mass, prepare your heart, and participate more fully in the sacred liturgy.",
  robots: { index: false, follow: true },
};

export default MassPage;
