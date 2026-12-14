// NE4B: The Books of the Bible. The 73 books of the Catholic canon in canonical order (Old Testament first, in the
// order of Catholic Bibles), each with an introduction (books-*.ts). NE4C: How We Got the Bible (how-we-got.ts).
// Every introduction is Draft until qualified review.
import type { BookText } from "./types";
import { books as b1 } from "./books-1";
import { books as b2 } from "./books-2";
import { books as b3 } from "./books-3";
import { books as b4 } from "./books-4";
import { books as b5 } from "./books-5";
import { books as b6 } from "./books-6";

export type { BookText } from "./types";

export const SCRIPTURE_HREF = "/learn/scripture";
export const HOW_WE_GOT_HREF = "/learn/scripture/how-we-got-the-bible";

export type GroupId = "pentateuch" | "historical" | "wisdom" | "prophets" | "gospels" | "acts" | "paul" | "catholic-letters" | "revelation";
export const groups: { id: GroupId; testament: "old" | "new"; title: string; intro: string }[] = [
  { id: "pentateuch", testament: "old", title: "The Pentateuch", intro: "The five books of the Law, the Torah: creation, the ancestors of Israel, the Exodus and the covenant at Sinai." },
  { id: "historical", testament: "old", title: "The Historical Books", intro: "Israel in the land, its kings and prophets, the exile and the return, and the struggle to stay faithful under foreign rule." },
  { id: "wisdom", testament: "old", title: "The Wisdom Books", intro: "Israel's prayer and poetry, and its reflection on suffering, love, the good life and the fear of the Lord." },
  { id: "prophets", testament: "old", title: "The Prophets", intro: "The messengers who called Israel back to the covenant, judged injustice and idolatry, and kept hope alive." },
  { id: "gospels", testament: "new", title: "The Gospels", intro: "Four accounts of the life, death and resurrection of Jesus, the heart of all the Scriptures (CCC 125)." },
  { id: "acts", testament: "new", title: "The Acts of the Apostles", intro: "The first generation of the Church, from Jerusalem to Rome." },
  { id: "paul", testament: "new", title: "The Letters of Paul", intro: "Thirteen letters that bear Paul's name, to churches and to individuals, in the traditional order of the Bible." },
  { id: "catholic-letters", testament: "new", title: "Hebrews and the Catholic Letters", intro: "Hebrews, and seven letters long called “catholic”, or general, because most are addressed to the whole Church." },
  { id: "revelation", testament: "new", title: "Revelation", intro: "John's vision of Christ, the Church's struggle, and the new creation." },
];

type BookMeta = { slug: string; name: string; group: GroupId; usccb: string; chapters: number; deutero?: "book" | "parts"; alsoCalled?: string[] };
// USCCB identifiers and NABRE chapter counts match scripts/checks/scripture-links.mjs.
const META: BookMeta[] = [
  { slug: "genesis", name: "Genesis", group: "pentateuch", usccb: "genesis", chapters: 50 },
  { slug: "exodus", name: "Exodus", group: "pentateuch", usccb: "exodus", chapters: 40 },
  { slug: "leviticus", name: "Leviticus", group: "pentateuch", usccb: "leviticus", chapters: 27 },
  { slug: "numbers", name: "Numbers", group: "pentateuch", usccb: "numbers", chapters: 36 },
  { slug: "deuteronomy", name: "Deuteronomy", group: "pentateuch", usccb: "deuteronomy", chapters: 34 },
  { slug: "joshua", name: "Joshua", group: "historical", usccb: "joshua", chapters: 24 },
  { slug: "judges", name: "Judges", group: "historical", usccb: "judges", chapters: 21 },
  { slug: "ruth", name: "Ruth", group: "historical", usccb: "ruth", chapters: 4 },
  { slug: "1-samuel", name: "1 Samuel", group: "historical", usccb: "1samuel", chapters: 31, alsoCalled: ["First Samuel", "1 Kings (in the Vulgate and Douay-Rheims)"] },
  { slug: "2-samuel", name: "2 Samuel", group: "historical", usccb: "2samuel", chapters: 24, alsoCalled: ["Second Samuel", "2 Kings (in the Vulgate and Douay-Rheims)"] },
  { slug: "1-kings", name: "1 Kings", group: "historical", usccb: "1kings", chapters: 22, alsoCalled: ["First Kings", "3 Kings (in the Vulgate and Douay-Rheims)"] },
  { slug: "2-kings", name: "2 Kings", group: "historical", usccb: "2kings", chapters: 25, alsoCalled: ["Second Kings", "4 Kings (in the Vulgate and Douay-Rheims)"] },
  { slug: "1-chronicles", name: "1 Chronicles", group: "historical", usccb: "1chronicles", chapters: 29, alsoCalled: ["First Chronicles", "1 Paralipomenon (in the Douay-Rheims)"] },
  { slug: "2-chronicles", name: "2 Chronicles", group: "historical", usccb: "2chronicles", chapters: 36, alsoCalled: ["Second Chronicles", "2 Paralipomenon (in the Douay-Rheims)"] },
  { slug: "ezra", name: "Ezra", group: "historical", usccb: "ezra", chapters: 10, alsoCalled: ["1 Esdras (in the Vulgate and Douay-Rheims)"] },
  { slug: "nehemiah", name: "Nehemiah", group: "historical", usccb: "nehemiah", chapters: 13, alsoCalled: ["2 Esdras (in the Vulgate and Douay-Rheims)"] },
  { slug: "tobit", name: "Tobit", group: "historical", usccb: "tobit", chapters: 14, deutero: "book", alsoCalled: ["Tobias (in the Douay-Rheims)"] },
  { slug: "judith", name: "Judith", group: "historical", usccb: "judith", chapters: 16, deutero: "book" },
  { slug: "esther", name: "Esther", group: "historical", usccb: "esther", chapters: 10, deutero: "parts" },
  { slug: "1-maccabees", name: "1 Maccabees", group: "historical", usccb: "1maccabees", chapters: 16, deutero: "book", alsoCalled: ["First Maccabees", "1 Machabees (in the Douay-Rheims)"] },
  { slug: "2-maccabees", name: "2 Maccabees", group: "historical", usccb: "2maccabees", chapters: 15, deutero: "book", alsoCalled: ["Second Maccabees", "2 Machabees (in the Douay-Rheims)"] },
  { slug: "job", name: "Job", group: "wisdom", usccb: "job", chapters: 42 },
  { slug: "psalms", name: "Psalms", group: "wisdom", usccb: "psalms", chapters: 150, alsoCalled: ["The Psalter", "Book of Psalms"] },
  { slug: "proverbs", name: "Proverbs", group: "wisdom", usccb: "proverbs", chapters: 31 },
  { slug: "ecclesiastes", name: "Ecclesiastes", group: "wisdom", usccb: "ecclesiastes", chapters: 12, alsoCalled: ["Qoheleth"] },
  { slug: "song-of-songs", name: "Song of Songs", group: "wisdom", usccb: "songofsongs", chapters: 8, alsoCalled: ["Song of Solomon", "Canticle of Canticles"] },
  { slug: "wisdom", name: "Wisdom", group: "wisdom", usccb: "wisdom", chapters: 19, deutero: "book", alsoCalled: ["Wisdom of Solomon", "Book of Wisdom"] },
  { slug: "sirach", name: "Sirach", group: "wisdom", usccb: "sirach", chapters: 51, deutero: "book", alsoCalled: ["Ecclesiasticus", "Ben Sira", "Wisdom of Ben Sira"] },
  { slug: "isaiah", name: "Isaiah", group: "prophets", usccb: "isaiah", chapters: 66, alsoCalled: ["Isaias (in the Douay-Rheims)"] },
  { slug: "jeremiah", name: "Jeremiah", group: "prophets", usccb: "jeremiah", chapters: 52, alsoCalled: ["Jeremias (in the Douay-Rheims)"] },
  { slug: "lamentations", name: "Lamentations", group: "prophets", usccb: "lamentations", chapters: 5 },
  { slug: "baruch", name: "Baruch", group: "prophets", usccb: "baruch", chapters: 6, deutero: "book" },
  { slug: "ezekiel", name: "Ezekiel", group: "prophets", usccb: "ezekiel", chapters: 48, alsoCalled: ["Ezechiel (in the Douay-Rheims)"] },
  { slug: "daniel", name: "Daniel", group: "prophets", usccb: "daniel", chapters: 14, deutero: "parts" },
  { slug: "hosea", name: "Hosea", group: "prophets", usccb: "hosea", chapters: 14, alsoCalled: ["Osee (in the Douay-Rheims)"] },
  { slug: "joel", name: "Joel", group: "prophets", usccb: "joel", chapters: 4 },
  { slug: "amos", name: "Amos", group: "prophets", usccb: "amos", chapters: 9 },
  { slug: "obadiah", name: "Obadiah", group: "prophets", usccb: "obadiah", chapters: 1, alsoCalled: ["Abdias (in the Douay-Rheims)"] },
  { slug: "jonah", name: "Jonah", group: "prophets", usccb: "jonah", chapters: 4, alsoCalled: ["Jonas (in the Douay-Rheims)"] },
  { slug: "micah", name: "Micah", group: "prophets", usccb: "micah", chapters: 7, alsoCalled: ["Micheas (in the Douay-Rheims)"] },
  { slug: "nahum", name: "Nahum", group: "prophets", usccb: "nahum", chapters: 3 },
  { slug: "habakkuk", name: "Habakkuk", group: "prophets", usccb: "habakkuk", chapters: 3, alsoCalled: ["Habacuc (in the Douay-Rheims)"] },
  { slug: "zephaniah", name: "Zephaniah", group: "prophets", usccb: "zephaniah", chapters: 3, alsoCalled: ["Sophonias (in the Douay-Rheims)"] },
  { slug: "haggai", name: "Haggai", group: "prophets", usccb: "haggai", chapters: 2, alsoCalled: ["Aggeus (in the Douay-Rheims)"] },
  { slug: "zechariah", name: "Zechariah", group: "prophets", usccb: "zechariah", chapters: 14, alsoCalled: ["Zacharias (in the Douay-Rheims)"] },
  { slug: "malachi", name: "Malachi", group: "prophets", usccb: "malachi", chapters: 3, alsoCalled: ["Malachias (in the Douay-Rheims)"] },
  { slug: "matthew", name: "Matthew", group: "gospels", usccb: "matthew", chapters: 28, alsoCalled: ["The Gospel according to Matthew"] },
  { slug: "mark", name: "Mark", group: "gospels", usccb: "mark", chapters: 16, alsoCalled: ["The Gospel according to Mark"] },
  { slug: "luke", name: "Luke", group: "gospels", usccb: "luke", chapters: 24, alsoCalled: ["The Gospel according to Luke"] },
  { slug: "john", name: "John", group: "gospels", usccb: "john", chapters: 21, alsoCalled: ["The Gospel according to John"] },
  { slug: "acts", name: "Acts", group: "acts", usccb: "acts", chapters: 28, alsoCalled: ["The Acts of the Apostles", "Book of Acts"] },
  { slug: "romans", name: "Romans", group: "paul", usccb: "romans", chapters: 16, alsoCalled: ["The Letter to the Romans"] },
  { slug: "1-corinthians", name: "1 Corinthians", group: "paul", usccb: "1corinthians", chapters: 16, alsoCalled: ["First Corinthians"] },
  { slug: "2-corinthians", name: "2 Corinthians", group: "paul", usccb: "2corinthians", chapters: 13, alsoCalled: ["Second Corinthians"] },
  { slug: "galatians", name: "Galatians", group: "paul", usccb: "galatians", chapters: 6 },
  { slug: "ephesians", name: "Ephesians", group: "paul", usccb: "ephesians", chapters: 6 },
  { slug: "philippians", name: "Philippians", group: "paul", usccb: "philippians", chapters: 4 },
  { slug: "colossians", name: "Colossians", group: "paul", usccb: "colossians", chapters: 4 },
  { slug: "1-thessalonians", name: "1 Thessalonians", group: "paul", usccb: "1thessalonians", chapters: 5, alsoCalled: ["First Thessalonians"] },
  { slug: "2-thessalonians", name: "2 Thessalonians", group: "paul", usccb: "2thessalonians", chapters: 3, alsoCalled: ["Second Thessalonians"] },
  { slug: "1-timothy", name: "1 Timothy", group: "paul", usccb: "1timothy", chapters: 6, alsoCalled: ["First Timothy"] },
  { slug: "2-timothy", name: "2 Timothy", group: "paul", usccb: "2timothy", chapters: 4, alsoCalled: ["Second Timothy"] },
  { slug: "titus", name: "Titus", group: "paul", usccb: "titus", chapters: 3 },
  { slug: "philemon", name: "Philemon", group: "paul", usccb: "philemon", chapters: 1 },
  { slug: "hebrews", name: "Hebrews", group: "catholic-letters", usccb: "hebrews", chapters: 13, alsoCalled: ["The Letter to the Hebrews"] },
  { slug: "james", name: "James", group: "catholic-letters", usccb: "james", chapters: 5 },
  { slug: "1-peter", name: "1 Peter", group: "catholic-letters", usccb: "1peter", chapters: 5, alsoCalled: ["First Peter"] },
  { slug: "2-peter", name: "2 Peter", group: "catholic-letters", usccb: "2peter", chapters: 3, alsoCalled: ["Second Peter"] },
  { slug: "1-john", name: "1 John", group: "catholic-letters", usccb: "1john", chapters: 5, alsoCalled: ["First John"] },
  { slug: "2-john", name: "2 John", group: "catholic-letters", usccb: "2john", chapters: 1, alsoCalled: ["Second John"] },
  { slug: "3-john", name: "3 John", group: "catholic-letters", usccb: "3john", chapters: 1, alsoCalled: ["Third John"] },
  { slug: "jude", name: "Jude", group: "catholic-letters", usccb: "jude", chapters: 1 },
  { slug: "revelation", name: "Revelation", group: "revelation", usccb: "revelation", chapters: 22, alsoCalled: ["The Apocalypse", "The Book of Revelation"] },
];

const texts = new Map<string, BookText>([...b1, ...b2, ...b3, ...b4, ...b5, ...b6].map((b) => [b.slug, b]));

// Further resources for each book, added after the introductions were written: The Bible in a Year period
// introductions (Jeff Cavins with Fr. Mike Schmitz), Bishop Barron, Brant Pitre, St. Thomas Aquinas's commentaries,
// the Fathers' homilies and the Open Yale lectures. Listed after the book's own resources, without repeats.
const gospels = ["book-wof-bible-gospels", "book-pitre-case-for-jesus", "video-pitre-who-wrote-gospels", "video-pitre-four-gospels"];
const pentateuch = ["book-wof-bible-pentateuch"];
const more: Record<string, string[]> = {
  genesis: ["video-cavins-early-world", "video-cavins-patriarchs", "video-barron-misreading-genesis", ...pentateuch, "fathers-basil-hexaemeron", "fathers-gregory-nyssa-making-of-man"],
  exodus: ["video-cavins-egypt-exodus", ...pentateuch, "yale-rlst145-lecture-7"],
  leviticus: [...pentateuch, "yale-rlst145-lecture-9"],
  numbers: ["video-cavins-desert-wanderings", ...pentateuch],
  deuteronomy: ["video-cavins-desert-wanderings", ...pentateuch, "yale-rlst145-lecture-11"],
  joshua: ["video-cavins-conquest-judges", "yale-rlst145-lecture-12"],
  judges: ["video-cavins-conquest-judges", "yale-rlst145-lecture-12"],
  ruth: ["video-cavins-conquest-judges", "yale-rlst145-lecture-24"],
  "1-samuel": ["video-cavins-royal-kingdom", "yale-rlst145-lecture-13"],
  "2-samuel": ["video-cavins-royal-kingdom", "yale-rlst145-lecture-13"],
  "1-kings": ["video-cavins-royal-kingdom", "video-cavins-divided-kingdom", "yale-rlst145-lecture-14"],
  "2-kings": ["video-cavins-divided-kingdom", "yale-rlst145-lecture-14"],
  "1-chronicles": ["video-cavins-royal-kingdom", "yale-rlst145-lecture-22"],
  "2-chronicles": ["video-cavins-divided-kingdom", "yale-rlst145-lecture-22"],
  ezra: ["video-cavins-return", "yale-rlst145-lecture-22"],
  nehemiah: ["video-cavins-return", "yale-rlst145-lecture-22"],
  esther: ["video-cavins-return", "yale-rlst145-lecture-24"],
  "1-maccabees": ["video-cavins-maccabean-revolt"],
  "2-maccabees": ["video-cavins-maccabean-revolt"],
  job: ["video-barron-job-suffering", "book-aquinas-job"],
  psalms: ["video-barron-psalms", "fathers-augustine-psalms", "fathers-hippolytus-exegetical-fragments"],
  proverbs: ["fathers-hippolytus-exegetical-fragments"],
  isaiah: ["book-aquinas-isaiah"],
  jeremiah: ["video-cavins-exile"],
  ezekiel: ["video-cavins-exile"],
  daniel: ["video-cavins-exile", "yale-rlst145-lecture-23", "fathers-hippolytus-antichrist"],
  amos: ["yale-rlst145-lecture-16"],
  jonah: ["yale-rlst145-lecture-24"],
  micah: ["yale-rlst145-lecture-18"],
  nahum: ["yale-rlst145-lecture-18"],
  habakkuk: ["yale-rlst145-lecture-18"],
  zephaniah: ["yale-rlst145-lecture-18"],
  haggai: ["video-cavins-return"],
  zechariah: ["video-cavins-return"],
  matthew: ["video-cavins-matthew", ...gospels, "book-aquinas-matthew-1", "fathers-chrysostom-matthew", "fathers-origen-matthew", "yale-rlst152-lecture-7"],
  mark: ["video-cavins-mark", ...gospels],
  luke: ["video-cavins-luke", ...gospels, "yale-rlst152-lecture-9"],
  john: ["video-cavins-john", ...gospels, "book-aquinas-john-1", "fathers-chrysostom-john", "fathers-augustine-john-tractates", "fathers-origen-john"],
  acts: ["video-cavins-church", "video-barron-peter-paul", "book-wof-bible-acts-letters-rev", "fathers-chrysostom-acts", "yale-rlst152-lecture-10"],
  romans: ["video-barron-peter-paul", "book-aquinas-romans", "fathers-chrysostom-romans"],
  "1-corinthians": ["fathers-chrysostom-1-corinthians", "yale-rlst152-lecture-15"],
  "2-corinthians": ["fathers-chrysostom-2-corinthians", "yale-rlst152-lecture-15"],
  galatians: ["fathers-chrysostom-galatians", "yale-rlst152-lecture-18"],
  ephesians: ["fathers-chrysostom-ephesians", "yale-rlst152-lecture-17"],
  philippians: ["fathers-chrysostom-philippians"],
  colossians: ["fathers-chrysostom-colossians", "yale-rlst152-lecture-17"],
  "1-thessalonians": ["fathers-chrysostom-1-thessalonians"],
  "2-thessalonians": ["fathers-chrysostom-2-thessalonians", "yale-rlst152-lecture-17"],
  "1-timothy": ["fathers-chrysostom-1-timothy", "yale-rlst152-lecture-19"],
  "2-timothy": ["fathers-chrysostom-2-timothy", "yale-rlst152-lecture-19"],
  titus: ["fathers-chrysostom-titus", "yale-rlst152-lecture-19"],
  philemon: ["fathers-chrysostom-philemon"],
  hebrews: ["book-aquinas-hebrews", "fathers-chrysostom-hebrews"],
  "1-john": ["fathers-augustine-1-john", "yale-rlst152-lecture-12"],
  "2-john": ["yale-rlst152-lecture-12"],
  "3-john": ["yale-rlst152-lecture-12"],
  revelation: ["video-barron-revelation", "video-pitre-revelation-creatures", "yale-rlst152-lecture-23", "fathers-hippolytus-antichrist"],
};

export type BibleBook = BookMeta & BookText & { number: number; testament: "old" | "new" };
export const books: BibleBook[] = META.map((m, i) => {
  const t = texts.get(m.slug);
  if (!t) throw new Error(`No introduction for ${m.slug}`);
  const resources = [...new Set([...t.resources, ...(more[m.slug] ?? [])])];
  return { ...m, ...t, resources, number: i + 1, testament: i < 46 ? "old" : "new" };
});

export const bookHref = (b: { slug: string }) => `${SCRIPTURE_HREF}/${b.slug}`;
export const findBook = (slug: string) => books.find((b) => b.slug === slug);
export const booksIn = (group: GroupId) => books.filter((b) => b.group === group);
export const groupOf = (b: BibleBook) => groups.find((g) => g.id === b.group)!;

export const overview = {
  title: "Sacred Scripture",
  short: "Introductions to all 73 books of the Catholic Bible, and how the Bible came to us.",
  intro: [
    "The Bible is not one book but a library: 46 books of the Old Testament and 27 of the New, written over many centuries in Hebrew, Aramaic and Greek. The Church receives all of them as the word of God in human words (CCC 101–108, 120).",
    "Each introduction below tells who wrote the book, as far as we know, when and why, what kind of writing it is, where it stands in the story of salvation, and how the Church reads it. Where authorship or dates are disputed, the introductions say so.",
  ],
};

/** Resources for the whole Bible, shown on the overview (more are attached to each book). */
export const scriptureResources = [
  "ascension-bible-in-a-year", "video-barron-how-to-read-the-bible", "video-pitre-read-ot", "bk-bergsma-pitre-ot", "book-catholic-guide-nt",
  "book-ignatius-study-bible-nt", "book-great-adventure-catholic-bible", "tool-bible-timeline-chart", "book-hahn-catholic-bible-dictionary",
  "st-yale-ot-1", "st-yale-nt-2",
];

/** Topic pages that link to Sacred Scripture: the books, a group of books, or How We Got the Bible. */
export const scriptureTopics: Record<string, { href: string; title: string; description: string }[]> = (() => {
  const books = { href: SCRIPTURE_HREF, title: "The Books of the Bible", description: "Introductions to all 73 books: who wrote them, when and why, and how the Church reads them." };
  const how = { href: HOW_WE_GOT_HREF, title: "How We Got the Bible", description: "Inspiration, the canon, manuscripts, translations, and why Catholic, Protestant and Orthodox Bibles differ." };
  const gospels = { href: `${SCRIPTURE_HREF}#gospels`, title: "The four Gospels, book by book", description: "Introductions to Matthew, Mark, Luke and John: who wrote them, when and why." };
  return {
    "what-is-the-bible": [books, how],
    "catholic-bible-books": [how, books],
    "inspiration-of-scripture": [how],
    inerrancy: [how],
    "sola-scriptura": [how],
    "which-bible-translation": [how],
    "how-to-read-the-bible": [books],
    "where-to-start-reading-the-bible": [books],
    "understanding-the-four-gospels": [gospels],
  };
})();
