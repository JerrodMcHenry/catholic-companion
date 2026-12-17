// Salvation History (NE4A): the story of the Bible in twelve eras. Plan and decisions: docs/ne4a-salvation-history-plan.md;
// sources and verification for each batch: docs/evidence/ne4a-batch-a1.md (A1: the overview and eras 1–2),
// docs/evidence/ne4a-batch-a2.md (A2: eras 3–4), docs/evidence/ne4a-batch-a3.md (A3: eras 5–6),
// docs/evidence/ne4a-batch-a4.md (A4: eras 7–8), docs/evidence/ne4a-batch-a5.md (A5: eras 9–10) and
// docs/evidence/ne4a-batch-a6.md (A6: eras 11–12; with them all twelve eras are published and no future entry remains).
//
// Rules (approved plan §6–7): topics stay the single home of each doctrine's explanation; an era tells the story and
// links the topic section (an anchor) instead of repeating it. Dates only where they can be given; none for Genesis 1–11.
// From Exodus on, dates appear only in the boxed notes that weigh historical evidence (A2).
// What Scripture narrates, what the Church teaches, what history can show and what scholars debate are kept apart in the
// prose, with an explicit note only where it helps. Scripture is linked (bible()); short quotations only from the
// Douay-Rheims, labelled and verified (CLAUDE.md, check:scripture-quotations), or as quoted by Church documents. Everything here is Draft until qualified
// review (docs/review-packages.md). Inline links use [text](/path#anchor) and are checked by check:salvation-history.

import { bible } from "./topics/refs";

export type ShLink = { href: string; label: string };

/** A narrative section of an era. `id` is a stable public anchor: never derived from the title, never renamed. */
export type ShSection = {
  id: string;
  title: string;
  paragraphs: string[];
  /** A boxed explanatory note, used where it helps readers tell narrative, teaching, history and debate apart.
   *  A paragraph may open with a short label and a colon ("What the Church teaches: …"), shown in bold. */
  note?: { title: string; paragraphs: string[] };
};

export type ShPerson = { name: string; section: string; line: string };
export type ShReading = { passage: string; url: string; why: string };

export type PublishedEra = {
  status: "published";
  number: number;
  slug: string;
  title: string;
  short: string; // One line for the overview.
  told: string; // The books in which this era is told.
  when: string; // What can and cannot be said about dates, in one or two sentences.
  intro: string[];
  contentNote?: string;
  sections: ShSection[];
  people: ShPerson[];
  readings: ShReading[];
  leads: { nt: string[]; tradition: string[]; jewish: string[] };
  deeper: { topics: ShLink[]; lessons: string[]; resources: string[] };
  description: string; // For search and the page description.
};

/** An era not yet written: shown on the overview as future content, never linked and never given a page. Since A6 none
 * remains; the type and its handling are kept so that the overview, the era page and the checks stay general. */
export type FutureEra = { status: "future"; number: number; slug: string; title: string; short: string };
export type Era = PublishedEra | FutureEra;

export const SH_HREF = "/learn/salvation-history";
export const eraHref = (era: { slug: string }) => `${SH_HREF}/${era.slug}`;

export const overview = {
  title: "Salvation History: The Story of the Bible",
  short: "The whole story of the Bible, from Creation to the new creation, told in twelve eras.",
  intro: [
    "The Bible is a library of many books, written over many centuries in many kinds of writing: stories, laws, poems, prayers, prophecies and letters. Jews and Christians have long read it as one story all the same. God makes the world out of love and calls human beings into friendship with him. When they turn away, he does not abandon them. Again and again he binds himself to them in covenants, and Christians believe that the story reaches its center in Jesus Christ. The Church calls this story salvation history.",
    "Here the story is told in twelve eras, from the first pages of Genesis to the hope of a new creation. Each era tells what happens, what it meant to the people who first heard it, and how the Church reads it in the light of Christ. You do not need to have read the Bible before. Start at the beginning, or with any era that interests you.",
  ],
  howToRead: [
    {
      title: "Many kinds of writing",
      text: "The Bible tells the truth in different ways, in texts that are “variously historical, prophetic, poetic, or of other forms of discourse” (Dei Verbum 12). Reading each part well means asking what kind of writing it is, and what its human author meant to say to the people of his own time.",
    },
    {
      title: "When a story is set, and when it was written",
      text: "The time in which a story is set and the time when its text took its final form are often far apart. Each era says which is which, and gives dates only where they can honestly be given. For the earliest stories it gives none.",
    },
    {
      title: "Scripture, Church teaching and history",
      text: "Each era tries to keep clear what the Bible narrates, what the Church teaches, what historians and archaeologists can show, and what scholars still debate. Catholic faith does not depend on any one disputed reconstruction of the past.",
    },
    {
      title: "Read it in its own setting first",
      text: "The Old Testament has its own value as the word of God, “for the Old Covenant has never been revoked” (CCC 121). Christians also read it in the light of Christ (CCC 129). Each era tells the story in its own setting first. Then it shows what the New Testament itself says about it, and, separately, what later Christian tradition has seen in it.",
    },
    {
      title: "The story of Israel",
      text: "This is first of all the story of Israel, and Jews read these Scriptures today within their own living tradition. The Church teaches that “the Jews should not be presented as rejected or accursed by God, as if this followed from the Holy Scriptures” (Nostra Aetate 4).",
    },
    {
      title: "Hard passages",
      text: "Some stories describe violence, slavery or cruelty. Scripture often reports such deeds without approving them. Pope Benedict XVI asked that they be read in their historical setting and in the light of Christ, not passed over (Verbum Domini 42). Where an era contains such passages, it says so at the start.",
    },
  ],
};

export const eras: Era[] = [
  {
    status: "published",
    number: 1,
    slug: "in-the-beginning",
    title: "In the Beginning",
    short: "Creation, the first human beings, the Fall, Noah and Babel: the opening chapters of Genesis.",
    told: "Genesis 1–11",
    when: "No dates. These chapters tell of the beginning of the world and of humanity in a way that cannot be placed on a calendar, and the Church does not ask us to date them.",
    description: "Genesis 1–11: God creates a good world, makes human beings in his image, and does not abandon them after the Fall. Adam and Eve, Cain and Abel, Noah and the covenant, the nations and Babel.",
    contentNote: "This era includes the first murder and the Flood, a story of judgment in which nearly all life perishes. They are told here in their setting, with what the Church teaches about them.",
    intro: [
      "Genesis opens before there is any people of Israel, any city or any king. Its first eleven chapters are about the whole world. They tell how God made it good, how human beings broke their trust with him and with one another, how wrongdoing spread, and how God refused to give up on what he had made.",
      "These are some of the most read, and most argued about, pages in the Bible. They are best read first for what they say about God and about us. Questions of science and history come afterward, and are taken up in the note at the end of this era.",
    ],
    sections: [
      {
        id: "creation",
        title: "God creates, and it is good",
        paragraphs: [
          "Genesis 1 tells of creation as a week. God speaks, and things come to be: light and darkness, sky and sea, dry land and plants, sun, moon and stars, fish and birds, animals, and finally human beings. At each step God sees that what he has made is good, and at the end that it is very good (Genesis 1:31). On the seventh day God rests, and blesses that day (Genesis 2:1–3). The repeated phrases (“God said… and it was so… God saw that it was good… evening and morning”) give the chapter the rhythm of a hymn.",
          "The Church reads the six days as a symbolic way of presenting God's work (CCC 337). What the chapter teaches is that everything that exists comes from the one God, who made it freely and out of love, and that the world is ordered and good (CCC 289, 299). Nothing in creation is a rival god, and nothing God made is evil in itself. How the Church relates this to modern science is explained in [Reading Genesis](/topic/creation#reading-genesis) and [Creation and science](/topic/creation#creation-and-science).",
        ],
        note: {
          title: "Genesis among its neighbors",
          paragraphs: [
            "Israel's neighbors told creation stories too. In the Babylonian epic Enuma Elish, order comes out of a violent war among the gods, the world is made from the body of a defeated goddess, and human beings are created to do the gods' work so that the gods can rest. Scholars such as Nahum Sarna, whose work Christine Hayes presents in her Yale lectures on the Hebrew Bible, have pointed out how differently Genesis tells it. There is one God and no battle. The sun and moon are lamps, not deities. Human beings are blessed and given the earth, and God himself provides for them.",
            "Shared images, such as the waters at the beginning, do not make Genesis a copy, and they do not count against its inspiration. The Church teaches that the sacred writers spoke in the forms and styles of their own time and culture (Dei Verbum 12). Genesis uses the language of its world to say something new about God.",
          ],
        },
      },
      {
        id: "image-of-god",
        title: "Made in God's image",
        paragraphs: [
          "Last of all, God creates human beings, “male and female”, in his own image and likeness, blesses them, and entrusts the earth to their care (Genesis 1:26–28). No other creature is described this way. The Church draws from this the dignity of every person, who “is not just something, but someone” (CCC 357), and the equal dignity of man and woman (CCC 2335). See [Dignity](/topic/why-did-god-create-us#dignity) and [To know and love God](/topic/why-did-god-create-us#to-know-and-love-god).",
          "Genesis 2 tells the story again in a different style. Here God forms the man from the dust of the ground and breathes life into him (Genesis 2:7). The Hebrew word adam means a human being, and it sounds like adamah, the ground. God plants a garden, brings the animals to the man to be named, and makes the woman from his side. The man greets her with joy: “This now is bone of my bones, and flesh of my flesh” (Genesis 2:23, Douay-Rheims), and the chapter closes with the union of man and wife (Genesis 2:24). The Catechism notes that these opening texts “may have had diverse sources” (CCC 289), and that the dust and the breath are symbolic language for a truth: the whole human person, body and soul, is willed by God (CCC 362). On marriage in this chapter, see [From creation](/topic/marriage-sacrament#from-creation).",
        ],
      },
      {
        id: "adam-and-eve",
        title: "Adam and Eve, and friendship with God",
        paragraphs: [
          "The first man and woman live in the garden in harmony with God, with each other and with the world around them. The Church calls this an original “state of holiness and justice”, a sharing in God's own life (CCC 375–376), and describes God's invitation to them as one “to intimate communion with himself” (CCC 54). The man later names his wife Eve, “because she was the mother of all the living” (Genesis 3:20, Douay-Rheims).",
          "Friendship has to be free. God gives the couple everything in the garden except the fruit of one tree, “the tree of knowledge of good and evil” (Genesis 2:16–17, Douay-Rheims). The Catechism explains that this tree “symbolically evokes the insurmountable limits” a creature must freely accept: human beings live God's friendship only by trusting him as creatures, not by making themselves gods (CCC 396). See [The beginning](/topic/original-sin#the-beginning).",
        ],
      },
      {
        id: "the-fall",
        title: "The Fall",
        paragraphs: [
          "In Genesis 3 a serpent asks the woman a question that plants a doubt: did God really say that? The fruit looks good, and it promises to make them like God. The woman eats and gives some to her husband, and he eats. Their eyes are opened, and what they see is their own nakedness. They hide. God comes walking in the garden and calls, “Where art thou?” (Genesis 3:9, Douay-Rheims). The man blames the woman, and the woman blames the serpent. Every relationship is now strained: with God, between the man and the woman, and with the earth itself (CCC 400).",
          "Even so, God does not abandon them. He makes them garments of skin (Genesis 3:21). Speaking to the serpent, he declares that the serpent and the woman will be enemies, and so will the serpent's offspring and hers (Genesis 3:15). In its own setting this is part of the judgment on the serpent. Christian tradition has heard more in it: the Church calls it the Protoevangelium, the “first gospel”, the first announcement of a Redeemer's victory over evil (CCC 410–411).",
          "The Church teaches that the account “uses figurative language, but affirms a primeval event, a deed that took place at the beginning of the history of man” (CCC 390). The words “original sin” are not in Genesis. The Catechism explains that the full meaning of this story is revealed only in the light of Christ's death and Resurrection, above all through St. Paul (CCC 388; Romans 5:12–21). What the Church teaches about original sin, and what it does not (it is not a personal guilt that anyone carries for Adam's act), is set out in [What Genesis teaches](/topic/original-sin#what-genesis-teaches), [Not personal guilt](/topic/original-sin#not-personal-guilt) and [Effects of the fall](/topic/original-sin#effects-of-the-fall).",
        ],
      },
      {
        id: "cain-and-abel",
        title: "Cain and Abel: sin spreads",
        paragraphs: [
          "Outside the garden, the first family grows, and so does wrongdoing. Cain, a farmer, and Abel, a shepherd, both bring offerings to God. When God looks with favor on Abel's, Cain is furious. God warns him that sin is crouching at the door, but that he can master it (Genesis 4:7). Cain kills his brother anyway. When God asks where Abel is, Cain answers, “I know not: am I my brother's keeper?” (Genesis 4:9, Douay-Rheims). Abel's blood cries out from the ground, and Cain is driven away. Yet God puts a mark on Cain so that no one will kill him (Genesis 4:15). Even the first murderer remains under God's protection.",
          "Scholars have noticed how often the word “brother” recurs in the story. It teaches that human life is sacred, and that there is a moral law binding human beings before any written law was given. The Catechism reads it as showing anger and envy at work from the beginning of human history (CCC 2259). After Cain, the genealogies of Genesis 4–5 follow the generations. Among them Enoch “walked with God” (Genesis 5:24), and in the days of Seth's son people began to call on the name of the Lord (Genesis 4:26). The long lifespans in these lists belong to their literary form; they are not given here as a chronology.",
        ],
      },
      {
        id: "noah",
        title: "Noah, the Flood and the first covenant",
        paragraphs: [
          "As humanity spreads, the earth “was corrupted before God, and was filled with iniquity” (Genesis 6:11, Douay-Rheims). The Hebrew word there, hamas, often translated violence, covers bloodshed and every kind of injustice. Genesis says that God regretted making humankind and was grieved to his heart (Genesis 6:6). Noah alone is righteous, and like Enoch he walks with God. God tells him to build an ark for his family and for pairs of every kind of animal. The waters rise and cover the earth, and then they recede. A dove returns with an olive leaf, and Noah's family steps out onto dry ground.",
          "Noah's first act is to build an altar and offer sacrifice. God then makes a promise: never again will he destroy every living thing by a flood (Genesis 8:20–22). He makes a covenant, the first time the Bible uses the word, with Noah, with his descendants and with every living creature. Its sign is the rainbow: “I will set my bow in the clouds, and it shall be the sign of a covenant between me and between the earth” (Genesis 9:13, Douay-Rheims). Because human beings are made in God's image, shedding human blood is forbidden (Genesis 9:6). The Catechism teaches that this covenant with Noah, God's covenant with all the nations, remains in force until the Gospel is proclaimed to all (CCC 56, 58).",
          "Older flood stories exist in Mesopotamia, in the Epic of Atrahasis and in the eleventh tablet of the Epic of Gilgamesh. In Atrahasis, the gods send the flood because human beings make so much noise that the gods cannot sleep. Genesis tells the story differently. God acts because the world is full of violence, and he saves Noah because he is righteous. Whether the story remembers a particular ancient flood cannot be settled. Its teaching about God's justice and mercy does not depend on any one reconstruction.",
          "After the Flood comes a short and troubling episode (Genesis 9:20–27). Noah becomes drunk, his son Ham sees his nakedness, and Noah curses Ham's son Canaan. Centuries later, slaveholders twisted this passage into a so-called “curse of Ham” to justify enslaving Africans. As the biblical scholar Mark Biddle points out, the text curses Canaan, not Ham, and says nothing about race or skin color. The Church teaches that every discrimination on grounds of race is “incompatible with God's design” (CCC 1935), and condemns the enslavement of human beings (CCC 2414).",
        ],
      },
      {
        id: "babel",
        title: "The nations and the Tower of Babel",
        paragraphs: [
          "Genesis 10 lists the peoples descended from Noah's three sons, Shem, Ham and Japheth. The point is simple and important: every nation on earth belongs to one human family. Then Genesis 11 tells of people who settle in a plain and decide to build a city and a tower reaching to the heavens, “to make a name” for themselves. God comes down, confuses their language and scatters them across the earth. The city is called Babel, the Hebrew name for Babylon. In Hebrew it sounds like the word for “confuse” (Genesis 11:9). Scholars connect the tower with the great temple towers, the ziggurats, of Babylon.",
          "The Catechism reads the division of humanity into nations as God's way of limiting “the pride of fallen humanity”, which wanted to forge its own unity “as at Babel” (CCC 57). The chapter ends by narrowing its view to one family: the descendants of Shem, down to Terah, his son Abram, and Abram's wife Sarai, who “was barren, and had no children” (Genesis 11:30, Douay-Rheims). The story of all the nations becomes the story of one household, through whom, God will promise, all the families of the earth will be blessed.",
        ],
        note: {
          title: "How to read Genesis 1–11",
          paragraphs: [
            "What kind of writing it is: these chapters tell of real beginnings in simple, often symbolic language, drawing on images familiar in the ancient world. In 1950 Pope Pius XII, citing the Pontifical Biblical Commission, described them as not conforming to the historical method of the best Greek and Latin writers or of modern authors, yet as pertaining “to history in a true sense”, told in “simple and metaphorical language” (Humani Generis 38).",
            "What the Church teaches: God created all things freely, out of nothing, and they are good. Human beings are made in his image, each with a spiritual soul created directly by God (CCC 366). Human history is marked from its beginning by a first sin, freely committed, whose effects reach everyone (CCC 390, 404). See [What is settled and what is open](/topic/creation-and-evolution#what-is-settled-and-what-is-open).",
            "What is not required: Catholics are not asked to read the six days as a scientific account (CCC 337), to hold a particular age of the earth, or to date Creation, Adam and Eve, Noah or Babel. How the Church's teaching relates to scientific accounts of human origins is still studied by theologians; see [Settled teaching and open questions](/topic/original-sin#settled-teaching-and-open-questions).",
            "How the text was written: Genesis reached its final form long after the world it describes. Tradition associated the first five books of the Bible with Moses. Many scholars think they were drawn together from earlier sources over a long period, and the Catechism itself notes that the opening chapters “may have had diverse sources” (CCC 289). How the books of the Bible were written and gathered is a subject of its own, beyond this story.",
          ],
        },
      },
    ],
    people: [
      { name: "Adam and Eve", section: "adam-and-eve", line: "The first man and woman, created for friendship with God. Adam means “human being”; Genesis explains Eve's name as “the mother of all living”. The Church teaches that their first sin marks all human history." },
      { name: "The serpent", section: "the-fall", line: "The tempter of Genesis 3. Scripture and the Church's Tradition later see behind it a fallen angel (CCC 391)." },
      { name: "Cain and Abel", section: "cain-and-abel", line: "The first brothers. Abel's offering pleases God; Cain kills him, yet God protects Cain." },
      { name: "Seth and Enoch", section: "cain-and-abel", line: "Seth is born after Abel's death. Enoch “walked with God” (Genesis 5:24)." },
      { name: "Noah", section: "noah", line: "Righteous in a violent world. God saves him and his family and makes the first covenant with him and with every living creature." },
      { name: "Shem, Ham and Japheth", section: "babel", line: "Noah's sons. Genesis traces every nation back to them, one human family." },
      { name: "Terah, Abram and Sarai", section: "babel", line: "The family with whom the next era begins." },
    ],
    readings: [
      { passage: "Genesis 1:1–2:3", url: bible("genesis/1"), why: "Creation as a week, and the goodness of all things." },
      { passage: "Genesis 2:4–25", url: bible("genesis/2"), why: "The second account: the garden, the man and the woman." },
      { passage: "Genesis 3", url: bible("genesis/3"), why: "The Fall, and God's first words of hope." },
      { passage: "Genesis 4:1–16", url: bible("genesis/4"), why: "Cain and Abel." },
      { passage: "Genesis 6:5–9:17", url: bible("genesis/6"), why: "Noah, the Flood and the covenant with every living creature." },
      { passage: "Genesis 11:1–9", url: bible("genesis/11"), why: "The Tower of Babel." },
    ],
    leads: {
      nt: [
        "Jesus quotes both creation accounts when he teaches about marriage: God made them male and female, and the two become one flesh (Matthew 19:4–6).",
        "St. Paul calls Adam “a figure of him who was to come” (Romans 5:14, Douay-Rheims) and contrasts the two: as all die in Adam, so all will be made alive in Christ, “the last Adam” (1 Corinthians 15:22, 45). Life in Christ is “a new creature” (2 Corinthians 5:17).",
        "The Gospel of John begins with the opening words of Genesis, “In the beginning” (John 1:1), and speaks of the Word through whom all things were made.",
        "The First Letter of Peter compares Noah's family, saved through water, with Baptism (1 Peter 3:20–21). Hebrews names Abel, Enoch and Noah among the witnesses of faith (Hebrews 11:4–7).",
      ],
      tradition: [
        "Genesis 3:15 as the “first gospel”, and the woman in it as Mary, the new Eve, as many Fathers and Doctors of the Church have read it (CCC 410–411).",
        "Noah's ark as an image of the Church, “an image dear to the Church Fathers” (CCC 845), and the Flood as a figure of Baptism (CCC 1219).",
        "Babel and Pentecost. In his sermon on Pentecost, St. Gregory of Nazianzus contrasts the confusion of tongues at Babel, which broke up an evil unity, with the gift of tongues at Pentecost, which brings people into harmony (Oration 41.16). The Acts of the Apostles does not mention Babel; the pairing is a later Christian reading.",
      ],
      jewish: [
        "The rabbis taught that all humanity, the descendants of Noah, is bound by seven basic commandments, such as establishing courts of justice and not shedding innocent blood (Babylonian Talmud, Sanhedrin 56a). In Jewish tradition these are called the Noahide laws.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/creation", label: "What does it mean that God created the world?" },
        { href: "/topic/why-did-god-create-us", label: "Why did God create us?" },
        { href: "/topic/original-sin", label: "What is original sin?" },
        { href: "/topic/creation-and-evolution", label: "Can Catholics accept evolution?" },
        { href: "/topic/how-to-read-the-bible#reading-the-old-testament", label: "Reading the Old Testament" },
        { href: "/topic/inerrancy", label: "Can the Bible contain errors?" },
        { href: "/topic/salvation-history#creation-and-the-fall", label: "Creation and the Fall, in brief" },
      ],
      lessons: ["genesis-1-11"],
      resources: ["video-ti-genesis-creation-accounts", "video-barron-misreading-genesis", "video-ti-adam-and-eve", "st-yale-ot-3", "st-yale-ot-4", "yale-rlst145-lecture-5", "bibleodyssey-curse-of-ham", "humani-generis", "gregory-nazianzen-oration-41", "sefaria-sanhedrin-56a"],
    },
  },
  {
    status: "published",
    number: 2,
    slug: "abraham-and-the-patriarchs",
    title: "Abraham and the Patriarchs",
    short: "God calls Abraham and Sarah and makes promises that pass to Isaac, Jacob and Joseph.",
    told: "Genesis 12–50",
    when: "No secure dates. The patriarchs cannot be dated from evidence outside the Bible, and scholars disagree about the age of the traditions. See “What history can say” below.",
    description: "Genesis 12–50: God calls Abraham and Sarah and makes a covenant with them. Hagar and Ishmael, Isaac, Rebekah, Jacob and Esau, Leah and Rachel, Joseph in Egypt, and the family of Israel.",
    contentNote: "This era includes slavery, the sending away of Hagar and her son, the near-sacrifice of Isaac, a rape and the massacre that follows it, and deceit and violence within a family. Genesis often reports what people did without approving it.",
    intro: [
      "With Genesis 12 the story narrows from all humanity to one family. God calls Abram, later named Abraham, and his wife Sarai, later Sarah. He promises them a land, descendants, and a blessing that will reach “all the kindreds of the earth” (Genesis 12:3, Douay-Rheims). The rest of Genesis follows those promises through four generations.",
      "It is not the story of a perfect family. Its members quarrel, deceive, favor one child over another, and wrong the people around them. God keeps his word through them anyway. Jews, Christians and Muslims all look back to Abraham, and the Church calls him “the father of all who believe” (CCC 146).",
    ],
    sections: [
      {
        id: "the-call",
        title: "The call of Abraham",
        paragraphs: [
          "Abram's family comes from Ur, in southern Mesopotamia, and settles in Haran, further north (Genesis 11:31). There God tells Abram to leave his country, his kindred and his father's house for a land God will show him, and promises to make of him a great nation (Genesis 12:1–3). Abram is seventy-five, and Sarai cannot have children, so the promise of descendants seems impossible from the start. Abram goes. At each stage of the journey through Canaan he builds an altar. The Catechism calls him “a man of silence” whose first prayer is expressed in deeds (CCC 2570).",
          "The Letter to the Hebrews sums up this moment: by faith Abraham obeyed and went out, “not knowing where he was to go” (CCC 145, quoting Hebrews 11:8). A much later Jewish tradition, not found in Genesis, tells of the young Abraham in his father's idol shop, mocking the idols as powerless (Genesis Rabbah 38:13). It is a midrash, a story that draws out the meaning of Scripture, not part of the biblical text.",
        ],
      },
      {
        id: "abraham-and-sarah",
        title: "Abraham and Sarah",
        paragraphs: [
          "Sarah is not a background figure. The promise depends on her as much as on Abraham. When God changes her name, he promises, “I will bless her, and of her I will give thee a son, … and he shall become nations” (Genesis 17:16, Douay-Rheims). When three visitors at Mamre say she will bear a son within the year, she laughs at the idea, at her age (Genesis 18:9–15). When Isaac is born, she says, “God hath made a laughter for me” (Genesis 21:6, Douay-Rheims). The boy's name, Isaac, means “he laughs”. The New Testament honors her faith (Hebrews 11:11).",
          "Genesis also tells, twice, how Abraham passed Sarah off as his sister to protect himself, first in Egypt and later in Gerar, leaving her in a foreign king's household (Genesis 12:10–20; 20). The narrative does not hide his fear or her danger, and it is God who protects her. When Sarah dies, Abraham buys a burial cave at Machpelah, near Hebron (Genesis 23). It is the first piece of the promised land his family owns.",
        ],
      },
      {
        id: "melchizedek",
        title: "Melchizedek",
        paragraphs: [
          "After a war in which Abram rescues his nephew Lot, a mysterious figure meets him: Melchizedek, king of Salem and “priest of God Most High”. He brings out bread and wine and blesses Abram, and Abram gives him a tenth of everything (Genesis 14:18–20). He appears nowhere else in the stories of Genesis. Psalm 110 later speaks of a king who is “a priest for ever according to the order of Melchisedech” (Psalm 110:4; Psalm 109:4 in the Douay-Rheims).",
          "The Letter to the Hebrews reads Psalm 110 of Christ, a priest like Melchizedek rather than from the tribe of Levi (Hebrews 5–7). The Church's tradition sees in Melchizedek a figure of Christ the priest (CCC 58, 1544), and the Church sees in his gift of bread and wine a prefiguring of her own offering in the Eucharist (CCC 1333). See [Melchizedek and a priest for ever](/topic/mass-in-scripture#melchizedek-and-a-priest-for-ever).",
        ],
      },
      {
        id: "the-covenant",
        title: "God's covenant with Abraham",
        paragraphs: [
          "Genesis 15 opens with Abram's complaint: he still has no child. God brings him outside and tells him to count the stars, if he can; so shall his descendants be. Then comes one of the most important verses in the Bible: “Abram believed God, and it was reputed to him unto justice” (Genesis 15:6, Douay-Rheims). That night God makes a covenant with Abram in an ancient form. Animals are cut in two, and a smoking fire pot and a flaming torch, signs of God's presence, pass between the pieces. Jeremiah 34:18–20 shows that people sealing such a covenant walked between the parts, as if to say, “may this happen to me if I break my word”. Many interpreters note that here God alone passes through: God binds himself.",
          "In Genesis 17 God renews the covenant, calls it “everlasting”, renames Abram “Abraham” (father of many nations) and Sarai “Sarah”, and gives circumcision as its sign. The Catechism counts circumcision among the signs of the covenant God gave his people (CCC 1150). For Jews it remains the sign of the covenant of Abraham to this day. God also promises to bless Ishmael and make him a great nation (Genesis 17:20).",
          "St. Paul and St. James both quote Genesis 15:6, to make different points. Paul stresses that Abraham was counted righteous by faith before he was circumcised, and so is father of all who believe (Romans 4; Galatians 3:6–9). James stresses that Abraham's faith was shown in what he did (James 2:21–23). How Catholics read the two together is explained in [What is the relationship between faith and works?](/topic/faith-and-works). The Catechism sees in the promise to Abraham's offspring the beginning of a blessing that will reach all nations through Christ and the Holy Spirit (CCC 706).",
        ],
      },
      {
        id: "hagar-and-ishmael",
        title: "Hagar and Ishmael",
        paragraphs: [
          "Hagar is an Egyptian slave in Sarai's household. When Sarai remains childless, she gives Hagar to Abram to bear a child for her (Genesis 16:1–3), a custom known from other ancient Near Eastern texts. Hagar conceives, the two women clash, Sarai treats her harshly, and Hagar runs away into the wilderness. There the angel of the Lord finds her by a spring, promises her many descendants and tells her to name her son Ishmael, “God hears” (Genesis 16:11). Hagar, a foreign slave woman, gives God a name: “Thou the God who hast seen me” (Genesis 16:13, Douay-Rheims).",
          "Years later, after Isaac's birth, Sarah demands that Hagar and Ishmael be sent away, and Abraham sends them into the desert with bread and a skin of water (Genesis 21:9–21). When the water runs out, Hagar sets the boy under a bush so that she does not have to watch him die. God hears the boy, shows Hagar a well, and promises again to make him a great nation. The story does not hide the injustice done to Hagar, and God's care for her and her son is one of its clearest themes.",
          "In Galatians 4:21–31 St. Paul uses Hagar and Sarah as an allegory, his own word, in an argument about the Law. It is not a verdict on Hagar or on Ishmael's descendants. Muslims honor Ishmael as a prophet and, with Abraham, as a builder of the House of God at Mecca (Qur'an 2:127). The Second Vatican Council speaks of Abraham, “with whom the faith of Islam takes pleasure in linking itself” (Nostra Aetate 3). See [How do Catholics understand Muslims and the Qur'an?](/topic/catholics-and-muslims).",
        ],
      },
      {
        id: "mamre-and-sodom",
        title: "The visitors at Mamre, and Abraham's prayer for Sodom",
        paragraphs: [
          "Three visitors come to Abraham's tent by the oaks of Mamre, and he hurries to welcome them with water, bread and a meal (Genesis 18). They bring the promise of Isaac. The Catechism sees this hospitality as foreshadowing “the annunciation of the true Son of the promise” (CCC 2571), and the Letter to the Hebrews recalls that some have entertained angels unawares (Hebrews 13:2).",
          "Then Abraham learns that God will judge Sodom, where his nephew Lot lives. He bargains with God: will God destroy the righteous with the wicked? What if there are fifty righteous people there, or forty-five, or ten (Genesis 18:22–33)? The Catechism calls this bold intercession a sign that Abraham's heart had become “attuned to his Lord's compassion for men” (CCC 2571). The story of Sodom's destruction that follows (Genesis 19) includes a crowd threatening to assault Lot's guests and Lot offering his daughters to them. The narrative does not present that offer as right. Later Scripture names Sodom's sins as “pride, fulness of bread, and abundance, and the idleness of her”, and its failure to help “the needy, and the poor” (Ezekiel 16:49, Douay-Rheims).",
        ],
      },
      {
        id: "binding-of-isaac",
        title: "Isaac, and the binding of Isaac",
        paragraphs: [
          "Isaac is the long-promised son. In Genesis 22 God tests Abraham: take your son, your only son, whom you love, and offer him on a mountain in the land of Moriah. Abraham sets out. Isaac carries the wood and asks where the lamb is. Abraham answers, “God will provide himself a victim for an holocaust” (Genesis 22:8, Douay-Rheims). At the last moment the angel of the Lord stops him: do not harm the boy. A ram caught in a thicket is offered instead, and Abraham names the place “The Lord seeth” (Genesis 22:14, Douay-Rheims), from the same Hebrew verb as Abraham's answer that God would provide. God renews his promise of blessing for all nations.",
          "In Abraham's world some peoples sacrificed children to their gods. Israel's Law and prophets condemned it outright (Leviticus 18:21; Deuteronomy 12:31; Jeremiah 7:31), and the story itself ends with God forbidding the sacrifice and providing a substitute. It is not an example to imitate. No one should ever harm a child, or anyone else, believing that God asks it. Later tradition placed Moriah at Jerusalem, where Solomon would build the Temple (2 Chronicles 3:1).",
          "In Jewish tradition the story is called the Akedah, “the binding”. The Talmud records that it is read on Rosh Hashanah, the New Year, to recall the merit of the binding of Isaac (Megillah 31a). The New Testament praises Abraham's faith here: he “considered that God was able to raise men even from the dead” (CCC 2572, quoting Hebrews 11:19; see also James 2:21). Christian tradition has seen more. St. Irenaeus wrote that Christians, sharing Abraham's faith, take up the cross as Isaac carried the wood (Against Heresies 4.5.4). The Catechism sees Abraham, the father of believers, conformed “to the likeness of the Father who will not spare his own Son” (CCC 2572; see Romans 8:32). These Christian readings come after the story; in Genesis it is first of all about Abraham's trust and God's provision.",
        ],
      },
      {
        id: "rebekah",
        title: "Rebekah",
        paragraphs: [
          "To find a wife for Isaac, Abraham sends his servant back to his kin in Mesopotamia. At a well, a young woman named Rebekah offers water to the stranger and to all his camels without being asked (Genesis 24). When her family asks whether she will go with this man to marry a husband she has never met, she answers for herself: “I will go” (Genesis 24:58, Douay-Rheims).",
          "Like Sarah, Rebekah cannot at first have children, and Isaac prays for her (Genesis 25:21). She conceives twins who struggle within her. When she asks God why, she is told that two nations are in her womb, and that the elder will serve the younger (Genesis 25:23). Years later, when the blind Isaac is ready to bless his elder son Esau, Rebekah helps her favorite, Jacob, deceive him and take the blessing (Genesis 27). The narrative does not excuse the deception. The family is torn apart, and Jacob has to flee for his life. St. Paul later cites the oracle to Rebekah in his argument that God's call does not depend on human merit (Romans 9:10–13).",
        ],
      },
      {
        id: "jacob-and-esau",
        title: "Jacob and Esau",
        paragraphs: [
          "Esau is a hunter, his father's favorite. Jacob is quieter, his mother's. When Esau comes home famished, Jacob gets him to trade his birthright, the eldest son's inheritance, for a bowl of stew (Genesis 25:29–34). Later Jacob takes Esau's blessing by disguising himself as his brother. Esau vows to kill him, and Jacob flees to his uncle Laban in Haran.",
          "Twenty years later Jacob returns, rich but afraid. He sends gifts ahead and prays for deliverance. But Esau runs to meet him, embraces him, falls on his neck and kisses him, and they weep (Genesis 33:4). The brothers part in peace. Genesis traces the people of Edom, Israel's neighbors and sometimes enemies, to Esau (Genesis 36).",
        ],
      },
      {
        id: "jacob-meets-god",
        title: "Jacob's encounters with God",
        paragraphs: [
          "On his flight, Jacob sleeps in the open with a stone for a pillow and dreams of a stairway between earth and heaven, with angels going up and down it. God stands beside him and renews the promise made to Abraham. Jacob wakes and says, “Indeed the Lord is in this place, and I knew it not” (Genesis 28:16, Douay-Rheims), and names the place Bethel, “house of God”. Jesus echoes this dream when he tells Nathanael that he will see angels ascending and descending on the Son of Man (John 1:51).",
          "On his way home, Jacob wrestles through the night with a mysterious man and will not let go until he is blessed. He is given a new name: “Thy name shall not be called Jacob, but Israel; for if thou hast been strong against God, how much more shalt thou prevail against men?” (Genesis 32:28, Douay-Rheims). He leaves limping, and names the place Peniel, because he has seen God face to face. The whole people will bear the name of this struggling, wounded, blessed man.",
        ],
      },
      {
        id: "leah-and-rachel",
        title: "Leah and Rachel",
        paragraphs: [
          "In Haran, Jacob falls in love with Laban's younger daughter, Rachel, and works seven years for her. On the wedding night Laban gives him the elder daughter, Leah, instead, and Jacob, who once deceived his own father, is deceived in turn. He works seven more years for Rachel (Genesis 29). Leah is unloved, and Genesis says that God saw it (Genesis 29:31). She names her sons in hope that her husband will love her, and finally, with her fourth son Judah, she simply praises God (Genesis 29:32–35).",
          "Rachel, like Sarah and Rebekah before her, cannot at first have children. Bilhah and Zilpah, the servant women of Rachel and Leah, are given to Jacob and bear four of his sons. Genesis names them, though it never records whether they had any say. At last Rachel bears Joseph. She dies giving birth to Benjamin and is buried on the way to Bethlehem (Genesis 35:16–20). The Gospel of Matthew recalls her, through the prophet Jeremiah, weeping for her children (Matthew 2:18; Jeremiah 31:15).",
        ],
      },
      {
        id: "the-sons-of-jacob",
        title: "The sons of Jacob",
        paragraphs: [
          "Jacob's twelve sons become the ancestors of the twelve tribes of Israel. Their stories are often grim. When Jacob's daughter Dinah is raped by Shechem, a local prince, her brothers Simeon and Levi trick the men of his city and kill them all (Genesis 34). Genesis gives Dinah no words of her own. It does not approve the massacre: at the end of his life Jacob condemns the two brothers' violence (Genesis 49:5–7).",
          "Judah, the fourth son, wrongs his widowed daughter-in-law Tamar by denying her the marriage that the custom of the time owed her. She disguises herself to claim her right, and when the truth comes out Judah admits, “She is juster than I” (Genesis 38:26, Douay-Rheims). Tamar is one of the four women named in Matthew's genealogy of Jesus (Matthew 1:3).",
        ],
      },
      {
        id: "joseph",
        title: "Joseph",
        paragraphs: [
          "Joseph, Rachel's son, is his father's favorite, given a special coat, and he dreams that his brothers will bow down to him. They hate him for it. They throw him into a pit and sell him to traders, who take him to Egypt as a slave (Genesis 37). In Egypt he serves an official named Potiphar, is falsely accused by Potiphar's wife, and is thrown into prison (Genesis 39). There he interprets dreams, and in time he interprets Pharaoh's: seven years of plenty, then seven of famine. Pharaoh puts him in charge of all Egypt (Genesis 41).",
          "When famine comes, Joseph's brothers come to Egypt to buy grain and bow before him without recognizing him. He tests them. The turning point comes when Judah, who once proposed selling Joseph, offers himself as a slave in place of their youngest brother, Benjamin (Genesis 44:18–34). Joseph can no longer hold back. He weeps, makes himself known, and forgives them. After their father's death, when they fear his revenge, he tells them that they meant evil against him, but God meant it for good, to save many lives (Genesis 50:20). See [Providence](/topic/problem-of-evil#providence).",
          "Genesis presents Joseph as wise and forgiving, but not without fault. The story also tells, without comment, how during the famine he acquired the Egyptians' land and livestock for Pharaoh and made the people Pharaoh's servants (Genesis 47:13–26). On what forgiveness asks and does not ask of people today, see [How do I forgive someone who hurt me?](/topic/forgiving-someone-who-hurt-you).",
        ],
      },
      {
        id: "israel-in-egypt",
        title: "The family of Israel in Egypt",
        paragraphs: [
          "Jacob, now called Israel, goes down to Egypt with his whole family, seventy people, and settles in the land of Goshen (Genesis 46). Before he dies he blesses his sons (Genesis 49). The blessing of Judah says that “the sceptre shall not be taken away from Juda” (Genesis 49:10, Douay-Rheims), a line later read, by Jews and Christians alike, as pointing to a king to come. Jacob is buried with Abraham and Isaac at Machpelah. Joseph dies in Egypt, asking that his bones be carried back to the promised land one day (Genesis 50:24–26).",
          "So Genesis ends with the promise still unfinished. The family has become numerous, but it lives in a foreign land and owns only a grave in Canaan. The next part of the story begins when a new king arises in Egypt “that knew not Joseph” (Exodus 1:8, Douay-Rheims).",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "What Scripture narrates: Genesis presents Abraham, Isaac and Jacob as the ancestors of Israel, and the New Testament speaks of them the same way (for example Matthew 22:32). The Church honors Abraham as “the father of all who believe” (CCC 146). The patriarchs, it teaches, are honored as saints in all the Church's liturgical traditions (CCC 61).",
            "What evidence outside the Bible shows: no ancient text outside the Bible names Abraham, Sarah, Isaac, Jacob or Joseph. The biblical scholar Ronald Hendel concludes that, as a result, we do not know whether Abraham existed. He also notes details that may preserve old memories, such as the family's homeland in upper Mesopotamia around Haran and the worship of God under the name El.",
            "How scholars have argued: in the twentieth century, scholars of the school of W. F. Albright pointed to clay tablets from Nuzi and Mari, second-millennium-BC sites in Mesopotamia, describing customs like those in Genesis. One example is a childless wife giving a servant woman to her husband to bear children. Later scholars, such as Thomas Thompson and John Van Seters, showed that many of those customs continued into the first millennium BC, so they cannot date the stories. Today scholars range from those who think the stories keep memories of real ancestors to those who think they were composed much later. These positions are set out in Christine Hayes's Yale lectures 5 and 6.",
            "What this means: the patriarchs cannot be dated, and these pages give them no dates. Archaeology has not proved or disproved particular events in their lives. The Church has not tied faith to any one historical reconstruction of them. What it teaches is that God called Abraham, made a covenant with him and his descendants, and kept his promises (CCC 59–61, 72).",
          ],
        },
      },
    ],
    people: [
      { name: "Abraham (Abram)", section: "the-call", line: "Called by God to leave his homeland; the father of Israel and “father of all who believe”. Trusting, and sometimes fearful." },
      { name: "Sarah (Sarai)", section: "abraham-and-sarah", line: "Abraham's wife, mother of Isaac, “a mother of nations”. She laughs at God's promise and then sees it kept." },
      { name: "Hagar", section: "hagar-and-ishmael", line: "An Egyptian slave woman, mother of Ishmael. Twice in the wilderness she meets the God who sees and hears." },
      { name: "Ishmael", section: "hagar-and-ishmael", line: "Abraham's elder son. God promises to make him a great nation; Muslims honor him as a prophet." },
      { name: "Lot", section: "mamre-and-sodom", line: "Abraham's nephew, rescued by him in war and from Sodom's destruction." },
      { name: "Melchizedek", section: "melchizedek", line: "King of Salem and priest of God Most High, who blesses Abram with bread and wine. A figure of Christ the priest in Christian tradition." },
      { name: "Isaac", section: "binding-of-isaac", line: "The son of the promise, bound on Mount Moriah and spared. A quieter patriarch, husband of Rebekah." },
      { name: "Rebekah", section: "rebekah", line: "She chooses to go and marry Isaac, receives an oracle about her twins, and helps Jacob take Esau's blessing." },
      { name: "Esau", section: "jacob-and-esau", line: "Jacob's elder twin. He loses his birthright and blessing, and still runs to embrace his brother." },
      { name: "Jacob (Israel)", section: "jacob-meets-god", line: "A schemer who meets God at Bethel, wrestles with him at Peniel and is renamed Israel." },
      { name: "Leah and Rachel", section: "leah-and-rachel", line: "Jacob's wives, sisters and rivals, mothers of most of the tribes of Israel." },
      { name: "Bilhah and Zilpah", section: "leah-and-rachel", line: "Servant women given to Jacob, mothers of four of his sons." },
      { name: "Dinah", section: "the-sons-of-jacob", line: "Jacob's daughter. Her rape and her brothers' revenge are among the darkest stories in Genesis." },
      { name: "Judah and Tamar", section: "the-sons-of-jacob", line: "Judah wrongs Tamar and admits she is more righteous than he; she appears in Jesus' genealogy." },
      { name: "Joseph", section: "joseph", line: "Sold into slavery by his brothers, raised to power in Egypt, and the one who forgives them." },
      { name: "Benjamin", section: "joseph", line: "Rachel's younger son, for whom Judah offers himself." },
    ],
    readings: [
      { passage: "Genesis 12:1–9", url: bible("genesis/12"), why: "The call of Abram and God's promises." },
      { passage: "Genesis 15", url: bible("genesis/15"), why: "Abram believes, and God makes a covenant with him." },
      { passage: "Genesis 16; 21:8–21", url: bible("genesis/16"), why: "Hagar and Ishmael: the God who sees and hears." },
      { passage: "Genesis 18:1–15", url: bible("genesis/18"), why: "The visitors at Mamre and Sarah's laughter." },
      { passage: "Genesis 22:1–19", url: bible("genesis/22"), why: "The binding of Isaac." },
      { passage: "Genesis 28:10–22; 32:22–32", url: bible("genesis/28"), why: "Jacob at Bethel and at Peniel." },
      { passage: "Genesis 45:1–15; 50:15–21", url: bible("genesis/45"), why: "Joseph makes himself known and forgives his brothers." },
    ],
    leads: {
      nt: [
        "The Gospel of Matthew opens by calling Jesus “the son of David, the son of Abraham” (Matthew 1:1, Douay-Rheims). In the Magnificat and the Benedictus, Mary and Zechariah praise God for remembering his promise to Abraham (Luke 1:55, 73).",
        "St. Paul calls Abraham the father of all who believe, Jews and Gentiles, and sees in the promise that all nations would be blessed through him the Gospel announced in advance (Romans 4; Galatians 3:8). St. James points to Abraham's faith shown in action (James 2:21–23).",
        "Hebrews 11:8–22 tells the faith of Abraham, Sarah, Isaac, Jacob and Joseph, who died without receiving what was promised. In his speech in Acts 7, St. Stephen retells the patriarchs' story. Hebrews 5–7 reads Melchizedek and Psalm 110 of Christ.",
        "Jesus says Abraham rejoiced to see his day (John 8:56), and that God is “the God of Abraham and the God of Isaac and the God of Jacob”, the God of the living (Matthew 22:32, Douay-Rheims).",
      ],
      tradition: [
        "The binding of Isaac as a figure of the Cross: Isaac carrying the wood as Christ carried his cross (St. Irenaeus, Against Heresies 4.5.4), and Abraham as an image of the Father who gave his Son (CCC 2572).",
        "Melchizedek's bread and wine as a prefiguring of the Church's offering in the Eucharist (CCC 1333), and Melchizedek himself as a figure of Christ the priest (CCC 1544).",
        "The hospitality at Mamre as foreshadowing the Annunciation (CCC 2571).",
      ],
      jewish: [
        "Abraham is “Abraham our father” (Avraham avinu). The Mishnah teaches that he was tested with ten trials and withstood them all, to show his love (Pirkei Avot 5:3).",
        "The binding of Isaac, the Akedah, is read on Rosh Hashanah to recall its merit (Talmud, Megillah 31a).",
        "Circumcision remains, for Jews, the sign of the covenant of Abraham.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/who-is-god#abraham", label: "Abraham: God who calls and keeps his word" },
        { href: "/topic/faith-and-works", label: "What is the relationship between faith and works?" },
        { href: "/topic/mass-in-scripture#melchizedek-and-a-priest-for-ever", label: "Melchizedek and the Mass" },
        { href: "/topic/problem-of-evil#providence", label: "Providence and suffering" },
        { href: "/topic/salvation-history#covenants", label: "The covenants, in brief" },
        { href: "/topic/catholics-and-muslims", label: "Catholics and Muslims" },
      ],
      lessons: ["covenant-and-law", "christian-and-jewish-readings", "typology"],
      resources: ["yale-rlst145-lecture-6", "bibleodyssey-hendel-abraham", "irenaeus-against-heresies-4-5", "sefaria-genesis-rabbah-38-13", "sefaria-pirkei-avot-5-3", "sefaria-megillah-31a", "pbc-jewish-people-2001", "ascension-bible-in-a-year"],
    },
  },
  {
    status: "published",
    number: 3,
    slug: "passover-and-the-exodus",
    title: "Passover and the Exodus",
    short: "God frees Israel from slavery in Egypt, and the Passover is born.",
    told: "Exodus 1–18",
    when: "No secure dates. Exodus does not name its pharaoh, the date of the Exodus is disputed, and no date is a matter of Catholic faith. See “What history can say” below.",
    description: "Exodus 1–18: Israel enslaved in Egypt; the midwives Shiphrah and Puah; Moses, the burning bush and the name of God; the plagues; the Passover; the crossing of the sea and Miriam's song; manna and water in the wilderness.",
    contentNote: "This era includes slavery and forced labor, a king's order to kill newborn boys, the plagues, the death of Egypt's firstborn and the drowning of an army. They are told here in their setting, with how Jews and Christians have read them. Scripture's account of them is not approval of violence, and nothing in it is a model for harming anyone.",
    intro: [
      "The Book of Exodus takes its name from the Greek word for “going out”. Its first eighteen chapters tell how the descendants of Jacob, grown into a people in Egypt, are enslaved; how God hears their cry and calls Moses; and how he brings them out, through the sea, into the wilderness. Israel's Scriptures return to this memory more than to any other: God is the one who set his people free.",
      "At the center of the story is one night, the Passover. Israel was told to keep it as a memorial in every generation, and Jews keep it still. Jesus died and rose at Passover, and the Church calls his death and Resurrection the Paschal mystery, from Pascha, the Greek form of the Hebrew pesach. This era tells first what the Passover meant for Israel, and then how the New Testament reads it.",
    ],
    sections: [
      {
        id: "a-new-king",
        title: "A new king, and forced labor",
        paragraphs: [
          "Exodus begins where Genesis ends. Jacob's descendants have multiplied in Egypt, and a new king who does not know Joseph sees them as a threat (Exodus 1:7–10). He sets taskmasters over them and makes them build the store cities of Pithom and Raamses, embittering their lives with hard labor in mortar and brick and in the fields (Exodus 1:11–14). When that does not reduce their numbers, he orders the midwives to kill newborn Hebrew boys, and finally commands all his people to throw every newborn Hebrew boy into the Nile (Exodus 1:15–22).",
          "Exodus calls this oppression, and the whole book takes the side of the oppressed. The memory shaped Israel's own laws: “Thou shalt not molest a stranger, nor afflict him: for yourselves also were strangers in the land of Egypt” (Exodus 22:21, Douay-Rheims).",
        ],
      },
      {
        id: "shiphrah-and-puah",
        title: "Shiphrah and Puah",
        paragraphs: [
          "The first people in Exodus to resist Pharaoh are two women. Shiphrah and Puah, the midwives, fear God and do not do what the king commands. When he summons them, they tell him that the Hebrew women give birth before a midwife can arrive (Exodus 1:17–19). God deals well with them and gives them families of their own (Exodus 1:20–21).",
          "Exodus gives the names of these two midwives, while the most powerful man in the story, the king of Egypt, is never named. The Hebrew can mean either “Hebrew midwives” or “midwives to the Hebrews”, so whether they were Israelites or Egyptians is uncertain, and interpreters have read it both ways. The Talmud records the view that they were Jochebed and Miriam, the mother and sister of Moses (Sotah 11b).",
        ],
      },
      {
        id: "the-birth-of-moses",
        title: "The birth of Moses",
        paragraphs: [
          "A woman of the tribe of Levi bears a son and hides him for three months. When she can hide him no longer, she makes a basket of papyrus, seals it with pitch, and sets it among the reeds at the edge of the Nile, and the child's sister keeps watch from a distance (Exodus 2:1–4). The Hebrew word for the basket, tevah, is used elsewhere in the Bible only for Noah's ark.",
          "Pharaoh's daughter comes down to bathe, sees the basket, hears the baby cry, and has pity on him, knowing he is one of the Hebrews' children. The sister offers to find a Hebrew woman to nurse him and brings the child's own mother, whom the princess pays to nurse her son (Exodus 2:5–9). When the boy is older, Pharaoh's daughter adopts him and names him Moses. Later chapters name his mother Jochebed (Exodus 6:20), and his sister is usually identified with Miriam. The rescue of Moses depends on five women, among them a king's daughter who defies her father's decree.",
          "Exodus explains the name from a Hebrew verb meaning “to draw out” (Exodus 2:10). Scholars note that it also resembles an Egyptian word meaning “born of”, found in royal names such as Thutmose and Ramesses.",
        ],
      },
      {
        id: "moses-in-midian",
        title: "Moses flees to Midian",
        paragraphs: [
          "When Moses has grown up, he goes out to his own people and sees their forced labor. He sees an Egyptian beating a Hebrew, kills the Egyptian, and hides the body in the sand. The next day, when he tries to stop two Hebrews fighting, one of them asks who made him a prince and a judge over them. The killing is known. Pharaoh seeks to kill Moses, and he flees to the land of Midian (Exodus 2:11–15). Exodus does not praise the killing, and it says nothing of Moses' motives beyond what it reports.",
          "In Midian he defends the seven daughters of a priest, Reuel, also called Jethro, from shepherds who drive them away from a well. He settles with the family and marries one of the daughters, Zipporah. They have a son, Gershom, and Moses explains the name: “I have been a stranger in a foreign country” (Exodus 2:22, Douay-Rheims). Meanwhile the Israelites groan under their slavery and cry out, and their cry rises to God. God hears, remembers his covenant with Abraham, Isaac and Jacob, and takes notice of them (Exodus 2:23–25).",
        ],
      },
      {
        id: "the-burning-bush",
        title: "The burning bush and the name of God",
        paragraphs: [
          "While tending Jethro's flock at Horeb, “the mountain of God” (Exodus 3:1), Moses sees a bush that is burning but not burnt up. When he turns aside to look, God calls him by name and tells him to remove his sandals, “for the place, whereon thou standest, is holy ground” (Exodus 3:5, Douay-Rheims). God says he has seen the misery of his people, heard their cry and come down to deliver them, and he sends Moses to Pharaoh (Exodus 3:7–10). The Catechism calls the scene “one of the primordial images of prayer in the spiritual tradition of Jews and Christians alike” (CCC 2575).",
          "Moses asks what he should answer if the people ask for God's name. God says, “I AM WHO AM”, and tells him to say, “HE WHO IS, hath sent me to you” (Exodus 3:14, Douay-Rheims). Then he gives the name written with the four Hebrew letters YHWH: “this is my name for ever” (Exodus 3:15, Douay-Rheims). By revealing his name, the Catechism says, God shows himself as the one who is always there, present to his people in order to save them (CCC 207). Out of reverence for God's holiness, Jews do not pronounce the name, and in reading Scripture say instead Adonai, “Lord” (CCC 209). These pages follow the same practice and write “the LORD”. On what the name means, see [The name God gave](/topic/who-is-god#the-name-god-gave).",
        ],
      },
      {
        id: "moses-objects",
        title: "Moses objects, and Aaron is sent",
        paragraphs: [
          "Moses does not want to go. Who is he to go to Pharaoh? What if the people do not believe him? He is slow of speech. At last he asks God to send someone else (Exodus 3:11; 4:1, 10, 13). God answers each objection. He promises to be with Moses, gives him signs to perform, promises to be with his mouth, and, when Moses still resists, sends his brother Aaron to speak for him (Exodus 4:14–16). The Catechism observes that only after long debate does Moses bring his will into line with God's, and that in this dialogue he learns to pray (CCC 2575). Scripture does not make its greatest leader a willing hero.",
          "On the way back to Egypt comes one of the most obscure passages in the Bible. The LORD meets Moses, or perhaps his son, and seeks to kill him, and Zipporah circumcises her son and touches his feet with the foreskin, and the LORD lets him go (Exodus 4:24–26). The Hebrew does not make clear who is in danger, or why, and no explanation has won general agreement. What the passage does make clear is that Zipporah's quick action saves the day.",
        ],
      },
      {
        id: "moses-and-pharaoh",
        title: "Moses and Pharaoh",
        paragraphs: [
          "Moses and Aaron go to Pharaoh with God's demand: “Let my people go, that they may sacrifice to me in the desert” (Exodus 5:1, Douay-Rheims). The freedom they ask for is freedom to worship. Pharaoh answers that he does not know the LORD, and makes the labor harder: the slaves must now gather their own straw and still make the same number of bricks (Exodus 5:2–19). The Israelites' foremen blame Moses, and Moses complains to God (Exodus 5:20–23).",
          "God renews his promise in words that sum up the whole book: he will bring Israel out of slavery and redeem them, “And I will take you to myself for my people, I will be your God” (Exodus 6:6–7, Douay-Rheims). The people, broken by their labor, cannot listen (Exodus 6:9).",
        ],
      },
      {
        id: "the-plagues",
        title: "The plagues",
        paragraphs: [
          "Then comes a series of signs and blows against Egypt: the Nile turned to blood, frogs, gnats, flies, the death of livestock, boils, hail, locusts and darkness (Exodus 7–10). Exodus presents them as the LORD's judgment on Egypt and its gods (Exodus 12:12), and as a contest with a king who repeatedly promises to let Israel go and then refuses. Its interest is in what they reveal: “the Egyptians shall know that I am the Lord” (Exodus 7:5, Douay-Rheims).",
          "Israel remembered the plagues in more than one way. Psalms 78 and 105 list them in a different number and order. Attempts to explain them as a chain of natural events are speculative and find no support in Egyptian records, and these pages do not adopt any of them.",
        ],
        note: {
          title: "The hardening of Pharaoh's heart",
          paragraphs: [
            "What the text says: Exodus says that Pharaoh hardened his own heart (Exodus 8:15, 32), that God hardened it (Exodus 4:21; 9:12; 10:20), and sometimes simply that his heart was hardened (Exodus 7:13). It does not separate the two. St. Paul cites Pharaoh in his argument about God's freedom to show mercy (Romans 9:17–18).",
            "How it has been read: Origen, writing in the third century, rejected the idea that God made Pharaoh sin. He compared God to the sun, whose one warmth melts wax and hardens mud: the same patience and the same signs soften one heart and harden another that resists (On First Principles 3.1.10–11).",
            "What the Church teaches: “God is in no way, directly or indirectly, the cause of moral evil.” He permits it, respecting the freedom of his creatures, and knows how to draw good from it (CCC 311). The hardening of Pharaoh's heart is not taught as God forcing a person to sin.",
          ],
        },
      },
      {
        id: "the-passover",
        title: "The Passover",
        paragraphs: [
          "Before the last plague, God gives Moses and Aaron instructions for a night that will begin Israel's year (Exodus 12:1–2). Each household is to choose a year-old lamb without blemish, sharing with neighbors if the household is too small. At twilight the lamb is slaughtered, and some of its blood is put on the doorposts and lintel of the house. The family eats it roasted, with unleavened bread and bitter herbs, in haste, dressed for a journey. When the LORD strikes the firstborn of Egypt, he will see the blood and pass over the house (Exodus 12:3–13).",
          "The night is to be remembered: “this day shall be for a memorial to you; and you shall keep it a feast to the Lord in your generations” (Exodus 12:14, Douay-Rheims). Seven days of unleavened bread are joined to it (Exodus 12:15–20; 13:3–10). When children ask, “What is the meaning of this service?”, parents are to answer that it is the LORD's Passover, when he passed over the houses of Israel and spared them (Exodus 12:26–27, Douay-Rheims). Exodus adds that a “mixed multitude” went out with Israel, and that a foreigner who joined the people could keep the Passover too (Exodus 12:38, 48, Douay-Rheims). The meaning of the Hebrew name, pesach, is debated: it may mean “to pass over”, or “to protect”.",
          "The New Testament reads Jesus' death in the light of this night; that reading is explained in [Passover and the Lamb](/topic/why-did-jesus-die#passover-and-the-lamb) and [The Passover](/topic/mass-in-scripture#the-passover).",
        ],
        note: {
          title: "Passover then and now",
          paragraphs: [
            "In the Torah: the instructions are not all alike. Exodus 12 describes a meal in each household. Deuteronomy directs that the Passover be sacrificed at the place God will choose (Deuteronomy 16:1–8), and other passages set it within the calendar of feasts, joined to the feast of Unleavened Bread (Leviticus 23:5–8; Numbers 28:16–25). Many scholars think older spring festivals of shepherds and farmers were joined to the memory of the Exodus. The Bible records great Passovers under Joshua, Hezekiah and Josiah (Joshua 5:10–12; 2 Chronicles 30; 2 Kings 23:21–23).",
            "In Jesus' time: while the Temple in Jerusalem stood, the lambs were slaughtered there and eaten by families and groups in the city. The Gospels show Jesus going up to Jerusalem for the feast (Luke 2:41; John 2:13), and he died at Passover. The Catechism teaches that Jesus celebrated the Last Supper “in the course of the Passover meal” (CCC 1340). On the Gospels' different timings, see [The Last Supper and the Passover](/topic/mass-in-scripture#the-last-supper-and-the-passover).",
            "After the Temple: after the Romans destroyed the Temple in A.D. 70, no lambs could be sacrificed. The Mishnah, compiled about A.D. 200, sets out the order of the Passover night, the questions a child asks, and the teaching that in every generation each person must see himself as if he had personally come out of Egypt (Mishnah Pesachim 10:4–5). The Seder that Jews keep today grew from this, and its text, the Haggadah, developed over the following centuries. The Last Supper was a Passover meal, but it was not the later Seder, and the Haggadah should not be read back into the Gospels.",
            "Today: Passover remains one of the great feasts of the Jewish people, kept in homes with the Seder. Christians believe that Jesus “gave the Jewish Passover its definitive meaning” (CCC 1340). That is a Christian confession of faith, and it does not make the Jewish celebration a dead letter: the Church teaches that the Old Covenant has never been revoked (CCC 121), and that the Exodus does not lose its own value in God's plan (CCC 130).",
          ],
        },
      },
      {
        id: "the-firstborn",
        title: "The death of the firstborn, and the going out",
        paragraphs: [
          "At midnight the LORD strikes down the firstborn in the land of Egypt, from the firstborn of Pharaoh on his throne to the firstborn of the captive in the dungeon, and the firstborn of the livestock, and a great cry goes up in Egypt (Exodus 12:29–30). Pharaoh summons Moses and Aaron in the night and tells them to go. The Israelites leave in haste, carrying their unleavened dough, and the Egyptians give them silver, gold and clothing (Exodus 12:31–36). God commands that every firstborn son in Israel be dedicated to him and redeemed, in memory of this night (Exodus 13:11–16).",
          "This is one of the hardest passages in Scripture. It tells of the deaths of children who had done no wrong, and it does not soften them. Exodus presents them as God's judgment on a king who had ordered Israel's sons drowned, and who had been warned that Israel was God's own “firstborn” (Exodus 4:22–23, Douay-Rheims). Readers, Jewish and Christian, have long struggled with it. The Church does not ask anyone to explain these deaths away. It asks that such passages be read in their historical setting and in the light of Christ (Verbum Domini 42).",
          "Jewish tradition did not read the story with triumph. In a teaching recorded in the Talmud, the angels wish to sing as the Egyptians drown in the sea, and God rebukes them: the Egyptians too are the work of his hands (Megillah 10b).",
        ],
      },
      {
        id: "the-sea",
        title: "The crossing of the Red Sea",
        paragraphs: [
          "God does not lead the people by the short road along the coast but round by the wilderness toward the sea, going before them in a pillar of cloud by day and a pillar of fire by night (Exodus 13:17–22). Moses takes the bones of Joseph with them, as Joseph had asked (Exodus 13:19). Then Pharaoh changes his mind and pursues them with his chariots. Trapped between the army and the sea, the people cry out against Moses, and he answers: “Fear not: stand, and see the great wonders of the Lord” (Exodus 14:13, Douay-Rheims).",
          "Moses stretches out his hand over the sea, the LORD drives it back with a strong east wind all night, and the Israelites go through on dry ground, with the water a wall on either side. When the Egyptians follow, the waters return and cover them (Exodus 14:21–28). “And the Lord delivered Israel in that day out of the hands of the Egyptians” (Exodus 14:30, Douay-Rheims).",
          "The Hebrew name of the sea, yam suph, probably means “Sea of Reeds”. The ancient Greek translation called it the Red Sea, and so does much of Christian tradition. Where the crossing took place is unknown, and the many proposed sites are guesses.",
        ],
      },
      {
        id: "the-song-of-the-sea",
        title: "The song of Moses and Miriam",
        paragraphs: [
          "Moses and the Israelites sing a hymn of praise: “The Lord is my strength and my praise, and he is become salvation to me” (Exodus 15:2, Douay-Rheims). Many scholars think this poem, or its opening verses, is one of the oldest passages in the Bible, and the oldest account of the crossing. Then Miriam, called “the prophetess”, takes a tambourine and leads all the women in dancing, and she sings to them: “Let us sing to the Lord, for he is gloriously magnified, the horse and his rider he hath thrown into the sea” (Exodus 15:20–21, Douay-Rheims).",
          "Miriam is the first woman the Bible calls a prophet. Centuries later the prophet Micah names her alongside Moses and Aaron as the leaders God sent before his people (Micah 6:4). The synagogue reads the crossing of the sea and the song on the last day of Passover (Megillah 31a), and the Church reads the crossing every year at the Easter Vigil, answering it with the song itself; see [The readings](/topic/easter-vigil#the-readings).",
        ],
      },
      {
        id: "manna-and-water",
        title: "Bread from heaven and water from the rock",
        paragraphs: [
          "Three days into the wilderness, the water at Marah is bitter, and God shows Moses how to make it sweet (Exodus 15:22–25). Then the people grumble for food, remembering the pots of meat in Egypt. God sends quail in the evening, and in the morning a fine, flaky substance lies on the ground. Exodus connects its name, manna, with the people's question when they first see it: “What is this?” Moses tells them, “This is the bread which the Lord hath given you to eat” (Exodus 16:15, Douay-Rheims).",
          "Each family is to gather only what it needs for the day, a double portion before the Sabbath, and none on the Sabbath itself; manna kept overnight goes bad (Exodus 16:16–30). The manna teaches daily trust. Deuteronomy says it was given so that Israel would learn that “not in bread alone doth man live, but in every word that proceedeth from the mouth of God” (Deuteronomy 8:3, Douay-Rheims), and Psalm 78 calls it “the bread of heaven” and “the bread of angels” (Psalm 78:24–25; Psalm 77:24–25 in the Douay-Rheims). At Rephidim, when there is no water, the people quarrel with Moses and put the LORD to the test, and God tells Moses to strike the rock at Horeb, and water flows (Exodus 17:1–7).",
          "How the New Testament reads the manna is explained in [The manna](/topic/mass-in-scripture#the-manna) and [John 6 in context](/topic/real-presence#john-6-in-context).",
        ],
      },
      {
        id: "amalek-and-jethro",
        title: "Amalek, Jethro, and the road to Sinai",
        paragraphs: [
          "At Rephidim the Amalekites attack. Joshua, mentioned here for the first time, leads Israel's fighters, while Moses stands on a hilltop with the staff of God. While he holds up his hands Israel prevails, and when he lets them fall Amalek prevails, so Aaron and Hur hold up his arms until sunset (Exodus 17:8–13). Battles like this belong to an ancient world. They are not a pattern for violence today, and the later commands concerning Amalek belong to a later era of the story.",
          "Jethro, Moses' father-in-law, comes to meet him in the wilderness, bringing Zipporah, whom Moses had sent back, and her two sons (Exodus 18:1–6). Jethro, a priest of Midian, hears all that the LORD has done for Israel, rejoices, blesses the LORD and offers sacrifices, and eats a meal with Aaron and the elders before God (Exodus 18:9–12). The next day he watches Moses judging the people from morning to evening and tells him that he will wear himself out. He advises him to appoint capable, trustworthy men who hate bribes to judge the smaller cases, and Moses does what he says (Exodus 18:13–26). Israel's system of justice is credited to the advice of a foreign priest.",
          "In the third month after leaving Egypt, the Israelites reach the wilderness of Sinai and camp before the mountain (Exodus 19:1–2). The story continues in [Sinai: Covenant, Law and Worship](/learn/salvation-history/sinai#at-the-mountain).",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "What Scripture narrates: Israel's Scriptures remember the Exodus again and again, in law, psalm and prophecy, as the founding act of God for his people (for example Deuteronomy 26:5–9; Psalm 105; Hosea 11:1; Amos 2:10). The Church teaches that God “formed Israel as his people by freeing them from slavery in Egypt” (CCC 62), and celebrates the Exodus and the Passover in her liturgy (CCC 1093).",
            "When it was written: the setting of the story and the time when Exodus took its final form are far apart. Most scholars think the book was put together from older traditions over a long period, and they debate the stages. The setting and the time of writing are kept apart here.",
            "Evidence for the setting: Egyptian sources show people from Canaan living in the eastern Nile Delta at various times, and Semitic laborers on royal building projects in the thirteenth century BC. The Raamses of Exodus 1:11 is probably Pi-Ramesses, the Delta capital that Ramesses II built in that century. The name Moses has an Egyptian form. Details like these show that the story fits an Egyptian setting. They do not establish particular events.",
            "Evidence for Israel: the earliest mention of Israel outside the Bible is a victory inscription of Pharaoh Merneptah from the late thirteenth century BC. It names Israel as a people in Canaan. It shows that a people called Israel was there by then, and says nothing about how it came to be there.",
            "What is not known: Egyptian records do not mention the Exodus, the plagues or Moses, and no trace of the wilderness journey has been found. Exodus does not name its pharaoh. Some date the Exodus to the fifteenth century BC, counting back from 1 Kings 6:1, which places it 480 years before Solomon built the Temple. Others prefer the thirteenth century BC, because of the city of Raamses. Many scholars read the 480 years as a symbolic figure, twelve generations of forty years. Some think a smaller group escaped from Egypt and its story became the story of all Israel, and some doubt any historical core. The silence of Egyptian records does not show that nothing happened, and the evidence for the setting does not show that it did. Christine Hayes's Yale lectures 7 and 8 set out these positions.",
            "What this means: the Church does not require belief in any date for the Exodus or in any reconstruction of how it happened. It teaches that God freed his people from slavery and made a covenant with them (CCC 62), and that Scripture, in its many kinds of writing, teaches faithfully and without error the truth God wished to make known for our salvation (Dei Verbum 11–12).",
          ],
        },
      },
    ],
    people: [
      { name: "Shiphrah and Puah", section: "shiphrah-and-puah", line: "The midwives who fear God and refuse Pharaoh's order to kill the Hebrew boys. Named, while the king is not." },
      { name: "Jochebed", section: "the-birth-of-moses", line: "The mother of Moses, Aaron and Miriam, who hides her son and sets him on the Nile." },
      { name: "Pharaoh's daughter", section: "the-birth-of-moses", line: "An Egyptian princess who defies her father's decree, rescues the child and names him Moses." },
      { name: "Moses", section: "the-burning-bush", line: "Raised in Pharaoh's court, a fugitive in Midian, called at the burning bush to lead his people out. Reluctant, and chosen anyway." },
      { name: "Miriam", section: "the-song-of-the-sea", line: "Moses' sister, the first woman the Bible calls a prophet, who leads the women's song at the sea." },
      { name: "Aaron", section: "moses-objects", line: "Moses' elder brother, sent to speak for him before the people and before Pharaoh." },
      { name: "Zipporah", section: "moses-in-midian", line: "Moses' Midianite wife, daughter of Jethro, whose quick action saves him on the road to Egypt." },
      { name: "Jethro (Reuel)", section: "amalek-and-jethro", line: "Priest of Midian and Moses' father-in-law, who blesses the LORD and advises Moses how to judge the people." },
      { name: "Pharaoh", section: "moses-and-pharaoh", line: "The unnamed king of Egypt who enslaves Israel and refuses to let it go. Historians cannot identify him with certainty." },
      { name: "Joshua", section: "amalek-and-jethro", line: "Leader of Israel's fighters against Amalek, later Moses' assistant and successor." },
    ],
    readings: [
      { passage: "Exodus 1:8–2:10", url: bible("exodus/1"), why: "Oppression, the midwives, and the rescue of the infant Moses." },
      { passage: "Exodus 3:1–15", url: bible("exodus/3"), why: "The burning bush and the name of God." },
      { passage: "Exodus 12:1–28", url: bible("exodus/12"), why: "The first Passover and the command to remember it." },
      { passage: "Exodus 14:10–31", url: bible("exodus/14"), why: "The crossing of the sea." },
      { passage: "Exodus 15:1–21", url: bible("exodus/15"), why: "The song of Moses and Miriam." },
      { passage: "Exodus 16", url: bible("exodus/16"), why: "Manna in the wilderness." },
      { passage: "Psalm 105:23–45", url: bible("psalms/105"), why: "Israel praises God for the Exodus, retelling the plagues in its own order." },
      { passage: "Wisdom 10:15–21", url: bible("wisdom/10"), why: "A much later reflection, written in Greek, that retells the Exodus as the work of God's Wisdom." },
      { passage: "1 Corinthians 10:1–13", url: bible("1corinthians/10"), why: "A New Testament reading: St. Paul on the cloud, the sea, the manna and the rock." },
    ],
    leads: {
      nt: [
        "Jesus dies at Passover. Matthew, Mark and Luke present the Last Supper as a Passover meal. John places the Crucifixion on the day of preparation for the Passover, and John the Baptist calls Jesus “the Lamb of God”, the one “who taketh away the sin of the world” (John 1:29, Douay-Rheims).",
        "St. Paul writes, “For Christ our pasch is sacrificed” (1 Corinthians 5:7, Douay-Rheims), and reads the cloud, the sea, the manna and the water from the rock as examples for Christians, with a warning not to presume on God's gifts (1 Corinthians 10:1–13).",
        "At the Transfiguration, Moses and Elijah speak with Jesus of his “decease” which he was about to accomplish at Jerusalem (Luke 9:31, Douay-Rheims). The Greek word is exodos: his death and Resurrection are his exodus.",
        "Matthew applies Hosea's words about Israel, “called my son out of Egypt” (Hosea 11:1, Douay-Rheims), to the child Jesus (Matthew 2:15), and many readers hear the story of Moses' birth behind Herod's massacre of the children of Bethlehem (Matthew 2:16–18).",
        "In John 6, near the Passover, Jesus feeds a crowd in the wilderness, recalls the manna and calls himself the bread of life (John 6:4, 31–35). Hebrews 11:23–29 praises the faith of Moses and his parents, and in Revelation the redeemed sing “the canticle of Moses, the servant of God, and the canticle of the Lamb” (Revelation 15:3, Douay-Rheims).",
      ],
      tradition: [
        "Christ's death and Resurrection as his Passover: the liturgy retains the Exodus and the Passover and gives them new meaning in Christ (CCC 1093, 1151), and the Eucharist is the memorial of Christ's Passover (CCC 1363).",
        "The crossing of the sea as a figure of Baptism (CCC 1094, 1221), a reading that begins in 1 Corinthians 10:2.",
        "The manna as a figure of the Eucharist, “the true bread from heaven”, and the water from the rock as a figure of the spiritual gifts of Christ (CCC 1094).",
        "Moses' raised arms during the battle with Amalek as a figure of the Cross (St. Justin Martyr, Dialogue with Trypho 90).",
        "The burning bush as an image of prayer for Jews and Christians alike, and Moses as a model of the one who learns to pray (CCC 2575).",
      ],
      jewish: [
        "At the Passover Seder Jews retell the Exodus as their own story, following the Mishnah's teaching that in every generation each person should see himself as if he had personally come out of Egypt (Mishnah Pesachim 10:5).",
        "The Exodus is remembered in prayer every day, morning and evening (Mishnah Berakhot 1:5), and the third paragraph of the Shema ends with the words of Numbers 15:41: “I am the Lord your God, who brought you out of the land of Egypt” (Numbers 15:41, Douay-Rheims).",
        "Rabbinic tradition gives the women of the Exodus a central place. The Talmud identifies the midwives with Jochebed and Miriam (Sotah 11b), and says that the well that gave Israel water in the wilderness was given in Miriam's merit (Taanit 9a).",
        "In a Talmudic teaching God rebukes the angels who wished to sing as the Egyptians drowned, for they too were the work of his hands (Megillah 10b).",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/who-is-god#the-name-god-gave", label: "The name God gave" },
        { href: "/topic/why-did-jesus-die#passover-and-the-lamb", label: "Passover and the Lamb" },
        { href: "/topic/mass-in-scripture#the-passover", label: "The Passover and the Mass" },
        { href: "/topic/mass-in-scripture#the-manna", label: "The manna" },
        { href: "/topic/real-presence#the-jewish-roots", label: "The Jewish roots of the Eucharist" },
        { href: "/topic/salvation-history#israels-worship-remembers", label: "Israel's worship remembers" },
        { href: "/topic/easter-vigil#the-readings", label: "The Easter Vigil readings" },
      ],
      lessons: ["typology", "christian-and-jewish-readings", "eucharistic-sacrifice"],
      resources: ["yale-rlst145-lecture-7", "st-yale-ot-8", "bibleodyssey-kaltner-egypt", "bibleodyssey-meyers-passover", "bibleodyssey-huddlestun-plagues", "bibleodyssey-tervanotko-miriam", "origen-first-principles-3-1", "justin-dialogue-trypho-100", "sefaria-pesachim-10", "sefaria-sotah-11b", "sefaria-megillah-10b", "video-barron-who-is-god", "video-pitre-passover-last-supper", "pbc-jewish-people-2001"],
    },
  },
  {
    status: "published",
    number: 4,
    slug: "sinai",
    title: "Sinai: Covenant, Law and Worship",
    short: "The covenant at Mount Sinai, the Law, the Tabernacle, and Israel's priesthood and sacrifice.",
    told: "Exodus 19–40; Leviticus; Numbers; Deuteronomy",
    when: "No secure dates. This era follows the Exodus, whose date is disputed. Scripture counts forty years in the wilderness (Numbers 14:33–34; Deuteronomy 8:2). See “What history can say” below.",
    description: "Exodus 19–40, Leviticus, Numbers and Deuteronomy: the covenant at Sinai and the Ten Commandments, the golden calf, the Tabernacle and the priesthood, sacrifice and the Day of Atonement, the wilderness years, the Shema, and the death of Moses.",
    contentNote: "This era includes laws that permitted slavery and prescribed the death penalty, the killing of those who worshipped the golden calf, deaths and plagues in the wilderness, and war. They are set out here in their ancient setting, with what the Church teaches today. Describing an ancient law or a story of judgment is not endorsing it, and nothing in it is a model for harming anyone.",
    intro: [
      "Three months after leaving Egypt, Israel camps at the foot of Mount Sinai. There God makes a covenant with the whole people, gives the Ten Commandments and the Law, and teaches them how to worship him and how to live as a holy people. Everything from Exodus 19 to the end of Deuteronomy is set at Sinai or on the long journey that follows, and the Torah, the five books of Moses, ends with Moses' death within sight of the promised land.",
      "These books are full of laws, many of them unfamiliar today, and this era does not try to cover them all. It tells the story, picks out what matters most for understanding the covenant, and keeps three things apart: what the laws meant in their own world, what the New Testament says about them, and what the Church teaches now. The Law begins with a gift, not a demand. God first sets his people free, and only then asks for their love and obedience.",
    ],
    sections: [
      {
        id: "at-the-mountain",
        title: "At the mountain",
        paragraphs: [
          "At Sinai, God sends Moses to the people with an offer. He reminds them how he carried them “upon the wings of eagles” and brought them to himself (Exodus 19:4, Douay-Rheims). If they obey his voice and keep his covenant, they will be his own treasure among all peoples, “a priestly kingdom, and a holy nation” (Exodus 19:6, Douay-Rheims). The people answer together, “All that the Lord hath spoken, we will do” (Exodus 19:8, Douay-Rheims). The order matters. God rescues first, and then invites. The Catechism says that the first of the commandments recalls that “God loved his people first” (CCC 2061).",
          "The people prepare for three days. Then come thunder and lightning, a thick cloud on the mountain, fire and smoke, and a trumpet blast growing louder, and the people tremble (Exodus 19:16–19). No one knows where Mount Sinai was. Deuteronomy calls it Horeb, and scholars are not even sure that it lay in what is now the Sinai peninsula. For the Bible, what happened at the mountain matters more than its place on a map.",
        ],
      },
      {
        id: "the-ten-commandments",
        title: "The Ten Commandments",
        paragraphs: [
          "God speaks the Ten Commandments to the whole people (Exodus 20:1–17), and Deuteronomy gives them again (Deuteronomy 5:6–21). They open with who God is and what he has done: “I am the Lord thy God, who brought thee out of the land of Egypt, out of the house of bondage” (Exodus 20:2, Douay-Rheims). Then come Israel's obligations: no other gods, no carved images to worship, reverence for God's name, the Sabbath, honor for father and mother, and no murder, adultery, theft, false witness or coveting. Exodus calls them “the ten words” (Exodus 34:28, Douay-Rheims), written on two tablets of stone “with the finger of God” (Exodus 31:18, Douay-Rheims).",
          "The two versions give different reasons for the Sabbath. In Exodus it recalls God's rest after creation. In Deuteronomy it recalls the slavery in Egypt, and servants, foreigners and even animals are to rest as well (Exodus 20:8–11; Deuteronomy 5:12–15; CCC 2057, 2170). Jews, Catholics and Protestants divide the commandments differently without disagreeing about what they say; see [Why the numbering differs](/topic/ten-commandments#why-the-numbering-differs). On what the Church teaches about them today, see [Still binding](/topic/ten-commandments#still-binding).",
        ],
      },
      {
        id: "the-covenant-sealed",
        title: "The covenant sealed",
        paragraphs: [
          "After the Ten Commandments come laws for daily life, often called the Book of the Covenant (Exodus 21–23). They deal with slaves and free people, injuries and property, the stranger, the widow and the orphan, loans to the poor, honest courts, the Sabbath year and the feasts. Then the covenant is sealed (Exodus 24). Moses writes down the LORD's words, builds an altar with twelve pillars for the twelve tribes, and sends young men to offer sacrifices. He reads the book of the covenant aloud, and the people promise once more to do all that the LORD has said. Moses throws half the blood against the altar and sprinkles the rest on the people: “This is the blood of the covenant, which the Lord hath made with you concerning all these words” (Exodus 24:8, Douay-Rheims). Then Moses, Aaron, Aaron's sons Nadab and Abihu, and seventy elders go up the mountain, see the God of Israel, and eat and drink in his presence (Exodus 24:9–11).",
          "Many scholars compare the covenant with ancient treaties between a great king and a subject people, which open with what the king has done, set out obligations, provide for a written copy and its public reading, call on witnesses, and end with blessings and curses. The comparison helps explain the form, especially in Deuteronomy. It does not reduce the covenant to a political contract. Scripture also speaks of it in the language of family and belonging: “I will walk among you, and will be your God: and you shall be my people” (Leviticus 26:12, Douay-Rheims). Jesus' words over the cup at the Last Supper echo Exodus 24:8; see [The blood of the covenant](/topic/mass-in-scripture#the-blood-of-the-covenant).",
        ],
        note: {
          title: "Reading the hard laws",
          paragraphs: [
            "What these laws are: the Torah's laws were given to an ancient people and have much in common with other law collections of the ancient Near East. Some soften the customs of their world, and some keep practices the Church now rejects. The Second Vatican Council says that the Old Testament books “contain some things which are incomplete and temporary” while still showing “true divine pedagogy” (Dei Verbum 15). Describing an ancient law is not endorsing it.",
            "Slavery: the laws assume slavery and regulate it. They limit the service of a Hebrew debt slave to six years and require that he be sent away with provisions (Exodus 21:2; Deuteronomy 15:12–15), punish kidnapping a person to sell with death (Exodus 21:16), and forbid handing an escaped slave back to his master (Deuteronomy 23:15–16). They still allow foreigners to be held as permanent property (Leviticus 25:44–46). Regulating slavery is not approving it. The Church teaches that enslaving human beings, buying and selling them like merchandise, is a sin against their dignity (CCC 2414).",
            "The death penalty: the Torah prescribes death for many offenses, among them murder, kidnapping, striking or cursing a parent, adultery and idolatry (for example Exodus 21:12–17; Leviticus 20). Later Jewish law hedged capital cases with so many safeguards that the Mishnah records a debate over whether a court that executed one person in seven years, or one in seventy, should be called destructive (Mishnah Makkot 1:10). The Church teaches today that “the death penalty is inadmissible because it is an attack on the inviolability and dignity of the person” (CCC 2267).",
            "Women: many laws assume a society in which a woman lived under the authority of her father or her husband. A father could cancel his daughter's vow and a husband his wife's (Numbers 30), and only a husband could divorce (Deuteronomy 24:1–4). Jesus said Moses allowed divorce because of the hardness of their hearts (Matthew 19:8), and the Catechism sees in the Law both a protection of the wife against arbitrary domination and “traces of man's ‘hardness of heart’” (CCC 1610). The Church teaches that man and woman are equal in dignity as persons (CCC 369).",
            "Violence in God's name: the killings after the golden calf and at Peor, and the battles of the wilderness, are told as judgment on covenant betrayal in an ancient world. They are not commands to anyone today. The Church teaches that no one may be forced to act against conscience in matters of religion (CCC 2106).",
            "Reading them now: Christians are not bound by the Torah's ritual and civil laws, since the New Law frees them from these observances (CCC 1972). The moral law that the Torah contains, summed up in the Ten Commandments, still binds (CCC 2070, 2072).",
          ],
        },
      },
      {
        id: "the-golden-calf",
        title: "The golden calf",
        paragraphs: [
          "Moses stays on the mountain forty days and forty nights (Exodus 24:18). The people decide he is not coming back and ask Aaron to make them gods to go before them. Aaron collects their gold earrings and makes a calf, and the people say that this is the god who brought them out of Egypt. Aaron builds an altar and proclaims a feast to the LORD, and the people offer sacrifices, eat, drink and make merry (Exodus 32:1–6). The calf may have been meant as an image of the LORD himself rather than of another god, which made it no less a breach of the commandment against images. The story is told so that the sin cannot be missed: the covenant is broken almost as soon as it is made.",
          "God tells Moses he will destroy the people and make a great nation of Moses instead. Moses refuses. He reminds God of his promises to Abraham, Isaac and Israel and of what the Egyptians would say, and the LORD relents (Exodus 32:7–14). Coming down, Moses sees the dancing, smashes the tablets, burns the calf, and confronts Aaron, who blames the people (Exodus 32:15–24). Then he goes back up and offers himself: forgive their sin, or else “strike me out of the book that thou hast written” (Exodus 32:32, Douay-Rheims). The Catechism sees in Moses the great intercessor who “stands in the breach” before God to save the people (CCC 2577), and in the whole story a revelation of God's love for an unfaithful people (CCC 210).",
          "The chapter also tells how the Levites, at Moses' call, killed about three thousand men in the camp, and how the LORD sent a plague (Exodus 32:25–35). These are among the most troubling verses in the Torah. They narrate an ancient judgment on the betrayal of the covenant; they give no person or group warrant to punish others in God's name. See the note “Reading the hard laws” above.",
        ],
      },
      {
        id: "mercy-and-renewal",
        title: "God's mercy, and the covenant renewed",
        paragraphs: [
          "Outside the camp Moses pitches a tent of meeting, where “the Lord spoke to Moses face to face, as a man is wont to speak to his friend” (Exodus 33:11, Douay-Rheims). Moses asks to see God's glory. God places him in a cleft of the rock and passes by, proclaiming his own name: “the Lord, the Lord God, merciful and gracious, patient and of much compassion, and true” (Exodus 34:6, Douay-Rheims). He forgives, though he does not treat sin as nothing (Exodus 34:7). New tablets are cut, the covenant is renewed, and Moses comes down with his face shining (Exodus 34:1–10, 29–35).",
          "These words became one of the confessions of faith the Bible quotes most often (for example Numbers 14:18; Psalm 103:8; Joel 2:13; Jonah 4:2). Jewish tradition calls them the Thirteen Attributes of Mercy, and the Talmud teaches that whenever Israel sins and recites them before God in prayer, he will forgive (Rosh Hashanah 17b). The story of the golden calf ends in mercy. See [Mercy in Israel, then and now](/topic/confession#mercy-in-israel-then-and-now).",
        ],
      },
      {
        id: "the-tabernacle",
        title: "The Tabernacle and the ark",
        paragraphs: [
          "Much of the rest of Exodus describes the Tabernacle, a tent-sanctuary that can travel with the people: first God's instructions (Exodus 25–31), then, after the golden calf, the building (Exodus 35–40). Its purpose is stated at the start: “they shall make me a sanctuary, and I will dwell in the midst of them” (Exodus 25:8, Douay-Rheims). The people give so generously that they have to be told to stop (Exodus 36:5–7). The craftsmen Bezalel and Oholiab, whom God fills with his spirit and with skill, lead the work, and the skilled women spin the yarn and the goats' hair (Exodus 31:1–6; 35:25–35).",
          "In the innermost room stands the ark of the covenant, a chest overlaid with gold that holds the tablets of the Law, covered by a golden lid, the mercy seat, with two cherubim above it. There God promises to meet Moses and speak with him (Exodus 25:10–22). When the work is finished, a cloud covers the tent and “the glory of the Lord filled it” (Exodus 40:34; Exodus 40:32 in the Douay-Rheims). The God of Sinai now goes with his people on their journey.",
        ],
      },
      {
        id: "priests-and-levites",
        title: "Aaron, the priests and the Levites",
        paragraphs: [
          "The whole people is called “a priestly kingdom” (Exodus 19:6, Douay-Rheims). Within it, God sets apart Aaron and his sons as priests, and the tribe of Levi for the service of the sanctuary (Exodus 28–29; Leviticus 8–9; Numbers 3; 8; CCC 1539). The priests are clothed in special vestments and ordained over seven days. The high priest wears the names of the twelve tribes on his breastpiece, carrying the people before the LORD (Exodus 28:29). The priests offer the sacrifices, teach the people, and tell the holy from the common and the clean from the unclean (Leviticus 10:10–11).",
          "They also bless the people, in words still used by Jews and Christians: “The Lord bless thee, and keep thee. The Lord shew his face to thee, and have mercy on thee. The Lord turn his countenance to thee, and give thee peace” (Numbers 6:24–26, Douay-Rheims). The priesthood begins with a disaster. On the day of its inauguration, Aaron's sons Nadab and Abihu offer “strange fire” and die (Leviticus 10:1–2, Douay-Rheims). Scripture does not fully explain their offense, and the story underlines how holy God's presence is. See [Old Testament priesthood](/topic/bishops-priests-deacons#old-testament-priesthood).",
        ],
      },
      {
        id: "offerings-and-sacrifice",
        title: "Offerings and sacrifice",
        paragraphs: [
          "Leviticus opens with the offerings brought to the sanctuary (Leviticus 1–7). The burnt offering was given wholly to God. The grain offering was of flour, oil and incense. In the peace offering, also called the offering of well-being, most of the animal was eaten by the worshippers in a meal before God. The purification offering, often called the sin offering, and the reparation or guilt offering dealt with unintentional sins, certain wrongs against God and neighbor, and impurity, and the reparation offering also required restitution to anyone who had been wronged (Leviticus 4:1–6:7). A poor person could bring two birds, or even a little flour, instead of an animal (Leviticus 5:7–13).",
          "Sacrifice in Israel was not chiefly about punishment. Offerings were gifts. Through them Israel gave thanks, kept vows, celebrated, sought forgiveness and restored communion with God. Blood, which stood for life, belonged to God and was given back on the altar to make atonement (Leviticus 17:11). Nor did sacrifice work automatically. The prophets insisted that God wanted obedience, justice and mercy more than offerings (1 Samuel 15:22; Hosea 6:6; Micah 6:6–8). The Catechism agrees that outward sacrifice must express the offering of the heart (CCC 2100). For how the Church relates this to Christ's sacrifice, see [What sacrifice meant](/topic/mass-as-sacrifice#what-sacrifice-meant).",
        ],
      },
      {
        id: "holiness-and-purity",
        title: "Holiness and purity",
        paragraphs: [
          "“Be ye holy, because I the Lord your God am holy” (Leviticus 19:2, Douay-Rheims). Leviticus teaches Israel how to live near a holy God. Its laws of clean and unclean, about food, childbirth, skin disease, bodily discharges and contact with the dead (Leviticus 11–15), are often misunderstood. Becoming ritually unclean was usually not a sin. It came from ordinary and often unavoidable parts of life, such as birth, death, illness and sexuality, and it was removed by washing, waiting or an offering. It mattered because the people lived around the sanctuary. Scholars such as Jacob Milgrom and Jonathan Klawans distinguish this ritual impurity from the moral impurity caused by grave sins such as idolatry, murder and sexual crimes, which defiled the land itself (Leviticus 18:24–28; Numbers 35:33–34).",
          "The laws about childbirth and menstruation do not teach that women or their bodies are sinful. The impurity they describe was ritual and temporary, and a man's discharges made him unclean in the same way (Leviticus 12; 15).",
          "The chapters that follow, often called the Holiness Code (Leviticus 17–26), join worship and daily life. A single chapter speaks of offerings, of leaving part of the harvest for the poor and the stranger, of paying wages on time, of honest weights, of respect for the deaf and the blind, and of the command, “Thou shalt love thy friend as thyself” (Leviticus 19:18, Douay-Rheims). The stranger is to be loved in the same way, “for you were strangers in the land of Egypt” (Leviticus 19:34, Douay-Rheims). Jesus names love of neighbor as the second great commandment (Mark 12:31), and declares all foods clean (Mark 7:19; CCC 582).",
        ],
      },
      {
        id: "the-day-of-atonement",
        title: "The Day of Atonement",
        paragraphs: [
          "Once a year, on the tenth day of the seventh month, the high priest alone enters the innermost room of the sanctuary (Leviticus 16). He offers a sacrifice for his own sins and his household's, then for the people's, and sprinkles the blood on and before the mercy seat to cleanse the sanctuary of Israel's impurities and transgressions. Then he lays both hands on the head of a second goat, confesses over it all the people's sins, and sends it away into the wilderness (Leviticus 16:21–22). The people are to “afflict your souls” and do no work, for “upon this day shall be the expiation for you, and the cleansing from all your sins” (Leviticus 16:29–30, Douay-Rheims).",
          "For Jews the day, Yom Kippur, remains the holiest of the year. Leviticus 16 is still read in the synagogue on that day (Megillah 31a). After the Temple was destroyed it became above all a day of fasting, prayer and repentance, and the Mishnah teaches that it brings atonement for sins against God, but for wrongs done to another person only once that person has been appeased (Mishnah Yoma 8:9). The Letter to the Hebrews reads Christ's death and his entry into heaven against this day; see [Sacrifice and the Day of Atonement](/topic/why-did-jesus-die#sacrifice-and-the-day-of-atonement).",
        ],
      },
      {
        id: "the-feasts",
        title: "The Sabbath and the feasts",
        paragraphs: [
          "Leviticus 23 sets out Israel's holy days: the weekly Sabbath; Passover and the feast of Unleavened Bread in the spring; the feast of Weeks fifty days later; and in the autumn a day of trumpet blasts, the Day of Atonement, and the feast of Booths, when Israel lives in shelters to remember how God made them dwell in booths after the Exodus (Leviticus 23:42–43). Several feasts join the harvest to the memory of what God has done. Every seventh year the land itself rests, and in the fiftieth year, the jubilee, Israel is to “proclaim remission to all the inhabitants of thy land”: land returns to its families, and Israelites who have sold themselves into service go free (Leviticus 25:10, Douay-Rheims).",
          "The Church kept this rhythm in its own way. Pentecost, the Greek name for the feast of Weeks, is the day on which the Holy Spirit came upon the disciples (Acts 2:1). St. Augustine, following a reckoning of fifty days from the first Passover to the giving of the Law at Sinai, saw the same fifty days between Easter and Pentecost, and read the “finger of God” that wrote the Law as the Holy Spirit (Letter 55.16.29). On the Sabbath and the Lord's Day, see [The Sabbath and the Lord's Day](/topic/why-go-to-mass-on-sunday#the-sabbath-and-the-lords-day).",
        ],
      },
      {
        id: "the-wilderness",
        title: "Through the wilderness",
        paragraphs: [
          "Numbers begins with a census and the ordering of the camp around the Tabernacle. Then Israel sets out from Sinai, moving when the cloud lifts and stopping when it settles (Numbers 1–10). The journey is marked by complaint. The people weep for the fish, cucumbers, leeks and onions of Egypt, and Moses tells God that the burden of the whole people is too heavy for him to carry alone. God shares Moses' spirit with seventy elders. When two of them prophesy in the camp and Joshua wants them stopped, Moses answers, “O that all the people might prophesy, and that the Lord would give them his spirit!” (Numbers 11:29, Douay-Rheims).",
          "Miriam and Aaron speak against Moses because of the Cushite woman he has married, and question whether God speaks only through him. God defends Moses, and Miriam is struck with a skin disease. Aaron pleads with Moses, and Moses cries out, “O God, I beseech thee heal her” (Numbers 12:13, Douay-Rheims). The people do not move on until she is brought back into the camp seven days later (Numbers 12:15). Readers have long noticed that only Miriam is punished, and why remains debated. Miriam dies at Kadesh, and the next verse says there was no water for the people (Numbers 20:1–2).",
        ],
      },
      {
        id: "the-spies",
        title: "The spies, Joshua and Caleb",
        paragraphs: [
          "From the wilderness of Paran, Moses sends twelve men, one from each tribe, to scout the land of Canaan. They come back carrying a cluster of grapes on a pole between two of them and report a land that flows with milk and honey, but ten of them say its people are too strong. Only Caleb and Joshua urge the people to trust the LORD. The people talk of choosing a leader and going back to Egypt (Numbers 13–14). God declares that this generation will not enter the land: they will wander forty years, a year for each day of the scouting, and only Caleb and Joshua, with the children, will enter (Numbers 14:26–35). Moses intercedes once more, appealing to the words of mercy God had spoken at Sinai (Numbers 14:17–19).",
          "Other trials follow. Korah, Dathan and Abiram rebel against Moses and Aaron, and the earth swallows them (Numbers 16). At Meribah, Moses strikes the rock in anger instead of speaking to it as God commanded, and God tells Moses and Aaron that they will not lead the people into the land (Numbers 20:2–13). Scripture does not spare even Moses. Aaron dies on Mount Hor, and his son Eleazar becomes priest in his place (Numbers 20:22–29).",
        ],
      },
      {
        id: "the-bronze-serpent",
        title: "The bronze serpent",
        paragraphs: [
          "When the people speak against God and Moses yet again, they are bitten by poisonous snakes and many die. They admit their sin and ask Moses to pray for them. God tells Moses to make a serpent and set it on a pole, and whoever is bitten and looks at it lives (Numbers 21:4–9). Centuries later King Hezekiah broke the bronze serpent into pieces, because the people had been burning incense to it (2 Kings 18:4). The Book of Wisdom, written much later in Greek, explains that whoever turned toward it was saved not by what he saw but by God, the savior of all (Wisdom 16:6–7).",
          "Jesus tells Nicodemus, “as Moses lifted up the serpent in the desert, so must the Son of man be lifted up” (John 3:14, Douay-Rheims), so that whoever believes in him may have eternal life. That reading belongs to the New Testament itself. The Catechism names the bronze serpent, with the ark of the covenant and the cherubim, among the images God commanded or permitted that “pointed symbolically toward salvation by the incarnate Word” (CCC 2130).",
        ],
      },
      {
        id: "balaam",
        title: "Balaam",
        paragraphs: [
          "As Israel camps on the plains of Moab, across the Jordan from Jericho, Balak, king of Moab, sends for Balaam, a famous seer, to curse them. On the way, Balaam's donkey sees the angel of the LORD blocking the road before Balaam does, and speaks to her master (Numbers 22). Three times Balaam tries to curse Israel, and three times he can only bless. In his last oracle he sees a distant figure: “A star shall rise out of Jacob and a sceptre shall spring up from Israel” (Numbers 24:17, Douay-Rheims). The ancient Aramaic translation of the Torah, the Targum Onkelos, reads the star as a king and the sceptre as the Messiah, and Christian writers from Origen onward connected it with the star of the Magi (Against Celsus 1.60; Matthew 2:2).",
          "Scripture also remembers Balaam less kindly. At Peor, Israelite men join in the worship of a Moabite god, and Numbers tells of a plague and of Phinehas, a priest, killing an Israelite man and a Midianite woman (Numbers 25). Later passages blame Balaam's counsel for the apostasy (Numbers 31:16; Revelation 2:14). Like the golden calf, it is a story of covenant betrayal, and its violence is not a model for anyone.",
        ],
      },
      {
        id: "the-daughters-of-zelophehad",
        title: "The daughters of Zelophehad",
        paragraphs: [
          "Near the end of the wilderness years, five sisters, Mahlah, Noah, Hoglah, Milcah and Tirzah, stand before Moses, the priest Eleazar, the leaders and the whole assembly. Their father has died without sons, and under the custom of the time his inheritance would pass out of the family. They ask for a share among their father's brothers. Moses brings their case before the LORD, and the LORD answers, “The daughters of Salphaad demand a just thing” (Numbers 27:7; Numbers 27:6 in the Douay-Rheims). The law is changed so that when a man dies without a son, his inheritance passes to his daughter (Numbers 27:1–11; see also Numbers 36).",
        ],
      },
      {
        id: "deuteronomy",
        title: "Deuteronomy and the Shema",
        paragraphs: [
          "Deuteronomy presents itself as Moses' farewell teaching on the plains of Moab, forty years after Sinai, to a new generation about to enter the land (Deuteronomy 1:1–5). He retells the journey, repeats the Ten Commandments and the Law, and urges the people again and again to remember. At its heart is the Shema, named from its first Hebrew word, “Hear”: “Hear, O Israel, the Lord our God is one Lord. Thou shalt love the Lord thy God with thy whole heart, and with thy whole soul, and with thy whole strength” (Deuteronomy 6:4–5, Douay-Rheims). These words are to be kept on the heart, taught to children, spoken of at home and on the road, bound on the hand and written on the doorposts (Deuteronomy 6:6–9).",
          "The love asked for here is more than a feeling. It is the undivided loyalty of a people to the God who saved it. The first line can be read in more than one way; see [The Shema in its setting](/topic/who-is-god#the-shema-in-its-setting). Jews recite the Shema every morning and evening to this day, and the Mishnah explains that its first paragraph comes before the paragraphs about the commandments so that one first accepts the kingship of God, and only then the commandments (Mishnah Berakhot 2:2). Jesus names the Shema the first commandment, and joins to it the love of neighbor from Leviticus 19:18 (Mark 12:29–31); see [The Shema and Jesus](/topic/trinity-in-scripture#the-shema-and-jesus).",
          "Deuteronomy insists that the covenant rests on God's love, not on Israel's merit. The LORD did not choose them because they were many, “But because the Lord hath loved you” (Deuteronomy 7:7–8, Douay-Rheims). God “doth judgment to the fatherless and the widow, loveth the stranger”, and Israel must love the stranger too, “because you also were strangers in the land of Egypt” (Deuteronomy 10:18–19, Douay-Rheims). Its laws set aside part of the harvest and of the tithe for the Levite, the stranger, the orphan and the widow (Deuteronomy 14:28–29; 24:19–22). Moses promises that God will raise up “a Prophet… like unto me” (Deuteronomy 18:15, Douay-Rheims), and at the end he sets a choice before the people: “I have set before you life and death, blessing and cursing. Choose therefore life” (Deuteronomy 30:19, Douay-Rheims).",
        ],
        note: {
          title: "The Law, grace and mercy",
          paragraphs: [
            "In Israel's Scriptures: the Law is given to a people God has already set free, as a gift and a way of life (Deuteronomy 30:15–20; Psalm 119). The same books speak constantly of God's mercy and forgiveness, and the sacrifices and the Day of Atonement are themselves God's provision for forgiveness. Reading the Law as a way to earn God's love misreads it.",
            "What the Church teaches: according to Christian tradition the Law is “holy, spiritual, and good, yet still imperfect”, a preparation for the Gospel (CCC 1963–1964). The Catechism adds that under the Old Covenant there were people “who possessed the charity and grace of the Holy Spirit” (CCC 1964). Christians believe that the Law finds its fulfilment in Christ (Matthew 5:17; CCC 1967).",
            "What this does not mean: the Christian belief that the Law is fulfilled in Christ is not a claim that Judaism lacks grace, mercy or forgiveness, or that Jews keep the commandments to earn God's love. In the Mishnah's account of the Shema, accepting God's kingship comes first, and the commandments follow (Mishnah Berakhot 2:2).",
          ],
        },
      },
      {
        id: "the-death-of-moses",
        title: "The death of Moses",
        paragraphs: [
          "Moses lays his hands on Joshua, who is “filled with the spirit of wisdom”, as his successor (Deuteronomy 34:9, Douay-Rheims; Numbers 27:18–23). Then Moses climbs Mount Nebo, and the LORD shows him the whole land that he will not enter. Moses dies there in the land of Moab, the LORD buries him, and no one knows his grave (Deuteronomy 34:1–6). Israel mourns him thirty days. “And there arose no more a prophet in Israel like unto Moses, whom the Lord knew face to face” (Deuteronomy 34:10, Douay-Rheims).",
          "So the Torah ends with the people still outside the land and the promise still ahead of them. The story continues with Joshua in the next era.",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "What Scripture narrates: the covenant at Sinai is remembered throughout the Bible as the moment Israel became God's people. The Church teaches that God “established with them the covenant of Mount Sinai and, through Moses, gave them his law” (CCC 62).",
            "What is not known: no one knows where Mount Sinai was, and archaeology has found no trace of Israel's camps in the wilderness. As with the Exodus, the silence of the evidence neither proves nor disproves the events.",
            "How the books took shape: most scholars think the Torah's laws grew over centuries in several collections, among them the Book of the Covenant (Exodus 21–23), the priestly laws of Leviticus and Numbers, and Deuteronomy, and that the five books reached their present form during or after the Babylonian exile, in the sixth and fifth centuries BC. Many link Deuteronomy with the reform of King Josiah in the late seventh century BC, when “the book of the law” was found in the Temple (2 Kings 22:8; 4 Kings 22:8 in the Douay-Rheims). The covenant's form has been compared both with Hittite treaties of the second millennium BC and with Assyrian treaties of the seventh century BC, and scholars disagree about which fits better. Christine Hayes's Yale lectures 8 to 11 set out these views.",
            "Outside the Bible: a plaster inscription found in 1967 at Deir Alla, in Jordan, dated to the eighth century BC, speaks of “Balaam son of Beor” as a seer. It shows that a tradition about Balaam was known outside Israel. It does not date the events of Numbers.",
            "What this means: Jewish and Christian tradition call these five books the Torah, or Law, of Moses. The Church recognizes the historical-critical method as indispensable for the scientific study of ancient texts (Pontifical Biblical Commission, The Interpretation of the Bible in the Church, 1993), and does not require any one theory of how the Torah was composed.",
          ],
        },
      },
      {
        id: "sinai-in-the-light-of-christ",
        title: "Sinai in the light of Christ",
        paragraphs: [
          "Christians read Sinai in the light of Christ, but Sinai belongs first to Israel, and Israel's institutions are not simply the same as the Church's. Each connection below starts from what the text meant in its own setting, then gives what the New Testament itself says, and only then what later tradition has seen in it.",
          "The covenant and the Last Supper. At Sinai the covenant was sealed with sacrificial blood and a meal in God's presence (Exodus 24). At the Last Supper, Jesus calls the cup his blood of the covenant, and Luke and Paul record the words “new covenant” (Mark 14:24; Luke 22:20; 1 Corinthians 11:25), echoing Moses and the promise of Jeremiah 31:31. The New Testament makes this link itself. It shows Jesus understanding his death as the making of a covenant, and the Catechism calls it “the sacrifice of the New Covenant” (CCC 613). See [Passover and covenant](/topic/mass-as-sacrifice#passover-and-covenant).",
          "The priesthood, the sacrifices and the Day of Atonement. In their setting they were God's gift to Israel, the means by which a holy God could dwell among a people who sinned. The Letter to the Hebrews reads them as a foreshadowing of Christ, the high priest who offered himself once for all and entered heaven itself (Hebrews 8–10). Hebrews is a New Testament reading in its own setting, not a verdict on Jewish worship today; see [Hebrews in its own setting](/topic/mass-as-sacrifice#hebrews-in-its-own-setting). The Church teaches that Christ's sacrifice is unique and completes all others (CCC 614), and that the Mass does not repeat it but makes the one sacrifice of the Cross present (CCC 1366–1367). Israel's sacrifices were not the Mass, and the Mass is not a return to them. See [Made present, not repeated](/topic/mass-as-sacrifice#made-present-not-repeated) and, on the ordained priesthood, CCC 1541.",
          "The Tabernacle and God's presence. In Exodus the Tabernacle is where God dwells among his people on their journey. John's Gospel says that the Word was made flesh and “dwelt among us” (John 1:14, Douay-Rheims), using a Greek verb related to the word for a tent. Catholics call the place where the Blessed Sacrament is reserved a tabernacle, a name that recalls God's dwelling with his people. The comparison comes from tradition, not from the text of Exodus. See [The tabernacle](/topic/eucharistic-adoration#the-tabernacle).",
          "The ark and Mary. The ark held the tablets of the covenant and was the place of God's presence. Luke's account of the Visitation echoes the ark's journey in 2 Samuel 6, and Revelation sees the ark in God's heavenly temple just before the woman clothed with the sun (Revelation 11:19–12:1). Christian tradition calls Mary the ark of the covenant, “the place where the glory of the Lord dwells” (CCC 2676). This is typology. It shows how the Church contemplates Mary, and the New Testament does not state it outright. See [The Ark of the Covenant](/topic/immaculate-conception#the-ark-of-the-covenant) and [What typology shows, and what it does not](/topic/immaculate-conception#what-typology-shows-and-what-it-does-not).",
          "The Ten Commandments and the moral life. Given to Israel as the terms of its covenant, they are in the Church's teaching “a privileged expression of the natural law” (CCC 2070), and Jesus points the rich young man to them (Matthew 19:16–19). Christians keep them in the light of Christ's command of love. See [The Ten Commandments](/topic/ten-commandments) and [A law revealed](/topic/how-catholics-decide-right-and-wrong#a-law-revealed).",
          "The wilderness and the pilgrim Church. St. Paul says the wilderness events were written down as examples for later believers (1 Corinthians 10:6, 11), and Hebrews urges its readers not to harden their hearts as the wilderness generation did (Hebrews 3–4; Psalm 95). The Second Vatican Council recalls that Israel, wandering in the desert, was already called the Church of God, and speaks of the Church as seeking a lasting city (Lumen Gentium 9). See [The assembly at Sinai](/topic/what-is-the-church#the-assembly-at-sinai).",
        ],
      },
    ],
    people: [
      { name: "Moses", section: "mercy-and-renewal", line: "Mediator of the covenant, lawgiver and intercessor, who speaks with God “face to face” and dies within sight of the land." },
      { name: "Aaron", section: "priests-and-levites", line: "Moses' brother, Israel's first high priest. He makes the golden calf, and is still ordained to serve." },
      { name: "Miriam", section: "the-wilderness", line: "Prophet and leader with her brothers; struck with a skin disease after challenging Moses, and waited for by the whole people." },
      { name: "Nadab and Abihu", section: "priests-and-levites", line: "Aaron's elder sons, who see God on the mountain and die offering “strange fire”." },
      { name: "Bezalel and Oholiab", section: "the-tabernacle", line: "The craftsmen filled with God's spirit and skill to build the Tabernacle." },
      { name: "Joshua", section: "the-spies", line: "Moses' assistant, one of the two faithful scouts, and his successor." },
      { name: "Caleb", section: "the-spies", line: "The scout from Judah who, with Joshua, urges the people to trust God." },
      { name: "Korah", section: "the-spies", line: "A Levite who leads a rebellion against Moses and Aaron." },
      { name: "Eleazar", section: "the-spies", line: "Aaron's son, who succeeds him as priest." },
      { name: "Balaam", section: "balaam", line: "A foreign seer hired to curse Israel who can only bless it, and who sees a star rising out of Jacob." },
      { name: "Phinehas", section: "balaam", line: "Aaron's grandson, a priest, whose violent act at Peor ends a plague." },
      { name: "The daughters of Zelophehad", section: "the-daughters-of-zelophehad", line: "Mahlah, Noah, Hoglah, Milcah and Tirzah, whose petition changes Israel's law of inheritance." },
    ],
    readings: [
      { passage: "Exodus 19:1–8; 20:1–17", url: bible("exodus/19"), why: "The covenant offered, and the Ten Commandments." },
      { passage: "Exodus 24:1–11", url: bible("exodus/24"), why: "The covenant sealed with blood and a meal before God." },
      { passage: "Exodus 32:1–14; 34:1–9", url: bible("exodus/32"), why: "The golden calf, Moses' intercession, and God's mercy." },
      { passage: "Leviticus 16", url: bible("leviticus/16"), why: "The Day of Atonement." },
      { passage: "Leviticus 19:1–18, 33–34", url: bible("leviticus/19"), why: "Holiness in daily life: love of neighbor and of the stranger." },
      { passage: "Numbers 21:4–9", url: bible("numbers/21"), why: "The bronze serpent." },
      { passage: "Deuteronomy 6:1–9", url: bible("deuteronomy/6"), why: "The Shema." },
      { passage: "Deuteronomy 30:11–20; 34", url: bible("deuteronomy/30"), why: "Choose life; the death of Moses." },
      { passage: "Psalm 95", url: bible("psalms/95"), why: "A psalm of worship that recalls the testing in the wilderness, read by Hebrews 3–4." },
      { passage: "Hebrews 9:1–14", url: bible("hebrews/9"), why: "A New Testament reading of the Tabernacle and the Day of Atonement in the light of Christ." },
    ],
    leads: {
      nt: [
        "At the Last Supper Jesus speaks over the cup of his blood of the covenant (Mark 14:24; Matthew 26:28), and Luke and Paul record “the new covenant” (Luke 22:20; 1 Corinthians 11:25), echoing Exodus 24:8 and Jeremiah 31:31.",
        "Jesus answers the tempter in the wilderness with words of Deuteronomy (Matthew 4:1–11; Deuteronomy 8:3; 6:13, 16), names the Shema and Leviticus 19:18 as the greatest commandments (Mark 12:28–31), and says he has come not to abolish the Law but to fulfil it (Matthew 5:17).",
        "Hebrews reads the Tabernacle, the priesthood and the Day of Atonement as foreshadowings of Christ (Hebrews 8–10), and contrasts the fire and trembling of Sinai with the joyful assembly of the new covenant (Hebrews 12:18–24).",
        "John's Gospel says the Word “dwelt among us” (John 1:14, Douay-Rheims), and that the Law was given through Moses while grace and truth came through Jesus Christ (John 1:17). Jesus compares his being lifted up to the bronze serpent (John 3:14).",
        "Peter and Stephen apply Moses' promise of a prophet like himself to Jesus (Acts 3:22; 7:37), and Revelation sees the ark of the covenant in God's heavenly temple (Revelation 11:19).",
      ],
      tradition: [
        "Christ's death as “the sacrifice of the New Covenant” (CCC 613), and the Mass as the memorial that makes his one sacrifice present, not a new or repeated one (CCC 1366–1367).",
        "Aaron's priesthood, the service of the Levites and the seventy elders as a prefiguring of the ordained ministry of the New Covenant (CCC 1541).",
        "Mary as the ark of the covenant, “the place where the glory of the Lord dwells” (CCC 2676): a typological reading, not an identity.",
        "Pentecost and Sinai: St. Augustine's reading of the fifty days and of the “finger of God” as the Holy Spirit (Letter 55.16.29).",
        "The Ten Commandments as “a privileged expression of the natural law” (CCC 2070), and Moses' intercession as a model of prayer for the people (CCC 2577).",
      ],
      jewish: [
        "The Shema is recited every morning and evening; accepting the kingship of God comes before accepting the commandments (Mishnah Berakhot 2:2).",
        "Yom Kippur is a day of fasting, prayer and repentance, and it atones for wrongs against another person only once that person has been appeased (Mishnah Yoma 8:9). The Thirteen Attributes of Mercy from Exodus 34 are central to its prayers (Talmud, Rosh Hashanah 17b).",
        "After the Temple was destroyed, the rabbis taught that the daily prayers correspond to the daily offerings once made there (Talmud, Berakhot 26b).",
        "The feast of Weeks, Shavuot, celebrates the giving of the Torah (Talmud, Pesachim 68b), and the synagogue reads the arrival at Sinai, Exodus 19, on that day (Megillah 31a).",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/ten-commandments#ten-words", label: "The Ten Commandments" },
        { href: "/topic/mass-in-scripture#the-blood-of-the-covenant", label: "The blood of the covenant" },
        { href: "/topic/mass-as-sacrifice#made-present-not-repeated", label: "The Mass: made present, not repeated" },
        { href: "/topic/why-did-jesus-die#sacrifice-and-the-day-of-atonement", label: "Sacrifice and the Day of Atonement" },
        { href: "/topic/bishops-priests-deacons#old-testament-priesthood", label: "Old Testament priesthood" },
        { href: "/topic/who-is-god#the-shema-in-its-setting", label: "The Shema in its setting" },
        { href: "/topic/immaculate-conception#the-ark-of-the-covenant", label: "Mary and the ark of the covenant" },
        { href: "/topic/what-is-the-church#the-assembly-at-sinai", label: "The assembly at Sinai" },
        { href: "/topic/salvation-history#not-a-story-of-replacement", label: "Not a story of replacement" },
      ],
      lessons: ["covenant-and-law", "new-law-of-the-gospel", "eucharistic-sacrifice", "church-and-jewish-people"],
      resources: ["st-yale-ot-8", "yale-rlst145-lecture-9", "st-yale-ot-10", "yale-rlst145-lecture-11", "bibleodyssey-gilders-sacrifice", "bibleodyssey-brettler-day-of-atonement", "bibleodyssey-sommer-sinai", "bibleodyssey-dolansky-shema", "bibleodyssey-schwartz-golden-calf", "bibleodyssey-hackett-balaam", "augustine-letter-55", "sefaria-mishnah-berakhot-2-2", "sefaria-mishnah-yoma-8-9", "sefaria-rosh-hashanah-17b", "sefaria-berakhot-26b", "video-barron-sacrifice-covenant-banquet", "video-broussard-re-crucify", "pbc-interpretation-1993"],
    },
  },
  {
    status: "published",
    number: 5,
    slug: "the-promised-land-and-the-judges",
    title: "The Promised Land and the Judges",
    short: "Israel in the land: Joshua, the Judges and Ruth.",
    told: "Joshua; Judges; Ruth",
    when: "No secure dates. Scripture sets these books between the death of Moses and the first king. Archaeology shows many new villages in the hill country at the end of the Late Bronze Age and the start of the Iron Age, but it cannot date the events these books tell. See “What history can say” below.",
    description: "Joshua, Judges and Ruth: Joshua after Moses, Rahab, the crossing of the Jordan, Jericho and the hard question of war, the land divided, the covenant at Shechem, the judges Deborah, Gideon, Jephthah and Samson, the dark last chapters of Judges, and Ruth, Naomi and Boaz.",
    contentNote: "This era includes war and the destruction of cities, commands to destroy whole peoples, a father's vow that costs his daughter her life, the rape and death of a woman and the war and abductions that follow, and other killing. They are told here without graphic detail, with what the Church and scholars say about them. Telling a story is not approving it. Nothing in these chapters is a model for harming anyone, and they give no warrant for violence against any people today.",
    intro: [
      "After Moses dies, Joshua leads Israel across the Jordan into the land promised to Abraham. The book of Joshua tells of the crossing, the fall of Jericho, the wars that follow, the sharing of the land among the tribes, and a renewal of the covenant. The book of Judges tells of the generations after Joshua, when Israel again and again forgets God, falls under its enemies, cries out, and is rescued by leaders God raises up. It ends in some of the darkest chapters in the Bible. The short book of Ruth, set in the time of the judges, tells a story of loyalty and kindness that ends with the name of David.",
      "These books raise hard questions, and this era does not avoid them: the stories of war and of the destruction of whole cities, the gap between what Joshua describes and what archaeology has found, and what happens to women in the later chapters of Judges. It tells the story, then sets out what the Church and scholars say. Through all of it runs one question that Joshua puts to the people: whom will they serve?",
    ],
    sections: [
      {
        id: "joshua-after-moses",
        title: "Joshua after Moses",
        paragraphs: [
          "Moses is dead, and the LORD speaks to Joshua, the son of Nun, who had served Moses since the Exodus. As God was with Moses, so he will be with Joshua (Joshua 1:5). Joshua is to keep the book of the law and meditate on it day and night, and he is not to be afraid: “Take courage, and be strong. Fear not, and be not dismayed: because the Lord thy God is with thee in all things whatsoever thou shalt go to” (Joshua 1:9, Douay-Rheims).",
          "The book that follows is not only a story of battles. It is about whether a people that has received God's promise will trust him and keep his covenant in the land he gives them. Joshua succeeds because he relies on God, and the book says so at every turn.",
        ],
      },
      {
        id: "rahab",
        title: "Rahab",
        paragraphs: [
          "Joshua sends two spies to Jericho, and they lodge in the house of Rahab, a prostitute whose house is built into the city wall. When the king of Jericho sends men to seize them, she hides them on her roof under stalks of flax and sends the searchers off in the wrong direction (Joshua 2:1–7). Then she tells the spies what she has heard about Israel's God, and makes a confession of faith: “the Lord your God he is God in heaven above, and in the earth beneath” (Joshua 2:11, Douay-Rheims). She asks them to spare her family, and they tell her to tie a scarlet cord in her window. When Jericho falls, Rahab and her household are saved and live among Israel (Joshua 6:22–25).",
          "Rahab is a Canaanite woman of no standing, yet she is the first person in the land to confess Israel's God, and the story treats her as a heroine. The New Testament remembers her three times: as an ancestor of Jesus in Matthew's genealogy (Matthew 1:5), as an example of faith (Hebrews 11:31), and of faith shown in deeds (James 2:25). Clement of Rome, writing near the end of the first century, saw in the scarlet cord a sign of redemption through the blood of Christ (1 Clement 12). That is a later Christian reading, not the meaning of the story in Joshua.",
        ],
      },
      {
        id: "crossing-the-jordan",
        title: "Crossing the Jordan",
        paragraphs: [
          "The Jordan is in flood, for it is harvest time. The priests carrying the ark of the covenant go ahead of the people, and when their feet touch the water the river stops flowing and stands up in a heap upstream, and all Israel crosses on dry ground (Joshua 3:14–17). The crossing deliberately recalls the crossing of the sea in the Exodus. Joshua has twelve stones taken from the riverbed and set up at Gilgal, so that when children ask “What means these stones?” (Joshua 4:6, Douay-Rheims), their parents can tell them what God did.",
          "At Gilgal the men born in the wilderness are circumcised, and Israel keeps the Passover in the land for the first time. The next day the manna stops, and the people eat the produce of the land (Joshua 5:2–12). Near Jericho Joshua meets a man with a drawn sword, the commander of the LORD's army, who tells him to take off his sandals, for the place is holy (Joshua 5:13–15), as Moses was told at the burning bush. The point of the scene is that the war belongs to God, and Joshua is not the one in command.",
        ],
      },
      {
        id: "jericho",
        title: "Jericho",
        paragraphs: [
          "Jericho is shut up against Israel. At God's command the people march around the city once a day for six days, with seven priests blowing rams' horns before the ark. On the seventh day they march around it seven times, the priests blow the horns, the people shout, and the wall falls down (Joshua 6:1–20). The story reads more like a liturgical procession than a siege. The victory is God's gift.",
          "The city is then “devoted” to the LORD, and its people are killed (Joshua 6:17, 21). Only Rahab's family is spared. Next, a man named Achan secretly takes some of the devoted spoil, Israel is defeated at the small town of Ai, and Achan and his household are put to death (Joshua 7). Ai is then taken (Joshua 8), and later chapters describe whole regions conquered and their peoples destroyed (Joshua 10:40; 11:20). Joshua then builds an altar on Mount Ebal and reads the whole law before the people, “with the women and children, and strangers, that dwelt among them” (Joshua 8:35, Douay-Rheims).",
        ],
        note: {
          title: "“Devoted to destruction”",
          paragraphs: [
            "What the text says: the Hebrew word herem means something set apart for God, beyond human use. Sometimes it means a gift dedicated to God (Leviticus 27:28). In war it means a city whose people and goods are given over to destruction, and Deuteronomy commands it against the peoples of Canaan (Deuteronomy 7:1–2; 20:16–18). Joshua describes it carried out at Jericho and elsewhere, and 1 Samuel 15 applies it to the Amalekites.",
            "Ancient war writing: kings of the ancient Near East described their victories in sweeping, total terms, claiming to have wiped out enemies who appear again later in their own records, and many scholars read Joshua's summaries in the same way (see Charlie Trimm's survey, below). Joshua itself points that way: after saying that Joshua took the whole land and left no one alive, it says that a very large part of the land still remained to be taken (Joshua 13:1), and Judges begins with a long list of peoples still living in the land (Judges 1). How far this explains the commands themselves is disputed, and it does not make them easy to read.",
            "How the Church reads them: the Pontifical Biblical Commission (a study body, not the Magisterium) addressed these texts in The Inspiration and Truth of Sacred Scripture (2014, paragraph 127, here in our own translation from the Italian). It says that making them a program of nationalist politics to justify violence against other peoples must be condemned without reservation, because it distorts their meaning. It notes that the narratives do not read as historical reports, since walls do not fall at the sound of trumpets in a real war, and that Deuteronomy's law of destruction was written down when the Canaanite peoples could no longer be identified in the land. With the best interpreters among the Fathers, it reads the conquest as a kind of parable with symbolic characters, and asks that the law of destruction be read non-literally, as one reads Jesus' command to cut off a hand that causes sin (Matthew 5:29–30). It finds unconvincing the claim that God simply gave the land to his chosen people, since that ignores the rights of the people already living there. It points instead to themes the Bible itself offers: the weak triumphing over the strong, God's judgment on grave crimes such as the sacrifice of children, and other biblical voices that correct this one. And it says the whole must be read together with the pages that proclaim God's compassion and forgiveness.",
            "What the Church teaches today: the Catechism teaches that “the extermination of a people, nation, or ethnic minority must be condemned as a mortal sin”, and that one is morally bound to resist orders that command genocide (CCC 2313). It condemns every act of war directed to the indiscriminate destruction of whole cities with their inhabitants (CCC 2314). These chapters give no person, people or state warrant for violence against anyone today.",
            "What remains hard: scholars, Catholic and others, still disagree about how far any of these explanations goes, and none of them takes away the difficulty of reading these chapters. Pope Benedict XVI asked that such “dark” passages be read in their setting and in the light of Christ, not passed over; see [Hard passages](/topic/inerrancy#hard-passages).",
          ],
        },
      },
      {
        id: "the-land-divided",
        title: "The land divided",
        paragraphs: [
          "Not everyone in Canaan is fought. The people of Gibeon trick Israel into a treaty by pretending to come from far away, and when the trick is found out Israel keeps its oath and spares them (Joshua 9). After the summaries of war, the second half of Joshua turns to the sharing of the land. Each tribe receives its portion by lot (Joshua 13–19). Caleb, the faithful scout of the wilderness years, receives Hebron, and his daughter Achsah asks him for springs of water to go with her land, and gets them (Joshua 15:13–19). The daughters of Zelophehad come before Joshua and receive the inheritance Moses had promised them (Joshua 17:3–6; see [The daughters of Zelophehad](/learn/salvation-history/sinai#the-daughters-of-zelophehad)).",
          "The Levites receive towns to live in instead of a territory, for “the priesthood of the Lord” is their inheritance (Joshua 18:7, Douay-Rheims). Six cities of refuge are set apart where someone who has killed by accident can be safe from revenge until a trial (Joshua 20). The Tabernacle is set up at Shiloh (Joshua 18:1). The section ends with a summary of God's faithfulness: “Not so much as one word, which he had promised to perform unto them, was made void, but all came to pass” (Joshua 21:45; Josue 21:43 in the Douay-Rheims).",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "What Scripture narrates: the Bible gives two pictures side by side. The first half of Joshua tells of a swift conquest of the whole land under one leader. Judges 1, and parts of Joshua itself, tell of a slow and partial settlement, tribe by tribe, with many Canaanite towns left standing, among them Jerusalem (Joshua 15:63; Judges 1:21).",
            "What archaeology shows: in the Late Bronze Age, Canaan was a land of small city-states under Egyptian control. Letters from their rulers to the pharaoh, found at Amarna in Egypt and dated to the fourteenth century BC, show a troubled land. Between the thirteenth and eleventh centuries BC, at the end of the Late Bronze Age and the start of the Iron Age, many cities across the region declined, and many small new villages appeared in the central hill country, the heartland of later Israel. Their pottery and houses are much like those of other Canaanites, but pig bones are largely absent from them. Pharaoh Merneptah's inscription from the late thirteenth century BC already names a people called Israel in Canaan.",
            "Jericho and Ai: John Garstang thought in the 1930s that he had found walls destroyed by Joshua. Kathleen Kenyon's careful excavations in the 1950s showed that those walls were far older, from the Early Bronze Age, and later work dates the destruction of the last fortified city at Jericho to around 1550 BC, long before the time usually proposed for Joshua. Excavations at the site usually identified as Ai likewise found no city there at that time. A few scholars propose other dates or other sites for these cities; most archaeologists have not been persuaded.",
            "Hazor: Joshua says Hazor alone was burned (Joshua 11:10–13). The great Canaanite city of Hazor was indeed destroyed by fire in the thirteenth century BC. Who destroyed it is disputed: its excavator Amnon Ben-Tor thinks it was Israel, while Sharon Zuckerman proposed an uprising within the city. Judges 4 still has a king of Hazor ruling the Canaanites.",
            "What historians infer: scholars have proposed several models for how Israel emerged: a conquest from outside, a gradual and mostly peaceful arrival of newcomers, a revolt of peasants within Canaan, and a slow emergence of Israel from among the Canaanites themselves. Many now combine elements of the last two, and some allow that a group which had come out of Egypt brought the worship of the LORD with it. None of these is settled.",
            "How the books took shape: many scholars think that Joshua, Judges, Samuel and Kings, with Deuteronomy before them, form one long history shaped by the ideas of Deuteronomy, often called the Deuteronomistic History. Martin Noth proposed this in 1943, and others have since suggested that it grew in stages, under King Josiah in the late seventh century BC, during the exile, and later (see Steven McKenzie's article, below). The stories draw on older traditions and songs, but scholars disagree about how old: the Song of Deborah in Judges 5 has long been counted among the oldest poems in the Bible, while others date it much later. Jewish tradition held that Joshua wrote his own book and that Samuel wrote Judges and Ruth (Talmud, Bava Batra 14b).",
            "What this means: archaeology does not show that the conquest happened as the first half of Joshua tells it, and it cannot judge what these books teach about God's faithfulness. The Pontifical Biblical Commission says the Bible's historical books are not history in the modern sense of an objective chronicle, but a witness to God at work for his people's salvation (The Inspiration and Truth of Sacred Scripture, 70). Catholic faith does not depend on any one reconstruction of how Israel came to be in the land.",
          ],
        },
      },
      {
        id: "choose-this-day",
        title: "Choose this day",
        paragraphs: [
          "Old and near death, Joshua gathers the tribes at Shechem. He retells their story from Abraham, whose fathers served other gods, through Egypt, the wilderness and the land, and then he puts the choice before them: “choose this day that which pleaseth you, whom you would rather serve … but as for me and my house we will serve the Lord” (Joshua 24:15, Douay-Rheims). The people answer that they will serve the LORD. Joshua warns them that this is no light promise, and they answer again. He makes a covenant with them, writes the words in a book, and sets up a great stone under an oak as a witness (Joshua 24:16–27).",
          "Joshua dies, and Scripture gives him the title it gave Moses: “the servant of the Lord” (Joshua 24:29, Douay-Rheims). Israel serves the LORD as long as Joshua and the elders who outlived him are alive (Joshua 24:31). The covenant at Shechem is a renewal of the covenant made at Sinai, not a new covenant; see [The covenant sealed](/learn/salvation-history/sinai#the-covenant-sealed).",
        ],
      },
      {
        id: "the-cycle-of-the-judges",
        title: "The cycle of the judges",
        paragraphs: [
          "A new generation grows up that does not know the LORD or what he did for Israel (Judges 2:10). Judges explains what follows as a cycle that repeats itself. Israel serves other gods; the LORD gives them into the hands of their enemies; they cry out; and “the Lord raised up judges, to deliver them from the hands of those that oppressed them” (Judges 2:16, Douay-Rheims). The land has rest while the judge lives, and then the people turn away again, each time worse than before (Judges 2:11–19).",
          "The judges are not mainly judges in a courtroom. They are leaders and rescuers, called by God for a crisis, usually from a single tribe. Some are hardly more than a name. Othniel, of Caleb's family, is the model judge (Judges 1:13; 3:7–11). Ehud is a left-handed Benjaminite who kills a Moabite king by a trick (Judges 3:12–30). Shamgar strikes down Philistines with an ox goad (Judges 3:31). As the book goes on, its heroes become more flawed and their stories darker, and the cycle itself begins to break down.",
        ],
      },
      {
        id: "deborah",
        title: "Deborah, Barak and Jael",
        paragraphs: [
          "Deborah is a prophet who judges Israel, and people come to her for judgment as she sits under a palm tree in the hill country of Ephraim (Judges 4:4–5). She is the only judge described as settling disputes and the only one also called a prophet. She summons Barak and gives him God's command to fight Sisera, the general of the Canaanite king Jabin of Hazor. Barak will go only if she goes with him. She agrees, but tells him the honor of the victory will go to a woman (Judges 4:6–9).",
          "Sisera's army is routed, and he flees on foot to the tent of Jael, the wife of Heber the Kenite, whose clan is at peace with Jabin. She welcomes him, gives him milk and covers him, and kills him while he sleeps (Judges 4:17–22). Judges 5 then retells the victory as a song, the Song of Deborah, which praises the tribes who came, scorns those who stayed home, and calls Jael “blessed among women” (Judges 5:24, Douay-Rheims). The song ends with Sisera's mother at her window, wondering why her son is so long in coming home (Judges 5:28–30): even in a victory song, the enemy's mother is not forgotten.",
          "The Church remembers Deborah among the holy women who kept alive the hope of Israel's salvation and prepared for Mary (CCC 64, 489).",
        ],
      },
      {
        id: "gideon",
        title: "Gideon",
        paragraphs: [
          "Midianite raiders strip the land at every harvest, and Israel hides in caves. The angel of the LORD finds Gideon threshing wheat in secret in a winepress, and greets him, “The Lord is with thee, O most valiant of men” (Judges 6:12, Douay-Rheims). Gideon protests that his clan is the weakest in Manasseh and he is the least in his family. He tears down his father's altar to Baal, and twice asks God for a sign with a fleece (Judges 6:25–40).",
          "God then cuts Gideon's army down from thousands to three hundred, so that Israel cannot boast that it saved itself (Judges 7:2). With trumpets, jars and torches they throw the Midianite camp into panic. When the people ask Gideon to rule over them and found a dynasty, he refuses: “I will not rule over you, neither shall my son rule over you, but the Lord shall rule over you” (Judges 8:23, Douay-Rheims). Yet he makes a golden ephod from the spoil, and it becomes a snare to Israel (Judges 8:27). After his death his son Abimelech murders his brothers and makes himself king, and his short reign ends in disaster (Judges 9). The question of kingship has been raised, and it will not go away.",
        ],
      },
      {
        id: "jephthah",
        title: "Jephthah and his daughter",
        paragraphs: [
          "Jephthah is a fighter driven out by his half-brothers because his mother was a prostitute. When the Ammonites attack, the elders of Gilead bring him back to lead them (Judges 11:1–11). Before the battle he makes a vow: if God gives him victory, whatever comes out of his house to meet him when he returns he will offer as a burnt offering (Judges 11:30–31). He wins. The one who comes out to meet him, dancing with tambourines, is his only child, his daughter (Judges 11:34).",
          "Jephthah tears his clothes and blames her for his grief. She tells him to keep his vow, and asks only for two months to go into the hills with her companions and mourn that she will never marry. Then he “did to her as he had vowed” (Judges 11:39, Douay-Rheims). She is never named. Afterwards the young women of Israel go out four days a year to lament her (Judges 11:40).",
          "The narrator passes no verdict, but the Law Jephthah should have known forbids offering a child to God, calling it something the LORD hates (Deuteronomy 12:31; Leviticus 18:21). The story does not present the vow or its fulfillment as right. Jewish tradition condemned it: a midrash says Jephthah could have had his vow annulled, and that he and the priest of his day both bore guilt for her blood (Leviticus Rabbah 37:4). The Church teaches that a vow is a promise to God of “a possible and better good” (CCC 2102), which a vow to kill can never be. Hebrews names Jephthah among those who acted in faith (Hebrews 11:32), but it praises the deliverance God gave through him, not this vow. What his daughter's story asks of readers is what the women of Israel did: to remember her.",
        ],
      },
      {
        id: "samson",
        title: "Samson",
        paragraphs: [
          "An angel announces Samson's birth to a woman who has been unable to have children, the wife of Manoah, and tells her that the boy is to be a Nazirite from birth, never to cut his hair, and that he will begin to save Israel from the Philistines (Judges 13). The angel speaks to the woman, not to her husband, and she understands the message better than he does. The Spirit of the LORD comes upon Samson, and he has enormous strength.",
          "Samson's story is a series of private quarrels and revenge. He marries a Philistine woman against his parents' wishes, kills a lion with his bare hands, sets the Philistines' fields on fire, and kills a thousand men with the jawbone of a donkey (Judges 14–15). He breaks his vows one by one. Finally Delilah, paid by the Philistine rulers, learns the secret of his strength, his hair is cut, and he is captured, blinded and set to grind grain in prison (Judges 16:4–21). At a feast in the temple of the god Dagon he prays for strength once more, pulls down the pillars, and dies with the Philistines inside (Judges 16:23–30).",
          "Samson is the last of the major judges, and the most troubling. He is a man of great gifts who never seems to understand what they are for, and God still works through him. Hebrews also names him among those of faith (Hebrews 11:32); as with Jephthah, it does not praise everything he did.",
        ],
      },
      {
        id: "no-king-in-israel",
        title: "When there was no king in Israel",
        paragraphs: [
          "The last chapters of Judges have no judge at all. A man named Micah makes an idol and hires a wandering Levite as his priest. The tribe of Dan, looking for land, steals both the idol and the priest, and destroys the quiet town of Laish (Judges 17–18). A refrain runs through these chapters: “In those days there was no king in Israel, but every one did that which seemed right to himself” (Judges 17:6, Douay-Rheims).",
          "Then comes one of the darkest stories in Scripture. A Levite and his concubine, a secondary wife, stop for the night at Gibeah in the territory of Benjamin. Men of the town surround the house. To protect himself, the Levite forces his concubine out to them, and they abuse her through the night. At dawn she falls at the door of the house, and when the Levite comes out in the morning she does not answer (Judges 19:22–28). She is never named and never speaks. The Levite summons the tribes to war by a desecration of her body (Judges 19:29–30). The war against Benjamin nearly destroys the tribe, and to provide wives for its survivors the other tribes destroy the town of Jabesh-gilead and carry off its young women, and let the men of Benjamin seize young women dancing at a festival at Shiloh (Judges 20–21). The book ends with its refrain: “In those days there was no king in Israel: but every one did that which seemed right to himself” (Judges 21:25; Judges 21:24 in the Douay-Rheims).",
        ],
        note: {
          title: "Reading the end of Judges",
          paragraphs: [
            "What the text does: Judges tells these stories to show how far Israel had fallen. The refrain is the narrator's verdict: this is what happens when everyone does what is right in his own eyes. The prophet Hosea later remembers Gibeah, “the days of Gabaa” (Hosea 9:9, Douay-Rheims), as a byword for corruption (see also Hosea 10:9). The book points toward the need for a king, and the next era will show that kings bring their own failures.",
            "What it does not do: nothing in these chapters is presented as right. The woman's suffering is not her fault. Many scholars note that the story tells the crime as a wrong done to her husband, and gives her neither a name nor a voice; it falls to readers to give her the attention the story withholds. The abductions at the end are not a model of anything.",
            "What the Church teaches: rape “is always an intrinsically evil act”, a grave injury to justice and charity that can mark a person for life (CCC 2356). Every person is owed respect for their freedom and their bodily and moral integrity, and no custom of hospitality, war or honor excuses sexual violence.",
          ],
        },
      },
      {
        id: "naomi-and-ruth",
        title: "Naomi and Ruth",
        paragraphs: [
          "The book of Ruth is set “in the days of one of the judges, when the judges ruled” (Ruth 1:1, Douay-Rheims), but its world is quieter. Famine drives Elimelech of Bethlehem, his wife Naomi and their two sons to the land of Moab, Israel's neighbor and old enemy. Elimelech dies, the sons marry Moabite women, Orpah and Ruth, and then the sons die too. Naomi is left a widow in a foreign land, without husband, sons or grandchildren, and so without anyone to support her in old age (Ruth 1:1–5).",
          "Hearing that the famine is over, Naomi sets out for home and urges her daughters-in-law to go back to their mothers' houses, where they may marry again. Orpah, weeping, goes back. Ruth will not leave her: “whithersoever thou shalt go, I will go: and where thou shalt dwell, I also will dwell. Thy people shall be my people, and thy God my God” (Ruth 1:16, Douay-Rheims). The two widows arrive in Bethlehem at the beginning of the barley harvest. Naomi tells the women of the town not to call her Naomi, “pleasant”, but Mara, “bitter”, for she went out full and the LORD has brought her back empty (Ruth 1:19–22).",
          "Ruth is a foreigner, a widow and poor, from a people the Law kept apart from Israel (Deuteronomy 23:3). Her choice to go with Naomi is an act of loyalty that costs her everything she knew. The Hebrew word that runs through the book is hesed, steadfast love or loyal kindness, the word the Bible uses for God's own faithfulness to his covenant.",
        ],
      },
      {
        id: "gleaning",
        title: "Gleaning in the fields",
        paragraphs: [
          "The Law told farmers not to harvest the edges of their fields or go back for what they dropped, but to leave it for the poor, the stranger, the widow and the orphan (Leviticus 19:9–10; Deuteronomy 24:19). Ruth goes out to glean behind the reapers, and she happens on the field of Boaz, a wealthy relative of Elimelech (Ruth 2:1–3). Boaz notices her, tells her to stay in his field, orders his young men not to touch her, and has extra grain left for her. When she asks why he is so kind to a foreigner, he answers that he has heard what she did for Naomi, and blesses her in the name of the God of Israel, “under whose wings thou art fled” (Ruth 2:12, Douay-Rheims).",
          "The story notices the dangers a woman alone faced in the fields, and the protection Boaz gives her matters. The Catechism names the right to glean among the laws by which the Old Testament answers the duty to the poor (CCC 2449).",
        ],
      },
      {
        id: "the-redeemer",
        title: "The redeemer",
        paragraphs: [
          "Boaz is one of the family's “redeemers” (go'el), the near relatives whose duty was to buy back family land sold in poverty and to protect relatives in need (Leviticus 25:25). At the end of the harvest Naomi sends Ruth to the threshing floor at night to ask Boaz to act. Ruth asks him to spread his cloak over her, the language of marriage, because he is a redeemer (Ruth 3:9). Boaz praises her loyalty and promises to act, but there is a nearer relative with the first right (Ruth 3).",
          "At the town gate, before the elders, Boaz offers the nearer relative Elimelech's land. He wants it, until he hears that Ruth comes with it and that the first son will carry on the dead man's name. He gives up his right, and they seal the agreement by the exchange of a sandal (Ruth 4:1–10). Boaz marries Ruth, and she bears a son. The women of Bethlehem tell Naomi that her daughter-in-law, who loves her, is better to her than seven sons, and they name the child Obed: “he is the father of Isai, the father of David” (Ruth 4:17, Douay-Rheims), Isai being Jesse. Naomi, who came home empty, holds a grandson in her arms. The book ends with a short genealogy from Perez to David (Ruth 4:18–22).",
        ],
        note: {
          title: "Reading Ruth",
          paragraphs: [
            "Setting and writing: the story is set in the time of the judges, but its language and customs suggest it was written much later. Some scholars date it to the time of the monarchy, and many to the period after the exile, when Ezra and Nehemiah opposed marriages with foreign women (Ezra 9–10; Nehemiah 13:23–27); some read Ruth as a quiet answer to that policy. Others see it mainly as a story about David's ancestry. The book itself does not say. Jewish tradition attributed it to Samuel (Talmud, Bava Batra 14b).",
            "Ruth in Jewish tradition: Jews read the book of Ruth at the feast of Shavuot (Tractate Soferim 14:18). The Talmud takes Ruth's words to Naomi as the model for receiving someone who wishes to join the Jewish people: once Naomi saw that Ruth was determined, she stopped trying to dissuade her (Yevamot 47b, on Ruth 1:18). A midrash says the book contains no laws of purity or impurity and was written to teach how great is the reward of those who do acts of kindness (Ruth Rabbah 2:14).",
            "What the book is not: it is a story about loyalty, kindness and God's quiet providence in ordinary lives. It is not a pattern for anyone's marriage or finances today.",
          ],
        },
      },
      {
        id: "the-land-in-the-light-of-christ",
        title: "The land and the judges in the light of Christ",
        paragraphs: [
          "Christians read these books in the light of Christ, but they belong first to Israel, and their meaning in their own setting comes first. What follows keeps apart what the New Testament itself says and what later Christian tradition has seen.",
          "The name of Jesus. Joshua and Jesus are the same name, Yehoshua in Hebrew and Iesous in Greek, meaning that the LORD saves. Older English Bibles, the Douay-Rheims as well as the King James Version, even write “Jesus” where the Greek of Hebrews refers to Joshua: “For if Jesus had given them rest he would never have afterwards spoken of another day” (Hebrews 4:8, Douay-Rheims). Hebrews uses this to say that the rest Joshua gave in the land was not God's final rest, which still lies ahead for his people (Hebrews 3–4). That is a New Testament reading. Many Fathers went further and saw Joshua as a figure of Christ, who leads his people into the promised inheritance; that is later typology.",
          "The women in the genealogy. Matthew's genealogy of Jesus names, among the fathers, four women: Tamar, Rahab, Ruth and “the wife of Urias” (Matthew 1:3–6, Douay-Rheims). Two of them, Rahab and Ruth, belong to this era, and both are foreigners. Matthew does not explain why he names them. Many readers see in them a sign that God's plan has always reached beyond the boundaries people draw.",
          "Faith and its failures. Hebrews remembers the fall of Jericho, Rahab, Gideon, Barak, Samson and Jephthah among those who acted in faith (Hebrews 11:30–34). The judges also show that God works through flawed people without approving their sins. The Church sees in Deborah and Ruth two of the women through whom God prepared for Mary (CCC 489).",
          "The promised land. In these books the land is God's gift to Israel and the place where the covenant is to be lived. The New Testament speaks of Abraham's children looking for a better, heavenly country (Hebrews 11:13–16), and Christians hope for the new creation. This page tells the biblical story and what scholars say about its history. It does not address modern political questions.",
        ],
      },
    ],
    people: [
      { name: "Joshua", section: "joshua-after-moses", line: "Moses' successor, who leads Israel into the land and renews the covenant at Shechem; “the servant of the LORD”." },
      { name: "Rahab", section: "rahab", line: "A Canaanite woman of Jericho who hides Israel's spies, confesses Israel's God and is saved with her family; named in Matthew's genealogy." },
      { name: "Achan", section: "jericho", line: "An Israelite who secretly takes devoted spoil from Jericho, and whose sin brings defeat at Ai." },
      { name: "Caleb and Achsah", section: "the-land-divided", line: "The faithful scout who receives Hebron, and his daughter, who asks for springs of water and receives them." },
      { name: "Othniel", section: "the-cycle-of-the-judges", line: "Of Caleb's family; the first judge and the model of the rest." },
      { name: "Deborah", section: "deborah", line: "Prophet and judge, who summons Barak to war and celebrates the victory in song." },
      { name: "Barak", section: "deborah", line: "The commander who will not go to battle without Deborah." },
      { name: "Jael", section: "deborah", line: "The Kenite woman who kills the fleeing general Sisera in her tent." },
      { name: "Gideon", section: "gideon", line: "A reluctant judge who defeats Midian with three hundred men, refuses to be king, and makes an ephod that becomes a snare." },
      { name: "Jephthah", section: "jephthah", line: "An outcast who becomes Gilead's leader, and whose reckless vow costs his daughter her life." },
      { name: "Jephthah's daughter", section: "jephthah", line: "His only child, never named, whom the young women of Israel lamented every year." },
      { name: "Samson", section: "samson", line: "A Nazirite of great strength who breaks his vows and dies bringing down the temple of Dagon." },
      { name: "The Levite's concubine", section: "no-king-in-israel", line: "An unnamed woman abused and killed at Gibeah, whose death leads to civil war." },
      { name: "Naomi", section: "naomi-and-ruth", line: "A widow who loses her husband and sons in Moab and comes home “bitter”, to end the book holding a grandson." },
      { name: "Ruth", section: "naomi-and-ruth", line: "A Moabite widow whose loyalty to Naomi brings her to Bethlehem; great-grandmother of David." },
      { name: "Boaz", section: "the-redeemer", line: "A kinsman of Bethlehem who protects Ruth, acts as redeemer and marries her." },
    ],
    readings: [
      { passage: "Joshua 1:1–9", url: bible("joshua/1"), why: "God's charge to Joshua after the death of Moses." },
      { passage: "Joshua 2", url: bible("joshua/2"), why: "Rahab hides the spies and confesses Israel's God." },
      { passage: "Joshua 3–4", url: bible("joshua/3"), why: "The crossing of the Jordan and the twelve stones." },
      { passage: "Joshua 24:1–28", url: bible("joshua/24"), why: "“Choose this day” (Joshua 24:15, Douay-Rheims): the covenant renewed at Shechem." },
      { passage: "Judges 2:6–23", url: bible("judges/2"), why: "The cycle of the judges, in the book's own words." },
      { passage: "Judges 4–5", url: bible("judges/4"), why: "Deborah, Barak and Jael, told in prose and then in song." },
      { passage: "Judges 6:11–24; 8:22–23", url: bible("judges/6"), why: "Gideon's call, and his refusal to be king." },
      { passage: "Ruth 1–4", url: bible("ruth/1"), why: "The whole book of Ruth: four short chapters." },
      { passage: "Psalm 78:52–72", url: bible("psalms/78"), why: "A later psalm that retells the entry into the land, Israel's failures, and God's choice of David." },
      { passage: "Hebrews 11:30–40", url: bible("hebrews/11"), why: "A New Testament reading: Jericho, Rahab and the judges among the witnesses of faith." },
    ],
    leads: {
      nt: [
        "Matthew's genealogy names Rahab and Ruth among the ancestors of Jesus, with Boaz, Obed and Jesse (Matthew 1:5–6).",
        "Hebrews says the rest Joshua gave Israel was not God's final rest (Hebrews 4:8–11), and names Rahab, Gideon, Barak, Samson and Jephthah among those who acted in faith (Hebrews 11:30–32).",
        "James gives Rahab, with Abraham, as an example of faith shown in action (James 2:25).",
        "In Acts, Stephen and Paul retell the entry into the land and the time of the judges as part of the story that leads to Jesus (Acts 7:45; 13:19–20).",
      ],
      tradition: [
        "The scarlet cord in Rahab's window as a sign of redemption through the blood of Christ (1 Clement 12).",
        "Joshua, who bears the name of Jesus and leads his people into their inheritance, as a figure of Christ.",
        "Deborah, Ruth and other holy women of Israel who “kept alive the hope of Israel's salvation” (CCC 64) and prepared for Mary (CCC 489).",
        "The laws of gleaning, among the Old Testament's measures for the poor, which Jesus makes his own (CCC 2449).",
      ],
      jewish: [
        "The book of Ruth is read in the synagogue at Shavuot (Tractate Soferim 14:18), and Ruth's words to Naomi are the Talmud's model for receiving someone who wishes to join the Jewish people (Yevamot 47b).",
        "A midrash teaches that Ruth was written to show the reward of those who do acts of kindness (Ruth Rabbah 2:14).",
        "Rabbinic tradition condemned Jephthah's vow and held that it could have been annulled (Leviticus Rabbah 37:4).",
        "Tradition held that Joshua wrote his own book and that Samuel wrote Judges and Ruth (Talmud, Bava Batra 14b).",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/inerrancy#hard-passages", label: "Hard passages in Scripture" },
        { href: "/topic/how-to-read-the-bible#reading-the-old-testament", label: "Reading the Old Testament" },
        { href: "/topic/what-is-the-bible#the-old-testament-in-its-own-right", label: "The Old Testament in its own right" },
        { href: "/topic/who-is-mary#reading-the-old-testament-with-mary-in-view", label: "Reading the Old Testament with Mary in view" },
        { href: "/topic/salvation-history#not-a-story-of-replacement", label: "Not a story of replacement" },
      ],
      lessons: ["church-and-jewish-people"],
      resources: ["yale-rlst145-lecture-12", "bibleodyssey-mckenzie-deuteronomistic-history", "bibleodyssey-trimm-canaanites", "bibleodyssey-nigro-jericho", "bibleodyssey-steiner-kenyon", "bibleodyssey-killebrew-hazor", "bibleodyssey-kaltner-egypt", "bibleodyssey-obrien-rahab", "bibleodyssey-koosed-deborah", "bibleodyssey-frolov-song-of-deborah", "bibleodyssey-graybill-levites-concubine", "bibleodyssey-linafelt-ruth", "pbc-inspiration-truth-2014", "clement-1-corinthians", "sefaria-yevamot-47b", "sefaria-ruth-rabbah-2-14", "sefaria-vayikra-rabbah-37-4", "sefaria-bava-batra-14b", "ascension-bible-in-a-year", "bk-bergsma-pitre-ot"],
    },
  },
  {
    status: "published",
    number: 6,
    slug: "david-and-the-kingdom",
    title: "David and the Kingdom",
    short: "Saul, David and Solomon, Jerusalem and the Temple; the Psalms and Israel's wisdom.",
    told: "1 and 2 Samuel; 1 Kings 1–11; 1 Chronicles 10–2 Chronicles 9; the Psalms",
    when: "Scripture places Saul, David and Solomon at the beginning of Israel's monarchy. Historians place David and Solomon early in the Iron Age, but how large and how organized their kingdom was is debated. See “What history can say” below.",
    description: "1 and 2 Samuel and 1 Kings 1–11: Hannah and Samuel, the request for a king, Saul, David and Goliath, Jonathan, David king in Jerusalem, the ark, God's promise to David (the Davidic covenant), David and Bathsheba, Nathan, Absalom, Solomon's wisdom, the Temple and its dedication, the Psalms, and the road to the divided kingdom.",
    contentNote: "This era includes war and the killing of prisoners, the death of a man who touched the ark, a king's taking of another man's wife and his arranging of her husband's death, the death of a child, the rape of David's daughter Tamar, revenge and rebellion within a royal family, and harsh measures taken to secure a throne. They are told here without graphic detail. Scripture reports its heroes' sins plainly, without approving them, and nothing in these chapters is a model for abusing power or harming anyone.",
    intro: [
      "Israel has no king. The last chapters of Judges have shown where that leads, and the people ask the prophet Samuel to give them a king like the other nations. This era tells of Israel's first kings: Saul, who begins well and is rejected; David, the shepherd from Bethlehem who becomes king, takes Jerusalem and receives God's promise of a lasting house; and Solomon, who builds the Temple and is famed for his wisdom, but whose heart turns from God. It ends with the kingdom about to break in two.",
      "These books do not idealize their kings. David is a man after God's own heart, and he also commits adultery and murder; his family is torn by rape, revenge and rebellion; Solomon's wisdom does not keep him faithful. Through it all Scripture shows God keeping his promises to people who fail him. Out of this era come Jerusalem and its Temple, much of the Book of Psalms, and the hope for a king of David's line that runs through the rest of the Bible.",
    ],
    sections: [
      {
        id: "hannah",
        title: "Hannah",
        paragraphs: [
          "Elkanah has two wives, Peninnah, who has children, and Hannah, who has none and whom Peninnah taunts year after year. Elkanah loves Hannah and asks whether he is not better to her than ten sons (1 Samuel 1:1–8). At the sanctuary at Shiloh, Hannah prays in bitter distress, so silently that only her lips move, and the priest Eli takes her for a drunken woman. She tells him she has been pouring out her soul before the LORD. She vows that if God gives her a son, she will give him to the LORD for all his life (1 Samuel 1:9–18).",
          "Her son is Samuel. When he is weaned she brings him to Shiloh and leaves him to serve the LORD with Eli (1 Samuel 1:24–28). Then she prays a song of praise to the God who turns the world upside down: he brings low and lifts up, “He raiseth up the needy from the dust, and lifteth up the poor from the dunghill” (1 Samuel 2:8; 1 Kings 2:8 in the Douay-Rheims). The song ends by speaking of the LORD's “anointed” king (1 Samuel 2:10), before Israel has a king at all.",
          "Hannah's song is echoed many centuries later in Mary's Magnificat (Luke 1:46–55), which sings of the same God who lifts up the lowly. Luke does not quote Hannah, but readers have long heard the echo. The Church names Hannah among the women who prepared for Mary (CCC 489), and says that Samuel must have learned from his mother how to stand before the LORD (CCC 2578). Jewish tradition draws rules of prayer from Hannah's quiet, heartfelt prayer (Talmud, Berakhot 31a).",
        ],
      },
      {
        id: "the-call-of-samuel",
        title: "The call of Samuel",
        paragraphs: [
          "Eli's sons, Hophni and Phinehas, are priests at Shiloh who take for themselves the best of the people's offerings and abuse their office, and Eli does not stop them (1 Samuel 2:12–17, 22–25). In those days “the word of the Lord was precious”, that is, rare (1 Samuel 3:1; 1 Kings 3:1 in the Douay-Rheims). One night the boy Samuel, sleeping in the sanctuary near the ark, hears his name called. Three times he runs to Eli, until Eli understands that it is the LORD and tells him how to answer. When the call comes again, Samuel says, “Speak, Lord, for thy servant heareth” (1 Samuel 3:10; 1 Kings 3:10 in the Douay-Rheims). The message he receives is a hard one, of judgment on Eli's house, and he tells Eli everything (1 Samuel 3:11–18).",
          "Samuel grows up, and all Israel recognizes him as a prophet (1 Samuel 3:19–21). In a war with the Philistines, Israel carries the ark into battle as if it could guarantee victory. The ark is captured, Eli's sons are killed, and Eli dies at the news (1 Samuel 4). The ark brings trouble on the Philistine towns, and they send it back (1 Samuel 5–6). Samuel calls the people to put away their foreign gods, and he judges Israel all his life, going on circuit from town to town (1 Samuel 7). He is prophet, judge and, at times, priest, the last of the judges and the one who will anoint the first kings.",
        ],
      },
      {
        id: "give-us-a-king",
        title: "“Give us a king”",
        paragraphs: [
          "When Samuel is old, his sons, whom he has made judges, take bribes and pervert justice. The elders of Israel come to him and ask for a king “to judge us, as all nations have” (1 Samuel 8:5; 1 Kings 8:5 in the Douay-Rheims). Samuel is displeased, and the LORD tells him to listen to the people: “they have not rejected thee, but me, that I should not reign over them” (1 Samuel 8:7; 1 Kings 8:7 in the Douay-Rheims). Samuel warns them what a king will take: their sons for his army, their daughters for his household, the best of their fields, a tenth of their harvests, and their freedom. The people insist (1 Samuel 8:10–20).",
          "Scripture is of two minds about kingship. In some passages the request is a rejection of God as Israel's true king, as Gideon had said. In others the king is God's gift and the answer to the chaos at the end of Judges. Deuteronomy allows a king, but one who does not pile up horses, wives or silver, and who reads the Law every day of his life (Deuteronomy 17:14–20). The Catechism observes that after David, Israel gave in to the temptation of becoming a kingdom like the other nations (CCC 709). The books of Samuel and Kings will measure every king by God's standard, not by his power.",
        ],
      },
      {
        id: "saul",
        title: "Saul",
        paragraphs: [
          "Saul, son of Kish, from the small tribe of Benjamin, is tall and handsome. Sent to look for his father's lost donkeys, he meets Samuel, who anoints him in private (1 Samuel 9:1–10:1). Chosen by lot before the people, he is found hiding among the baggage (1 Samuel 10:17–24). He proves himself by rescuing the town of Jabesh-gilead from the Ammonites, and the people make him king at Gilgal (1 Samuel 11).",
          "His reign goes wrong. Waiting at Gilgal for Samuel, who is late, Saul offers the sacrifice himself, and Samuel tells him his kingdom will not last (1 Samuel 13:8–14). Later, sent against the Amalekites, he spares their king and the best of the livestock. Samuel rebukes him: “obedience is better than sacrifices” (1 Samuel 15:22; 1 Kings 15:22 in the Douay-Rheims). On the command against the Amalekites, see the note in the previous era, [“Devoted to destruction”](/learn/salvation-history/the-promised-land-and-the-judges#jericho). The LORD rejects Saul as king (1 Samuel 15:23–26).",
          "Saul's last years are dark. He is tormented by an evil spirit and by jealousy of David, whom he tries more than once to kill. He has the priests of Nob put to death for helping David (1 Samuel 22:6–19). On the eve of his last battle, God no longer answers him, and he consults a medium at Endor (1 Samuel 28). Saul and three of his sons, Jonathan among them, die in battle against the Philistines on Mount Gilboa (1 Samuel 31). David, whom Saul had hunted, laments them both: “how are the valiant fallen?” (2 Samuel 1:19; 2 Kings 1:19 in the Douay-Rheims).",
        ],
      },
      {
        id: "david-anointed",
        title: "David anointed",
        paragraphs: [
          "God sends Samuel to Bethlehem, to the house of Jesse, to anoint a new king. Jesse's sons pass before him one by one, beginning with the tall and impressive Eliab, and each time God says no: “for man seeth those things that appear, but the Lord beholdeth the heart” (1 Samuel 16:7; 1 Kings 16:7 in the Douay-Rheims). The youngest, David, is out keeping the sheep. He is sent for, Samuel anoints him in front of his brothers, and the Spirit of the LORD comes upon him from that day on (1 Samuel 16:1–13).",
          "David first enters Saul's service as a musician, playing the lyre to ease the king's torment (1 Samuel 16:14–23). The great-grandson of Ruth and Boaz (Ruth 4:17), the shepherd boy from Bethlehem, has begun his road to the throne.",
        ],
      },
      {
        id: "david-and-goliath",
        title: "David and Goliath",
        paragraphs: [
          "The Philistines and Israel face each other across a valley, and every day the Philistine champion Goliath of Gath, a giant in heavy armor, challenges Israel to send a man to fight him. No one dares. David, bringing food to his brothers, is outraged that anyone should defy “the armies of the living God” (1 Samuel 17:26; 1 Kings 17:26 in the Douay-Rheims). He refuses Saul's armor, goes out with his sling and five stones, and tells Goliath that he comes in the name of the LORD, and that “it is his battle” (1 Samuel 17:47; 1 Kings 17:47 in the Douay-Rheims). His first stone strikes Goliath down (1 Samuel 17:1–51).",
          "The story is told as a lesson about trust in God, not about human strength. Scholars note that the books of Samuel contain more than one tradition here. Another passage says that a man named Elhanan killed Goliath (2 Samuel 21:19), and Chronicles, retelling it, says Elhanan killed Goliath's brother (1 Chronicles 20:5). Saul's question about whose son David is (1 Samuel 17:55–58) also sits oddly after David has already served him. The Bible's editors kept these traditions side by side without smoothing them out.",
        ],
      },
      {
        id: "david-and-jonathan",
        title: "David and Jonathan",
        paragraphs: [
          "Saul's son Jonathan loves David as himself, and the two make a covenant. Jonathan gives David his own robe, armor, sword and bow (1 Samuel 18:1–4). David's victories make him a hero; the women sing that Saul has slain his thousands and David his tens of thousands, and Saul's jealousy turns to murderous hatred. Saul's daughter Michal loves David and marries him, and when Saul sends men to kill him she lets him down through a window to escape (1 Samuel 18:6–30; 19:11–17). Jonathan pleads with his father for David, warns him when the danger is certain, and the two friends part in tears (1 Samuel 19:1–7; 20).",
          "David becomes an outlaw, gathering a band of the distressed and indebted. Twice he has Saul in his power, once in a cave (1 Samuel 24:6) and once asleep in his camp, and twice he refuses to harm “the Lord's anointed” (1 Samuel 26:9–11; 1 Kings 26:9–11 in the Douay-Rheims). A wise woman, Abigail, rides out to meet him and talks him out of taking revenge on her foolish husband, and David blesses her for keeping him from bloodshed (1 Samuel 25:23–35). At one point he even serves a Philistine king (1 Samuel 27). When Saul and Jonathan die, David laments them in a song (2 Samuel 1:17–27), and later, as king, he cares for Jonathan's disabled son Mephibosheth, who eats at the king's table for Jonathan's sake (2 Samuel 9).",
        ],
      },
      {
        id: "king-in-jerusalem",
        title: "King in Hebron and Jerusalem",
        paragraphs: [
          "After Saul's death the men of Judah anoint David king at Hebron, while Saul's son Ish-bosheth rules the northern tribes. A long war follows between the house of Saul and the house of David, full of betrayal and murder that David publicly condemns (2 Samuel 2–4). In the end all the tribes come to Hebron, make a covenant with David, and anoint him king over all Israel (2 Samuel 5:1–3).",
          "David then takes Jerusalem, a city the tribes had never conquered, from the Jebusites. He makes the stronghold of Zion his home and calls it the city of David (2 Samuel 5:6–10). Jerusalem lay on the border between Judah and the northern tribes, and no tribe had ever held it. From now on it is the center of Israel's story.",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "What Scripture narrates: Samuel and Kings tell of a united kingdom under Saul, David and Solomon, ruled from Jerusalem, which then divides into Israel in the north and Judah in the south. Chronicles, written later, retells the story of David and Solomon using Samuel and Kings as its main source and leaving out much of David's sin and his family's troubles.",
            "Outside the Bible: no inscription from the time of David or Solomon names either king. In 1993 and 1995 pieces of an Aramaic inscription were found at Tel Dan in northern Israel, from the ninth century BC, most likely set up by Hazael, king of Damascus. It boasts of victory over a king of Israel and a king of “the house of David”. A few scholars have proposed other readings, but most read “house of David”, the name by which Judah's ruling dynasty was known. The stele is evidence that in the ninth century BC a dynasty bearing David's name ruled in Judah. It is not evidence for the particular events of his life.",
            "Jerusalem: Jerusalem has been lived in for thousands of years, and excavation there is difficult. On the ridge called the City of David a large stepped stone structure survives that may have supported a palace or citadel, but its date and purpose are still debated. Some archaeologists claim to have found remains of David's palace; many others doubt that interpretation. The evidence for a large city becomes clear only from the eighth century BC.",
            "How large was the kingdom: scholars disagree. Some date impressive gates and buildings at Hazor, Megiddo and Gezer to Solomon's time and see in them a strong central government. Others, following a lower chronology for the Iron Age argued by Israel Finkelstein and others, date those buildings about a century later, and picture David and Solomon as rulers of a small kingdom in the hill country. Scripture's description of Solomon ruling from the Euphrates to Egypt (1 Kings 4:21) is widely read as an ideal, not a map. Many historians think there were real kings behind the stories of David and Solomon, though some doubt it, and how large their kingdom was remains disputed.",
            "How the books took shape: Samuel and Kings belong to the history shaped by Deuteronomy (see the note in the previous era), drawing on older sources that Kings sometimes names, such as “the book of the words of the days of Solomon” (1 Kings 11:41; 3 Kings 11:41 in the Douay-Rheims). Chronicles was written later still, after the exile. As with the earlier eras, Catholic faith does not depend on any one reconstruction of this history.",
          ],
        },
      },
      {
        id: "the-ark-comes-to-jerusalem",
        title: "The ark comes to Jerusalem",
        paragraphs: [
          "David brings the ark of the covenant up to Jerusalem. On the way, when the oxen stumble, a man named Uzzah reaches out to steady the ark and dies on the spot (2 Samuel 6:1–7). Readers have long been troubled by this story. Chronicles explains that the ark had not been carried by the Levites, as the Law required (1 Chronicles 15:13–15). David, angry and afraid, leaves the ark at the house of Obed-edom, and the LORD blesses that household (2 Samuel 6:8–11).",
          "Three months later David brings the ark into the city with shouting and trumpets, and “David danced with all his might before the Lord” (2 Samuel 6:14; 2 Kings 6:14 in the Douay-Rheims), wearing a priest's linen garment. Michal, watching from a window, despises him for dancing before the servant girls, and he answers that he will make himself still lower before the LORD (2 Samuel 6:12–23). The ark is set in a tent, and David offers sacrifices and blesses the people. Chronicles adds that David appointed Levites to sing and give thanks before the ark (1 Chronicles 15–16). With the ark in Jerusalem, the city of the king becomes the city of God's presence.",
        ],
      },
      {
        id: "the-promise-to-david",
        title: "God's promise to David",
        paragraphs: [
          "Settled in his palace of cedar, David is troubled that the ark of God lives in a tent, and he tells the prophet Nathan that he will build God a house. That night God sends Nathan back with a different message. God has never asked for a house. He took David from following the sheep to be ruler of his people, and now he makes a promise: David will not build God a house; God will build David a house, a dynasty (2 Samuel 7:1–11). David's son will build a house for God's name, and God will establish his throne for ever: “I will be to him a father, and he shall be to me a son.” If he does wrong, God will discipline him “with the rod of men”, but he will not take his steadfast love from him, as he took it from Saul (2 Samuel 7:12–15; 2 Kings 7:12–15 in the Douay-Rheims). “And thy house shall be faithful, and thy kingdom for ever before thy face, and thy throne shall be firm for ever” (2 Samuel 7:16; 2 Kings 7:16 in the Douay-Rheims).",
          "David goes in and sits before the LORD and prays: “Who am I, O Lord God, and what is my house, that thou hast brought me thus far?” (2 Samuel 7:18; 2 Kings 7:18 in the Douay-Rheims). The Catechism sees in David the king who prays for his people and in their name, and whose prayer is a faithful trust in God's promise (CCC 2579).",
          "In its first setting, the promise concerns David's son Solomon, who will build the Temple, and the kings of Judah after him. In that setting it makes the king God's son by adoption and calling, not by nature, and it binds God to David's line for ever, even when its kings fail.",
        ],
        note: {
          title: "A covenant with David",
          paragraphs: [
            "The word itself: 2 Samuel 7 does not use the word “covenant”. Other passages do. David's last words speak of “an eternal covenant, firm in all things and assured” (2 Samuel 23:5; 2 Kings 23:5 in the Douay-Rheims), and Psalm 89 has God say, “I have made a covenant with my elect: I have sworn to David my servant” (Psalm 89:3; Psalm 88:4 in the Douay-Rheims). Psalm 132 recalls God's oath to David and adds a condition for his sons: “If thy children will keep my covenant” (Psalm 132:12; Psalm 131:12 in the Douay-Rheims).",
            "With the earlier covenants: God had promised Abraham that kings would come from him (Genesis 17:6). The covenant of Sinai remains the covenant of the whole people, and the king is to live under its Law (Deuteronomy 17:18–20); the promise to David does not set Sinai aside. Many Christian writers count the covenants with Noah, Abraham, Moses and David as stages in one story, and this site's covenant thread follows them. Such schemes are helpful frameworks, not Church doctrine; see [the covenant thread](/learn/salvation-history#covenants).",
            "When the promise seemed to fail: Psalm 89 praises God's oath to David at length, and then laments that God seems to have broken it, for the king has been defeated and his crown thrown down (Psalm 89:38–51). After the kingdom fell, the prophets spoke of a future shoot from the stump of Jesse, a righteous branch for David, and a shepherd like David over God's people (Isaiah 11:1; Jeremiah 23:5; Ezekiel 34:23–24). That hope belongs to the eras that follow.",
          ],
        },
      },
      {
        id: "davids-wars",
        title: "David's wars",
        paragraphs: [
          "2 Samuel 8 sums up David's wars. He defeats the Philistines, Moab, the Aramean kingdoms and Edom, and the text says that “the Lord preserved David in all his enterprises, whithersoever he went” (2 Samuel 8:6; 2 Kings 8:6 in the Douay-Rheims). It also records harsh treatment of prisoners, in which David has two thirds of the defeated Moabites put to death (2 Samuel 8:2). Scripture does not hide this. Chronicles later says that David was not allowed to build the Temple because he had shed much blood (1 Chronicles 22:8). The same chapter says that David “did judgment and justice to all his people” (2 Samuel 8:15; 2 Kings 8:15 in the Douay-Rheims), the ideal of a king.",
        ],
      },
      {
        id: "david-and-bathsheba",
        title: "David, Bathsheba and Uriah",
        paragraphs: [
          "At the turn of the year, the time when kings go out to war, David sends his army out and stays in Jerusalem. One evening, walking on the roof of the palace, he sees a woman bathing. He asks who she is and is told that she is Bathsheba, the wife of Uriah the Hittite, one of his own soldiers, who is away at the war. “David sent messengers, and took her” (2 Samuel 11:4; 2 Kings 11:4 in the Douay-Rheims). She becomes pregnant and sends word to the king (2 Samuel 11:1–5).",
          "David tries to cover it up. He brings Uriah home from the front and urges him to go down to his house. Uriah refuses to go home while the ark and the army are camped in the open field, and even when David makes him drunk he does not go (2 Samuel 11:6–13). So David sends Uriah back to the army carrying a letter to the commander, Joab, ordering him to put Uriah in the fiercest fighting and draw back from him. Uriah is killed, and other soldiers with him (2 Samuel 11:14–25). When Bathsheba hears that her husband is dead, she mourns for him. Then David brings her into his house, she becomes his wife, and she bears him a son. “And this thing which David had done, was displeasing to the Lord” (2 Samuel 11:27; 2 Kings 11:27 in the Douay-Rheims).",
        ],
        note: {
          title: "Reading this story with care",
          paragraphs: [
            "What the text says: every decision in the story is David's. He stays home, he looks, he asks, he sends, he takes, he plots, he kills. Bathsheba is summoned by the king; apart from sending word that she is pregnant, she is never shown choosing anything. The narrator's verdict falls on David alone, Nathan's accusation and the judgment are spoken to David (2 Samuel 12:7–12), and in Nathan's parable the one taken is a poor man's lamb. Uriah, a foreigner, is loyal to the end, and his integrity puts the king to shame.",
            "What it does not say: the text does not tell us what Bathsheba thought or felt, or whether she could have refused. Many later readers and artists portrayed her as a temptress, but nothing in the text supports blaming her. Many scholars today read the episode as an abuse of royal power over a woman who could not refuse a king, and some call it rape; others think the text leaves this unclear (see Hilary Lipka's article, below). On any reading, Scripture places the responsibility on David.",
            "What the Church teaches: those who hold authority are to exercise it as a service, and no one may command what is contrary to the dignity of persons (CCC 2235). The Catechism uses Nathan's parable to show where envy can lead (CCC 2538).",
          ],
        },
      },
      {
        id: "nathan",
        title: "Nathan and David's repentance",
        paragraphs: [
          "God sends Nathan to David with a story about a rich man who, rather than take one of his own flocks, takes a poor man's only lamb, which was like a daughter to him, to feed a guest. David is furious and declares that the man deserves to die. Nathan tells him that he is that man (2 Samuel 12:1–7). Nathan names what David did and announces its consequences: the sword will never depart from his house, and trouble will rise against him from within his own family (2 Samuel 12:9–12). David confesses that he has sinned against the LORD, and Nathan tells him that the LORD has put away his sin (2 Samuel 12:13). On what this scene shows about sin and confession, see [David and Nathan](/topic/what-is-sin#david-and-nathan) and, on confession, [David and Nathan](/topic/confession#david-and-nathan).",
          "The child born to Bathsheba falls ill and dies, and the text presents this as a consequence of David's sin (2 Samuel 12:14–23). Readers have long been troubled that a child bears it. David fasts and lies on the ground while the child is sick; when the child dies, he gets up, worships and eats, saying that he will go to the child, but the child will not return to him. He comforts Bathsheba, and she bears another son, Solomon, whom the LORD loves and whom Nathan names Jedidiah, “beloved of the LORD” (2 Samuel 12:24–25).",
          "David's repentance is real, and so is God's forgiveness. Neither undoes what was done: Uriah is still dead, and the consequences Nathan foretold unfold in David's family. Scripture does not suggest that forgiveness cancels a person's responsibility for harm done, or that those who were harmed owe anything to the one who harmed them. Psalm 51, whose heading links it with this moment, has become one of the great prayers of repentance: “Create a clean heart in me, O God: and renew a right spirit within my bowels” (Psalm 51:10; Psalm 50:12 in the Douay-Rheims).",
        ],
      },
      {
        id: "absalom",
        title: "Absalom and a divided house",
        paragraphs: [
          "Nathan's words come true. David's eldest son, Amnon, tricks his half-sister Tamar into his room and rapes her, then throws her out. She tears her royal robe and lives desolate in the house of her brother Absalom. David is very angry, but he does nothing (2 Samuel 13:1–22). Two years later Absalom has Amnon killed and flees (2 Samuel 13:23–39). Tamar's suffering is not her fault, and the story shows how a father's failure to act left her without justice.",
          "After years in exile, Absalom returns, wins the hearts of the people, and rebels. David flees Jerusalem, going up the Mount of Olives weeping, barefoot and with his head covered (2 Samuel 15:30). Absalom takes possession of his father's city and of the concubines David left behind, as Nathan had foretold (2 Samuel 16:21–22; 12:11). In the battle that follows, Absalom is caught by his head in an oak tree, and Joab kills him against David's express order. David's grief is famous: “My son Absalom, Absalom my son: would to God that I might die for thee, Absalom my son, my son Absalom” (2 Samuel 18:33; 2 Kings 18:33 in the Douay-Rheims).",
          "David returns to Jerusalem a diminished king. At the end of his life he buys a threshing floor from Araunah the Jebusite to build an altar (2 Samuel 24:18–25), the place where, according to Chronicles, the Temple would stand (2 Chronicles 3:1). Among his last words he is called “the excellent psalmist of Israel” (2 Samuel 23:1; 2 Kings 23:1 in the Douay-Rheims).",
        ],
      },
      {
        id: "solomon-becomes-king",
        title: "Solomon becomes king",
        paragraphs: [
          "David is old, and his son Adonijah, now the eldest, has himself proclaimed king. Nathan and Bathsheba go to David and remind him that he had sworn that Solomon would reign after him. David has Solomon anointed by the priest Zadok and the prophet Nathan, and the people rejoice (1 Kings 1). Before he dies, David charges Solomon to keep God's law so that the promise may stand (1 Kings 2:1–4).",
          "Solomon secures his throne harshly. When Adonijah asks Bathsheba to request for him David's young attendant Abishag as a wife, the king rises to meet his mother, bows to her, and sits on his throne, and “a throne was set for the king's mother, and she sat on his right hand” (1 Kings 2:19; 3 Kings 2:19 in the Douay-Rheims). Then he refuses her request and has Adonijah killed. He banishes the priest Abiathar and has Joab and Shimei put to death (1 Kings 2:13–46). The kingdom is established in his hand, but at a price the text does not hide.",
        ],
        note: {
          title: "The king's mother",
          paragraphs: [
            "In the kingdom of Judah the king's mother held an honored place. The books of Kings name the mother of almost every king of Judah when his reign begins, and the Hebrew title gebirah, “great lady”, is used of a queen mother (1 Kings 15:13; Jeremiah 13:18). A queen mother could also lose that place, as 1 Kings 15:13 shows.",
            "Catholics read Mary's queenship in the light of this office, since she is the mother of the king of David's line. That is later typology, not something the New Testament states. On what it shows and what it does not, see [The queen mother, and its limits](/topic/why-honor-mary#the-queen-mother-and-its-limits). Not every institution of Israel's monarchy foreshadows something in the Church. The royal steward of Isaiah 22, often discussed in connection with St. Peter, belongs to a later era.",
          ],
        },
      },
      {
        id: "solomons-wisdom",
        title: "Solomon asks for wisdom",
        paragraphs: [
          "At the high place of Gibeon, God appears to Solomon in a dream and tells him to ask for whatever he wants. Solomon calls himself a little child who does not know how to lead, and asks for “an understanding heart, to judge thy people, and discern between good and evil” (1 Kings 3:9; 3 Kings 3:9 in the Douay-Rheims). God is pleased that he has not asked for long life, riches or the death of his enemies, and gives him wisdom, and riches and honor besides (1 Kings 3:5–14).",
          "The first test is a case no witness can settle. Two women who share a house each claim the same baby. Solomon calls for a sword and orders the child divided between them; the real mother begs him to give the baby to the other woman rather than let it die, and Solomon gives it to her (1 Kings 3:16–28). The people see that the wisdom of God is in him to do justice. Scripture says that his wisdom surpassed that of all the East and of Egypt, that he spoke three thousand proverbs, and that people came from all nations to hear him, among them the queen of Sheba (1 Kings 4:29–34; 10:1–13).",
          "In the Bible, wisdom is more than cleverness. It is the art of living well before God, and it begins with reverence for him: “The fear of the Lord is the beginning of wisdom” (Proverbs 1:7, Douay-Rheims). Solomon's story also shows its limits, for the wisest of kings did not stay faithful.",
        ],
        note: {
          title: "Solomon and the wisdom books",
          paragraphs: [
            "Tradition: several books are linked with Solomon. Proverbs opens with “The parables of Solomon” (Proverbs 1:1, Douay-Rheims), but it also contains collections copied by the men of King Hezekiah (Proverbs 25:1) and sayings of Agur and of King Lemuel's mother (Proverbs 30–31). Ecclesiastes speaks as “the son of David, king of Jerusalem” (Ecclesiastes 1:1, Douay-Rheims), and the Song of Songs is headed as Solomon's. The Book of Wisdom, written in Greek and part of the Catholic Old Testament, speaks in Solomon's voice and retells his prayer for wisdom (Wisdom 9). Sirach names its own author, Jesus son of Sirach, and praises David and Solomon (Sirach 47; 50:27).",
            "History: most scholars think these books took shape long after Solomon, gathering wisdom from many generations, and that Ecclesiastes and Wisdom are among the latest books of the Old Testament, the Book of Wisdom probably written in Greek in the last century or two before Christ. They read the link with Solomon as a way of placing the books in the tradition of Israel's wisest king. The Talmud itself says that Hezekiah and his colleagues wrote Proverbs, the Song of Songs and Ecclesiastes (Bava Batra 15a). The Church has not defined who wrote these books. Each of them deserves its own introduction, which is beyond this page.",
          ],
        },
      },
      {
        id: "the-temple",
        title: "The Temple",
        paragraphs: [
          "Solomon builds the house that David had wanted to build. Hiram, king of Tyre, sends cedar and cypress and skilled workers, and Solomon raises a great levy of labor from Israel (1 Kings 5). The Temple takes seven years to build (1 Kings 6:38). It has a porch, a large main hall, and an inner sanctuary, the Holy of Holies, where two great cherubs of olive wood covered in gold spread their wings (1 Kings 6). Two bronze pillars stand at the entrance (1 Kings 7:15–22). In the main hall stands the table for the bread of the Presence (1 Kings 7:48).",
          "When the Temple is finished, the priests bring the ark into the Holy of Holies, together with the tent of meeting and its vessels, so that the Temple takes up the Tabernacle's role as God's dwelling among his people. A cloud fills the house, and the priests cannot stand to minister, “for the glory of the Lord had filled the house of the Lord” (1 Kings 8:11; 3 Kings 8:11 in the Douay-Rheims), as the cloud once filled the Tabernacle in the wilderness. See [The Tabernacle](/learn/salvation-history/sinai#the-tabernacle).",
        ],
        note: {
          title: "What history can say about the Temple",
          paragraphs: [
            "What is known: no trace of Solomon's Temple has been found. It stood on the Temple Mount, where excavation is not permitted because the site is holy to Jews and Muslims. What we know of it comes from the Bible's descriptions (1 Kings 6–7; 2 Chronicles 3–4).",
            "What comparison shows: temples from the Iron Age found to the north of Israel, such as those at 'Ain Dara and Tell Tayinat, have a similar three-part plan, and this fits the Bible's account of craftsmen from Tyre (see Dan Pioske's article, below). Such parallels show that the description fits its world. They do not verify the biblical account in its details.",
            "What lies ahead: the destruction of this Temple, the building of a second one and its later history belong to the eras that follow.",
          ],
        },
      },
      {
        id: "solomons-prayer",
        title: "Solomon's prayer",
        paragraphs: [
          "At the dedication, during the feast of Tabernacles, Solomon stands before the altar with his hands spread toward heaven and prays (1 Kings 8:22–53). He thanks God for keeping his promise to David. He knows that no building can hold God: “if heaven, and the heavens of heavens, cannot contain thee, how much less this house which I have built?” (1 Kings 8:27; 3 Kings 8:27 in the Douay-Rheims). He asks God to hear the prayers made toward this place, from Israel and from the foreigner who comes from a far country, and to forgive: in times of sin, drought, famine, sickness, war and even exile, when the people turn back to him (1 Kings 8:28–53).",
          "The Catechism sees in this prayer a model of prayer that relies on God's promise and asks forgiveness for the king, the people and generations to come (CCC 2580). The Temple was to be Israel's school of prayer, with its pilgrimages, feasts and sacrifices (CCC 2581). Three times a year Israel's men were to appear before the LORD (Deuteronomy 16:16), and pilgrims going up to Jerusalem sang the Songs of Ascents (Psalms 120–134): “I rejoiced at the things that were said to me: We shall go into the house of the Lord” (Psalm 122:1; Psalm 121:1 in the Douay-Rheims). Priests of the line of Zadok served at the altar, and Levites sang and kept the house.",
          "Solomon's prayer shaped Jewish prayer long after the Temple. The Talmud draws from it the rule that Jews everywhere turn toward the land of Israel, Jerusalem and the Temple when they pray (Berakhot 30a), and Jews still pray facing Jerusalem. On how the Temple's sacrifices and its bread of the Presence were later read by Christians, see the last section of this era.",
        ],
      },
      {
        id: "the-psalms",
        title: "The Psalms",
        paragraphs: [
          "David is remembered as a musician and singer, and the Book of Psalms is the great prayer book of Israel. Its 150 psalms give words to every kind of prayer. There are hymns of praise (Psalm 103; 150) and songs of thanksgiving (Psalm 30). There are laments, in which the one praying cries out to God from pain, fear or abandonment (Psalm 13; 22), and psalms of repentance (Psalm 51). There are psalms of trust: “The Lord ruleth me: and I shall want nothing” (Psalm 23:1; Psalm 22:1 in the Douay-Rheims). There are royal psalms that pray for the king of David's line (Psalm 2; 72; 89; 110; 132), songs of pilgrimage (Psalms 120–134), and psalms of worship in the Temple (Psalm 95; 100). The Catechism describes them as both personal and communal, recalling God's deeds in the past and looking to the future, and they were gathered gradually into five books (CCC 2585–2588).",
          "The Psalms are still at the heart of Jewish prayer. The Talmud praises whoever recites Psalm 145 three times a day (Berakhot 4b), and it is said in the daily prayers. Jesus prayed the Psalms, even on the cross (Mark 15:34; Luke 23:46), and the Church prays them every day in the Liturgy of the Hours and at every Mass. The Catechism calls them, prayed and fulfilled in Christ, “an essential and permanent element of the prayer of the Church” (CCC 2597). See [Praying the Psalms](/prayer/scripture#psalms), [The Liturgy of the Hours](/prayer/liturgy-of-the-hours), [The responsorial psalm](/topic/mass-responsorial-psalm), and, on praying in suffering, [The prayer of lament](/topic/problem-of-evil#the-prayer-of-lament).",
        ],
        note: {
          title: "David and the Psalter",
          paragraphs: [
            "The headings: 73 of the 150 psalms are headed “of David” in Hebrew, a phrase that can mean by David, for David or belonging to David. A few headings link a psalm with a moment in his life, such as Psalm 51 with Nathan's visit and Psalm 3 with his flight from Absalom. Other psalms are headed with the names of Asaph, the sons of Korah, Solomon or Moses (for example Psalms 50; 42; 72; 90), and many have no heading at all.",
            "Tradition: the Talmud says that David compiled the Book of Psalms with the help of ten elders, including psalms by Abraham, Moses and others (Bava Batra 14b). St. Augustine thought David had written all 150, though he knew others in his day held that only those headed with his name were David's (City of God 17.14).",
            "History: many scholars think the headings were added later, and that the psalms were written over several centuries, some of them during or after the exile (Psalm 137 remembers weeping by the rivers of Babylon). Some may go back to the time of the monarchy. The Catechism speaks of the Psalter as growing from the time of David to the coming of the Messiah (CCC 2585). Catholic faith does not depend on any one view of who wrote each psalm; David stands at the head of the tradition of Israel's prayer.",
          ],
        },
      },
      {
        id: "solomons-failures",
        title: "Solomon's failures and a kingdom divided",
        paragraphs: [
          "Solomon grows rich beyond measure. He trades in horses and chariots from Egypt and gathers gold and silver until silver is as common in Jerusalem as stones (1 Kings 10:14–29), the very things Deuteronomy told the king not to multiply (Deuteronomy 17:16–17). He marries many foreign wives, among them Pharaoh's daughter, and in his old age “his heart was turned away by women to follow strange gods” (1 Kings 11:4; 3 Kings 11:4 in the Douay-Rheims). He builds shrines for Chemosh, the god of Moab, and Molech, the god of the Ammonites (1 Kings 11:1–8).",
          "God tells Solomon that the kingdom will be torn from his son, except for one tribe, for the sake of David and of Jerusalem (1 Kings 11:9–13). Enemies rise against him. The prophet Ahijah tears his new cloak into twelve pieces and gives ten of them to Jeroboam, one of Solomon's officials, as a sign that he will rule ten tribes, and Solomon seeks to kill him (1 Kings 11:26–40). The burden of Solomon's building projects falls heavily on the people (1 Kings 5:13–14; 12:4). Solomon dies after reigning forty years (1 Kings 11:42), and the kingdom is about to split in two. That is the story of the next era.",
        ],
      },
      {
        id: "the-kingdom-in-the-light-of-christ",
        title: "The kingdom in the light of Christ",
        paragraphs: [
          "The promise to David first concerned Solomon and the kings of Judah, and Israel's psalms and prophets kept hoping in it when the kingdom failed. Christians believe the promise finds its fullness in Jesus, without taking that history away from Israel. In Jesus' time Jewish hopes took many forms: some looked for a king of David's line, as in the Psalms of Solomon, while others looked for other figures, or for God himself to act. Jesus accepted the title Messiah with some reserve, because many understood it in too political a sense (CCC 439). On the hope and its fulfillment, see [What Israel hoped for](/topic/who-is-jesus#what-israel-hoped-for).",
          "What the New Testament says. Matthew opens with “the son of David” (Matthew 1:1, Douay-Rheims), and his genealogy names Uriah's wife as “her that had been the wife of Urias” (Matthew 1:6, Douay-Rheims), keeping David's sin in view. Gabriel tells Mary that “the Lord God shall give unto him the throne of David his father” (Luke 1:32, Douay-Rheims), and Jesus is born in Bethlehem, the city of David (Luke 2:4–11; Micah 5:2). At Pentecost, Peter says that David, as a prophet, knew that God had sworn to seat one of his descendants on his throne, and proclaims the risen Jesus as that king (Acts 2:29–36). Paul calls Jesus descended from David according to the flesh and Son of God in power (Romans 1:3–4). Hebrews applies to Christ the words of Psalm 2 and of the promise to David, “I will be to him a Father, and he shall be to me a Son” (Hebrews 1:5, Douay-Rheims). Revelation calls him “the root of David” (Revelation 5:5, Douay-Rheims) and has Jesus say, “I am the root and stock of David” (Revelation 22:16, Douay-Rheims). See [Psalm 110 in its setting](/topic/ascension#psalm-110-in-its-setting) and [Psalm 22](/topic/why-did-jesus-die#psalm-22).",
          "A different kind of kingship. Jesus proclaims that the kingdom of God is at hand (Mark 1:15; CCC 541). He enters Jerusalem, the city of his father David, not by force but in humility (CCC 559), and tells Pilate, “My kingdom is not of this world” (John 18:36, Douay-Rheims). He says that someone greater than Solomon is here (Matthew 12:42) and speaks of the temple of his body (John 2:19–21). The Catechism says that Jesus presented himself as God's definitive dwelling place among men (CCC 586), and that the risen Christ is “Lord of the cosmos and of history” (CCC 668). The Church is not simply the Kingdom; see [The Church and the Kingdom](/topic/what-is-the-church#the-church-and-the-kingdom).",
          "Later Christian readings. St. Augustine argued that God's promises to David were not fulfilled in Solomon but most fully in Christ, and read Hannah's song as a prophecy of the Church (City of God 17.4; 17.8). Christian tradition has seen in the Temple's bread of the Presence and in Israel's sacrifices of thanksgiving a preparation for the Eucharist; see [The bread of the Presence](/topic/mass-in-scripture#the-bread-of-the-presence) and [The thanksgiving sacrifice](/topic/mass-in-scripture#thanksgiving-sacrifice). Luke's account of the Visitation echoes the ark's journey to Jerusalem, and the Church reads Mary as the ark of the covenant; see the last section of [Sinai](/learn/salvation-history/sinai#sinai-in-the-light-of-christ). These are readings from Christian tradition. They show how the Church contemplates Christ, Mary and the sacraments, and they do not erase what these texts meant in Israel.",
        ],
      },
    ],
    people: [
      { name: "Hannah", section: "hannah", line: "A woman who prays for a child at Shiloh, gives her son Samuel to God, and sings of the God who lifts up the lowly." },
      { name: "Eli", section: "the-call-of-samuel", line: "The aged priest of Shiloh who teaches Samuel to listen, but does not restrain his corrupt sons." },
      { name: "Samuel", section: "the-call-of-samuel", line: "Prophet and last of the judges, who anoints Israel's first two kings." },
      { name: "Saul", section: "saul", line: "Israel's first king, chosen and anointed, then rejected; he dies in battle on Mount Gilboa." },
      { name: "Jonathan", section: "david-and-jonathan", line: "Saul's son, who makes a covenant with David and stays loyal to him against his father." },
      { name: "Michal", section: "david-and-jonathan", line: "Saul's daughter and David's wife, who saves his life and later despises him for dancing before the ark." },
      { name: "Abigail", section: "david-and-jonathan", line: "A wise woman who keeps David from taking bloody revenge, and later becomes his wife." },
      { name: "David", section: "david-anointed", line: "Shepherd, musician, warrior and king, who receives God's promise of a lasting house, sins gravely and repents." },
      { name: "Goliath", section: "david-and-goliath", line: "The Philistine champion of Gath whom David strikes down with a sling." },
      { name: "Bathsheba", section: "david-and-bathsheba", line: "Uriah's wife, taken by David; mother of Solomon, who secures his succession and sits at the king's right hand." },
      { name: "Uriah the Hittite", section: "david-and-bathsheba", line: "A loyal soldier whose death David arranges to hide his own sin." },
      { name: "Nathan", section: "nathan", line: "The prophet who brings God's promise to David and later confronts him with his sin." },
      { name: "Tamar", section: "absalom", line: "David's daughter, raped by her half-brother Amnon and left without justice by her father." },
      { name: "Absalom", section: "absalom", line: "David's son, who avenges Tamar, rebels against his father and dies in the war, mourned by David." },
      { name: "Joab", section: "absalom", line: "David's ruthless commander, who carries out the order to have Uriah killed and kills Absalom against David's command." },
      { name: "Solomon", section: "solomons-wisdom", line: "David's son, who asks for wisdom, builds the Temple, and whose heart is turned to other gods." },
      { name: "Hiram of Tyre", section: "the-temple", line: "The Phoenician king who supplies cedar and craftsmen for the Temple." },
      { name: "Jeroboam", section: "solomons-failures", line: "One of Solomon's officials, to whom the prophet Ahijah promises ten tribes." },
    ],
    readings: [
      { passage: "1 Samuel 1:1–2:10", url: bible("1samuel/1"), why: "Hannah's prayer, Samuel's birth and Hannah's song." },
      { passage: "1 Samuel 3", url: bible("1samuel/3"), why: "The call of Samuel." },
      { passage: "1 Samuel 8", url: bible("1samuel/8"), why: "Israel asks for a king, and Samuel's warning." },
      { passage: "1 Samuel 16:1–13", url: bible("1samuel/16"), why: "David anointed: God looks on the heart." },
      { passage: "2 Samuel 7", url: bible("2samuel/7"), why: "God's promise to David, and David's prayer." },
      { passage: "2 Samuel 11:1–12:25", url: bible("2samuel/11"), why: "David, Bathsheba and Uriah; Nathan; David's repentance." },
      { passage: "Psalm 51", url: bible("psalms/51"), why: "The great psalm of repentance, linked by its heading with Nathan's visit." },
      { passage: "1 Kings 3:3–28", url: bible("1kings/3"), why: "Solomon asks for wisdom, and judges between two mothers." },
      { passage: "1 Kings 8:22–61", url: bible("1kings/8"), why: "Solomon's prayer at the dedication of the Temple." },
      { passage: "Psalm 89:1–37", url: bible("psalms/89"), why: "The covenant with David, sung as a psalm." },
      { passage: "Psalm 23", url: bible("psalms/23"), why: "A psalm of trust: the LORD is my shepherd." },
      { passage: "Proverbs 1:1–7", url: bible("proverbs/1"), why: "The opening of Proverbs, a later collection linked with Solomon's name." },
      { passage: "Ecclesiastes 1:1–11", url: bible("ecclesiastes/1"), why: "A later wisdom book that speaks as “the son of David”." },
      { passage: "Wisdom 9", url: bible("wisdom/9"), why: "A later book's prayer for wisdom, in Solomon's voice." },
      { passage: "Sirach 47:1–22", url: bible("sirach/47"), why: "A later book's praise of David and Solomon, written by Jesus son of Sirach." },
      { passage: "Luke 1:26–33", url: bible("luke/1"), why: "A New Testament reading: Gabriel promises Mary a son who will have the throne of David." },
    ],
    leads: {
      nt: [
        "Jesus is “the son of David” (Matthew 1:1, Douay-Rheims); Matthew's genealogy runs through David and Solomon and names Uriah's wife (Matthew 1:6).",
        "Gabriel promises that God will give Jesus “the throne of David his father” (Luke 1:32–33, Douay-Rheims), and Jesus is born in Bethlehem, the city of David (Luke 2:4–11).",
        "Peter proclaims the risen Jesus as the descendant God swore to set on David's throne (Acts 2:29–36), and Paul calls him descended from David according to the flesh (Romans 1:3–4).",
        "Hebrews applies Psalm 2 and the promise to David to Christ (Hebrews 1:5), and Revelation calls him the Root of David (Revelation 5:5; 22:16).",
        "Jesus reads Psalm 110 as David speaking of one greater than himself (Mark 12:35–37), prays Psalm 22 on the cross (Mark 15:34), and says that someone greater than Solomon is here (Matthew 12:42).",
      ],
      tradition: [
        "God's promises to David fulfilled not in Solomon but most fully in Christ, and Hannah's song as a prophecy of the Church (St. Augustine, City of God 17.4; 17.8).",
        "David as the king who prays for his people, “the first prophet of Jewish and Christian prayer” (CCC 2579), and the Psalms, prayed and fulfilled in Christ, as “an essential and permanent element of the prayer of the Church” (CCC 2597).",
        "Mary's queenship read in the light of the Davidic queen mother: a typological reading, not an identity (see the note on the king's mother).",
        "Jesus as God's definitive dwelling place among men (CCC 586), and the Temple's bread of the Presence and sacrifices of thanksgiving as a preparation for the Eucharist.",
        "Christ the King: “Lord of the cosmos and of history” (CCC 668), whose kingdom the Church serves as its seed and beginning (CCC 541).",
      ],
      jewish: [
        "Rules of prayer drawn from Hannah's prayer and Solomon's (Talmud, Berakhot 31a), and the custom of praying toward Jerusalem and the Temple, from Solomon's prayer (Berakhot 30a).",
        "The Psalms in daily prayer: whoever recites Psalm 145 three times a day is praised in the Talmud (Berakhot 4b).",
        "The tradition that David compiled the Psalms with the help of ten elders, and that Hezekiah and his colleagues wrote Proverbs, the Song of Songs and Ecclesiastes (Bava Batra 14b–15a).",
        "The hope for a Messiah of David's line who will restore his kingdom, rebuild the Temple and gather Israel's exiles (Maimonides, Mishneh Torah, Kings and Wars 11:1).",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/who-is-jesus#what-israel-hoped-for", label: "What Israel hoped for" },
        { href: "/topic/what-is-sin#david-and-nathan", label: "David and Nathan" },
        { href: "/topic/ascension#psalm-110-in-its-setting", label: "Psalm 110 in its setting" },
        { href: "/topic/why-honor-mary#the-queen-mother-and-its-limits", label: "The queen mother, and its limits" },
        { href: "/topic/what-is-the-church#priests-kings-and-the-twelve", label: "Priests, kings and the Twelve" },
        { href: "/topic/what-did-jesus-teach#the-kingdom-has-begun", label: "The kingdom has begun" },
        { href: "/topic/mass-responsorial-psalm", label: "The responsorial psalm" },
        { href: "/topic/salvation-history#the-prophets-and-the-wisdom-books", label: "The prophets and the wisdom books" },
      ],
      lessons: ["church-and-jewish-people"],
      resources: ["yale-rlst145-lecture-13", "yale-rlst145-lecture-14", "st-yale-ot-21", "bibleodyssey-rollston-tel-dan", "bibleodyssey-moore-house-of-david", "bibleodyssey-darby-jerusalem", "bibleodyssey-pioske-first-temple", "bibleodyssey-fidler-hannah", "bibleodyssey-bodner-goliath", "bibleodyssey-lipka-bathsheba", "bibleodyssey-solvang-royal-mothers", "bibleodyssey-malena-solomon", "augustine-city-of-god-17", "sefaria-berakhot-31a", "sefaria-berakhot-30a", "sefaria-berakhot-4b", "sefaria-bava-batra-14b", "chabad-mt-kings-11", "video-schmitz-liturgy-of-hours", "video-pitre-queen-mother", "video-barron-kingdom-of-god", "pbc-interpretation-1993"],
    },
  },
  {
    status: "published",
    number: 7,
    slug: "the-divided-kingdom-and-the-prophets",
    title: "The Divided Kingdom and the Prophets",
    short: "Two kingdoms, and the prophets who called them back to God.",
    told: "1 Kings 12–2 Kings 23; 2 Chronicles 10–35; Amos; Hosea; Isaiah 1–39; Micah; Jonah; Nahum; Habakkuk; Zephaniah",
    when: "Scripture sets these events between the death of Solomon and the last years before the Babylonian exile. Assyrian and other inscriptions help historians date some of them, while many details remain debated. See the notes “What history can say” below.",
    description: "1 Kings 12 to 2 Kings 23 and the prophets of the eighth and seventh centuries: the kingdom divided, Jeroboam, Omri and Ahab, Elijah and Elisha, Naboth's vineyard, what a prophet is, Amos, Hosea, the fall of Samaria, Isaiah, Immanuel, Micah, Hezekiah and Sennacherib, Shebna and Eliakim and the key of the house of David, Jonah, Josiah's reform, and the rise of Babylon.",
    contentNote: "This era includes war, sieges and the deportation of whole populations, the killing of prophets and of a king's opponents, a man put to death through false testimony, a king who sacrificed his son, and prophetic images of an unfaithful wife punished with violence. They are told here without graphic detail. Telling them is not approving them: nothing in these chapters is a model for violence, coercion in religion or the abuse of anyone, and the suffering of any people today is not a sign that they are being punished for sin.",
    intro: [
      "When Solomon dies, his kingdom splits in two: Israel in the north, with its capital at Samaria, and Judah in the south, ruled from Jerusalem by David's descendants. For about two centuries the two kingdoms live side by side, sometimes allies and sometimes at war, while the great empire of Assyria rises in the east and finally destroys the northern kingdom. Judah survives, under kings good and bad, until a new empire, Babylon, appears on the horizon.",
      "This is above all the age of the prophets. Elijah and Elisha confront kings and queens; Amos, Hosea, Isaiah and Micah speak God's word to their own people about faithfulness, justice, mercy and trust. Their words were remembered, gathered and handed on, and they still shape how Jews and Christians speak of God. This era reads them first as they spoke to their own time, and only then in the light of Christ.",
    ],
    sections: [
      {
        id: "two-kingdoms",
        title: "Two kingdoms",
        paragraphs: [
          "After Solomon's death his son Rehoboam goes to Shechem to be made king. The people ask him to lighten the heavy burden his father laid on them. The older counsellors advise him to listen; the young men who grew up with him tell him to answer harshly, and he does (1 Kings 12:1–15). The northern tribes break away with an old cry of revolt: “What portion have we in David? or what inheritance in the son of Isai? Go home to thy dwellings, O Israel” (1 Kings 12:16; 3 Kings 12:16 in the Douay-Rheims). They make Jeroboam their king. Only Judah, with Benjamin, stays with the house of David (1 Kings 12:20–21).",
          "Jeroboam fears that if his people keep going up to the Temple in Jerusalem, their hearts will return to Rehoboam. He sets up two golden calves, at Bethel in the south of his kingdom and at Dan in the north, appoints his own priests and his own feast (1 Kings 12:26–33). From then on the books of Kings measure every northern king by whether he turned away from the sins of Jeroboam, and almost none does. In the south, the kings of David's line are judged by whether they did what was right in the eyes of the LORD as David did.",
        ],
        note: {
          title: "Which Israel?",
          paragraphs: [
            "Two meanings: in this era “Israel” usually means the northern kingdom, also called Ephraim after its largest tribe or Samaria after its capital. “Judah” means the southern kingdom, with Jerusalem and the dynasty of David. Elsewhere in the Bible “Israel” means the whole people descended from Jacob, and after the northern kingdom fell the name came to be used again for all of them, as when Jeremiah speaks of a new covenant with the house of Israel and the house of Judah (Jeremiah 31:31). This page says “the northern kingdom” wherever the difference matters.",
            "Whose story: the books of Kings were shaped in Judah, and they tell the history of both kingdoms from Judah's point of view, judging the north mainly by its worship outside Jerusalem (Beth Alpert Nakhai, below). They are theological history, not a neutral chronicle. Some scholars think the two kingdoms were less united under David and Solomon than the Bible suggests.",
            "No modern claims: the names Israel and Judah here are the names of ancient kingdoms. This history does not address any modern state, border or political question.",
          ],
        },
      },
      {
        id: "the-house-of-omri",
        title: "The house of Omri",
        paragraphs: [
          "The northern kingdom is unstable. Kings are murdered and dynasties overthrown one after another (1 Kings 15:25–16:22). Then an army commander, Omri, takes the throne. He buys a hill from a man named Shemer and builds a new capital there, Samaria (1 Kings 16:24). Kings gives Omri only a few verses, but he founded a dynasty powerful enough that foreign kings long called Israel by his name.",
          "His son Ahab marries Jezebel, daughter of the king of Sidon, and builds a temple and an altar for her god Baal in Samaria (1 Kings 16:29–33). Kings presents Ahab as worse than all before him. Meanwhile in Judah the line of David continues without a break; some of its kings, such as Asa and Jehoshaphat, are praised for faithfulness, though not without fault (1 Kings 15:9–24; 22:41–50). Into this world come the prophets.",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "The Mesha Stela: a black basalt inscription seen by a European visitor at Dhiban, in today's Jordan, in 1868, broken soon afterwards, and now reassembled in the Louvre, set up in the ninth century BC by Mesha, king of Moab, who also appears in 2 Kings 3:4. Mesha boasts that his god Kemosh freed Moab from the Israelite rule it had suffered under Omri and his son, and that he devoted a captured Israelite population to Kemosh. Many scholars also read in it a reference to the “house of David”, though that reading is debated (Erasmus Gass, below). It is royal propaganda written to honor a Moabite god, and it tells Mesha's revolt very differently from 2 Kings 3. It shows that Omri's kingdom ruled Moab for a time; it does not tell us about Elijah or the other stories of this era.",
            "Assyrian records: the Assyrian king Shalmaneser III records a battle in 853 BC against a coalition that included Ahab of Israel. His Black Obelisk, now in the British Museum, shows a man bowing before him, labelled as bringing tribute from Jehu of Israel, about 841 BC; it is the earliest known picture of an Israelite king (Shana Zaia, below). Kings does not mention this tribute. Assyrian kings displayed such scenes to celebrate their own power, so they are not neutral reports either.",
            "Samaria: excavators found a royal compound built on an artificial platform, many carved ivories, and pottery shards recording deliveries of wine and oil to the capital in the early eighth century BC. An inscription found far to the south, at Kuntillet Ajrud, blesses in the name of “Yahweh of Samaria and his asherah”, a sign of the mixed worship the prophets opposed (Ron E. Tappy, below).",
            "What this means: such evidence shows that Omri's dynasty was a real and significant power, and that Israel and Judah were separate kingdoms. It does not verify the details of the stories that follow, and the Church asks readers to take account of the ways of narrating history that were current when these books were written (CCC 110).",
          ],
        },
      },
      {
        id: "what-is-a-prophet",
        title: "What is a prophet?",
        paragraphs: [
          "A prophet in the Bible is someone called by God to speak for him, often with the words “Thus saith the LORD”. Prophets do sometimes speak of what is to come, but foretelling is not the heart of their task. They speak to their own people, in their own time, about their covenant with God: about worshipping him alone, about justice for the poor and the stranger, about trusting God rather than armies and alliances. They warn of judgment if the people do not turn back, and they promise mercy, restoration and hope beyond the judgment. They also pray for the people: their prayer is “always an intercession” that waits for God to act (CCC 2584).",
          "Prophets often stand before kings. Nathan rebuked David, Ahijah announced the division of Solomon's kingdom, and in this era Elijah confronts Ahab. Not every prophet was a true one: Micaiah son of Imlah stands alone against four hundred court prophets who tell Ahab what he wants to hear (1 Kings 22:1–28). The Catechism says that the mission of the prophets, before and after the exile, was to educate the people in faith and call them to conversion of heart, because worship had too often become merely external (CCC 2581). Through them God formed his people in the hope of salvation (CCC 64).",
        ],
        note: {
          title: "Prophets and their books",
          paragraphs: [
            "Two kinds: Elijah and Elisha left no books; we know them from stories in Kings. From Amos onward, the words of prophets were written down and gathered into books that bear their names.",
            "How the books took shape: the prophets spoke their oracles, and disciples and scribes kept them. Isaiah tells his disciples to bind up and seal his teaching (Isaiah 8:16), and Jeremiah dictates his words to his scribe Baruch (Jeremiah 36). Later editors arranged, added to and applied these words for new generations. So the historical prophet and the book bearing his name are not exactly the same thing, and scholars debate which parts of each book go back to the prophet himself.",
            "What the Church teaches: God is the author of Scripture, and he chose human beings who wrote as true authors (CCC 105–106). The inspiration of a book does not depend on knowing who wrote or edited each part of it, and the Church does not require any one theory of how the prophetic books were composed.",
          ],
        },
      },
      {
        id: "elijah",
        title: "Elijah",
        paragraphs: [
          "Elijah's name means “the LORD is my God” (CCC 2582). He appears suddenly before Ahab and announces a drought (1 Kings 17:1). While the drought lasts, God sends him beyond Israel's borders to a widow at Zarephath, near Sidon, who shares her last flour and oil with him; her jar of flour does not run out, and when her son dies Elijah prays and the child lives (1 Kings 17:8–24). The Catechism says that there Elijah learned mercy and taught the widow to believe (CCC 2583).",
          "On Mount Carmel Elijah challenges the four hundred and fifty prophets of Baal before all the people: “How long do you halt between two sides? If the Lord be God, follow him: but if Baal, then follow him” (1 Kings 18:21; 3 Kings 18:21 in the Douay-Rheims). The prophets of Baal cry out all day and nothing happens. Elijah prays, fire falls on his offering, and the people cry, “The Lord, he is God” (1 Kings 18:39; 3 Kings 18:39 in the Douay-Rheims). The story ends with Elijah having the prophets of Baal killed (1 Kings 18:40). It tells of a contest over Israel's worship in an age of violence; it is not a model. The Church teaches that no one may be forced to act against conscience in religious matters (CCC 2106).",
          "Jezebel swears to kill him, and Elijah flees into the wilderness, asks to die, and is fed by an angel (1 Kings 19:1–8). At Horeb, the mountain of God, the LORD is not in the great wind, nor in the earthquake, nor in the fire, “and after the fire, a whistling of a gentle air” (1 Kings 19:12; 3 Kings 19:12 in the Douay-Rheims). God sends him back with new tasks, among them to anoint Elisha, and tells him that he is not alone: seven thousand in Israel have not bowed to Baal (1 Kings 19:15–18).",
        ],
      },
      {
        id: "naboths-vineyard",
        title: "Naboth's vineyard",
        paragraphs: [
          "Ahab wants the vineyard of his neighbor Naboth, next to the palace in Jezreel, and offers to buy it. Naboth refuses: “The Lord be merciful to me, and not let me give thee the inheritance of my fathers” (1 Kings 21:3; 3 Kings 21:3 in the Douay-Rheims). In Israel the land was God's, given to each family as its inheritance, not a commodity for the powerful to collect (Leviticus 25:23).",
          "Jezebel writes letters in Ahab's name to the elders of the town. They proclaim a fast, seat Naboth in front of the people, and bring two false witnesses who accuse him of cursing God and the king. Naboth is stoned to death, and Ahab takes the vineyard (1 Kings 21:8–16). The law that required two witnesses to protect the innocent has been turned into a weapon. Elijah meets Ahab in the vineyard and pronounces God's judgment on him and his house (1 Kings 21:17–24). The text holds the king responsible, not only the queen; when Ahab humbles himself, God delays the judgment (1 Kings 21:27–29).",
          "The story shows the prophet's task at its plainest: to stand with an ordinary man against the abuse of royal power. It has been read ever since as a warning against injustice dressed up in legal form.",
        ],
      },
      {
        id: "elisha",
        title: "Elisha",
        paragraphs: [
          "Elijah finds Elisha plowing with twelve yoke of oxen and throws his cloak over him; Elisha leaves everything to follow him (1 Kings 19:19–21). Before Elijah is taken up into heaven in a whirlwind, with a chariot and horses of fire, Elisha asks, “I beseech thee, that in me may be thy double spirit” (2 Kings 2:9; 4 Kings 2:9 in the Douay-Rheims), a double share, as an eldest son inherits. He picks up Elijah's cloak and carries on his work (2 Kings 2:1–15).",
          "Many stories of Elisha show God's care for people in need. He saves a prophet's widow from having her two sons taken as slaves for debt by filling her jars with oil (2 Kings 4:1–7). A wealthy woman of Shunem gives him a room in her house; her son is born, dies, and is restored (2 Kings 4:8–37). He feeds a hundred people with twenty loaves of barley, and food is left over (2 Kings 4:42–44). Naaman, commander of the army of Aram, Israel's enemy, comes to be healed of a skin disease on the word of a captured Israelite girl; after washing in the Jordan he says, “In truth, I know there is no other God, in all the earth, but only in Israel” (2 Kings 5:15; 4 Kings 5:15 in the Douay-Rheims).",
          "Elisha is also drawn into politics. He sends a disciple to anoint the army commander Jehu as king, and Jehu's revolt destroys Ahab's house and the worshippers of Baal in a bloodbath (2 Kings 9–10). A century later the prophet Hosea announces that God will “visit the blood of Jezrahel upon the house of Jehu” (Hosea 1:4, Douay-Rheims): the Bible itself does not treat Jehu's violence as beyond judgment.",
        ],
      },
      {
        id: "amos",
        title: "Amos: let justice roll down",
        paragraphs: [
          "In the long and prosperous reign of Jeroboam II, God sends a man from Judah to the northern kingdom: Amos of Tekoa. “I am not a prophet, nor am I the son of a prophet: but I am a herdsman plucking wild figs” (Amos 7:14, Douay-Rheims). He begins with judgments on the surrounding nations, and his hearers might have cheered, until he turns on Israel itself (Amos 1–2).",
          "Amos condemns those who live in luxury while they crush the poor: who sell the righteous for silver, take bribes in the courts, cheat with false weights, and say, “That we may possess the needy for money, and the poor for a pair of shoes” (Amos 8:6, Douay-Rheims). Their feasts and offerings, he says, God will not accept: “But judgment shall be revealed as water, and justice as a mighty torrent” (Amos 5:24, Douay-Rheims). The priest of the royal shrine at Bethel tells him to go home to Judah and prophesy there (Amos 7:10–17).",
          "Amos does not oppose worship as such. Like the other prophets, he rejects worship that is cut off from justice, as if God could be honored while the poor are trodden down (CCC 2100). The Catechism, speaking of the Church's love for the poor, recalls the force of his words against “buying the poor for silver” (CCC 2449). The book ends with a promise that God will raise up the fallen house of David (Amos 9:11–15); many scholars think this ending was added later, and James quotes it at the council of Jerusalem (Acts 15:16–17).",
        ],
      },
      {
        id: "hosea",
        title: "Hosea: the faithful love of God",
        paragraphs: [
          "Hosea prophesies in the northern kingdom in its last decades. God tells him to marry Gomer, a woman the book calls unfaithful, as a sign of Israel's unfaithfulness to God, and their children receive names of judgment: Jezreel, Lo-ruhamah (“not pitied”) and Lo-ammi (“not my people”) (Hosea 1:2–9). For Hosea, Israel's worship of Baal is a betrayal of a covenant as close as marriage. Yet the names are reversed in the promise that follows, and God says, “I will espouse thee to me for ever: and I will espouse thee to me in justice, and judgment, and in mercy, and in commiserations” (Hosea 2:19, Douay-Rheims).",
          "Hosea speaks of God's love in the most tender language of the prophets. God taught Ephraim to walk and held him in his arms (Hosea 11:1–9); though his people turn away, he cannot give them up: “How shall I deal with thee, O Ephraim, shall I protect thee, O Israel? … my heart is turned within me” (Hosea 11:8, Douay-Rheims). And God asks for faithfulness more than rites: “For I desired mercy, and not sacrifice: and the knowledge of God more than holocausts” (Hosea 6:6, Douay-Rheims). Jesus quotes this verse twice in Matthew's Gospel (Matthew 9:13; 12:7).",
        ],
        note: {
          title: "Reading the marriage image with care",
          paragraphs: [
            "The image: Hosea, Jeremiah and Ezekiel picture God as a husband and his people as a wife who has been unfaithful. In Hosea 2, and far more in Ezekiel 16 and 23, the image includes threats that the wife will be stripped, shamed and punished with violence.",
            "What it is: a metaphor for a people's betrayal of the covenant and for the disasters of invasion and exile, written in the language of an ancient, male-dominated society. Many readers, especially women scholars, have shown how much harm these passages can do when they are read as a picture of God's attitude to women or of marriage (Stuart Macwilliam, below).",
            "What it is not: it is not a pattern for marriage, and nothing in it permits anyone to control, shame or harm a spouse. Telling a violent metaphor is not approving violence. What the Church draws from the prophets' marriage imagery is the exclusive and faithful love of God for his people, which deepened Israel's understanding of the unity and faithfulness of marriage (CCC 1611).",
          ],
        },
      },
      {
        id: "the-fall-of-samaria",
        title: "The fall of Samaria",
        paragraphs: [
          "After Jeroboam II the northern kingdom falls into turmoil: four of its kings are murdered within a few years (2 Kings 15:8–30). Assyria is pushing west. One king of Israel pays it tribute; another joins the king of Aram in attacking Judah to force it into an alliance against Assyria, and Ahaz of Judah appeals to Assyria for help (2 Kings 15:19–20; 16:5–9). This is the crisis in which Isaiah speaks to Ahaz about the sign of Immanuel.",
          "The last king of the north, Hoshea, stops paying tribute and seeks help from Egypt. The Assyrian army besieges Samaria for three years and takes it. The Israelites are deported to Assyria, and people from other lands are settled in their towns (2 Kings 17:1–6, 24). Kings explains the disaster as the consequence of generations of unfaithfulness and of ignoring the prophets (2 Kings 17:7–23).",
          "This is the end of the northern kingdom, but not of its people's story. Not everyone was deported; some remained in the land, and some found their way south to Judah. The prophets' hope for Israel's restoration always includes the northern tribes, as when Jeremiah promises a new covenant to “the house of Israel” as well as Judah (Jeremiah 31:31).",
        ],
        note: {
          title: "What history can say about Assyria and Samaria",
          paragraphs: [
            "Assyria: the Assyrian empire, centered on cities along the Tigris in what is now Iraq, expanded west aggressively from the ninth century BC. Its royal inscriptions name several kings of Israel and Judah, and in some cases, such as the dealings of Tiglath-pileser III with Ahaz and Hoshea, the Assyrian and biblical accounts broadly agree (Shana Zaia, below). Deporting conquered peoples and resettling others in their place was standard Assyrian policy.",
            "The fall of Samaria: Assyrian royal inscriptions record the capture of Samaria and the deportation of its people. Scholars date it to 722 or 720 BC, depending on how they weigh the claims of Shalmaneser V, who besieged it, and of his successor Sargon II, who took credit for it.",
            "Two explanations: historically, Assyria destroyed the northern kingdom for political reasons, because it withheld tribute, while Judah kept paying (Debra Scoggins Ballentine, below). Kings gives a theological explanation, reading the catastrophe in the light of the covenant. The two are answers to different questions, and neither is a neutral report.",
          ],
        },
      },
      {
        id: "isaiah",
        title: "Isaiah: holy, holy, holy",
        paragraphs: [
          "Isaiah son of Amoz prophesies in Jerusalem for some forty years, under the kings Uzziah, Jotham, Ahaz and Hezekiah. His call comes in the year that King Uzziah died, in a vision of the Lord enthroned in the Temple, with the seraphim crying, “Holy, holy, holy, the Lord God of hosts, all the earth is full of his glory” (Isaiah 6:1, 3, Douay-Rheims). Isaiah knows himself a man of unclean lips; a seraph touches his mouth with a burning coal, and when the Lord asks whom he shall send, Isaiah answers, “Lo, here am I, send me” (Isaiah 6:8, Douay-Rheims). The Church joins the seraphim's song in the Sanctus of every Mass (CCC 1352).",
          "For Isaiah, God is “the Holy One of Israel” (Isaiah 1:4, Douay-Rheims), and his holiness demands justice. The opening chapter rejects Jerusalem's crowded festivals and countless sacrifices while the worshippers' hands are full of blood, and calls them instead to “seek judgment, relieve the oppressed, judge for the fatherless, defend the widow” (Isaiah 1:17, Douay-Rheims), followed by the promise that sins like scarlet can be made white as snow. That call to conversion and its promise of forgiveness are explained in [The prophets' call](/topic/confession#the-prophets-call). In the song of the vineyard, God looked for justice and found bloodshed, for righteousness and heard a cry (Isaiah 5:1–7).",
          "Isaiah also sees a future in which the nations stream to Jerusalem to learn God's ways, and “they shall turn their swords into ploughshares, and their spears into sickles: nation shall not lift up sword against nation, neither shall they be exercised any more to war” (Isaiah 2:4, Douay-Rheims). The same oracle appears in Micah 4:1–4.",
        ],
        note: {
          title: "One book, many voices",
          paragraphs: [
            "The prophet: Isaiah's call is usually dated about 742 BC, the year Uzziah died, and his ministry lasted at least until Sennacherib's invasion in 701 BC.",
            "The book: Isaiah 1–39 is set in Isaiah's own time, but chapters 40–55 speak to Jewish exiles in Babylon as people living there and name Cyrus of Persia, who took Babylon in 539 BC, while chapters 56–66 seem to address the community after the return. Most scholars, Catholic scholars among them, therefore think that chapters 40–55 come from an unnamed prophet near the end of the exile, often called Second Isaiah, and 56–66 from the period after it. H. G. M. Williamson cautions that even this is too simple: the book is more like a tapestry woven by many hands, including the stories about Isaiah in the third person (chapters 7, 20 and 36–39) and the work of ancient editors (below). Older Jewish and Christian tradition, already in Sirach 48:24–25, ascribed the whole book to Isaiah.",
            "What faith requires: the Church has not defined how the book of Isaiah was composed. It receives the whole book as inspired Scripture (CCC 105), and no Catholic is required to hold one reconstruction. This page follows the book's own settings: chapters 40–66 belong to the next era, Exile and Restoration.",
          ],
        },
      },
      {
        id: "immanuel",
        title: "Immanuel and the child of David",
        paragraphs: [
          "When the kings of Aram and of the northern kingdom march against Jerusalem, the heart of King Ahaz shakes like trees in the wind. Isaiah meets him and tells him to trust God: “If you will not believe, you shall not continue” (Isaiah 7:9, Douay-Rheims). Ahaz refuses to ask for a sign, and Isaiah gives him one anyway: “Behold a virgin shall conceive, and bear a son and his name shall be called Emmanuel” (Isaiah 7:14, Douay-Rheims), a name that means God with us. Before the child is old enough to choose good and reject evil, Isaiah says, the lands of the two attacking kings will be deserted (Isaiah 7:16). Ahaz instead puts his trust in Assyria.",
          "Two more oracles speak of a royal child. “For a child is born to us, and a son is given to us, and the government is upon his shoulder: and his name shall be called Wonderful, Counsellor, God the Mighty, the Father of the world to come, the Prince of Peace” (Isaiah 9:6, Douay-Rheims). He will sit on David's throne and uphold it with justice for ever (Isaiah 9:7). And “there shall come forth a rod out of the root of Jesse”, on whom the Spirit of the LORD will rest, the spirit of wisdom and understanding, counsel and might, knowledge and the fear of the LORD; he will judge the poor with righteousness, and the wolf shall dwell with the lamb (Isaiah 11:1–9, Douay-Rheims).",
          "In their first setting these oracles promised that God would keep his promise to David in a time of crisis; many scholars think Isaiah 9 first celebrated the birth or crowning of a king of Judah. The Biblical Commission notes that such prophecies tended more and more to paint a portrait of an ideal king who would bring in the reign of God (Pontifical Biblical Commission, 2001, paragraph 62). The Church sees in Isaiah 11 the Messiah on whom the Spirit rests (CCC 712); the gifts named there are the root of the Christian tradition of the seven gifts of the Holy Spirit, explained in [The Spirit promised in the Old Testament](/topic/confirmation#the-spirit-promised-in-the-old-testament).",
        ],
        note: {
          title: "Four ways of reading Isaiah 7:14",
          paragraphs: [
            "In its first setting: the sign was given to Ahaz during the war of about 735–732 BC, and its time frame points to a child born in his own day. The Hebrew word ‘almah means a young woman of marriageable age; it does not by itself say whether she is a virgin.",
            "In Jewish interpretation: Jewish readers have understood the sign of a child of Isaiah's own time; Rashi, for example, explains “the young woman” as the prophet's own wife (Rashi on Isaiah 7:14). This is a serious reading of the text in its setting, not a refusal to see.",
            "In the New Testament: the Septuagint, the Greek translation made by Jews before Christ, rendered ‘almah as parthenos, “virgin”. Matthew quotes the Greek and sees the sign fulfilled in Jesus' conception by the Holy Spirit (Matthew 1:22–23).",
            "In Christian faith: the Church sees the virginal conception as the fulfilment of the promise given through Isaiah (CCC 497). Its faith in the virginal conception rests on the Gospels themselves, not on the meaning of one Hebrew word. The Biblical Commission calls the Christian reading a retrospective perception, made in the light of Christ, and says that Christians can and ought to admit that the Jewish reading is a possible one (2001, paragraphs 21–22). More on the virginal conception: [A virgin shall conceive](/topic/who-is-mary#a-virgin-shall-conceive).",
          ],
        },
      },
      {
        id: "micah",
        title: "Micah: what the LORD requires",
        paragraphs: [
          "Micah comes from Moresheth, a country town in the lowlands of Judah, and prophesies in the days of Jotham, Ahaz and Hezekiah. He accuses Jerusalem's leaders of building Zion with blood: its judges take bribes, its priests teach for hire, its prophets divine for money, and still they say that the LORD is among them and no harm can come (Micah 3:9–12). He warns that Zion will be plowed like a field. A century later, when Jeremiah is on trial for saying something similar, elders remember Micah's words and how King Hezekiah listened to them, and Jeremiah's life is spared (Jeremiah 26:16–19).",
          "In a courtroom scene God calls his people to account: what has he done to weary them, he who brought them out of Egypt (Micah 6:1–5)? Should they come with thousands of rams, or even offer their firstborn? “I will shew thee, O man, what is good, and what the Lord requireth of thee: Verily to do judgment, and to love mercy, and to walk solicitous with thy God” (Micah 6:8, Douay-Rheims). Micah also promises a ruler from little Bethlehem: “his going forth is from the beginning, from the days of eternity” (Micah 5:2, Douay-Rheims), and ends with a God who delights in mercy and casts his people's sins into the depths of the sea (Micah 7:18–20).",
        ],
      },
      {
        id: "hezekiah-and-sennacherib",
        title: "Hezekiah and the Assyrian threat",
        paragraphs: [
          "Hezekiah, the son of Ahaz, is one of the kings Scripture praises most (2 Kings 18:1–5). He removes the shrines on the high places and breaks the bronze serpent Moses had made, because people had begun burning incense to it, and “he trusted in the Lord, the God of Israel” (2 Kings 18:5; 4 Kings 18:5 in the Douay-Rheims). Chronicles adds that he invited the people of the fallen north as well as Judah to keep the Passover in Jerusalem (2 Chronicles 30). He prepares Jerusalem for siege, bringing water into the city through a tunnel (2 Kings 20:20).",
          "When Hezekiah rebels against Assyria, the new king, Sennacherib, invades Judah and takes its fortified cities. Hezekiah pays a heavy tribute, stripping gold from the Temple doors (2 Kings 18:13–16). An Assyrian officer stands outside the walls of Jerusalem and mocks the people's trust in their God, who will save them no more than the gods of other nations saved theirs (2 Kings 18:17–35). Hezekiah goes to the Temple and prays, and Isaiah sends word that the Assyrian king will not enter the city. Kings tells that the angel of the LORD struck the Assyrian camp, and Sennacherib went home to Nineveh, where his own sons later killed him (2 Kings 19).",
          "The story ends with a warning. When envoys come from Babylon, Hezekiah proudly shows them all his treasures, and Isaiah tells him that one day everything in his house will be carried off to Babylon (2 Kings 20:12–19). Even the best of kings is not beyond criticism; Isaiah had also warned against seeking safety in alliances with Egypt rather than in God (Isaiah 30:1–7, 15).",
        ],
        note: {
          title: "What history can say about Sennacherib's campaign",
          paragraphs: [
            "Assyrian sources: Sennacherib's own annals, inscribed on clay prisms, describe his campaign of 701 BC: he took many fortified towns of Judah, received heavy tribute, and shut Hezekiah up in Jerusalem “like a caged bird” (Joe Price, below). Reliefs from his palace at Nineveh, now in the British Museum, show the siege of the Judean city of Lachish and its people led away. These are royal propaganda, made to display an invincible king.",
            "In Jerusalem: a tunnel cut through the rock to bring water from the Gihon spring into the city still survives. An inscription found in it in 1880 describes the moment the two teams of diggers met; most scholars date it to Hezekiah's reign (Christopher Rollston, below). Many jar handles stamped “belonging to the king” and a seal impression bearing Hezekiah's name are also associated with his reign (Joe Price, below).",
            "What it shows and what it does not: both the Assyrian and the biblical accounts agree that Judah was devastated, that Hezekiah paid tribute, and that Jerusalem was not taken. They differ on why. Sennacherib claims victory; Kings tells of a deliverance by God; many historians conclude that Judah emerged as a weakened vassal of Assyria (Shana Zaia, below). The destruction of the Assyrian army in 2 Kings 19:35 cannot be checked by historical evidence, and faith does not depend on reconstructing it.",
          ],
        },
      },
      {
        id: "shebna-and-eliakim",
        title: "Shebna, Eliakim and the key of David",
        paragraphs: [
          "Among Isaiah's oracles is one against a single official. Shebna is over the household (Isaiah 22:15), the steward of the royal palace, the highest office under the king, and he is carving a splendid tomb for himself. Isaiah announces that God will throw him out of office and give his robe, his sash and his authority to Eliakim son of Hilkiah, who will be “a father to the inhabitants of Jerusalem” (Isaiah 22:15–21, Douay-Rheims). “And I will lay the key of the house of David upon his shoulder: and he shall open, and none shall shut: and he shall shut, and none shall open” (Isaiah 22:22, Douay-Rheims). In the account of Sennacherib's siege Eliakim is indeed over the household, and Shebna is the scribe (2 Kings 18:18).",
          "The steward's office was a delegated authority. Eliakim does not own the palace; he governs it in the king's name, and his key is the sign of that trust. The office also outlasts the person who holds it: Shebna can be removed and Eliakim installed, and the oracle ends by warning that Eliakim too will fall if his family leans on him (Isaiah 22:23–25). The Aramaic Targum later understood the key as the power to govern the sanctuary and the royal house.",
          "Centuries later Jesus says to Peter, “I will give to thee the keys of the kingdom of heaven. And whatsoever thou shalt bind upon earth, it shall be bound also in heaven” (Matthew 16:19, Douay-Rheims). Matthew does not quote Isaiah, but many scholars hear Isaiah 22 behind the image, and Catholics read it this way: Jesus, the Son of David, entrusts to Peter a steward's authority over his household, the Church (CCC 553). Revelation applies the key of David to Christ himself (Revelation 3:7); in the Catholic reading the King keeps his own authority while he entrusts the keys to his steward.",
        ],
        note: {
          title: "What Isaiah 22 shows, and what it does not",
          paragraphs: [
            "In its setting: Isaiah 22 is about two officials of Hezekiah's court in the late eighth century BC. It is not a prediction of Peter or of the papacy.",
            "As background: it shows what “the key of the house of David” meant in Judah: authority delegated by the king to a chief steward, in an office that could pass from one holder to another. Reading Matthew 16:19 against this background is an interpretation, widely shared, of what Jesus' image would have meant.",
            "As an argument: Isaiah 22 does not by itself prove the Catholic teaching on Peter and his successors. That teaching rests on the whole witness of the New Testament about Peter and on the life of the Church from the first centuries, as the Catechism and the explanations linked here set out. What is explicit and what is inferred: [Isaiah 22 in its setting](/topic/peter-the-rock#isaiah-22-in-its-setting) and [From Isaiah to Matthew](/topic/peter-the-rock#from-isaiah-to-matthew); on the bishops who succeed the apostles, [Apostles and successors](/topic/apostolic-succession#apostles-and-successors).",
          ],
        },
      },
      {
        id: "jonah",
        title: "Jonah and Nineveh",
        paragraphs: [
          "Kings mentions a prophet named Jonah son of Amittai in the days of Jeroboam II (2 Kings 14:25). The book of Jonah tells how God sends him to Nineveh, the great city of Assyria, to warn it, and Jonah runs the other way, boarding a ship for Tarshish. In a storm the pagan sailors pray while Jonah sleeps; thrown overboard at his own request, he is swallowed by a great fish and prays from its belly (Jonah 1–2). Sent again, he walks into Nineveh with a one-line message of doom. To his dismay the whole city repents, from the king to the cattle, and God spares it (Jonah 3).",
          "Jonah is angry: he knew God was “a gracious and merciful God, patient, and of much compassion” (Jonah 4:2, Douay-Rheims). The book ends with God's question to him: “And shall I not spare Ninive, that great city, in which there are more than a hundred and twenty thousand persons, that know not how to distinguish between their right hand and their left, and many beasts?” (Jonah 4:11, Douay-Rheims). The question is left open for the reader. Jews read the whole book on the afternoon of Yom Kippur, the Day of Atonement, because it tells of Nineveh's repentance (Talmud, Megillah 31a).",
          "The book is set in the eighth century but was probably written after the exile, and it is told with irony and exaggeration; many interpreters read it as a teaching story, something like a parable (see the introduction to Jonah, below). Its message does not depend on settling that question: God's mercy reaches even the enemies of his people. Jesus speaks of “the sign of Jonas the prophet”, and says that the men of Nineveh repented at Jonah's preaching, and “behold a greater than Jonas here” (Matthew 12:39–41, Douay-Rheims).",
        ],
      },
      {
        id: "josiahs-reform",
        title: "Manasseh, Josiah and the rise of Babylon",
        paragraphs: [
          "Hezekiah's son Manasseh reigns longer than any king of Judah and undoes his father's reforms. He rebuilds the high places, puts altars to the stars in the Temple courts, makes his own son pass through the fire, and fills Jerusalem with innocent blood (2 Kings 21:1–16). Kings holds his sins responsible for the disaster to come (2 Kings 24:3–4). Chronicles adds that he was taken captive to Babylon, humbled himself before God, and was restored (2 Chronicles 33:10–17); the two books give different portraits of the same king.",
          "His grandson Josiah becomes king as a boy. While the Temple is being repaired, the high priest Hilkiah reports, “I have found the book of the law in the house of the Lord” (2 Kings 22:8; 4 Kings 22:8 in the Douay-Rheims). Josiah tears his clothes when he hears it read and sends to consult the prophetess Huldah, who confirms that judgment will come but that Josiah will not live to see it (2 Kings 22:11–20). He gathers the people to renew the covenant, removes the shrines of other gods and the high places, including Jeroboam's altar at Bethel, and celebrates a great Passover (2 Kings 23:1–23). “There was no king before him like unto him, that returned to the Lord with all his heart” (2 Kings 23:25; 4 Kings 23:25 in the Douay-Rheims). Many scholars think the book found in the Temple was an early form of Deuteronomy.",
          "In Josiah's time the prophet Zephaniah announces the day of the LORD against the proud and promises a humble and poor remnant who will trust in God's name (Zephaniah 3:12); he also sees the nations brought to “call upon the name of the Lord” and to serve him together (Zephaniah 3:9, Douay-Rheims). Josiah is killed at Megiddo by Pharaoh Necho (2 Kings 23:29). Assyria collapses: the prophet Nahum's fierce poem celebrates the fall of Nineveh, the city whose cruelty had terrorized the region. Babylon takes Assyria's place, and the prophet Habakkuk asks how God can use so ruthless a nation (Habakkuk 1:12–17), and receives the answer, “the just shall live in his faith” (Habakkuk 2:4, Douay-Rheims). Judah's last years have begun.",
        ],
        note: {
          title: "Reading Nahum alongside Jonah",
          paragraphs: [
            "A hard book: Nahum rejoices over the destruction of Nineveh in violent images. It gives voice to peoples who had suffered Assyria's cruelty, and its theme is that God will not let oppression stand for ever.",
            "Not a warrant for hatred: neither Nahum nor any other oracle against a nation gives anyone a reason to hate a people today. The same Bible includes Jonah, in which God spares Nineveh and questions his prophet for wanting it destroyed.",
            "Dates and composition: Nineveh fell in 612 BC. Josiah's reform is usually dated to his eighteenth year, about 622 BC, and his death to 609 BC. Many scholars think a first edition of the history from Deuteronomy to Kings was written in Josiah's reign and revised during the exile (Steven L. McKenzie, below).",
          ],
        },
      },
      {
        id: "the-prophets-in-the-light-of-christ",
        title: "The prophets in the light of Christ",
        paragraphs: [
          "As in earlier eras, this section first recalls the prophets' own setting, then names what the New Testament says explicitly, and then marks what belongs to later Christian reading. The Biblical Commission warns that reading the Old Testament as Christians does not mean finding direct references to Jesus everywhere; the Christian sees in the light of Christ a further meaning, and “it cannot be said … that Jews do not see what has been proclaimed in the text” (Pontifical Biblical Commission, 2001, paragraph 21).",
          "What the New Testament says. John the Baptist comes in the spirit of Elijah: Jesus says of him, “he is Elias that is to come” (Matthew 11:14, Douay-Rheims), echoing Malachi's promise that Elijah would return (Malachi 4:5–6 in the King James Version, 3:23–24 in Catholic Bibles). Elijah and Moses appear with Jesus at the Transfiguration (Mark 9:2–8; CCC 2583). In the synagogue at Nazareth Jesus recalls the widow of Zarephath and Naaman the Syrian, foreigners to whom Elijah and Elisha were sent (Luke 4:25–27). Matthew reads Jesus' birth in the light of Isaiah 7:14 and Micah 5:2 (Matthew 1:23; 2:6), and his ministry in Galilee in the light of Isaiah 9:1–2 (Matthew 4:13–16). Jesus quotes Hosea 6:6 (Matthew 9:13) and points to the sign of Jonah (Matthew 12:39–41). Paul takes Habakkuk's words, “The just man liveth by faith” (Romans 1:17, Douay-Rheims), as a key to the Gospel.",
          "Later reading. Christians have heard echoes of Elisha in Jesus' feeding of the crowds and his care for the poor, and of Elijah's ascent in the mystery of the Ascension; these are echoes and comparisons, not things the New Testament states. The reading of Matthew 16:19 against Isaiah 22 is an interpretation explained in the note above. The seraphim's “Holy, holy, holy” lives on in the Church's praise at every Mass.",
          "Why it matters. The prophets' call to justice runs straight into the Church's social teaching: “it is by what they have done for the poor that Jesus Christ will recognize his chosen ones” (CCC 2443), as [Rooted in the Gospel](/topic/what-is-catholic-social-teaching#rooted-in-the-gospel) explains. Their call to conversion is the call Jesus took up (CCC 1430), and their hope for a king of David's line and for God's Spirit points toward what the next eras tell. Jewish tradition still waits for Elijah, who will come, the Mishnah says, to make peace in the world (Mishnah Eduyot 8:7).",
        ],
      },
    ],
    people: [
      { name: "Rehoboam", section: "two-kingdoms", line: "Solomon's son, whose harsh answer splits the kingdom; he keeps Judah." },
      { name: "Jeroboam", section: "two-kingdoms", line: "First king of the northern kingdom, who sets up golden calves at Bethel and Dan." },
      { name: "Omri", section: "the-house-of-omri", line: "Army commander who founds a powerful northern dynasty and builds Samaria." },
      { name: "Ahab", section: "the-house-of-omri", line: "Omri's son, king of the northern kingdom, who promotes the worship of Baal and takes Naboth's vineyard." },
      { name: "Jezebel", section: "naboths-vineyard", line: "Ahab's queen from Sidon, who persecutes the LORD's prophets and arranges Naboth's death." },
      { name: "Elijah", section: "elijah", line: "Prophet of the northern kingdom who confronts Ahab on Mount Carmel and hears God in a still small voice." },
      { name: "The widow of Zarephath", section: "elijah", line: "A foreign widow who shares her last food with Elijah, and whose son is restored to life." },
      { name: "Naboth", section: "naboths-vineyard", line: "A man of Jezreel who will not sell his family's inheritance and is killed through false testimony." },
      { name: "Elisha", section: "elisha", line: "Elijah's disciple and successor, who helps the poor, raises a child and heals Naaman." },
      { name: "Naaman", section: "elisha", line: "Commander of the army of Aram, healed in the Jordan, who comes to know Israel's God." },
      { name: "Amos", section: "amos", line: "A herdsman from Judah sent to the northern kingdom to demand justice for the poor." },
      { name: "Hosea", section: "hosea", line: "Prophet of the northern kingdom who speaks of God's faithful, tender love for an unfaithful people." },
      { name: "Isaiah", section: "isaiah", line: "Prophet in Jerusalem, called in a vision of God's holiness, who counsels kings to trust God." },
      { name: "Ahaz", section: "immanuel", line: "King of Judah who refuses Isaiah's counsel and turns to Assyria; he receives the sign of Immanuel." },
      { name: "Micah", section: "micah", line: "Prophet from the Judean countryside who asks what the LORD requires: justice, mercy and humility." },
      { name: "Hezekiah", section: "hezekiah-and-sennacherib", line: "King of Judah who reforms worship and trusts God when Sennacherib besieges Jerusalem." },
      { name: "Sennacherib", section: "hezekiah-and-sennacherib", line: "King of Assyria who invades Judah and besieges Jerusalem." },
      { name: "Shebna and Eliakim", section: "shebna-and-eliakim", line: "Stewards of Hezekiah's palace; Isaiah announces that the key of the house of David will pass from one to the other." },
      { name: "Jonah", section: "jonah", line: "A reluctant prophet sent to Nineveh, angry when God spares the city." },
      { name: "Manasseh", section: "josiahs-reform", line: "Hezekiah's son, whose long reign undoes his father's reforms." },
      { name: "Huldah", section: "josiahs-reform", line: "The prophetess Josiah consults about the book of the law found in the Temple." },
      { name: "Josiah", section: "josiahs-reform", line: "King of Judah who renews the covenant and reforms worship; he dies at Megiddo." },
    ],
    readings: [
      { passage: "1 Kings 12:1–20", url: bible("1kings/12"), why: "The kingdom divided." },
      { passage: "1 Kings 18:20–39", url: bible("1kings/18"), why: "Elijah on Mount Carmel." },
      { passage: "1 Kings 19:1–18", url: bible("1kings/19"), why: "Elijah at Horeb: the still small voice." },
      { passage: "1 Kings 21", url: bible("1kings/21"), why: "Naboth's vineyard." },
      { passage: "2 Kings 5:1–19", url: bible("2kings/5"), why: "Elisha and the healing of Naaman." },
      { passage: "Amos 5:14–24", url: bible("amos/5"), why: "The call for justice to flow like water, and righteousness like an unfailing stream." },
      { passage: "Hosea 11:1–9", url: bible("hosea/11"), why: "God's love for Israel, like a parent's for a child." },
      { passage: "Isaiah 6:1–8", url: bible("isaiah/6"), why: "Isaiah's call in the Temple." },
      { passage: "Isaiah 7:1–17", url: bible("isaiah/7"), why: "Ahaz and the sign of Immanuel." },
      { passage: "Isaiah 11:1–10", url: bible("isaiah/11"), why: "The shoot from the stump of Jesse." },
      { passage: "Isaiah 22:15–25", url: bible("isaiah/22"), why: "Shebna, Eliakim and the key of the house of David." },
      { passage: "Micah 6:1–8", url: bible("micah/6"), why: "What the LORD requires." },
      { passage: "2 Chronicles 30:1–12", url: bible("2chronicles/30"), why: "Hezekiah invites north and south to keep the Passover in Jerusalem." },
      { passage: "2 Kings 19:14–37", url: bible("2kings/19"), why: "Hezekiah's prayer, Isaiah's answer and Jerusalem's deliverance." },
      { passage: "Jonah 3–4", url: bible("jonah/3"), why: "Nineveh repents, and God questions his angry prophet." },
      { passage: "2 Kings 22:1–23:3", url: bible("2kings/22"), why: "The book of the law found, Huldah, and Josiah's covenant." },
      { passage: "Habakkuk 2:1–4", url: bible("habakkuk/2"), why: "The just shall live by faith." },
      { passage: "Zephaniah 3:9–20", url: bible("zephaniah/3"), why: "A humble remnant, and God rejoicing over his people." },
      { passage: "Luke 4:16–30", url: bible("luke/4"), why: "A New Testament reading: Jesus at Nazareth recalls Elijah and Elisha." },
    ],
    leads: {
      nt: [
        "John the Baptist comes in the spirit and power of Elijah (Luke 1:17), and Jesus says he is the Elijah who was to come (Matthew 11:14; 17:10–13).",
        "Moses and Elijah, the Law and the Prophets, speak with Jesus at the Transfiguration (Mark 9:2–8).",
        "At Nazareth Jesus recalls Elijah's widow of Zarephath and Elisha's Naaman, foreigners touched by God's mercy (Luke 4:25–27).",
        "Matthew reads Jesus' birth and ministry in the light of Isaiah 7:14, Micah 5:2 and Isaiah 9:1–2 (Matthew 1:23; 2:6; 4:13–16).",
        "Jesus quotes Hosea, “I will have mercy and not sacrifice” (Matthew 9:13, Douay-Rheims), and gives the sign of Jonah (Matthew 12:39–41).",
        "Jesus gives Peter the keys of the kingdom (Matthew 16:19), and Revelation calls Christ the one who has the key of David (Revelation 3:7).",
      ],
      tradition: [
        "Elijah as the father of the prophets and a model of prayer, whose plea on Carmel the Eastern liturgies echo in the Eucharistic epiclesis (CCC 2582–2583).",
        "The Sanctus at every Mass, joining the seraphim's “Holy, holy, holy” (Isaiah 6:3; CCC 1352).",
        "The virginal conception seen as the fulfilment of Isaiah 7:14 (CCC 497), and the seven gifts of the Holy Spirit drawn from Isaiah 11:2 (CCC 1831).",
        "The power of the keys entrusted to Peter (CCC 553), with Isaiah 22 as its Old Testament background.",
        "The prophets' defense of the poor in the Church's social teaching (CCC 2443–2449).",
      ],
      jewish: [
        "Elijah awaited as the herald of redemption, who will come to make peace in the world (Mishnah Eduyot 8:7).",
        "The book of Jonah read on the afternoon of Yom Kippur, for Nineveh's repentance (Talmud, Megillah 31a).",
        "Isaiah 7:14 read of a child born in Ahaz's own day, such as the prophet's son (Rashi on Isaiah 7:14).",
        "The prophets' words read in the synagogue each Sabbath after the Torah, as the haftarah.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/confession#the-prophets-call", label: "The prophets' call" },
        { href: "/topic/who-is-mary#a-virgin-shall-conceive", label: "A virgin shall conceive" },
        { href: "/topic/peter-the-rock#isaiah-22-in-its-setting", label: "Isaiah 22 in its setting" },
        { href: "/topic/peter-the-rock#what-is-explicit-and-what-is-inferred", label: "What is explicit and what is inferred" },
        { href: "/topic/confirmation#the-spirit-promised-in-the-old-testament", label: "The Spirit promised in the Old Testament" },
        { href: "/topic/what-is-catholic-social-teaching#rooted-in-the-gospel", label: "Rooted in the Gospel" },
        { href: "/topic/salvation-history#the-prophets-and-a-new-covenant", label: "The prophets and a new covenant" },
        { href: "/topic/how-to-read-the-bible#reading-the-old-testament", label: "Reading the Old Testament" },
      ],
      lessons: ["church-and-jewish-people"],
      resources: ["st-yale-ot-15", "yale-rlst145-lecture-16", "st-yale-ot-17", "yale-rlst145-lecture-18", "yale-rlst145-lecture-14", "bibleodyssey-nakhai-divided-monarchy", "bibleodyssey-tappy-samaria", "bibleodyssey-gass-mesha-stela", "bibleodyssey-zaia-assyria", "bibleodyssey-ballentine-judah", "bibleodyssey-price-hezekiah", "bibleodyssey-rollston-siloam", "bibleodyssey-williamson-isaiahs", "bibleodyssey-macwilliam-marriage-metaphors", "bibleodyssey-houston-social-justice", "bibleodyssey-mckenzie-deuteronomistic-history", "nabre-intro-isaiah", "nabre-intro-jonah", "pbc-jewish-people-2001", "sefaria-rashi-isaiah-7-14", "targum-isaiah-22", "sefaria-megillah-31a", "sefaria-mishnah-eduyot-8-7", "video-pitre-papacy-keys", "bk-bergsma-pitre-ot"],
    },
  },
  {
    status: "published",
    number: 8,
    slug: "exile-and-restoration",
    title: "Exile and Restoration",
    short: "The fall of Jerusalem, exile in Babylon, the return and the rebuilding of the Temple.",
    told: "2 Kings 24–25; 2 Chronicles 36; Jeremiah; Lamentations; Ezekiel; Isaiah 40–66; Daniel; Psalm 137; Ezra; Nehemiah; Haggai; Zechariah; Malachi; Obadiah; Baruch",
    when: "Scripture sets these events from Judah's last kings to the generations after the return from Babylon, under the kings of Persia. Babylonian and Persian records help historians date several of them, though some dates and the order of Ezra and Nehemiah are debated. See the notes “What history can say” below.",
    description: "2 Kings 24–25, Jeremiah, Lamentations, Ezekiel, Isaiah 40–66, Daniel, Ezra, Nehemiah and the prophets of the return: Judah's last kings, Jeremiah, the destruction of Jerusalem and the First Temple, life in exile, Ezekiel's new heart and the dry bones, the new covenant, the suffering servant, Daniel and the son of man, Cyrus and the return, the Second Temple, and Ezra and Nehemiah.",
    contentNote: "This era includes siege, famine, the destruction of a city and its Temple, the killing of children before their father's eyes, deportation, grief, persecution, and a psalm that ends with a cry for revenge on the enemy's children. It also includes prophetic images of a city as an unfaithful woman punished with violence, and the breaking up of marriages with foreign wives. They are told here without graphic detail. Telling them is not approving them, and nothing here explains anyone's suffering, then or now, as a punishment for their own sins.",
    intro: [
      "The kingdom of Judah outlives its northern neighbor by more than a century, but its last years are a time of crisis. Babylon replaces Assyria as the great power, Judah's kings rebel, and the Babylonian army takes Jerusalem twice. The second time the city and Solomon's Temple are burned, the line of kings comes to an end, and many of the people are taken away to Babylon. It is the greatest disaster in the Old Testament, and much of the Old Testament as we have it was shaped by people trying to understand it.",
      "Yet the exile is also a time of astonishing hope. Jeremiah promises a new covenant written on the heart; Ezekiel sees dry bones live again; the prophet of Isaiah 40–55 cries “Be comforted, be comforted, my people” (Isaiah 40:1, Douay-Rheims). When Persia conquers Babylon, exiles begin to return, rebuild the Temple and gather to hear the law of Moses read. This era follows the story from the last kings of Judah to the community of the Second Temple.",
    ],
    sections: [
      {
        id: "judahs-last-kings",
        title: "Judah's last kings",
        paragraphs: [
          "After Josiah's death at Megiddo, Judah is caught between Egypt and Babylon. Pharaoh Necho deposes Josiah's son Jehoahaz and puts his brother Jehoiakim on the throne; then Nebuchadnezzar of Babylon defeats Egypt and Jehoiakim becomes his vassal (2 Kings 23:31–24:1). Jehoiakim rebels and dies, and his young son Jehoiachin surrenders Jerusalem to the Babylonian army. Jehoiachin, the royal family, the officials, craftsmen and many others, among them the priest Ezekiel, are taken to Babylon, with treasures from the Temple and the palace (2 Kings 24:8–16).",
          "Nebuchadnezzar makes Jehoiachin's uncle Zedekiah king. Zedekiah too rebels, trusting in Egypt. The Babylonian army returns and besieges Jerusalem until famine grips the city. When the wall is breached, Zedekiah flees, is captured, sees his sons killed and is blinded and taken in chains to Babylon (2 Kings 24:17–25:7). A month later the Babylonian commander burns the Temple, the palace and the houses of Jerusalem, breaks down its walls and carries off more of the people. Some of the poorest are left to tend the vineyards and fields (2 Kings 25:8–12).",
          "Babylon appoints Gedaliah, a Judean official, as governor at Mizpah, but he is murdered, and many of those left behind flee to Egypt for fear of reprisal, taking Jeremiah with them (2 Kings 25:22–26; Jeremiah 40–43). Kings ends with a small sign of hope: many years later Jehoiachin is released from prison in Babylon and eats at the king's table (2 Kings 25:27–30). David's line survives.",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "Babylonian records: a Babylonian Chronicle tablet in the British Museum records that in Nebuchadnezzar's seventh year he besieged “the city of Judah”, seized it on the second day of the month Addaru and captured its king, in the late winter or early spring of 597 BC. It agrees with 2 Kings 24 in outline (Laurie Pearce, below). No Babylonian account of the destruction of Jerusalem survives.",
            "Jehoiachin in Babylon: administrative lists from Nebuchadnezzar's palace in Babylon record food rations for Jehoiachin, the king of Judah, and five of his sons, among other foreign captives. They show the exiled king and his household living as royal dependents, in keeping with 2 Kings 25:27–30 (Laurie Pearce, below).",
            "The destruction: excavations have found evidence of this destruction across Jerusalem (Erin Darby, below). Scholars date the fall of Jerusalem to 587 or 586 BC; the difference comes from how the reigns and calendars in the Bible and in Babylonian records are matched (Tamara Cohn Eskenazi and Bob Becking, below).",
            "How many were taken: the numbers in the Bible differ. Kings speaks of ten thousand in the first deportation (2 Kings 24:14), while Jeremiah lists three deportations totalling four thousand six hundred persons (Jeremiah 52:28–30), perhaps counting only men or only certain groups. Many people remained in the land, so the idea that Judah was left empty is not accurate (Bob Becking, below).",
          ],
        },
      },
      {
        id: "jeremiah",
        title: "Jeremiah",
        paragraphs: [
          "Jeremiah comes from a priestly family at Anathoth, near Jerusalem, and is called while still young, in Josiah's thirteenth year (Jeremiah 1:1–2). God tells him, “Before I formed thee in the bowels of thy mother, I knew thee” (Jeremiah 1:5, Douay-Rheims); he protests that he is only a child, and God touches his mouth and sends him. For some forty years he speaks through the reigns of Judah's last kings to the destruction of Jerusalem.",
          "His most dangerous sermon is at the gate of the Temple. The people say, “The temple of the Lord, the temple of the Lord, it is the temple of the Lord” (Jeremiah 7:4, Douay-Rheims), as if the Temple guaranteed their safety whatever they did. Jeremiah tells them it will not protect them while they oppress the stranger, the orphan and the widow, shed innocent blood and follow other gods (Jeremiah 7:1–15). He is put on trial for his life and spared (Jeremiah 26). Later he is beaten and put in the stocks, his scroll is cut up and burned by King Jehoiakim, and during the siege he is lowered into a muddy cistern to die, until an Ethiopian official of the palace, Ebed-melech, pulls him out (Jeremiah 20:1–2; 36; 38:1–13).",
          "Jeremiah suffers inwardly too. In laments sometimes called his confessions he accuses God of deceiving him and curses the day he was born (Jeremiah 20:7–18); yet he cannot keep silent: God's word is “in my heart as a burning fire, shut up in my bones” (Jeremiah 20:9, Douay-Rheims). He weeps over his people, and in the darkest days he buys a field in his home town as a sign that houses and fields will one day be bought again in the land (Jeremiah 32:6–15).",
          "To the exiles already in Babylon he sends a letter: build houses, plant gardens, marry, “And seek the peace of the city, to which I have caused you to be carried away captives; and pray to the Lord for it” (Jeremiah 29:7, Douay-Rheims). The exile will be long, seventy years in round figures, but God has plans for their welfare, a future and a hope (Jeremiah 29:4–14). The book of Baruch, named after Jeremiah's scribe, continues this voice with a prayer of confession and a poem on wisdom given to Israel in the law.",
        ],
      },
      {
        id: "the-fall-of-jerusalem",
        title: "The fall of Jerusalem",
        paragraphs: [
          "Scripture describes the end in a few sober verses: the Temple, the king's house and the houses of Jerusalem burned, the bronze pillars broken up, the vessels carried away (2 Kings 25:9–17). For the people of Judah it was more than a military defeat. The Temple where God had made his name dwell was gone; the land promised to Abraham was lost; the king of David's line, whom God had promised to establish for ever, was a prisoner. Every pillar of their life with God seemed to have fallen.",
          "The books of Kings and the prophets read the disaster as judgment on generations of unfaithfulness, as the covenant blessings and curses had warned (Deuteronomy 28). They do not say that every person who suffered deserved it: Jeremiah himself, faithful to the end, suffers with the rest, and the poems of Lamentations ask God how long his anger will last. The Catechism speaks of the exile as the apparent failure of the promises, which in fact revealed God's mysterious faithfulness and the beginning of a promised restoration (CCC 710).",
          "Jews still mourn the destruction of both Temples on the Ninth of Av, a fast day in high summer; the Mishnah lists the destruction of the First Temple among the disasters that happened on that day (Mishnah Taanit 4:6). Lamentations is read in the synagogue on that night.",
        ],
      },
      {
        id: "lamentations",
        title: "Lamentations and the songs of exile",
        paragraphs: [
          "Lamentations is five poems of grief for Jerusalem. The first begins, “How doth the city sit solitary that was full of people! how is the mistress of the Gentiles become as a widow” (Lamentations 1:1, Douay-Rheims). Four of the poems are acrostics, each verse or group of verses beginning with the next letter of the Hebrew alphabet, as if grief were being spoken from A to Z. They describe hunger, death and shame without softening them, confess sin, protest to God and ask him to look and see.",
          "At the center of the book is hope that does not deny the pain: “The mercies of the Lord that we are not consumed: because his commiserations have not failed. … They are new every morning, great is thy faithfulness” (Lamentations 3:22–23, Douay-Rheims). The book ends not with an answer but with a prayer: restore us to yourself, unless you have utterly rejected us (Lamentations 5:21–22). Lamentations gives permission to grieve before God; for centuries the Church sang it at the night Office of the last days of Holy Week.",
          "Psalm 137 remembers the exiles' grief: “Upon the rivers of Babylon, there we sat and wept: when we remembered Sion” (Psalm 137:1; Psalm 136:1 in the Douay-Rheims). Their captors ask for a song of Zion, and they answer, “How shall we sing the song of the Lord in a strange land?” (Psalm 137:4; Psalm 136:4 in the Douay-Rheims). They promise never to forget Jerusalem.",
        ],
        note: {
          title: "The end of Psalm 137",
          paragraphs: [
            "The hard verses: the psalm ends by blessing whoever will repay Babylon and dash its little ones against the rock (Psalm 137:8–9). Edom, which joined in Jerusalem's plunder, is condemned too, as in the short book of Obadiah.",
            "How the Church reads it: the Biblical Commission says that such cries must be understood as the lament of people who have suffered terribly, expressed in the exaggerated language of grief; they are metaphors, and they hand over to God the justice the sufferer cannot obtain, rather than taking revenge (The Inspiration and Truth of Sacred Scripture, 2014, paragraphs 128–130). They are not a model for how to treat any person, still less a child. Jesus taught his disciples to love their enemies and pray for those who persecute them (Matthew 5:44).",
          ],
        },
      },
      {
        id: "faith-in-exile",
        title: "Faith far from Jerusalem",
        paragraphs: [
          "The exiles in Babylon were not slaves in chains. Many lived in their own settlements, worked the land, traded and kept their family and community life, as Jeremiah's letter assumed (Jeremiah 29:5–7). The great question was not how to survive but how to remain God's people without the land, the king and the Temple. Could God be worshipped in a foreign land?",
          "Through Ezekiel God answers that he himself will be with them: “I will be to them a little sanctuary in the countries whither they are come” (Ezekiel 11:16, Douay-Rheims). The rabbis of the Talmud later understood this “little sanctuary” to mean the synagogues and houses of study of the Jewish communities in Babylonia (Talmud, Megillah 29a). Daniel, in the stories set in Babylon, prays three times a day with his windows open toward Jerusalem (Daniel 6:10, King James Version; 6:11 in Catholic Bibles).",
          "In exile and after it, the people's life with God came to center ever more on what could be carried anywhere: the Sabbath, the covenant sign of circumcision, prayer, repentance, the study of the law, and the sacred writings. Many scholars think much of the Old Testament was gathered, edited and given its lasting shape in these generations. This was not a falling away from Israel's faith but its renewal under the most difficult conditions, and the Jewish people's life of prayer, Torah and Sabbath that grew from it is a living faith in its own right, not an incomplete Christianity. The Catechism says the Jewish faith is already a response to God's revelation in the Old Covenant (CCC 839).",
        ],
        note: {
          title: "What history can say about the exiles",
          paragraphs: [
            "Settlements: cuneiform tablets from a town in Babylonia called Āl-Yāhūdu, “Judahtown”, first attested in 572 BC, show people with distinctive Judean names settled together as a community and working newly reclaimed farmland. They were not treated as slaves (Laurie Pearce and Bob Becking, below).",
            "Synagogues: the beginnings of the synagogue are unclear. Some scholars have placed them in the exile, but there is no direct evidence of synagogues then; buildings for Jewish gatherings are clearly attested only centuries later, and they were common by the first century AD (Chad Spigel, below). This page does not claim that the synagogue began in the exile.",
            "Staying and returning: most exiles and their descendants seem to have stayed in Babylonia even after they were free to return, and a large Jewish community lived there for many centuries (Bob Becking, below).",
          ],
        },
      },
      {
        id: "ezekiel",
        title: "Ezekiel: the glory, a new heart and the dry bones",
        paragraphs: [
          "Ezekiel, a priest, is among those taken to Babylon with Jehoiachin. In the fifth year of that captivity, by the river Chebar (Ezekiel 1:1–3), he sees a storm cloud, living creatures, wheels full of eyes and, above them, a throne with “the likeness of the glory of the Lord” (Ezekiel 1:28; Ezekiel 2:1 in the Douay-Rheims). The glory of God is not confined to Jerusalem. God calls him “son of man”, a mortal, and sends him to a rebellious people, whether they hear or refuse to hear (Ezekiel 2:1–7).",
          "In a vision Ezekiel sees idolatry practiced in the Temple itself, and the glory of the LORD rising from the Temple and leaving the city by the east (Ezekiel 8–11). Before the fall of Jerusalem much of his preaching is hard: strange sign-actions, and oracles of judgment. Some of these use the image of Jerusalem as an unfaithful wife, in passages that need special care (see the note below).",
          "Ezekiel also rejects a fatalistic proverb: “The fathers have eaten sour grapes, and the teeth of the children are set on edge” (Ezekiel 18:2, Douay-Rheims). Each generation, each person, can turn to God and live: “For I desire not the death of him that dieth, saith the Lord God, return ye and live” (Ezekiel 18:32, Douay-Rheims). The chapter is a call to repentance and an assurance that no one is trapped by the past; it is not a teaching that every suffering is caused by the sufferer's own sins, a view Jesus himself rejected (John 9:1–3). The Church hears in it, as in all the prophets, the call to conversion and the mercy that answers it (see [Mercy in Israel, then and now](/topic/confession#mercy-in-israel-then-and-now)).",
          "After the fall, Ezekiel's message turns to restoration. God will shepherd his scattered flock himself and set over them one shepherd, his servant David (Ezekiel 34:11–24). He will cleanse them with clean water and give them a new heart: “I will give you a new heart, and put a new spirit within you: and I will take away the stony heart out of your flesh, and will give you a heart of flesh” (Ezekiel 36:26, Douay-Rheims). In a valley of dry bones God asks, “Son of man, dost thou think these bones shall live?” (Ezekiel 37:3, Douay-Rheims). The prophet speaks God's word, breath enters them and they stand up. God explains: “All these bones are the house of Israel” (Ezekiel 37:11, Douay-Rheims), who say their hope is lost; he will open their graves and bring them home to their land. Two sticks, for Judah and for Joseph, become one in Ezekiel's hand: north and south will be one people again (Ezekiel 37:15–28).",
          "The book ends with a long vision of a renewed Temple and land. The glory of the LORD returns to the house by the east gate (Ezekiel 43:1–5); a river flows from the Temple and brings life wherever it goes (Ezekiel 47:1–12); the city's name will be “The Lord is there” (Ezekiel 48:35, Douay-Rheims).",
        ],
        note: {
          title: "Reading Ezekiel with care",
          paragraphs: [
            "Ezekiel 16 and 23: these chapters picture Jerusalem and Samaria as unfaithful wives and describe their punishment in sexual and violent terms. They are metaphors for a people's betrayal of the covenant and the horror of conquest, written in the images of an ancient patriarchal culture. They are not a picture of how God regards women or of how anyone should be treated, and they give no permission to shame, control or harm a wife or anyone else. Ezekiel 16 itself ends with God remembering his covenant and establishing an everlasting covenant (Ezekiel 16:60–63).",
            "The dry bones: in their setting the dry bones are an image of the people's restoration from exile, not a prophecy of the bodily resurrection of individuals. The rabbis debated whether the vision was a parable or an event, and one answered that it was truth and also a parable (Talmud, Sanhedrin 92b). Christians later read it also as an image of the resurrection of the dead, a hope which Scripture expresses more directly elsewhere (Daniel 12:2; see Israel's hope of resurrection, linked below).",
            "Water and the Spirit: Ezekiel's promise of clean water, a new heart and God's spirit (Ezekiel 36:25–27) lies behind Jesus' words about being born of water and the Spirit, as some interpreters argue (see [Water and the Spirit](/topic/baptism#water-and-the-spirit)), and the Catechism counts it among the promises of the Spirit fulfilled at Pentecost (CCC 715). That connection is a reading in the light of Christ; Ezekiel's own words are about Israel's restoration.",
          ],
        },
      },
      {
        id: "a-new-covenant",
        title: "A new covenant",
        paragraphs: [
          "In the darkest days before Jerusalem's fall, Jeremiah announces a promise: “Behold the days shall come, saith the Lord, and I will make a new covenant with the house of Israel, and with the house of Juda” (Jeremiah 31:31, Douay-Rheims). It will not be like the covenant made at Sinai, which the people broke. “I will give my law in their bowels, and I will write it in their heart: and I will be their God, and they shall be my people” (Jeremiah 31:33, Douay-Rheims). All will know the LORD, from the least to the greatest, “for I will forgive their iniquity, and I will remember their sin no more” (Jeremiah 31:34, Douay-Rheims).",
          "The promise is addressed to the people of Israel, north and south together. It does not abolish God's law; it promises that the same law will be written within, so that the people keep it from the heart. Jewish readers have understood it as a promise of Israel's renewal still awaited (Ralph W. Klein, below). Ezekiel's new heart and new spirit belong to the same hope.",
          "The New Testament hears this promise at the Last Supper, when Jesus says over the cup (see 1 Corinthians 11:25), “This is the chalice, the new testament in my blood, which shall be shed for you” (Luke 22:20, Douay-Rheims). Paul calls himself a minister of a new covenant, “not in the letter but in the spirit” (2 Corinthians 3:6, Douay-Rheims). The Letter to the Hebrews quotes Jeremiah's whole oracle, the longest Old Testament quotation in the New Testament (Hebrews 8:8–12), to say that the covenant promised is the one made through Christ's sacrifice (Daniel J. Harrington, below). The Catechism teaches that the Law of the Gospel, written on hearts by the Holy Spirit, fulfils Jeremiah's promise (CCC 1965), and that the prophets announced “a new and everlasting Covenant intended for all, to be written on their hearts” (CCC 64). How the Last Supper, the Cross and the Mass relate is explained in [The Last Supper and the new covenant](/topic/mass-as-sacrifice#the-last-supper-and-the-new-covenant); how the new heart is given, in [Promises of a new heart](/topic/how-are-we-saved#promises-of-a-new-heart).",
        ],
        note: {
          title: "New does not mean replacement",
          paragraphs: [
            "Hebrews in context: Hebrews contrasts the new covenant with the first, which it describes as growing old (Hebrews 8:13). Read out of context, such words have been used to claim that God has rejected the Jewish people. The Church rejects that claim.",
            "What the Church teaches: the Old Covenant “has never been revoked” (CCC 121), “the gifts and the call of God are irrevocable” (CCC 839, quoting Romans 11:29), and the Jews are not to be presented as rejected or accursed by God, as if this followed from Scripture (Nostra Aetate 4). Jeremiah's promise itself rests on God's faithfulness to Israel: as surely as the sun and moon keep their courses, Israel will not cease to be a people before God (Jeremiah 31:35–37). More: [Not a story of replacement](/topic/salvation-history#not-a-story-of-replacement).",
          ],
        },
      },
      {
        id: "comfort-my-people",
        title: "Comfort my people: Isaiah 40–55",
        paragraphs: [
          "Toward the end of the exile a new voice is heard in the book of Isaiah. “Be comforted, be comforted, my people, saith your God” (Isaiah 40:1, Douay-Rheims). Jerusalem's punishment is over. “The voice of one crying in the desert: Prepare ye the way of the Lord, make straight in the wilderness the paths of our God” (Isaiah 40:3, Douay-Rheims): God himself will lead his people home through the desert, in a new exodus. The empires that seemed all-powerful are like grass; “the word of our Lord endureth for ever” (Isaiah 40:8, Douay-Rheims).",
          "These chapters proclaim, more clearly than any before them, that the LORD is the only God, creator of all, and that the idols of Babylon are nothing (Isaiah 44:6–20). God even calls the Persian king Cyrus, who does not know him, “my anointed” (Isaiah 45:1, Douay-Rheims), to set the exiles free (Isaiah 44:28–45:7). And God's salvation is for the whole world: his servant is to be “the light of the Gentiles, that thou mayst be my salvation even to the farthest part of the earth” (Isaiah 49:6, Douay-Rheims).",
          "Among these chapters are four poems about the servant of the LORD (Isaiah 42:1–9; 49:1–6; 50:4–11; 52:13–53:12). The servant is called Israel (Isaiah 49:3), yet he also has a mission to Israel. In the last poem he is despised and rejected, “wounded for our iniquities, he was bruised for our sins: the chastisement of our peace was upon him, and by his bruises we are healed” (Isaiah 53:5, Douay-Rheims), and in the end God exalts him. The poem is discussed in depth in [The Suffering Servant in context](/topic/why-did-jesus-die#the-suffering-servant-in-context).",
          "Chapters 56–66 seem to address the community after the return. They promise that foreigners who hold fast to the covenant will be welcome (Isaiah 56:1–8), for God's house “shall be called the house of prayer, for all nations” (Isaiah 56:7, Douay-Rheims), and that the one anointed with the Spirit is sent “to preach to the meek, to heal the contrite of heart, and to preach a release to the captives” (Isaiah 61:1, Douay-Rheims). They end with a vision of new heavens and a new earth (Isaiah 65:17).",
        ],
        note: {
          title: "Four ways of reading Isaiah 53",
          paragraphs: [
            "In its setting: the poem comes from the exile or soon after. In the book's own context the servant is closely tied to Israel, the people who suffered in exile, and also seems to be an individual who suffers for others; scholars still debate his identity. On the composition of Isaiah 40–55, see the note “One book, many voices” in the previous era.",
            "In Jewish interpretation: Jewish interpreters, Rashi among them, have read the servant as the people of Israel, or the righteous within it, suffering among the nations, whose vindication the nations will one day recognize (Rashi on Isaiah 53). This reading arises from the text and its context, and Catholics are asked to respect it.",
            "In the New Testament: Jesus says that the Scripture “And with the wicked was he reckoned” (Luke 22:37, Douay-Rheims) must be fulfilled in him, quoting Isaiah 53:12. Philip begins from Isaiah 53 to tell an Ethiopian official the good news of Jesus (Acts 8:32–35), and 1 Peter uses its words to describe Christ's suffering (1 Peter 2:22–25).",
            "In Christian faith: the Church teaches that the Scriptures foretold Christ's redeeming death through the figure of the servant (CCC 601, 713). The Biblical Commission adds that this is a reading made in the light of Christ, and that the Jewish reading remains a possible one (The Jewish People and their Sacred Scriptures in the Christian Bible, 2001, paragraphs 21–22).",
          ],
        },
      },
      {
        id: "daniel",
        title: "Daniel: faithful under foreign kings",
        paragraphs: [
          "The book of Daniel opens with young Judean exiles trained for service at the court of Nebuchadnezzar. Daniel and his three companions refuse the king's food and stay faithful to God's law, and God gives them wisdom (Daniel 1). When the companions refuse to worship a golden statue they are thrown into a fiery furnace; before they go, they say that their God is able to deliver them, “But if he will not, be it known to thee, O king, that we will not worship thy gods” (Daniel 3:18, Douay-Rheims). They walk unharmed in the fire with a fourth figure. Later, under a Persian king, Daniel keeps praying to God in defiance of a royal decree and is thrown into the lions' den, and God shuts the lions' mouths (Daniel 6).",
          "These court stories teach faithfulness to God in a world ruled by powerful foreign kings: serve the king where you can, but worship God alone, even at the cost of your life. The Catholic Bible, following the ancient Greek translation, includes more of Daniel: the Prayer of Azariah and the song of the three young men in the furnace, praising God with all creation (Daniel 3:24–90), which the Church sings in the Liturgy of the Hours; the story of Susanna, a faithful woman falsely accused by two corrupt elders and saved when the young Daniel exposes their lies (Daniel 13); and the story of Bel and the dragon, mocking idols (Daniel 14).",
          "The second half of Daniel is made of visions. In chapter 7 four beasts rise from the sea, standing for empires. Then the Ancient of Days takes his seat in judgment, and “one like the Son of man came with the clouds of heaven, and he came even to the ancient of days” (Daniel 7:13, Douay-Rheims) and receives an everlasting kingdom, which is also given to the holy people of the Most High. Jesus took this image to himself (Mark 14:62), as [Daniel 7 in its setting](/topic/ascension#daniel-7-in-its-setting) explains. The book ends with the first clear promise of resurrection in the Old Testament: “many of those that sleep in the dust of the earth, shall awake: some unto life everlasting, and others unto reproach, to see it always” (Daniel 12:2, Douay-Rheims); see [Israel's hope of resurrection](/topic/resurrection#israels-hope-of-resurrection).",
        ],
        note: {
          title: "Setting and composition of Daniel",
          paragraphs: [
            "Two settings: the stories are set in the exile, under Babylonian and Persian kings. Many scholars, Catholic scholars among them, think the book reached its final form much later, during the persecution of the Jews by the Seleucid king Antiochus IV, about 167–164 BC, when its message of steadfastness and its visions of the end of oppressive empires would have spoken directly to the faithful (see the introduction to Daniel, below). The Greek additions are thought to come from about the same time or a little later. That persecution belongs to the next era.",
            "Apocalyptic writing: Daniel 7–12 is apocalyptic literature, a kind of writing that uses symbolic visions, beasts, numbers and angelic guides to reveal that God rules history and will bring oppression to an end. Its numbers are symbolic. The Church does not use Daniel to calculate the date of the end of the world, and this page does not either; Jesus said that no one knows the day or the hour (Mark 13:32).",
            "Jewish tradition: the Talmud attributes the writing of Daniel, with Ezekiel, the Twelve Prophets and Esther, to the Men of the Great Assembly after the exile (Talmud, Bava Batra 15a). In the Jewish Bible Daniel is among the Writings, not the Prophets.",
          ],
        },
      },
      {
        id: "cyrus-and-the-return",
        title: "Cyrus and the return",
        paragraphs: [
          "Babylon's empire does not last. Cyrus, king of Persia, conquers Babylon, and the books of Chronicles and Ezra close and open with his decree: the God of heaven has charged him to build a house in Jerusalem, and any of God's people may go up there to build it (2 Chronicles 36:22–23; Ezra 1:1–4). “Who is there among you of all his people? His God be with him. Let him go up to Jerusalem, which is in Judea” (Ezra 1:3, Douay-Rheims). Cyrus returns the Temple vessels Nebuchadnezzar had taken and entrusts them to Sheshbazzar, a prince of Judah (Ezra 1:7–11).",
          "The return was not a single event. According to Ezra and Nehemiah, groups came back over several generations: first with Sheshbazzar, then with Zerubbabel, a grandson of King Jehoiachin (1 Chronicles 3:17–19), and Joshua the high priest, later with Ezra and with Nehemiah. Those who returned found a small, poor province, neighbors who were often hostile, and people who had never left. Many exiles, perhaps most, stayed in Babylonia and Persia, where Jewish communities continued to flourish; the books of Esther and Tobit tell stories of Jews living among the nations.",
        ],
        note: {
          title: "What history can say about Cyrus",
          paragraphs: [
            "The conquest of Babylon: Babylonian records date the fall of Babylon to Cyrus's army to 539 BC, apparently with little resistance. Cyrus reigned from about 559 to 530 BC (Lisbeth S. Fried and Jason M. Silverman, below).",
            "The Cyrus Cylinder: a clay cylinder found at Babylon in 1879 and now in the British Museum presents Cyrus as chosen by Marduk, the god of Babylon, to restore order. It says he returned the images of gods to their sanctuaries in a list of named cities of Mesopotamia and Iran, and gathered their former inhabitants and returned them to their homes. It does not name Jerusalem, Judah or the God of Israel, and it does not verify the decree in Ezra 1. It does show that Cyrus presented himself as a restorer of temples and of displaced peoples (Lisbeth S. Fried and Christine Hayes, below), and many historians think the permission described in Ezra is consistent with that policy, though the Cylinder itself speaks only of cities in Mesopotamia and Iran. Like other royal inscriptions it is propaganda, written for a Babylonian audience.",
            "The decree in Ezra: Ezra gives two forms of Cyrus's permission, a Hebrew proclamation (Ezra 1:2–4) and an Aramaic record found later in the Persian archives (Ezra 6:3–5). Scholars debate how closely they reproduce Persian documents, and how many people returned at first.",
          ],
        },
      },
      {
        id: "the-second-temple",
        title: "Rebuilding the Temple",
        paragraphs: [
          "The returned exiles build an altar on the old site and offer sacrifice again. When the foundation of the new Temple is laid, the priests sound trumpets and the people shout for joy, but many old men who had seen the first Temple weep aloud (Ezra 3:10–12), “so that one could not distinguish the voice of the shout of joy, from the noise of the weeping of the people” (Ezra 3:13, Douay-Rheims).",
          "Then the work stops for years, under opposition from neighbors and the struggle to survive. The prophet Haggai rebukes the people: “Is it time for you to dwell in ceiled houses, and this house lie desolate?” (Haggai 1:4, Douay-Rheims). He and the prophet Zechariah encourage Zerubbabel, the governor, and Joshua, the high priest, to resume building. Zechariah's visions show the two leaders as anointed ones standing beside the Lord, and give Zerubbabel God's word: “Not with an army, nor by might, but by my spirit, saith the Lord of hosts” (Zechariah 4:6, Douay-Rheims). The Temple is finished in the sixth year of King Darius and dedicated with joy, and the returned exiles keep the Passover (Ezra 6:14–22).",
          "This Second Temple was far humbler than Solomon's. Ezra and Haggai say nothing of the ark of the covenant, which is not heard of again, or of the glory filling the house as at Solomon's dedication. Yet Haggai promises that the glory of this latter house will be greater than the former (Haggai 2:9). The Second Temple, later rebuilt and enlarged, is the Temple where Jesus was presented as a child, taught and prayed.",
        ],
        note: {
          title: "Dates of the Second Temple",
          paragraphs: [
            "Haggai's oracles are dated to the second year of Darius I, that is 520 BC. The Temple was completed in the month of Adar in Darius's sixth year (Ezra 6:15), 516 or 515 BC (Tamara Cohn Eskenazi, below).",
            "Judah under Persia: Judah was now a small province, called Yehud, in the Persian satrapy “Beyond the River”, governed by appointed governors such as Zerubbabel and later Nehemiah (Jason M. Silverman, below).",
          ],
        },
      },
      {
        id: "ezra-and-nehemiah",
        title: "Ezra and Nehemiah",
        paragraphs: [
          "Ezra is a priest and “a ready scribe in the law of Moses” (Ezra 7:6, Douay-Rheims) sent from Persia, some generations after the Temple was rebuilt, to teach the law and to make it the rule of life in Judah. Nehemiah is a Jew who serves as cupbearer to the Persian king; hearing that Jerusalem's walls lie in ruins, he weeps, prays and asks the king's leave to rebuild them. Appointed governor, he leads the people in rebuilding the walls despite ridicule and threats, some working with one hand and holding a weapon in the other (Nehemiah 1–4). He also stops the rich from seizing the land and children of the poor for debt (Nehemiah 5:1–13).",
          "The high point of their work is a great gathering. Ezra stands on a wooden platform and reads the book of the law of Moses to all the people, men, women and all who could understand, from early morning until midday, and the Levites help them understand it: “they read in the book of the law of God distinctly and plainly to be understood: and they understood when it was read” (Nehemiah 8:8, Douay-Rheims). The people weep, but they are told, “be not sad: for the joy of the Lord is our strength” (Nehemiah 8:10, Douay-Rheims). They keep the feast of Booths, confess their sins and renew the covenant (Nehemiah 8–10). Jewish tradition remembers Ezra as the one who restored the Torah to the people, and credits him with arranging regular public readings of the law (Talmud, Bava Kamma 82a).",
          "Ezra and Nehemiah also insist on separation from the surrounding peoples, especially in marriage, so that the small community would not lose its faith and identity. Ezra leads the men who had married foreign wives to send them away with their children (Ezra 9–10), and Nehemiah confronts those who had done the same (Nehemiah 13:23–27). This is one of the hardest episodes of the era, explained in the note below.",
        ],
        note: {
          title: "Reading Ezra and Nehemiah with care",
          paragraphs: [
            "The marriages: the dissolving of marriages with foreign women, and the sending away of mothers and children, was a response to a particular crisis of identity in a tiny community. Scripture itself holds other voices: Ruth the Moabite becomes the great-grandmother of David, Isaiah 56 welcomes foreigners who keep the covenant, and Jonah ends with God's care for Nineveh (Katherine E. Southwood, below). These chapters are not a teaching about race or ethnicity, and they give no warrant to exclude, shame or abandon anyone. In the New Testament Paul says that a believer should not divorce an unbelieving spouse who is willing to stay (1 Corinthians 7:12–14), and the Church teaches that all people are called to the one People of God (CCC 836).",
            "Which came first: Ezra arrived “in the seventh year of Artaxerxes the king” (Ezra 7:7, Douay-Rheims) and Nehemiah in the twentieth year of Artaxerxes (Nehemiah 2:1). There were several Persian kings named Artaxerxes, so scholars do not agree on the order. If both served under Artaxerxes I, Ezra came in 458 BC and Nehemiah in 445 BC; some place Ezra under Artaxerxes II, in 398 BC, after Nehemiah (Christine Hayes and Jason M. Silverman, below). The books themselves bring the two men together at the reading of the law (Nehemiah 8:9).",
          ],
        },
      },
      {
        id: "voices-after-the-exile",
        title: "Voices after the exile",
        paragraphs: [
          "The last of the prophetic books speak to the restored community, which found that the glorious restoration it had hoped for had not yet come. Malachi rebukes priests who offer blemished animals and men who break faith with the wives of their youth, and promises that from the rising of the sun to its setting a pure offering will be made to God's name among the nations (Malachi 1:11; 2:13–16). Christians since the early centuries have seen that pure offering in the Eucharist, as [Malachi's pure offering](/topic/mass-in-scripture#malachis-pure-offering) explains. Malachi closes the Christian Old Testament with a promise: “Behold, I will send you Elias the prophet, before the coming of the great and dreadful day of the Lord” (Malachi 3:23; Malachi 4:5 in the Douay-Rheims).",
          "Other books carry the people's faith into the dispersion. The book of Tobit tells of a devout family of the northern tribes exiled in Nineveh, who keep the law, bury the dead, give alms and pray, and are helped by the angel Raphael. It is set after the fall of Samaria but was probably written much later, in the second century before Christ; like Jonah, it teaches through a story (see the introduction to Tobit, below). Tobit and Baruch are among the books of the Catholic Old Testament that are not in the Jewish Bible; why Catholics and Protestants count the books differently is explained in [What Catholics believe](/topic/catholic-bible-books#what-catholics-believe).",
          "At the end of this era the people of Judah have a rebuilt Temple, the law of Moses read and taught, the Sabbath, the Psalms and the words of the prophets, but no king of David's line on the throne, and they live under foreign rule. The Persian empire will fall to Alexander the Great, and new trials will come. That is the story of the next era.",
        ],
      },
      {
        id: "exile-and-return-in-the-light-of-christ",
        title: "Exile and return in the light of Christ",
        paragraphs: [
          "As in earlier eras, this section first recalls the setting, then names what the New Testament says explicitly, then what belongs to later Christian reading, and why it matters.",
          "What the New Testament says. Jesus is born of the line of David that went into exile (Matthew 1:11–12 names Jechoniah and Zerubbabel). All four Gospels apply Isaiah's voice crying in the wilderness to John the Baptist (Mark 1:2–3). In the synagogue at Nazareth Jesus reads Isaiah 61 and says it is fulfilled that day (Luke 4:16–21; CCC 714). At the Last Supper he speaks of the new covenant in his blood (Luke 22:20), and Hebrews quotes Jeremiah's promise in full (Hebrews 8:8–12). Jesus calls himself the Son of Man who will come with the clouds of heaven (Mark 14:62), and the servant of Isaiah 53 is applied to him (Luke 22:37; Acts 8:32–35). Zechariah's humble king riding on a donkey is fulfilled in his entry into Jerusalem (Zechariah 9:9; Matthew 21:4–5). After his resurrection he opens to his disciples what Moses and all the prophets said about him (Luke 24:27).",
          "Later reading. The Catechism says that in God's plan the exile already stands in the shadow of the Cross, and that the remnant of the poor who returned from exile is one of the clearest prefigurations of the Church (CCC 710). Christians have also read the river flowing from Ezekiel's Temple in the light of the water flowing from Christ's side and of Baptism, and the dry bones as an image of the resurrection. These are readings in the light of Christ, not the prophets' first meaning, and the Biblical Commission reminds Christians that the Jewish reading of these books remains a possible one (2001, paragraph 22).",
          "Why it matters. The exile taught Israel that God is faithful even when everything visible has been lost, that he forgives and renews, and that his word can be heard and kept anywhere. The Church prays the Psalms and Lamentations, hears Isaiah's comfort in Advent and the Easter Vigil, receives the new covenant in the Eucharist and the new heart in Baptism and Confirmation, and waits with hope for the resurrection. Jews and Christians alike live from these same books, and both await the fulfilment of God's promises, though in different ways (CCC 840).",
        ],
      },
    ],
    people: [
      { name: "Nebuchadnezzar", section: "judahs-last-kings", line: "King of Babylon who takes Jerusalem twice and destroys the city and its Temple." },
      { name: "Jehoiachin", section: "judahs-last-kings", line: "Young king of Judah taken to Babylon, later released; Zerubbabel is his grandson." },
      { name: "Zedekiah", section: "judahs-last-kings", line: "Judah's last king, who rebels against Babylon and is taken captive." },
      { name: "Gedaliah", section: "judahs-last-kings", line: "Governor of Judah after the fall of Jerusalem, murdered at Mizpah." },
      { name: "Jeremiah", section: "jeremiah", line: "Prophet of Judah's last years, who suffers for his message and promises a new covenant." },
      { name: "Baruch", section: "jeremiah", line: "Jeremiah's scribe, who writes down his words; a book of the Catholic Bible bears his name." },
      { name: "Ebed-melech", section: "jeremiah", line: "An Ethiopian palace official who rescues Jeremiah from the cistern." },
      { name: "Ezekiel", section: "ezekiel", line: "Priest and prophet among the exiles, who sees God's glory and the valley of dry bones." },
      { name: "The prophet of Isaiah 40–55", section: "comfort-my-people", line: "The voice of comfort near the end of the exile, who speaks of the servant of the LORD." },
      { name: "Daniel", section: "daniel", line: "A faithful Judean at the court of foreign kings, whose book tells of the furnace, the lions' den and the son of man." },
      { name: "Susanna", section: "daniel", line: "A faithful woman falsely accused by two elders and vindicated through Daniel." },
      { name: "Cyrus", section: "cyrus-and-the-return", line: "King of Persia who conquers Babylon and lets the exiles return to rebuild the Temple." },
      { name: "Sheshbazzar", section: "cyrus-and-the-return", line: "Prince of Judah entrusted with the Temple vessels at the first return." },
      { name: "Zerubbabel", section: "the-second-temple", line: "Descendant of David and governor of Judah, who leads the rebuilding of the Temple." },
      { name: "Joshua the high priest", section: "the-second-temple", line: "High priest of the returned exiles, beside Zerubbabel in rebuilding the Temple." },
      { name: "Haggai and Zechariah", section: "the-second-temple", line: "Prophets who urge the returned exiles to rebuild the Temple." },
      { name: "Ezra", section: "ezra-and-nehemiah", line: "Priest and scribe who reads and teaches the law of Moses to the people." },
      { name: "Nehemiah", section: "ezra-and-nehemiah", line: "Cupbearer to the Persian king, who becomes governor and rebuilds Jerusalem's walls." },
      { name: "Malachi", section: "voices-after-the-exile", line: "Prophet of the restored community who promises a pure offering and the return of Elijah." },
      { name: "Tobit", section: "voices-after-the-exile", line: "Devout exile in Nineveh in the book that bears his name, helped by the angel Raphael." },
    ],
    readings: [
      { passage: "2 Kings 25:1–21", url: bible("2kings/25"), why: "The fall of Jerusalem and the burning of the Temple." },
      { passage: "Jeremiah 1:4–10", url: bible("jeremiah/1"), why: "Jeremiah's call." },
      { passage: "Jeremiah 7:1–15", url: bible("jeremiah/7"), why: "The sermon at the Temple gate." },
      { passage: "Jeremiah 29:1–14", url: bible("jeremiah/29"), why: "The letter to the exiles: seek the welfare of the city." },
      { passage: "Jeremiah 31:31–37", url: bible("jeremiah/31"), why: "The new covenant, and God's faithfulness to Israel." },
      { passage: "Lamentations 3:1–33", url: bible("lamentations/3"), why: "Grief, and mercies new every morning." },
      { passage: "Psalm 137", url: bible("psalms/137"), why: "By the rivers of Babylon (see the note on its last verses)." },
      { passage: "Baruch 3:9–4:4", url: bible("baruch/3"), why: "Wisdom given to Israel in the law." },
      { passage: "Ezekiel 36:22–32", url: bible("ezekiel/36"), why: "A new heart and a new spirit." },
      { passage: "Ezekiel 37:1–14", url: bible("ezekiel/37"), why: "The valley of dry bones." },
      { passage: "Isaiah 40:1–11", url: bible("isaiah/40"), why: "Comfort my people: a way in the wilderness." },
      { passage: "Isaiah 52:13–53:12", url: bible("isaiah/52"), why: "The suffering servant." },
      { passage: "Daniel 3:1–30", url: bible("daniel/3"), why: "The fiery furnace; Catholic Bibles also include the prayer and song in the furnace (3:24–90)." },
      { passage: "Daniel 7:1–14", url: bible("daniel/7"), why: "The four beasts and one like a son of man." },
      { passage: "Daniel 13", url: bible("daniel/13"), why: "Susanna." },
      { passage: "Ezra 1:1–11", url: bible("ezra/1"), why: "Cyrus's decree and the first return." },
      { passage: "Ezra 3:8–13", url: bible("ezra/3"), why: "The foundation laid: joy and weeping." },
      { passage: "Haggai 1:1–15", url: bible("haggai/1"), why: "Rebuild the house of the LORD." },
      { passage: "Zechariah 4:1–14", url: bible("zechariah/4"), why: "Not by might, nor by power, but by my spirit." },
      { passage: "Nehemiah 8:1–12", url: bible("nehemiah/8"), why: "Ezra reads the law to the people." },
      { passage: "Malachi 3:19–24", url: bible("malachi/3"), why: "The day of the LORD and the return of Elijah (4:1–6 in the King James Version)." },
      { passage: "Tobit 1:1–22", url: bible("tobit/1"), why: "A faithful family among the exiles in Nineveh." },
      { passage: "Luke 4:16–21", url: bible("luke/4"), why: "A New Testament reading: Jesus reads Isaiah 61 at Nazareth." },
    ],
    leads: {
      nt: [
        "Matthew's genealogy of Jesus passes through the deportation to Babylon, Jechoniah and Zerubbabel (Matthew 1:11–12).",
        "John the Baptist is the voice crying in the wilderness of Isaiah 40 (Mark 1:2–3).",
        "Jesus reads Isaiah 61 at Nazareth and says it is fulfilled today (Luke 4:16–21).",
        "The new covenant in Jesus' blood (Luke 22:20; 1 Corinthians 11:25), and Jeremiah's promise quoted in Hebrews 8:8–12.",
        "The servant of Isaiah 53 applied to Jesus (Luke 22:37; Acts 8:32–35; 1 Peter 2:22–25).",
        "Jesus as the Son of Man coming with the clouds of heaven (Daniel 7:13; Mark 14:62).",
        "Zechariah's humble king on a donkey and Jesus' entry into Jerusalem (Zechariah 9:9; Matthew 21:4–5).",
      ],
      tradition: [
        "The exile in the shadow of the Cross, and the returning remnant of the poor as a figure of the Church (CCC 710).",
        "The New Law of the Gospel as the law written on the heart that Jeremiah promised (CCC 1965).",
        "The promises of a new heart and a new spirit fulfilled at Pentecost (CCC 715).",
        "Lamentations sung for centuries in the night Office of Holy Week, and the song of the three young men (Daniel 3) in the Liturgy of the Hours.",
        "Malachi's pure offering read as the Eucharist by early Christian writers.",
      ],
      jewish: [
        "The Ninth of Av, the fast for the destruction of the First and Second Temples, when Lamentations is read (Mishnah Taanit 4:6).",
        "Ezekiel's “little sanctuary” understood as the synagogues and houses of study of the dispersion (Talmud, Megillah 29a).",
        "Ezra remembered as the restorer of the Torah, with ordinances for its public reading (Talmud, Bava Kamma 82a).",
        "The servant of Isaiah 53 read as the people of Israel (Rashi on Isaiah 53).",
        "Jeremiah's new covenant understood as a promise of Israel's renewal still to come.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/how-are-we-saved#promises-of-a-new-heart", label: "Promises of a new heart" },
        { href: "/topic/mass-as-sacrifice#the-last-supper-and-the-new-covenant", label: "The Last Supper and the new covenant" },
        { href: "/topic/salvation-history#not-a-story-of-replacement", label: "Not a story of replacement" },
        { href: "/topic/why-did-jesus-die#the-suffering-servant-in-context", label: "The Suffering Servant in context" },
        { href: "/topic/ascension#daniel-7-in-its-setting", label: "Daniel 7 in its setting" },
        { href: "/topic/resurrection#israels-hope-of-resurrection", label: "Israel's hope of resurrection" },
        { href: "/topic/problem-of-evil#israels-suffering-and-hope", label: "Israel's suffering and hope" },
        { href: "/topic/mass-in-scripture#malachis-pure-offering", label: "Malachi's pure offering" },
        { href: "/topic/catholic-bible-books#what-catholics-believe", label: "The Catholic Bible's books" },
      ],
      lessons: ["church-and-jewish-people"],
      resources: ["st-yale-ot-19", "st-yale-ot-20", "ce-tenebrae", "yale-rlst145-lecture-22", "yale-rlst145-lecture-23", "bibleodyssey-pearce-babylonian-accounts", "bibleodyssey-becking-exile", "bibleodyssey-darby-jerusalem", "bibleodyssey-eskenazi-temple", "bibleodyssey-spigel-synagogues", "bibleodyssey-klein-new-covenant", "bibleodyssey-harrington-new-covenant-nt", "bibleodyssey-fried-cyrus", "bibleodyssey-silverman-persian-period", "bibleodyssey-southwood-intermarriage", "nabre-intro-daniel", "nabre-intro-tobit", "st-bible-jeremiah-31", "pbc-inspiration-truth-2014", "pbc-jewish-people-2001", "nostra-aetate", "sefaria-rashi-isaiah-53", "sefaria-megillah-29a", "sefaria-mishnah-taanit-4-6", "sefaria-sanhedrin-92b", "sefaria-bava-kamma-82a", "sefaria-bava-batra-14b"],
    },
  },
  {
    status: "published",
    number: 9,
    slug: "the-second-temple-world",
    title: "The Second Temple World",
    short: "Jewish life and hope from the return to the time of Jesus, including the Maccabees.",
    told: "1 and 2 Maccabees; Daniel 7–12; Sirach; Wisdom; Judith; Esther; Ezra; Nehemiah; Malachi; and, outside Scripture, the Jewish historian Josephus, the Dead Sea Scrolls, inscriptions and coins",
    when: "This era runs from the generations after the return from Babylon, under Persian rule, through the Greek kingdoms, the Maccabean revolt and the Hasmonean kings, to Roman rule and King Herod, in whose days Jesus was born. It is the first era for which historians have plentiful outside sources, though many dates and details remain debated. See the notes on what history can say below.",
    description: "1 and 2 Maccabees, Sirach, Wisdom, Judith and Esther, with Josephus and the Dead Sea Scrolls: Judah under Persia, Alexander the Great and the Greek kingdoms, the Jews of Alexandria and the Greek translation of the Scriptures, Antiochus IV and the persecution, Mattathias and Judas Maccabeus, the rededication of the Temple and Hanukkah, the martyrs and the hope of resurrection, the Hasmonean kings, Pompey and Herod the Great, Jewish life and worship, Pharisees, Sadducees and Essenes, the Dead Sea Scrolls, and the hopes for a Messiah.",
    contentNote: "This era includes religious persecution, the torture and killing of martyrs, war, the desecration of the Temple, killings by rulers of their own families, and the deaths of children. They are told here without graphic detail. Telling them is not approving them: the wars of the Maccabees are not a model for anyone today, martyrdom stories are not a call to seek suffering or death, and nothing here gives warrant for violence in the name of religion. Nothing here explains anyone's suffering as a punishment for their own sins, and nothing here concerns any modern state or political question.",
    intro: [
      "Between the last of the prophets and the birth of Jesus lie several centuries that many Christians know only as a blank page between the Testaments. In fact they are among the most important in the life of the Jewish people. The Temple is rebuilt and becomes the heart of Jewish worship; the Torah is read and taught; the Scriptures are gathered, copied and translated into Greek; synagogues appear; new books are written, several of which Catholics read as Scripture. Faith in the resurrection of the dead becomes clear, and many hope for a Messiah.",
      "It is also an age of empires. Persia gives way to Alexander the Great and the Greek kingdoms that follow him. One Greek king tries to stamp out the Jewish religion, and the revolt of the Maccabees wins back the Temple, remembered to this day at Hanukkah. Then Rome arrives, and King Herod rebuilds the Temple on a grand scale. This page tells the story of Judaism in its own right, as the faith of a living people, and not only as background to the Gospels. It is the world in which Jesus was born, grew up and prayed.",
    ],
    sections: [
      {
        id: "under-persian-rule",
        title: "Under Persian rule",
        paragraphs: [
          "The previous era ended with the Temple rebuilt, the walls of Jerusalem restored and the law of Moses read to the people. For the next two centuries Judah is a small province of the Persian empire. There is no king of David's line. A governor appointed by Persia keeps order, and the high priest, a descendant of Aaron, leads the worship of the Temple. Jews live not only in Judah but in Babylonia, in Egypt and elsewhere, keeping the Sabbath and the law far from the land.",
          "Scripture says little about these years, but they shape much that follows. The books of the Torah, the prophets and the psalms continue to be copied, gathered and studied. Chronicles retells the history of the kings with the Temple at its center. The last prophets, Haggai, Zechariah and Malachi, have spoken; later Jewish tradition will say that the age of prophecy closed with them, though many go on hoping for a prophet to come. The people of the covenant learn to live faithfully under foreign rule, centered on the Temple, the Torah and prayer.",
        ],
        note: {
          title: "What history can say about the Persian period",
          paragraphs: [
            "Judah was the Persian province of Yehud from the late sixth century until Alexander's conquest in the 330s BC. Persian-period evidence from the province itself is thin, and historians rely heavily on Ezra, Nehemiah and the late prophets, which leaves many questions open (Jason M. Silverman, below).",
          ],
        },
      },
      {
        id: "alexander-and-the-greek-kingdoms",
        title: "Alexander and the Greek kingdoms",
        paragraphs: [
          "Alexander, the young king of Macedon, crosses into Asia and in a few years conquers the whole Persian empire, from Egypt to the borders of India. He dies young in Babylon, and his generals divide his empire among themselves. Two of their dynasties matter most for the Jews: the Ptolemies, who rule from Egypt, and the Seleucids, who rule from Syria and Mesopotamia. Judea lies on the road between them. It is ruled first by the Ptolemies and later by the Seleucids, and the armies of both pass through it again and again.",
          "With the Greek kings comes Greek culture, which historians call Hellenism: the Greek language, which becomes the common tongue of the eastern Mediterranean, Greek cities with their gymnasiums, theaters and civic life, Greek philosophy and Greek gods. Many peoples adopt it eagerly. For Jews it raises a lasting question: how much of this new world can be welcomed without being unfaithful to the covenant? Some embrace Greek learning while keeping the law; some want to go further and make Jerusalem a Greek city; others resist. The book of Daniel, written in this period, looks back over these wars between “the king of the south” and “the king of the north” and sees God's hand above all the empires (Daniel 11).",
        ],
        note: {
          title: "Dates of the Greek period",
          paragraphs: [
            "Alexander crossed into Asia in 334 BC and died in Babylon in 323 BC, not yet thirty-three (Dale B. Martin, below). Judea was ruled by the Ptolemies for most of the third century BC and passed to the Seleucids at the turn of the second century BC.",
            "Daniel 11: scholars generally read the chapter as a description of the wars between the Ptolemies (“the king of the south”) and the Seleucids (“the king of the north”) up to the time of Antiochus IV, which is why the book is usually dated to his reign (see the note on Daniel in the previous era).",
          ],
        },
      },
      {
        id: "the-jews-of-alexandria",
        title: "The Jews of Alexandria",
        paragraphs: [
          "Alexander founds a new city on the coast of Egypt and gives it his name. Alexandria becomes the capital of the Ptolemies, a great port and a center of Greek learning, with one of the most famous libraries of the ancient world. It also becomes home to one of the largest Jewish communities anywhere. These Jews of the dispersion, or diaspora, speak Greek in daily life. They keep the Sabbath, gather to pray and read the law, and send gifts and pilgrims to the Temple in Jerusalem.",
          "Living as a minority in a Greek city, the Jews of Alexandria explain their faith to their neighbors and to themselves in Greek terms. The book of Wisdom, written in Greek, probably in Alexandria, presents the God of Israel as the source of all wisdom and teaches that the souls of the righteous are in God's hand. Later, the Jewish philosopher Philo of Alexandria reads the Torah with the tools of Greek philosophy, and his way of finding deeper meanings in Scripture will influence Christian writers such as Clement and Origen, who also live in Alexandria.",
        ],
        note: {
          title: "Alexandria in history",
          paragraphs: [
            "The city: Alexander founded Alexandria after his conquest of Egypt in 331 BC. Philo lived from about 20 BC to about AD 50 (David L. Eastman, below). Josephus and Philo both describe a large and long-established Jewish population, though no reliable figures survive.",
            "The book of Wisdom: its author is unknown. The introduction to the book on the U.S. bishops' Bible website places it about fifty years before Christ, probably in the Jewish community of Alexandria, written in Greek (see below).",
          ],
        },
      },
      {
        id: "the-scriptures-in-greek",
        title: "The Scriptures in Greek",
        paragraphs: [
          "For Jews who speak Greek, the Hebrew Scriptures need a translation. In Egypt the five books of the Torah are translated into Greek, the first known translation of the Bible, and over the following generations the other books follow. These Greek translations are known together as the Septuagint, from the Latin word for “seventy”. They let Jews across the Greek-speaking world hear the law and the prophets in their own language, and they will later carry the Scriptures to the Gentiles.",
          "The name comes from a story. A writing known as the Letter of Aristeas tells how seventy-two elders came from Jerusalem to Alexandria at the request of King Ptolemy II, who wanted the Jewish law for his library, and translated the Torah. Later writers enlarged the legend: Philo says the translators, working separately, produced identical versions, and the story came to cover all the books. Historians read the letter as a story told to defend the translation's authority, not as an eyewitness account, though it preserves a true memory: the Torah was translated in Egypt for the Jews living there.",
          "The Septuagint was not made all at once or by one group. Different books were translated by different hands, over a long time and in different styles, some very literal and some free; Sirach's grandson tells us in his prologue that he translated his grandfather's book himself. Some books, such as Wisdom and 2 Maccabees, were written in Greek in the first place. Ancient manuscripts of the Greek Bible do not all contain the same books, so there was no single fixed list. Which books belong to the Old Testament, and why Catholics, Orthodox, Protestants and Jews count them differently, is a story of its own; the basic answer is in [What Catholics believe](/topic/catholic-bible-books#what-catholics-believe) and [How Israel's Scriptures were gathered](/topic/what-is-the-bible#how-israels-scriptures-were-gathered).",
          "The Greek Scriptures matter for Christians because the writers of the New Testament usually quote the Old Testament in Greek, sometimes in wording that differs from the Hebrew. Matthew's quotation of Isaiah 7:14 follows the Greek word for “virgin”, while the Hebrew has a word meaning a young woman, as the page on the [Immanuel sign](/learn/salvation-history/the-divided-kingdom-and-the-prophets#immanuel) explains. The early Church read the Old Testament mostly in Greek, and the vocabulary of Christian faith, words such as Christ, covenant, glory and Church, owes much to it.",
        ],
        note: {
          title: "What history can say about the Septuagint",
          paragraphs: [
            "Date and place: most scholars agree that the Torah was translated in Egypt in the mid-third century BC, and that the Letter of Aristeas was written well over a century later; the other books followed gradually, probably over several centuries (Jannes Smith, below).",
            "The text: the Greek translations sometimes reflect a Hebrew text different from, and sometimes older than, the standard Hebrew text that survives, as some Hebrew manuscripts among the Dead Sea Scrolls show (Samuel Thomas, below). How the Old Testament canon took shape is not settled by this history and is left to a later part of this course.",
          ],
        },
      },
      {
        id: "antiochus-and-the-persecution",
        title: "Antiochus IV and the persecution",
        paragraphs: [
          "For a long time the Greek kings, like the Persians before them, leave the Temple and its worship in peace. That changes in the reign of the Seleucid king Antiochus IV, who calls himself Epiphanes, “God manifest”. Rivals for the high priesthood buy the office from him. Jason pays to be made high priest and to set up a gymnasium in Jerusalem; then Menelaus outbids him (2 Maccabees 4). Antiochus plunders the Temple treasury and places a garrison in the city.",
          "Then the king goes further. He forbids the practice of the Jewish religion: the sacrifices in the Temple are stopped, the Sabbath and the feasts may not be kept, circumcision is banned, the books of the law are burned, and Jews are ordered to eat unclean food and sacrifice to idols on pain of death (1 Maccabees 1:41–64). The Temple is dedicated to Olympian Zeus, and a pagan altar is set up on the altar of burnt offering, what Daniel calls “the abomination unto desolation” (Daniel 11:31, Douay-Rheims). Many give in; many flee into the wilderness; many choose to die rather than break the covenant.",
          "Historians still ask why a Greek king, unlike most rulers of his time, set out to abolish a people's religion. Rivalry among Jerusalem's leading families, the king's need for money, and the conflict in Jerusalem between those who wanted to adopt Greek ways and those who resisted all played a part. What is clear is that the crisis was about faithfulness: whether the people of the covenant could go on worshipping the one God in their own way.",
        ],
        note: {
          title: "What history can say about the persecution",
          paragraphs: [
            "Dates: Antiochus IV ruled from 175 to 164 BC. Jason's gymnasium was built in about 175 BC; the decree against Jewish practice and the desecration of the Temple came in 167 BC (Dale B. Martin and Chris Seeman, below).",
            "The sources: 1 and 2 Maccabees, Daniel and later Josephus are our main sources, and all of them are written from the side of those who resisted. Historians weigh them with care, and the king's motives remain debated (Chris Seeman, below).",
          ],
        },
      },
      {
        id: "the-maccabean-revolt",
        title: "Mattathias, Judas and the revolt",
        paragraphs: [
          "In the village of Modein, an aged priest named Mattathias refuses the king's order to sacrifice. When another Jew comes forward to offer the pagan sacrifice, Mattathias kills him and the king's officer, and flees to the hills with his five sons, calling on all who are zealous for the law to follow him (1 Maccabees 2). The book compares him to Phinehas, the priest of Numbers 25. When some of those who fled are killed because they would not defend themselves on the Sabbath, Mattathias and his followers decide that they may fight on the Sabbath if they are attacked (1 Maccabees 2:29–41).",
          "Before his death Mattathias hands the leadership to his son Judas, called Maccabeus, probably meaning “the hammer”. Judas leads a small guerrilla force that defeats larger Seleucid armies, and the name Maccabee comes to be used for his brothers and followers too. 1 Maccabees tells his story in the style of the books of Judges and Samuel, as a deliverer raised up by God who prays before battle and gives God the credit for victory.",
          "The book does not hide the violence of the revolt, which is part of what makes it hard to read. The killings at Modein, the punishment of Jews who sided with the king and the later wars are told as acts of zeal in a time of persecution; they are history, not instructions. The Church honors the faithfulness of those who refused to abandon the covenant, but the Maccabean wars give no person or group warrant for violence in the name of religion today: the Church teaches that no one may be forced to act against conscience in religious matters, or prevented from acting according to it, within due limits (Dignitatis Humanae 2; CCC 2106).",
        ],
        note: {
          title: "The family of Mattathias",
          paragraphs: [
            "The name: the title Maccabee properly belongs to Judas alone; in Jewish sources the family is called the House of Hashmonay, after an ancestor of Mattathias, and so historians speak of the Hasmoneans (Chris Seeman, below).",
            "Five sons: John, Simon, Judas, Eleazar and Jonathan (1 Maccabees 2:2–5). Eleazar dies in battle, crushed by a war elephant he has attacked (1 Maccabees 6:43–46); Jonathan and Simon later lead the people in turn.",
          ],
        },
      },
      {
        id: "the-rededication-and-hanukkah",
        title: "The rededication and Hanukkah",
        paragraphs: [
          "After a series of victories Judas and his followers enter Jerusalem and find the sanctuary deserted, the altar profaned, the gates burned and weeds growing in the courts. They mourn; then they cleanse the Temple, take down the defiled altar and build a new one of uncut stones, make new vessels and light the lamps. On the twenty-fifth day of the month of Kislev, on the anniversary of its profanation, the Temple is dedicated again with songs, harps and cymbals. The people celebrate for eight days, and Judas and the assembly decree that the days of the dedication of the altar be kept every year with joy (1 Maccabees 4:36–59).",
          "2 Maccabees tells the same rededication in its own way. It says the eight days were kept with rejoicing in the manner of the feast of Tabernacles, which the people had been unable to keep while they lived like animals in the mountains, carrying branches and palm fronds and singing hymns (2 Maccabees 10:1–8). It also begins with letters from the Jews of Judea asking the Jews of Egypt to keep the feast with them.",
          "The feast is Hanukkah, a Hebrew word for dedication. Jesus himself is in the Temple for it, as John records: “And it was the feast of the dedication at Jerusalem: and it was winter” (John 10:22, Douay-Rheims). In the first century the historian Josephus calls it the festival of Lights. Hanukkah remains a living Jewish festival, kept every year by lighting lamps or candles in the home, one more on each of its eight nights, with prayers of thanksgiving.",
          "Later Jewish tradition gives the lights a further meaning. The Babylonian Talmud, citing an earlier teaching, tells how the Hasmoneans found only one small jar of pure oil, sealed by the high priest, enough to light the Temple lampstand for one day, and how it burned for eight days (Talmud, Shabbat 21b). This miracle of the oil is the story most Jews tell at Hanukkah today. It is not in 1 or 2 Maccabees, which explain the eight days through the dedication of the altar and the feast of Tabernacles. The two traditions are best read side by side, each with its own place: the books of Maccabees as the earliest accounts, and the Talmud as the voice of later rabbinic Judaism, for which the feast celebrates God's faithfulness more than a military victory.",
        ],
        note: {
          title: "Dates and sources for Hanukkah",
          paragraphs: [
            "The date: the rededication took place in 164 BC, three years after the desecration. On the Jewish calendar Hanukkah begins on the twenty-fifth of Kislev, which falls in late November or December (Chris Seeman, below).",
            "The sources: 1 Maccabees 4:36–59 and 2 Maccabees 10:1–8 are the earliest descriptions. Josephus explains the name Lights as a sign of the freedom the people had not dared to hope for (Antiquities 12.7.7). The story of the oil is told in the Babylonian Talmud, Shabbat 21b, compiled centuries later, which attributes it to the older Megillat Taanit. The books of Maccabees are not part of the Jewish Bible, but they are in the Septuagint and in the Catholic and Orthodox Old Testament (Chris Seeman, below).",
          ],
        },
      },
      {
        id: "two-books-of-maccabees",
        title: "Two books of Maccabees",
        paragraphs: [
          "Catholic Bibles include two books of Maccabees, and they are not a first and second volume of one story. They are two independent works by different authors, written in different languages and with different aims, that cover partly the same events.",
          "1 Maccabees was written in Hebrew, though only a Greek translation survives. It tells the story from the persecution through the leadership of Judas, Jonathan and Simon, ending with Simon's son John Hyrcanus. It reads like the earlier histories of Israel, with careful notes of dates and battles, and it presents the family of Mattathias as the ones through whom God delivered Israel.",
          "2 Maccabees was written in Greek. It says that it is a summary of a five-volume history by one Jason of Cyrene (2 Maccabees 2:19–32), and it covers a shorter period, ending with a victory of Judas. It is more like a sermon than a chronicle: it speaks of God's providence, of the Temple, of heavenly apparitions, and of the martyrs who died rather than break the law. It is in 2 Maccabees that the clearest teaching about the resurrection of the dead and prayer for the dead appears, described in the next section.",
        ],
        note: {
          title: "When the books were written",
          paragraphs: [
            "1 Maccabees: written about 100 BC by an unknown author, probably a Jew of Judea; the Hebrew original is lost (introduction to 1 Maccabees, below). 2 Maccabees: probably composed in the first century BC or a little earlier (Naomi Janowitz, below). The two books do not always agree on the order of events, and historians compare them with care.",
          ],
        },
      },
      {
        id: "the-martyrs-and-the-hope-of-resurrection",
        title: "The martyrs and the hope of resurrection",
        paragraphs: [
          "2 Maccabees tells the stories of those who died rather than break the covenant. Eleazar, an old scribe of ninety, refuses to eat pork or even to pretend to eat it, so as not to set a bad example to the young, and dies for it (2 Maccabees 6:18–31). Seven brothers and their mother are arrested and ordered to eat forbidden food. One after another the brothers refuse and are killed, each declaring his faith in God, and their mother encourages them before she too dies (2 Maccabees 7). The account is told here without its details. It is a story of faithfulness under persecution, not a call to seek suffering.",
          "What the brothers say is one of the clearest statements of the resurrection of the dead in the Old Testament. The second brother tells the king, in the words the Catechism quotes, “The King of the universe will raise us up to an everlasting renewal of life, because we have died for his laws” (2 Maccabees 7:9; CCC 992). The mother tells her youngest son that God, who made heaven and earth and everything in them out of nothing, and formed each child in the womb, will give back life and breath (2 Maccabees 7:22–23, 28; CCC 297). In their setting these are words of hope for those who keep the covenant to the end. Daniel expresses the same hope in the same crisis: “And many of those that sleep in the dust of the earth, shall awake: some unto life everlasting, and others unto reproach, to see it always” (Daniel 12:2, Douay-Rheims). More: [Israel's hope of resurrection](/topic/resurrection#israels-hope-of-resurrection).",
          "Later in the book Judas and his men find, under the clothing of soldiers killed in battle, amulets taken from pagan idols, forbidden by the law. Judas and his men pray that the sin may be blotted out, and he takes up a collection and sends it to Jerusalem for a sin offering. The author praises him for thinking of the resurrection, for it would have been foolish to pray for the dead if they were not to rise again (2 Maccabees 12:38–46). In its own setting this is a story about the bond between the living and the dead and the hope of resurrection. The Church has long read it as a witness to the practice of praying for the dead, and cites it in teaching about purification after death (CCC 958; CCC 1032): “Therefore Judas Maccabeus made atonement for the dead, that they might be delivered from their sin” (2 Maccabees 12:46, as quoted in CCC 1032). More: [Praying for the dead](/topic/purgatory#praying-for-the-dead).",
          "Jews and Christians alike have honored the Maccabean martyrs. Their stories were told and retold, and Christian writers set them beside the martyrs of the Church, and the Church has long honored them. The Church honors their faithfulness without making their suffering good in itself, and without treating persecution as anything other than a grave wrong done to them.",
        ],
        note: {
          title: "Reading the martyr stories with care",
          paragraphs: [
            "The literary setting: martyr stories in the ancient world were meant to strengthen communities in times of crisis, and scholars debate how far each detail is historical (Naomi Janowitz, below). The Church reads them as Scripture that teaches faithfulness and hope, not as a record to be pressed for details.",
            "No imitation of harm: these chapters honor fidelity under persecution. They do not teach that anyone ought to seek suffering, put themselves in danger or accept abuse, and they give no warrant for persecuting anyone. The Church calls martyrdom the supreme witness to the truth of the faith (CCC 2473); it does not teach anyone to seek it.",
          ],
        },
      },
      {
        id: "the-hasmonean-kings",
        title: "The Hasmonean kings",
        paragraphs: [
          "Judas falls in battle, and his brother Jonathan takes his place. Through diplomacy with rival Seleucid kings, Jonathan is made high priest, although his family is not of the line that held that office before. After Jonathan is killed, his brother Simon drives the Seleucid garrison out of Jerusalem. The people, in a great assembly, make Simon their leader and high priest for ever, until a true prophet should appear (1 Maccabees 14:41), a sign that they still waited for God to speak. After centuries under foreign rule, Judea is again independent.",
          "Simon's descendants, the Hasmoneans, rule for about a century. They enlarge their territory to include Idumea in the south, Samaria and Galilee in the north, and they destroy the Samaritan temple on Mount Gerizim. Later members of the family take the title of king while also serving as high priest. Not everyone accepts this. Some object to one man holding both offices, or to a family that is neither of David's royal line nor of the old high-priestly line; some resent the wars and the harsh rule of later Hasmonean kings. The divisions of this period help to shape the groups known as the Pharisees, the Sadducees and the Essenes, described below.",
          "In the end the family divides against itself. Two brothers fight over the throne, and both appeal to Rome, the new power in the east. It is the beginning of the end of Jewish independence.",
        ],
        note: {
          title: "Dates of the Hasmonean period",
          paragraphs: [
            "Jonathan held the high priesthood from 152 BC; about fifty years later his family took the title of king as well (Nathan MacDonald, below). John Hyrcanus ruled from 135 to 104 BC (Michael L. Satlow, below). The temple on Mount Gerizim was destroyed in about 110 BC (Jürgen K. Zangenberg, below).",
            "The sources: 1 Maccabees ends with John Hyrcanus. For the rest of the period historians depend mainly on Josephus, writing about two centuries later, together with coins and excavations; Hasmonean rulers issued their own coins, some with Hebrew inscriptions naming the high priest.",
          ],
        },
      },
      {
        id: "rome-and-herod",
        title: "Rome and Herod the Great",
        paragraphs: [
          "The Roman general Pompey, called in by the quarreling Hasmonean brothers, takes Jerusalem after a siege. He enters the Temple and goes into the Holy of Holies, where only the high priest could go, though he does not take its treasure. Judea is now under Roman control. For a time Hasmonean princes rule under Rome's watch; then a new man rises.",
          "Herod is the son of an Idumean official whose family had become Jewish under the Hasmoneans. The Roman Senate names him king of the Jews, and after a bloody war he takes Jerusalem and rules as Rome's ally. Herod marries the Hasmonean princess Mariamne, keeps many Jewish customs and avoids images of people on his coins, but he also builds cities and temples in honor of the emperor. He is a great builder: the port of Caesarea, the fortresses of Masada and Herodium, palaces, and above all a vast rebuilding of the Temple in Jerusalem. He is also suspicious and cruel; he has his wife Mariamne killed, along with three of his own sons and others he fears as rivals.",
          "Herod's Temple is one of the wonders of its age. He enlarges the platform on which it stands into a great courtyard surrounded by colonnades, and rebuilds the sanctuary itself in splendor, while the sacrifices continue. The work goes on long after his death; in John's Gospel, people tell Jesus that “Six and forty years was this temple in building” (John 2:20, Douay-Rheims). This is the Temple where Jesus is presented as a child, where he teaches and prays, and whose destruction he foretells.",
          "When Herod dies, Rome divides his kingdom among three of his sons. Archelaus receives Judea, Samaria and Idumea, but is soon deposed, and Judea is then governed directly by Roman prefects; one of them will be Pontius Pilate. Herod Antipas rules Galilee, where Jesus grows up, and Philip rules the lands to the north-east. The high priests in Jerusalem, now appointed and removed by Herod and then by the Romans, lead the Temple and serve as the main Jewish authority in Judea. It is a world of heavy taxes, Roman soldiers and uneasy peace.",
        ],
        note: {
          title: "What history can say about Rome and Herod",
          paragraphs: [
            "Dates: Pompey took Jerusalem in 63 BC (Dale B. Martin, below). The Roman Senate named Herod king in 40 BC; he took Jerusalem in 37 BC and ruled until his death in 4 BC (Morten Hørning Jensen, below). Josephus dates the rebuilding of the Temple to the eighteenth year of Herod's reign, around 20 or 19 BC (Antiquities 15.11.1; Lawrence H. Schiffman, below). Archelaus was deposed in AD 6, and Judea came under Roman prefects.",
            "Josephus: almost everything known about Herod beyond the Gospels comes from Josephus, a Jewish priest and historian who wrote in Rome under the patronage of the emperors. He is indispensable but not neutral: he wrote to defend his people's character and laws to Roman readers and to explain the later war, and he had his own sympathies and enemies (Steve Mason, below).",
            "Archaeology: remains of Herod's building can still be seen, including the great retaining walls of the Temple Mount, Masada, Herodium and Caesarea (Morten Hørning Jensen, below). They show the scale of his works; they do not settle questions about the events of his reign. Herod is remembered in later tradition through the Gospel of Matthew's account of the killing of the children of Bethlehem, which is told only there; it belongs to the next era.",
          ],
        },
      },
      {
        id: "books-of-this-age",
        title: "Books of this age",
        paragraphs: [
          "Several books of the Catholic Old Testament were written in these centuries, or tell stories set in earlier times but written now. Most of them are among the deuterocanonical books, part of the Catholic and Orthodox Old Testament but not of the Jewish Bible or most Protestant Bibles. They show the faith of the Second Temple period from the inside, and they are best read with attention to when a story is set and when it was written.",
          "Sirach, also called Ecclesiasticus, is the work of Jesus ben Sira, a wise teacher of Jerusalem who loved the law, the Temple and its worship. Written in Hebrew and later translated into Greek by his grandson, it gathers advice for living wisely and faithfully, teaches that wisdom has made her dwelling in Israel and is found in the law of Moses (Sirach 24), and ends with a long praise of Israel's great ancestors, from Enoch to the high priest Simon (Sirach 44–50). Wisdom, written in Greek, speaks of the immortality God gives to the righteous and pictures Wisdom as streaming from God's glory and mirroring his eternal light (Wisdom 7:25–26).",
          "Tobit, Judith and Esther are stories of faithful Jews among the nations. Tobit, set among the exiles of Nineveh, was met in the previous era. Judith, a devout widow, saves her town from an invading army; the book mixes names from different centuries and is best read, as the introduction to Judith on the U.S. bishops' Bible website puts it, as historical fiction that exalts God as Israel's deliverer. Esther, a Jewish queen of Persia, risks her life to save her people from destruction; the Greek version, which Catholic Bibles include, adds prayers and passages that speak of God, who is never named in the Hebrew. Baruch and the Greek additions to Daniel, met in the previous era, also belong to this world. Each book is introduced more fully in a later part of the course; here they help us see how faithful Jews prayed, hoped and kept the covenant.",
        ],
        note: {
          title: "When these books were written",
          paragraphs: [
            "Sirach: written in Hebrew in the early second century BC, completed by about 175 BC, and translated into Greek by the author's grandson later in that century (introduction to Sirach, below). Wisdom: about fifty years before Christ (introduction to Wisdom, below).",
            "Esther and Judith: the dates of the Hebrew Esther and of Judith are uncertain; both are usually placed in the Persian or Hellenistic periods, and Judith may have been shaped by the memory of the Maccabean struggle (Chris Seeman, below).",
          ],
        },
      },
      {
        id: "jewish-life-and-worship",
        title: "Jewish life and worship",
        paragraphs: [
          "At the heart of Jewish life stands the Temple. Twice a day, morning and afternoon, priests offer sacrifice there, with additional offerings on Sabbaths and feasts; Levites sing the psalms and keep the gates. People bring offerings in thanksgiving, for purification and for the forgiveness of sins. Once a year, on the Day of Atonement, the high priest enters the Holy of Holies. Jews from Judea, Galilee and the whole diaspora send an annual half-shekel for the Temple's upkeep.",
          "Three times a year crowds of pilgrims go up to Jerusalem for the great feasts: Passover with the feast of Unleavened Bread in spring, Weeks, or Pentecost, fifty days later, and Tabernacles, or Booths, in the autumn. The psalms of ascent may have been sung on the way: “I rejoiced at the things that were said to me: We shall go into the house of the Lord” (Psalm 122:1; Psalm 121:1 in the Douay-Rheims). The newer feast of the Dedication is kept in winter. Jesus, his family and his disciples take part in these pilgrimages, and the Gospel of John is built around them.",
          "Away from Jerusalem, Jewish life is shaped by the Sabbath, the weekly day of rest that sets Jews apart from their neighbors, by circumcision and the food laws, by prayer, and by the reading and study of the Torah. Synagogues, community gathering places used for reading and explaining the Scriptures, teaching and, at least in some places, prayer, are found in the land and in the diaspora by the first century; Jesus teaches in them, and Paul finds them in city after city. Many Jews also take care over ritual purity, washing in stepped pools before going to the Temple and at other times, and using stone vessels, which were held not to become impure.",
          "Jewish practice was not uniform. Jews in different places and groups kept the law in different ways, argued about how it should be kept, and did not all agree about the Temple or its priests. Much of what is known about Jewish customs comes from the Mishnah and the Talmud, written down after the Temple was destroyed, and it cannot simply be assumed that later rabbinic customs were kept in the same way in the time of Jesus. Nor was Judaism a religion of mere outward rules: its prayers, psalms and teachers speak of love of God with all the heart, of mercy and repentance, and of joy in the law. The Church teaches that Jewish faith is a response to God's revelation, and that Christian liturgy has its roots in Jewish prayer (CCC 839; CCC 1096).",
        ],
        note: {
          title: "What history can say about Jewish practice",
          paragraphs: [
            "Evidence: excavations in Judea and Galilee have found many stepped ritual pools and stone vessels from the first century, and few pig bones, signs of a population that kept the purity and food laws (Amy-Jill Levine, below). Remains of a few first-century synagogue buildings have been found, at Gamla, Masada and Herodium; they are simple halls with benches along the walls. An inscription from Jerusalem, the Theodotos inscription, names a synagogue's leaders. How and when synagogues began remains unclear, and the synagogue now visible at Capernaum was built centuries after Jesus (Chad Spigel, below).",
            "Reconstruction: much of what is often said about Temple worship, the Passover meal or the Sabbath in Jesus' time depends on the Mishnah, compiled about AD 200, and on later rabbinic works. Historians use them with care, as witnesses to traditions that may be older but cannot simply be read back into the first century (Lawrence H. Schiffman and Catherine E. Bonesho, below).",
          ],
        },
      },
      {
        id: "pharisees-sadducees-and-essenes",
        title: "Pharisees, Sadducees and Essenes",
        paragraphs: [
          "Josephus describes three main schools among the Jews of his day, which he calls philosophies: the Pharisees, the Sadducees and the Essenes. They were not separate religions or denominations, and most Jews belonged to none of them. They were movements within the one people, with different views about the law, the Temple and the life to come.",
          "The Pharisees were known for careful study and observance of the Torah and for keeping the traditions of the elders, not written in the law of Moses, that applied the law to daily life, especially in matters of tithing, food and purity. They believed in the resurrection of the dead and in angels, and Josephus says they were respected by ordinary people and lenient in punishment. Paul was a Pharisee, and the Pharisee Gamaliel urges the council to leave the apostles alone, “For if this council or this work be of men, it will come to nought: But if it be of God, you cannot overthrow it” (Acts 5:38–39, Douay-Rheims). The rabbis who shaped later Judaism saw themselves as heirs of the Pharisees.",
          "The Sadducees were linked with the priestly aristocracy and the leading families of Jerusalem. They accepted only what was written in the law, not the traditions of the Pharisees, and they denied the resurrection: “For the Sadducees say that there is no resurrection, neither angel, nor spirit: but the Pharisees confess both” (Acts 23:8, Douay-Rheims). The Essenes were a stricter movement who lived in communities, shared their goods, kept strict rules of purity, and held themselves apart from the Temple as it was then run. Many scholars connect them with the Dead Sea Scrolls, described below.",
          "Other names in the Gospels are not schools at all. Scribes were experts in the law and in writing, and could belong to any group. The chief priests were the leading priestly families around the high priest, and the council, or Sanhedrin, was the body over which the high priest presided. The Herodians were supporters of Herod's family. The Samaritans, who worshipped on Mount Gerizim and kept only the five books of Moses, were a related community that also traced its faith to Moses and saw itself as the true Israel; relations between Jews and Samaritans were often hostile, which is why Jesus' parable of the good Samaritan surprised his hearers.",
          "The Gospels often show Jesus in sharp debate with Pharisees, scribes and Sadducees. These were arguments within Judaism, between Jews who shared the Scriptures and cared deeply about how to keep them, and Jesus agreed with the Pharisees on much, including the resurrection and the great commandment. When he tells a scribe who has answered well, “Thou art not far from the kingdom of God” (Mark 12:34, Douay-Rheims), it is a sign of that common ground. The Catechism notes that Jesus' relations with the Pharisees were not only hostile, that he dined in their homes and endorsed many of their teachings (CCC 575). The word Pharisee is not a fair name for a hypocrite, and Judaism, then or now, is not a religion of empty legalism.",
        ],
        note: {
          title: "What history can say about the Jewish groups",
          paragraphs: [
            "The sources: the Pharisees and Sadducees are known from Josephus, the New Testament and later rabbinic writings, all written with their own concerns and some of them much later than the events. Historians disagree about what kind of groups they were, whether religious parties, political factions or schools of interpretation. The Sadducees first appear in Josephus in the reign of John Hyrcanus, as a party allied with the Hasmoneans (Joshua Garroway and Michael L. Satlow, below).",
            "Hypocrites? Many historians think the harsh portrait of the Pharisees in some Gospel passages reflects the later disputes between the first Christians and the Jewish leaders who claimed the Pharisees' heritage, and warn against using the name as a slur, as Christians long did (Joshua Garroway, below). The Catechism itself warns that the Pharisees' zeal for the law could only prepare the people for Christ unless it lapsed into hypocrisy (CCC 579), which is a warning to every religious person, not a judgment on a people.",
            "Resistance and the Zealots: some Jews resisted Roman rule. Josephus tells of a fourth philosophy founded by Judas the Galilean, who opposed the Roman census of AD 6 and taught that God alone is Israel's ruler (Antiquities 18.1.1, 18.1.6). But the Zealots as an organized party belong to the war against Rome that broke out in AD 66, a generation after Jesus; the name Simon the Zealot in the Gospels may simply describe his zeal and should not be read as membership in that later party.",
          ],
        },
      },
      {
        id: "the-dead-sea-scrolls",
        title: "The Dead Sea Scrolls",
        paragraphs: [
          "In the caves near Qumran, on the north-west shore of the Dead Sea, the remains of over a thousand ancient scrolls were found in the middle of the last century. They include the oldest surviving copies of almost every book of the Hebrew Bible, along with other Jewish writings: commentaries on the prophets, prayers and hymns, rules for community life, and visions of a final battle between the sons of light and the sons of darkness.",
          "Some of the scrolls describe a community that saw itself as the faithful remnant of Israel, followed its own strict interpretation of the law, held apart from the Temple in Jerusalem as it was then run, and waited for God's coming. They speak of a Teacher of Righteousness and of two Messiahs, one royal and one priestly. They give a vivid picture of one of the movements of the time and show how varied Jewish life and hope were. They also show that some Jewish ideas once thought to be distinctively Christian, such as a community of the new covenant or the contrast of light and darkness, were already part of the Jewish world of the time.",
          "Most scholars do not think that Jesus or John the Baptist belonged to this community. John's life in the wilderness, his baptism and his preaching of repentance have points in common with it, but Jesus welcomed sinners, touched the unclean and ate with tax collectors, while the community at Qumran was strict and exclusive.",
        ],
        note: {
          title: "What history can say about the Scrolls",
          paragraphs: [
            "The settlement: Qumran was occupied from about 100 BC until its destruction by the Roman army in AD 68. Its many ritual baths, communal dining rooms and nearby cemetery suggest a religious community, and many scholars identify its members with the Essenes described by Josephus, Philo and Pliny the Elder. Others have proposed that the site was a villa, a fort or a pottery workshop; that view has fewer supporters (Jodi Magness, below).",
            "The authors: the scrolls seem to come from several related groups rather than one, and not all of them were written at Qumran; many are simply copies of the Scriptures and other books. The link with the Essenes is widely accepted but not certain (Alex P. Jassen, below). What the scrolls show about the text of the Bible belongs to a later part of the course.",
          ],
        },
      },
      {
        id: "hopes-for-a-messiah",
        title: "Hopes for a Messiah",
        paragraphs: [
          "By the time of Jesus many Jews hoped that God would soon act to set his people free and renew the world. Their hopes took many forms. Some looked for a king of David's line, an anointed one, or Messiah, who would restore the kingdom; others looked for a priestly Messiah, or for two, as at Qumran; others for a prophet like Moses, for the return of Elijah, or for the one like a son of man in Daniel's vision. Some expected the gathering of the scattered tribes, the renewal of the Temple, the judgment of the nations, the resurrection of the dead or simply the reign of God over all the earth. Others had no particular expectation of a Messiah at all.",
          "These hopes were often bound up with life under foreign rule. Several men in the generations around Jesus gathered followers, claimed to be prophets or kings, and were put down by Roman soldiers. That is one reason why Jesus was careful about the title Messiah, and why the charge of claiming to be king of the Jews was dangerous. The Catechism notes that Jesus accepted the title Messiah with some reserve, because some of his contemporaries understood it in too political a sense (CCC 439). An old man in the Temple named Simeon is described as “waiting for the consolation of Israel” (Luke 2:25, Douay-Rheims), and he stands for many who waited in prayer.",
          "Christians believe that these hopes are fulfilled in Jesus in a way no one quite expected: a Messiah who suffers, dies and rises, and whose kingdom is not of this world. That is a confession of faith, made in the light of Easter. It should not be read back as if every Jew of the time had the same hope, or as if those who did not see its fulfillment in Jesus were blind to their own Scriptures. Jewish hopes for the Messiah have their own history and their own integrity, and Jews and Christians both still look to the future, though in different ways (CCC 840). More: [What Israel hoped for](/topic/who-is-jesus#what-israel-hoped-for).",
        ],
        note: {
          title: "What history can say about messianic hopes",
          paragraphs: [
            "Diversity: there was no single leader or body to settle what Jews believed. Jews of the time disagreed about the Messiah's role, about life after death and about Rome (Amy-Jill Levine, below). The Qumran community expected two Messiahs, one of David and one of Aaron (Jodi Magness, below). Simon bar Kosiba, who led the last revolt against Rome from AD 132 to 135, was hailed by some as a messianic figure (Guy MacLean Rogers, below).",
          ],
        },
      },
      {
        id: "the-second-temple-world-in-the-light-of-christ",
        title: "The Second Temple world in the light of Christ",
        paragraphs: [
          "As in earlier eras, this section first recalls the setting, then names what the New Testament says explicitly, then what belongs to later Christian reading, and why it matters.",
          "The setting. This era is not a silence between the Testaments. Jews living under Persian, Greek and Roman rule kept the covenant, worshipped in the Temple, gathered the Scriptures and translated them, wrote books of wisdom and faith, died for the law, and waited for God's promises. It was a world of many voices and lively argument, out of which both Christianity and rabbinic Judaism would come.",
          "What the New Testament says. Jesus is born into this world, under Herod, and keeps its feasts: he goes up to Jerusalem for Passover and Tabernacles, and walks in the Temple at the feast of the Dedication (John 10:22–23). He teaches in synagogues and debates with Pharisees and Sadducees, and sides with the Pharisees on the resurrection (Mark 12:18–27). He calls the Temple his Father's house and a house of prayer for all nations (Mark 11:17), quoting Isaiah: “my house shall be called the house of prayer, for all nations” (Isaiah 56:7, Douay-Rheims). Hebrews remembers those who were tortured, not accepting deliverance, that they might obtain a better resurrection, a verse usually read as a reference to the Maccabean martyrs (Hebrews 11:35).",
          "Later reading. Christian writers saw the Maccabean martyrs as forerunners of the Christian martyrs, and the Church has read 2 Maccabees as a witness to faith in the resurrection and prayer for the dead (CCC 992; CCC 1032). The Septuagint became the Old Testament of the early Church. These are readings in the light of Christ; the books are first of all the Scriptures of the Jewish people of their time.",
          "Why it matters. Without this era it is hard to understand the Gospels: the Temple and its feasts, the synagogue, the Pharisees and Sadducees, the high priests and the Romans, the hope of resurrection and the longing for a Messiah. The Church holds that the Jewish people remain dear to God, for his gifts and call are irrevocable (CCC 839), and that the faith of Israel in these centuries is part of the Church's own inheritance, not a dark age from which Christianity rescued the world. More: [Not a story of replacement](/topic/salvation-history#not-a-story-of-replacement).",
        ],
      },
    ],
    people: [
      { name: "Alexander the Great", section: "alexander-and-the-greek-kingdoms", line: "King of Macedon who conquers the Persian empire and spreads Greek culture through the east." },
      { name: "Ptolemy II", section: "the-scriptures-in-greek", line: "Greek king of Egypt, named in the Letter of Aristeas as the patron of the Greek translation of the Torah." },
      { name: "Philo of Alexandria", section: "the-jews-of-alexandria", line: "Jewish philosopher who interprets the Torah in Greek terms." },
      { name: "Jason and Menelaus", section: "antiochus-and-the-persecution", line: "Rival high priests who buy the office from Antiochus IV." },
      { name: "Antiochus IV Epiphanes", section: "antiochus-and-the-persecution", line: "Seleucid king who forbids the Jewish religion and desecrates the Temple." },
      { name: "Mattathias", section: "the-maccabean-revolt", line: "Aged priest of Modein who refuses to sacrifice to idols and begins the revolt." },
      { name: "Judas Maccabeus", section: "the-maccabean-revolt", line: "Son of Mattathias, leader of the revolt, who rededicates the Temple." },
      { name: "Eleazar the scribe", section: "the-martyrs-and-the-hope-of-resurrection", line: "An old scribe who dies rather than pretend to break the law." },
      { name: "The mother and her seven sons", section: "the-martyrs-and-the-hope-of-resurrection", line: "Martyrs of 2 Maccabees 7, who die confessing their hope in the resurrection." },
      { name: "Jonathan and Simon", section: "the-hasmonean-kings", line: "Brothers of Judas who lead the people after him and become high priests." },
      { name: "John Hyrcanus", section: "the-hasmonean-kings", line: "Hasmonean ruler and high priest, son of Simon." },
      { name: "Pompey", section: "rome-and-herod", line: "Roman general who takes Jerusalem and brings Judea under Roman control." },
      { name: "Herod the Great", section: "rome-and-herod", line: "King of Judea under Rome, builder of the great Temple, in whose days Jesus is born." },
      { name: "Mariamne", section: "rome-and-herod", line: "Hasmonean princess, wife of Herod, put to death by him." },
      { name: "Jesus ben Sira", section: "books-of-this-age", line: "Wise teacher of Jerusalem whose sayings form the book of Sirach." },
      { name: "Judith", section: "books-of-this-age", line: "Devout widow in the book that bears her name, who saves her town." },
      { name: "Esther", section: "books-of-this-age", line: "Jewish queen of Persia who risks her life to save her people." },
      { name: "Gamaliel", section: "pharisees-sadducees-and-essenes", line: "Respected Pharisee and teacher of the law who urges caution toward the apostles." },
      { name: "Judas the Galilean", section: "pharisees-sadducees-and-essenes", line: "Leader of resistance to the Roman census, founder of what Josephus calls the fourth philosophy." },
      { name: "The Teacher of Righteousness", section: "the-dead-sea-scrolls", line: "Revered leader of the community described in some of the Dead Sea Scrolls." },
      { name: "Simeon", section: "hopes-for-a-messiah", line: "A devout man of Jerusalem waiting for the consolation of Israel." },
    ],
    readings: [
      { passage: "Daniel 11:29–35", url: bible("daniel/11"), why: "The persecution under Antiochus seen in Daniel's vision." },
      { passage: "1 Maccabees 1:1–64", url: bible("1maccabees/1"), why: "Alexander, Antiochus IV and the persecution." },
      { passage: "1 Maccabees 2:1–28", url: bible("1maccabees/2"), why: "Mattathias refuses to sacrifice (see the note on violence in the section on the revolt)." },
      { passage: "1 Maccabees 4:36–59", url: bible("1maccabees/4"), why: "The cleansing and dedication of the Temple: the origin of Hanukkah." },
      { passage: "1 Maccabees 14:4–15", url: bible("1maccabees/14"), why: "A song in praise of Simon's peace." },
      { passage: "2 Maccabees 6:18–31", url: bible("2maccabees/6"), why: "Eleazar's faithfulness." },
      { passage: "2 Maccabees 7:1–42", url: bible("2maccabees/7"), why: "The mother and her seven sons: hope in the resurrection." },
      { passage: "2 Maccabees 10:1–8", url: bible("2maccabees/10"), why: "The rededication kept like the feast of Tabernacles." },
      { passage: "2 Maccabees 12:38–46", url: bible("2maccabees/12"), why: "Prayer and sacrifice for the dead." },
      { passage: "Daniel 12:1–3", url: bible("daniel/12"), why: "Those who sleep in the dust shall awake." },
      { passage: "Sirach 24:1–22", url: bible("sirach/24"), why: "Wisdom makes her dwelling in Israel." },
      { passage: "Sirach 44:1–15", url: bible("sirach/44"), why: "Praise of the ancestors." },
      { passage: "Wisdom 3:1–9", url: bible("wisdom/3"), why: "The souls of the righteous are in the hand of God." },
      { passage: "Judith 8:9–27", url: bible("judith/8"), why: "Judith calls the elders to trust in God." },
      { passage: "Esther 4:1–17", url: bible("esther/4"), why: "Mordecai's appeal and Esther's decision; Catholic Bibles follow it with her prayer from the Greek additions." },
      { passage: "Psalm 122", url: bible("psalms/122"), why: "A pilgrim song for going up to Jerusalem." },
      { passage: "Acts 23:6–9", url: bible("acts/23"), why: "A New Testament reading: Pharisees and Sadducees divided over the resurrection." },
      { passage: "John 10:22–30", url: bible("john/10"), why: "A New Testament reading: Jesus in the Temple at the feast of the Dedication." },
    ],
    leads: {
      nt: [
        "Jesus walks in the Temple at the feast of the Dedication, Hanukkah (John 10:22–23).",
        "The Temple took forty-six years to build (John 2:20); Jesus calls it his Father's house and foretells its destruction (John 2:16; Mark 13:1–2).",
        "Jesus sides with the Pharisees against the Sadducees on the resurrection (Mark 12:18–27; Acts 23:6–9).",
        "Paul calls himself a Pharisee (Acts 23:6; Philippians 3:5), and Gamaliel counsels patience toward the apostles (Acts 5:34–39).",
        "Those who were tortured, not accepting deliverance, that they might obtain a better resurrection (Hebrews 11:35).",
        "Simeon waiting for the consolation of Israel and Anna for the redemption of Jerusalem (Luke 2:25, 38).",
        "The good Samaritan and the Samaritan woman (Luke 10:25–37; John 4).",
      ],
      tradition: [
        "2 Maccabees 7 as a witness to creation out of nothing and to the resurrection (CCC 297; CCC 992).",
        "2 Maccabees 12 as a witness to prayer for the dead (CCC 958; CCC 1032).",
        "The Maccabean martyrs honored by early Christian writers and long remembered in the Church's calendar.",
        "The Septuagint as the Old Testament of the early Church.",
        "Jesus' relations with the Pharisees not only hostile (CCC 575), and the Jewish people's faith as a response to God's revelation (CCC 839).",
      ],
      jewish: [
        "Hanukkah, kept for eight nights from the twenty-fifth of Kislev with the lighting of lamps, and the story of the oil (Talmud, Shabbat 21b).",
        "Josephus on the festival of Lights (Antiquities 12.7.7).",
        "The rabbis of the Mishnah and Talmud as heirs of the Pharisees.",
        "The chain of tradition from Moses through the Men of the Great Assembly to the sages of the Second Temple period, and Simeon the Righteous's saying that the world stands on the Torah, the Temple service and deeds of kindness (Mishnah Avot 1:1–12).",
        "Jewish prayer turned toward Jerusalem and the Temple, kept after its destruction.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/what-is-the-bible#how-israels-scriptures-were-gathered", label: "How Israel's Scriptures were gathered" },
        { href: "/topic/catholic-bible-books#what-catholics-believe", label: "The Catholic Bible's books" },
        { href: "/topic/catholic-bible-books#where-protestants-differ", label: "Where Protestants differ" },
        { href: "/topic/resurrection#israels-hope-of-resurrection", label: "Israel's hope of resurrection" },
        { href: "/topic/purgatory#praying-for-the-dead", label: "Praying for the dead" },
        { href: "/topic/who-is-jesus#what-israel-hoped-for", label: "What Israel hoped for" },
        { href: "/topic/did-jesus-exist#jesus-world", label: "Jesus' world" },
        { href: "/topic/salvation-history#not-a-story-of-replacement", label: "Not a story of replacement" },
      ],
      lessons: ["church-and-jewish-people"],
      resources: ["yale-rlst152-lecture-3", "yale-rlst152-lecture-4", "bibleodyssey-silverman-persian-period", "bibleodyssey-eastman-alexandria", "bibleodyssey-smith-septuagint", "bibleodyssey-thomas-septuagint-translation", "bibleodyssey-seeman-maccabees", "bibleodyssey-seeman-hanukkah", "bibleodyssey-janowitz-martyrdom", "bibleodyssey-macdonald-high-priest", "wilson-coin-hyrcanus", "bibleodyssey-satlow-sadducees", "bibleodyssey-zangenberg-samaritans", "bibleodyssey-jensen-herod", "bibleodyssey-schiffman-second-temple", "bibleodyssey-mason-josephus", "bibleodyssey-levine-jewish-context", "bibleodyssey-spigel-synagogues", "bibleodyssey-bonesho-sabbath", "bibleodyssey-garroway-pharisees", "bibleodyssey-magness-qumran", "bibleodyssey-jassen-dss-community", "bibleodyssey-rogers-jewish-revolts", "nabre-intro-1-maccabees", "nabre-intro-sirach", "nabre-intro-wisdom", "nabre-intro-judith", "josephus-antiquities", "sefaria-shabbat-21b", "sefaria-avot-1", "video-akin-deuterocanon-canonized", "video-pitre-purgatory-bible", "pbc-jewish-people-2001"],
    },
  },
  {
    status: "published",
    number: 10,
    slug: "jesus-christ-and-the-new-covenant",
    title: "Jesus Christ and the New Covenant",
    short: "The life, death and Resurrection of Jesus, and the New Covenant.",
    told: "The Gospels of Matthew, Mark, Luke and John; Acts 1; 1 Corinthians 11 and 15; and, outside Scripture, Josephus and Tacitus",
    when: "Scripture sets these events in the days of King Herod and the emperor Augustus, and under the emperor Tiberius, when Pontius Pilate governed Judea. Roman and Jewish writers help historians place them, but the exact years of Jesus' birth and death are not known. See the notes on what history can say below.",
    description: "The Gospels of Matthew, Mark, Luke and John: the world of Jesus, the Annunciation and the birth of Jesus, the Presentation and the hidden years in Nazareth, John the Baptist and the baptism of Jesus, the kingdom of God, the Sermon on the Mount, parables and mighty works, the friend of sinners, the Twelve and the women who followed him, the Transfiguration, the entry into Jerusalem, the Last Supper and the new covenant, the trial, the Crucifixion, the Resurrection, the Ascension, how the four Gospels tell the story, and Israel's story fulfilled in Christ.",
    contentNote: "This era includes the killing of children, the arrest, trial, scourging and crucifixion of Jesus, the execution of John the Baptist, and passages that Christians have misused against the Jewish people. They are told here without graphic detail. The Church teaches that the Jewish people, then or now, may not be blamed for the death of Jesus, and that suffering is not good in itself: nothing here asks anyone to seek suffering, to put up with abuse or to refuse help. Nothing here concerns any modern state or political question.",
    intro: [
      "Everything in the story so far has been moving toward this era. The promises to Abraham, the Passover and the covenant at Sinai, the kingdom of David, the words of the prophets and the hopes of the Second Temple world are taken up, Christians believe, in the life, death and Resurrection of one man, a Jew of Galilee named Jesus of Nazareth. The Church confesses him as the Messiah of Israel and the eternal Son of God made man (CCC 423).",
      "This page tells the story as the four Gospels tell it, from the Annunciation to the Ascension. It does not repeat what the Catechism and the topics of this site explain at length about who Jesus is, what he taught and why he died; it links to them instead. It also notes where history can help, where the Gospels differ, and where faith goes further than historical evidence can reach.",
    ],
    sections: [
      {
        id: "the-world-of-jesus",
        title: "The world of Jesus",
        paragraphs: [
          "Jesus is born a Jew, into a family that keeps the law of Moses, and he lives his whole life among his own people. He grows up in Nazareth, a small village in the hills of Galilee, far from the great roads. Galilee is ruled by Herod Antipas, one of the sons of Herod the Great; its people are farmers, fishermen and craftsmen, with towns around the Sea of Galilee such as Capernaum, where Jesus later makes his home. To the south lie Samaria and Judea, with Jerusalem and its Temple, governed directly by a Roman prefect, with the high priest and his council in charge of the Temple and of much of Jewish life.",
          "This is the world described in the previous era: a land under Roman rule and heavy taxes, divided among Pharisees, Sadducees and others, filled with pilgrims at the great feasts, hoping in many different ways for God to act. Jesus prays the psalms, goes up to Jerusalem for the feasts, teaches in synagogues and quotes the law and the prophets. His first followers are Jews, and his message is first addressed to Israel. More: [Jesus' world](/topic/did-jesus-exist#jesus-world).",
        ],
        note: {
          title: "What history can say about Galilee and Nazareth",
          paragraphs: [
            "Nazareth: excavations, limited by the modern town, show a small Jewish village of perhaps a few hundred people in the first century, with houses, a ritual bath, and agricultural terraces; much of it lies beneath the Basilica of the Annunciation and the nearby Sisters of Nazareth convent. Nazareth is not mentioned in any text before the Gospels (James Riley Strange, below).",
            "Jewish Galilee: excavations in lower Galilee from this period have found many ritual baths and stone vessels, few pig bones and little figurative art, signs of a people keeping the law (Amy-Jill Levine, below). Such finds show the world in which the Gospels set Jesus; they are not evidence for the particular events of his life, which come to us through the Gospels themselves.",
          ],
        },
      },
      {
        id: "the-annunciation",
        title: "The Annunciation",
        paragraphs: [
          "Luke's Gospel begins in the Temple. An elderly priest, Zechariah, is offering incense when the angel Gabriel tells him that his wife Elizabeth, long childless, will bear a son, John, who will go before the Lord in the spirit and power of Elijah. Zechariah doubts and is struck dumb until the child is born (Luke 1:5–25). Six months later Gabriel is sent to Nazareth, to a young woman named Mary, betrothed to Joseph of the house of David, and greets her as full of grace. She will conceive by the power of the Holy Spirit and bear a son, Jesus, who will be called the Son of the Most High and will reign over the house of Jacob for ever. Mary asks how this can be, since she has no husband, and then gives her consent: “Behold the handmaid of the Lord: be it done to me according to thy word” (Luke 1:38, Douay-Rheims).",
          "Mary hurries to visit Elizabeth in the hill country of Judah. Elizabeth's child leaps in her womb, and she blesses Mary as the mother of her Lord; Mary answers with the song the Church calls the Magnificat, praising God who lifts up the lowly and keeps his promise to Abraham and his descendants for ever (Luke 1:39–56). When John is born, Zechariah's tongue is loosed and he sings the Benedictus, blessing the God of Israel who has visited his people (Luke 1:57–79). These songs, woven from the psalms and the prophets, are still sung every day in the Church's morning and evening prayer.",
          "Matthew tells the same beginning from Joseph's side. Finding Mary with child before they come to live together, Joseph, a just man, decides to end the betrothal quietly, but an angel tells him in a dream that the child is from the Holy Spirit, and that he is to name him Jesus, for he will save his people from their sins. Joseph takes Mary as his wife (Matthew 1:18–25). Both Gospels, in different ways, teach that Jesus was conceived by the Holy Spirit without a human father. The Church sees in the Annunciation the moment of the Incarnation, when the eternal Son of God became man. More: [God with us](/topic/incarnation#god-with-us), [Mary in the Gospels](/topic/who-is-mary#in-the-gospels) and [What the Gospels say about Joseph](/topic/joseph-husband-of-mary#what-the-gospels-say).",
        ],
      },
      {
        id: "the-birth-of-jesus",
        title: "The birth of Jesus",
        paragraphs: [
          "Luke tells how a decree of the emperor Augustus orders a census, and Joseph goes with Mary from Nazareth to Bethlehem, the town of David. There Mary gives birth to her son, wraps him in swaddling clothes and lays him in a manger, because there was no place for them in the guest room. Angels announce the birth to shepherds in the fields nearby, who come to see the child and go away praising God (Luke 2:1–20). Christ is born in poverty, and the first to hear of him are the poor (CCC 525).",
          "Matthew tells of magi from the east who follow a star to Jerusalem, asking where the newborn king of the Jews is. King Herod, troubled, learns from the chief priests and scribes that the Messiah is to be born in Bethlehem, as the prophet Micah said. The magi find the child with Mary his mother, worship him and offer gold, frankincense and myrrh, then return home another way. Warned in a dream, Joseph takes the child and his mother to Egypt, and Herod has the boys of Bethlehem two years old and under killed. After Herod's death the family returns and settles in Nazareth (Matthew 2). In the magi, the Catechism says, the nations come to worship the Messiah of Israel (CCC 528).",
          "The two Gospels tell the birth of Jesus differently. They agree on the essentials: Jesus is born in Bethlehem, in the days of Herod, to Mary, a virgin betrothed to Joseph of the house of David, conceived by the Holy Spirit, and grows up in Nazareth. But each tells its own stories, which are not easy to fit into one sequence: Luke has the census, the manger and the shepherds, Matthew the star, the magi, the flight into Egypt and the killing of the children. Matthew shapes his account to show Jesus as a new Moses, saved from a murderous king and called out of Egypt; Luke shapes his around the Temple and the poor of Israel. This page does not merge them into one account, and the note below explains the questions they raise. More on why the Gospels differ: [Why the accounts differ](/topic/understanding-the-four-gospels#why-the-accounts-differ).",
          "The killing of the children of Bethlehem, remembered in the Church as the Holy Innocents, is told only in Matthew, without detail. It shows the violence of the powerful against the defenseless, and it is a grief the Church still keeps; it is not a sign that their deaths were deserved or willed as good.",
        ],
        note: {
          title: "What history can say about the birth of Jesus",
          paragraphs: [
            "The date: the year of Jesus' birth is not known. Matthew and Luke set it in the days of Herod the Great, who died in 4 BC (Morten Hørning Jensen, below), so most historians place it some years before that, perhaps between 7 and 4 BC. The familiar numbering of years from Christ's birth was worked out centuries later and is out by a few years.",
            "The census: Luke connects the birth with a census when Quirinius was governor of Syria (Luke 2:2). Josephus dates Quirinius's census of Judea after Archelaus was deposed, in AD 6, about ten years after Herod's death (Antiquities 17.13.5; 18.1.1). Scholars have proposed several explanations, such as an earlier registration or a different reading of Luke's Greek, but none is settled, and the question remains open.",
            "The magi: Matthew does not say there were three of them, that they were kings, or what their names were; those details come from later Christian tradition. The Greek word magoi usually means astrologers or Persian priests (Brent Landau, below). The killing of the children is reported only by Matthew, and historians differ on whether it can be confirmed; it would have been a small event beside Herod's other known killings (Morten Hørning Jensen, below).",
            "Faith and history: historical study cannot show that Jesus was conceived without a human father, and it cannot show that he was not. The Church's faith in the virginal conception rests on the witness of the Gospels as read in the Church, not on historical proof (CCC 497–498).",
          ],
        },
      },
      {
        id: "the-presentation-and-the-hidden-years",
        title: "The Presentation and the hidden years",
        paragraphs: [
          "Forty days after the birth, Mary and Joseph bring Jesus to the Temple, as the law of Moses requires for a firstborn son, and offer the sacrifice of the poor, a pair of turtledoves or two young pigeons. There they meet Simeon, a righteous and devout man who has been promised that he will not die before seeing the Lord's Messiah. He takes the child in his arms and blesses God: “Now thou dost dismiss thy servant, O Lord, according to thy word in peace: Because my eyes have seen thy salvation” (Luke 2:29–30, Douay-Rheims), a light to the Gentiles and the glory of Israel. He also tells Mary that a sword will pierce her own soul. The aged prophetess Anna, a widow who never leaves the Temple, gives thanks and speaks of the child to all who are waiting for the redemption of Jerusalem (Luke 2:22–38).",
          "Of the next thirty years the Gospels tell only one story. When Jesus is twelve, the family goes up to Jerusalem for Passover, and on the way home Mary and Joseph find that he is missing. After three days they find him in the Temple, sitting among the teachers, listening and asking questions. To his mother's anxious question he answers that he must be in his Father's house; then he goes home with them to Nazareth and is obedient to them, increasing in wisdom and stature (Luke 2:41–52).",
          "The rest of his youth is hidden. He works as a carpenter, or builder, like Joseph (Mark 6:3; Matthew 13:55), and lives the ordinary life of a Jewish village: work, family, the Sabbath, the synagogue and the feasts. The Catechism sees in these hidden years a life of manual labor and obedience to the law of God, shared with most human beings (CCC 531). Later legends filled these years with marvels; the Gospels do not. What the Gospels say and leave unsaid about Joseph is set out in [What is not known](/topic/joseph-husband-of-mary#what-is-not-known); the brothers and sisters of Jesus named in the Gospels are discussed in [The brothers and sisters of Jesus](/topic/perpetual-virginity#the-brothers-and-sisters-of-jesus).",
        ],
      },
      {
        id: "john-the-baptist",
        title: "John the Baptist",
        paragraphs: [
          "John, the son of Zechariah and Elizabeth, appears in the wilderness by the Jordan, dressed in camel's hair and eating locusts and wild honey, preaching a baptism of repentance for the forgiveness of sins. Crowds come out to him from Jerusalem and Judea. He tells them to share their goods, tells tax collectors not to take more than is owed and soldiers not to extort, and announces one who is coming after him, mightier than he, who will baptize with the Holy Spirit (Luke 3:1–18). The Gospels see him as the voice crying in the wilderness of Isaiah 40 and as the Elijah promised by Malachi (Mark 1:2–8; Matthew 11:14).",
          "Jesus comes from Nazareth and is baptized by John. As he comes up from the water, the Spirit descends on him like a dove, and a voice from heaven says, “This is my beloved Son, in whom I am well pleased” (Matthew 3:17, Douay-Rheims). Then the Spirit leads him into the wilderness for forty days, where he is tempted by the devil and answers each temptation with words from Deuteronomy. Where Israel was tested forty years in the wilderness, Jesus remains faithful (Matthew 4:1–11; CCC 538–540).",
          "John's preaching against Herod Antipas, who had married his brother's wife Herodias, leads to his arrest. Antipas has him beheaded in prison, at a banquet, at the request of Herodias's daughter (Mark 6:17–29). The Gospels tell it without dwelling on it, and so does this page. John's disciples bury him, and some of them become followers of Jesus.",
        ],
        note: {
          title: "John the Baptist in Josephus",
          paragraphs: [
            "Josephus also writes about John, calling him a good man who urged the Jews to practice justice toward one another and piety toward God and to come to baptism. He says Antipas had him put to death at the fortress of Machaerus because he feared that John's influence over the crowds might lead to a revolt (Antiquities 18.5.2). The Gospels give a different reason, John's rebuke of Antipas's marriage; the two accounts need not exclude each other, but they are not the same and are not merged here.",
            "John and Qumran: John's life in the wilderness, his preaching of repentance and his use of washing have points in common with the community of the Dead Sea Scrolls, and some scholars have suggested a connection. It remains a hypothesis (James H. Charlesworth, below).",
          ],
        },
      },
      {
        id: "the-kingdom-of-god",
        title: "The kingdom of God",
        paragraphs: [
          "After John's arrest Jesus comes into Galilee proclaiming the good news of God: “The time is accomplished and the kingdom of God is at hand. Repent and believe the gospel” (Mark 1:15, Douay-Rheims). The kingdom, or reign, of God is the center of his preaching. It is God's rule breaking into the world: the forgiveness of sins, the healing of the sick, the gathering of the lost, and a new way of life for those who receive it. It has begun in Jesus himself, and it will come in fullness at the end.",
          "In the synagogue of his home town Jesus reads from Isaiah: “The spirit of the Lord is upon me. Wherefore he hath anointed me to preach the gospel to the poor” (Luke 4:18, Douay-Rheims), and tells the congregation that the Scripture is fulfilled that day. Their admiration turns to anger when he reminds them that Elijah and Elisha were sent to foreigners, and they drive him out (Luke 4:16–30). He makes Capernaum, by the Sea of Galilee, his base, and travels through the towns and villages of Galilee teaching, preaching and healing.",
          "What Jesus taught is set out at length on this site, and this page does not repeat it: repentance and faith, love of God and of neighbor, mercy and forgiveness, prayer and trust, humility and service, and the eternal life he promises. His teaching is rooted in Israel's Scriptures, and he does not present himself as setting them aside. More: [The kingdom has begun](/topic/what-did-jesus-teach#the-kingdom-has-begun), [Turn back to God](/topic/what-did-jesus-teach#turn-back-to-god) and [Rooted in Israel's Scriptures](/topic/what-did-jesus-teach#rooted-in-israels-scriptures).",
        ],
      },
      {
        id: "the-sermon-on-the-mount",
        title: "The Sermon on the Mount",
        paragraphs: [
          "Matthew gathers much of Jesus' teaching into a great sermon on a mountain, as Moses received the law on a mountain (Matthew 5–7). It begins with the Beatitudes: “Blessed are the poor in spirit: for theirs is the kingdom of heaven” (Matthew 5:3, Douay-Rheims), and blessings on those who mourn, the meek, those who hunger for righteousness, the merciful, the pure in heart, the peacemakers and the persecuted. Luke gives a shorter sermon on a level place, with blessings on the poor and the hungry, and woes on the rich (Luke 6:17–49).",
          "Jesus says plainly that he has come to fulfill the law and the prophets, not to do away with them (Matthew 5:17), and goes on to deepen the commandments: not only no murder, but no contempt; not only no adultery, but no lust in the heart; love not only of neighbor but of enemy, and prayer for persecutors. He teaches almsgiving, prayer and fasting done for God alone, and gives his disciples the Lord's Prayer. He warns against anxiety and invites trust in the Father who feeds the birds and clothes the lilies, and he ends with the image of the house built on rock.",
          "The Church reads the Sermon as the charter of Christian life and the New Law of the Gospel, which perfects the Law of Moses without abolishing it (CCC 1965–1968). It is not a set of rules for earning God's love, but a portrait of life in the kingdom, and above all of Jesus himself. More: [The Beatitudes](/topic/what-did-jesus-teach#the-beatitudes), [Fulfilling the Law](/topic/what-did-jesus-teach#fulfilling-the-law) and [Love of enemies and forgiveness](/topic/what-did-jesus-teach#love-of-enemies-and-forgiveness).",
        ],
      },
      {
        id: "parables-and-mighty-works",
        title: "Parables and mighty works",
        paragraphs: [
          "Jesus often teaches in parables, short stories drawn from ordinary life: a sower whose seed falls on different kinds of ground, a mustard seed that grows into a great shrub, a merchant who sells everything for one pearl, a shepherd who leaves ninety-nine sheep to find one, a father who runs to meet his prodigal son, a Samaritan who cares for a wounded stranger. The parables invite hearers to see the kingdom of God with new eyes and to decide how they will respond.",
          "He also does mighty works. He heals the sick, the blind and the lame, cleanses lepers, frees those tormented by evil spirits, raises the dead, calms a storm, and feeds great crowds with a few loaves and fishes. In John's Gospel his first sign is changing water into wine at a wedding at Cana, where his mother is present (John 2:1–11). The Gospels present these works not as displays of power but as signs that the kingdom has come near and that he is the one sent by God; when John the Baptist sends to ask whether he is the one who is to come, Jesus points to the blind who see, the lame who walk and the poor who hear good news (Matthew 11:2–6). Jesus refuses to do signs on demand, and many who see them still do not believe.",
          "Historians cannot settle whether a miracle took place, because a miracle, if it happened, is an act of God beyond what historical method can measure. They can say that the tradition that Jesus was a healer and exorcist is found in every layer of the Gospels and was acknowledged even by his opponents, who attributed his power to the devil (Mark 3:22). Faith receives the miracles as signs of who Jesus is. More: [Parables and miracles](/topic/what-did-jesus-teach#parables-and-miracles) and [Kingdom and signs](/topic/who-is-jesus#kingdom-and-signs).",
        ],
      },
      {
        id: "the-friend-of-sinners",
        title: "The friend of sinners",
        paragraphs: [
          "Jesus shares meals with tax collectors and sinners, people that respectable society kept at a distance. When some Pharisees and scribes object, “This man receiveth sinners and eateth with them” (Luke 15:2, Douay-Rheims), he answers with the parables of the lost sheep, the lost coin and the lost son. He calls a tax collector, Levi or Matthew, to follow him, and says: “They that are well have no need of a physician, but they that are sick. For I came not to call the just, but sinners” (Mark 2:17, Douay-Rheims). He welcomes children, touches lepers, lets a woman who is a known sinner anoint his feet, speaks with a Samaritan woman at a well and heals the servant of a Roman centurion and the daughter of a Canaanite woman.",
          "His welcome does not mean that sin does not matter. He calls sinners to repentance, tells the woman caught in adultery to go and sin no more, and is merciful because he means to heal. His invitation is to everyone who struggles: “Come to me all you that labor and are burdened, and I will refresh you” (Matthew 11:28, Douay-Rheims).",
          "Among his friends are Martha and Mary of Bethany and their brother Lazarus. When Martha is busy serving and complains that her sister sits listening at Jesus' feet, he tells her that Mary has chosen the better part (Luke 10:38–42). When Lazarus dies, Jesus weeps at his tomb, and says to Martha, “I am the resurrection and the life” (John 11:25, Douay-Rheims), before calling Lazarus out of the grave (John 11).",
          "The disputes between Jesus and some Pharisees and scribes over the Sabbath, purity and table fellowship are arguments within Judaism, about how to be faithful to the same law, as the previous era explained. They are not a contest between a religion of grace and a religion of rules, and they give no warrant for contempt of the Jewish people (CCC 575). More: [Mercy, humility and service](/topic/what-did-jesus-teach#mercy-humility-and-service) and [Pharisees, Sadducees and Essenes](/learn/salvation-history/the-second-temple-world#pharisees-sadducees-and-essenes).",
        ],
      },
      {
        id: "the-twelve-and-the-women-who-followed-him",
        title: "The Twelve and the women who followed him",
        paragraphs: [
          "From the first, Jesus calls disciples to follow him: the fishermen Simon and Andrew, James and John, who leave their nets, and others after them. From among them he chooses twelve: “And he made that twelve should be with him, and that he might send them to preach” (Mark 3:14, Douay-Rheims). Their names are listed four times in the New Testament, always with Simon Peter first, and in the Gospels with Judas Iscariot last (Mark 3:16–19; Matthew 10:2–4; Luke 6:14–16; Acts 1:13). The number recalls the twelve tribes of Israel: Jesus promises that they will sit on thrones judging the twelve tribes (Matthew 19:28; Luke 22:30). In choosing them he signals the restoration of all Israel. He sends them out to preach and heal, and later sends out seventy others, or seventy-two in some manuscripts (Luke 9:1–6; 10:1–12).",
          "Women also follow Jesus. Luke names Mary called Magdalene, Joanna the wife of Herod's steward Chuza, Susanna and many others, who travel with him and the Twelve and provide for them out of their own means (Luke 8:1–3). Women stay at the cross when most of the men have fled, and women are the first witnesses of the Resurrection. Mary Magdalene appears in all four Gospels at the Crucifixion, the burial and the empty tomb. The Gospels never call her a prostitute; that idea came from a later merging of her with other women in the Gospels, and the Church's calendar now honors her as a witness of the Resurrection.",
          "At Caesarea Philippi Jesus asks his disciples who they say he is. Simon answers, “Thou art Christ, the Son of the living God” (Matthew 16:16, Douay-Rheims). Jesus calls him blessed, gives him the name Peter, the rock, on which he will build his Church, and promises him the keys of the kingdom of heaven (Matthew 16:13–19). Peter is impetuous and loyal, and he also fails: he rebukes Jesus for speaking of the Cross and later denies him three times.",
          "These are the things the Gospels state explicitly. The Catholic Church reads them as the beginning of the Church built on the apostles with Peter at their head, and as the root of the authority of the bishops and the Pope as their successors (CCC 551–553). That reading is explained in [The key passages](/topic/peter-the-rock#the-key-passages), [Peter among the apostles](/topic/peter-the-rock#peter-among-the-apostles) and [Apostolic succession in the New Testament](/topic/apostolic-succession#in-the-new-testament). The story of the apostles after Pentecost belongs to the next era.",
        ],
      },
      {
        id: "the-transfiguration",
        title: "The Transfiguration",
        paragraphs: [
          "After Peter's confession, Jesus begins to tell his disciples that the Son of Man must suffer many things, be turned away by the elders, chief priests and scribes, be killed and rise again (Mark 8:31). They do not understand. He tells them that whoever would follow him must take up the cross, and that “the Son of man also is not come to be ministered unto: but to minister and to give his life a redemption for many” (Mark 10:45, Douay-Rheims).",
          "Six days later he takes Peter, James and John up a high mountain, and is transfigured before them: his face shines and his clothes become dazzling white. Moses and Elijah, the law and the prophets, appear and talk with him, in Luke's words about the departure, the exodus, that he is about to accomplish at Jerusalem. A cloud overshadows them, and a voice says, This is my beloved Son; listen to him (Mark 9:2–8; Luke 9:28–36). The disciples are given a glimpse of his glory before the Passion (CCC 554–556).",
        ],
      },
      {
        id: "the-road-to-jerusalem",
        title: "The road to Jerusalem",
        paragraphs: [
          "Jesus sets his face toward Jerusalem. On the way he teaches, heals and warns, and in Jericho he stays at the house of Zacchaeus, a chief tax collector who gives half his goods to the poor. As Passover approaches, he enters Jerusalem riding on a young donkey, as Zechariah had foretold of a humble king, while the crowds spread cloaks and branches on the road and cry Hosanna, blessed is he who comes in the name of the Lord (Mark 11:1–10; Zechariah 9:9). The Church remembers this day on Palm Sunday.",
          "In the Temple he drives out those selling and buying and overturns the tables of the money changers, saying that God's house shall be called a house of prayer for all nations, but they have made it a den of robbers, joining words of Isaiah and Jeremiah (Mark 11:15–17; Isaiah 56:7; Jeremiah 7:11). It is a prophetic sign of judgment on the way the Temple was being run, and it alarms the chief priests. In the days that follow Jesus teaches in the Temple courts, answers questions about taxes to Caesar, the resurrection and the greatest commandment, and foretells that the Temple will be destroyed. Meanwhile the chief priests and scribes look for a way to arrest him quietly, for fear of the crowds, and Judas Iscariot, one of the Twelve, goes to them and offers to hand him over (Mark 14:1–2, 10–11).",
        ],
        note: {
          title: "One cleansing of the Temple or two?",
          paragraphs: [
            "Matthew, Mark and Luke place Jesus' action in the Temple in his last week; John places it near the beginning of his ministry (John 2:13–22). Some interpreters think there were two such actions; many think one event has been placed differently, with John arranging his Gospel by theme. The Church has not settled the question, and the explanation in [Some examples](/topic/understanding-the-four-gospels#some-examples) shows why the difference does not touch the truth of the Gospels.",
          ],
        },
      },
      {
        id: "the-last-supper",
        title: "The Last Supper",
        paragraphs: [
          "On the night before he dies Jesus eats a last meal with the Twelve in Jerusalem, at Passover time, when the city is full of pilgrims remembering how God brought Israel out of Egypt. During the meal he takes bread, gives thanks, breaks it and gives it to them: “This is my body, which is given for you. Do this for a commemoration of me”. Then he takes the cup: “This is the chalice, the new testament in my blood, which shall be shed for you” (Luke 22:19–20, Douay-Rheims). Here “testament” translates the word elsewhere rendered covenant. Mark and Matthew (Matthew 26:28) give the words over the cup as “my blood of the new testament, which shall be shed for many” (Mark 14:24, Douay-Rheims), and Paul hands on the same tradition, received from the Lord (1 Corinthians 11:23–26).",
          "Each part of these words looks back over the story. The blood of the covenant recalls Moses at Sinai, sprinkling the people with “the blood of the covenant” (Exodus 24:8, Douay-Rheims). The new covenant recalls Jeremiah's promise of a covenant written on the heart (Jeremiah 31:31–34). Body given and blood poured out for many recall the servant of Isaiah 53, and the Passover recalls the lamb whose blood marked the doors of Israel. Jesus gives his disciples, under the signs of bread and wine, his own self-offering, which he will complete on the Cross the next day (CCC 610–611).",
          "John's Gospel tells the meal differently. It has no words over the bread and cup, which John's readers already knew, but tells how Jesus washes his disciples' feet and gives them a new commandment, to love one another as he has loved them (John 13). It also includes his long farewell discourse and his prayer for those who will believe through their word (John 14–17).",
          "The Church teaches that at the Last Supper Jesus instituted the Eucharist as the memorial of his sacrifice. The Mass does not repeat that sacrifice or add to it: it makes the one sacrifice of the Cross present, offered once for all, in an unbloody manner (CCC 1366–1367). This is explained in [The Last Supper and the new covenant](/topic/mass-as-sacrifice#the-last-supper-and-the-new-covenant), [Made present, not repeated](/topic/mass-as-sacrifice#made-present-not-repeated) and [At the Last Supper and in Paul](/topic/real-presence#at-the-last-supper-and-in-paul).",
        ],
        note: {
          title: "Was the Last Supper a Passover meal?",
          paragraphs: [
            "The question: Matthew, Mark and Luke present the Last Supper as a Passover meal, eaten on the evening when Passover began. John places the Crucifixion on the day of preparation, when the Passover lambs were being sacrificed, so that the Supper came the evening before Passover (John 18:28; 19:14). The Catechism says that Jesus celebrated the Last Supper in the course of the Passover meal (CCC 1340), without settling the dating; the explanation in [The Last Supper and the Passover](/topic/mass-in-scripture#the-last-supper-and-the-passover) sets out the views.",
            "Proposed answers: some scholars think John's dating is historically right and that the Supper was a farewell meal held with Passover in view; others hold the Synoptic dating; others think Jesus followed a different calendar. In a homily for Holy Thursday in 2007, Pope Benedict XVI judged John's account historically precise and suggested, as a hypothesis not accepted by everyone, that Jesus celebrated Passover a day early without a lamb, giving himself in its place (Benedict XVI, below).",
            "Not a later Seder: the Passover meal in Jesus' day centered on the lamb sacrificed in the Temple. The order of the Seder that Jews keep today, with its fixed questions and readings, developed after the Temple was destroyed and is first described in the Mishnah, about AD 200. It cannot simply be read back into the Last Supper (see the Passover in the third era).",
          ],
        },
      },
      {
        id: "the-agony-and-the-trial",
        title: "The agony and the trial",
        paragraphs: [
          "After the meal they sing a hymn and go out to the Mount of Olives, to a garden called Gethsemane. Jesus is deeply distressed. He asks Peter, James and John to stay awake with him, and prays: “Abba, Father, all things are possible to thee: remove this chalice from me; but not what I will, but what thou wilt” (Mark 14:36, Douay-Rheims). The disciples fall asleep. Then Judas arrives with an armed crowd sent by the chief priests, and identifies Jesus with a kiss. Jesus is arrested, and the disciples flee (Mark 14:26–50).",
          "Jesus is taken to the house of the high priest, Caiaphas. The Gospels describe a night hearing before the high priest and members of the council, where false witnesses disagree, and the high priest asks whether he is the Messiah, the Son of the Blessed. Jesus answers that they will see the Son of Man seated at the right hand of Power and coming with the clouds of heaven, and he is judged guilty of blasphemy (Mark 14:53–65). In the courtyard Peter, questioned by servants, denies three times that he knows him, then remembers Jesus' words and weeps (Mark 14:66–72).",
          "In the morning the chief priests hand Jesus over to Pontius Pilate, the Roman governor, accusing him of claiming to be king of the Jews. Pilate questions him, finds no clear guilt, and offers to release a prisoner for the feast; the crowd gathered there asks for Barabbas, a man held for rebellion and murder, and calls for Jesus to be crucified. Pilate has Jesus scourged and hands him over to be crucified (Mark 15:1–15). Luke adds a hearing before Herod Antipas (Luke 23:6–12); John tells of Pilate's questions about truth and kingship (John 18:28–19:16). Only Rome could carry out a crucifixion, and it was the Roman governor who sentenced Jesus.",
          "The Church teaches plainly that the Jewish people may not be blamed for the death of Jesus. Those who took part in it were particular people, the high priest and some members of the council, Judas, Pilate and the soldiers, and a crowd, and their personal guilt is known to God alone. As the Second Vatican Council declared, and the Catechism repeats: “Neither all Jews indiscriminately at that time, nor Jews today, can be charged with the crimes committed during his Passion” (Nostra Aetate 4, quoted in CCC 597). The Catechism goes further: all sinners are the authors of Christ's Passion, and Christians bear the gravest responsibility, a responsibility they have too often laid on the Jews alone (CCC 598). More: [No collective blame](/topic/was-jesus-crucified#no-collective-blame).",
        ],
        note: {
          title: "Reading the trial with care",
          paragraphs: [
            "The Gospels differ: Mark and Matthew describe a night session of the council, Luke a morning session, and John only a questioning before Annas and a transfer to Caiaphas, with no trial for blasphemy (John 18:12–28). Historians debate how formal the proceedings were and how much of them the Gospel writers could know; the Gospels agree that the high priest's circle handed Jesus over and that Pilate condemned him (Adele Reinhartz, below).",
            "Pilate: Pilate governed Judea from about AD 26 to 36 or 37. Besides the Gospels, he is known from Philo and Josephus, who describe him as harsh toward Jewish customs, from coins, and from an inscription bearing his name found at Caesarea in 1961 (Warren Carter, below). Some scholars think the Gospels portray him as weaker than a Roman governor really was.",
            "A history of misuse: the words of the crowd in Matthew 27:25, His blood be on us and on our children, and the way John's Gospel often speaks of the authorities as “the Jews”, were used for centuries to accuse the Jewish people as a whole, with terrible consequences. The Catechism calls the crowd's words a formula for ratifying a judicial sentence and rules out extending responsibility to Jews of other times and places (CCC 597). The Catechism also notes that John's Gospel often uses the phrase for the religious authorities in Jerusalem, not the Jewish people as a whole (CCC 575).",
          ],
        },
      },
      {
        id: "the-crucifixion",
        title: "The Crucifixion",
        paragraphs: [
          "Crucifixion was a Roman punishment for slaves and rebels, meant to be slow and public. The soldiers mock Jesus, crown him with thorns and lead him out; Simon of Cyrene is made to carry his cross. At the place called Golgotha he is crucified between two criminals. Above him a notice gives the charge: the King of the Jews. The Gospels tell what happens without dwelling on his suffering, and so does this page.",
          "From the cross Jesus prays for those who crucify him: “Father, forgive them, for they know not what they do” (Luke 23:34, Douay-Rheims). He promises paradise to one of the criminals crucified with him. He entrusts his mother to the beloved disciple and the disciple to his mother (John 19:25–27). He cries out the opening words of Psalm 22, My God, my God, why hast thou forsaken me, a psalm that ends in praise. In John's Gospel his last words are, “It is consummated” (John 19:30, Douay-Rheims). The women who had followed him from Galilee watch from a distance, Mary Magdalene among them. The centurion who stands facing him says, “Indeed this man was the son of God” (Mark 15:39, Douay-Rheims).",
          "Joseph of Arimathea, a respected member of the council who had been waiting for the kingdom of God, asks Pilate for the body, and with Nicodemus wraps it in linen and lays it in a tomb cut out of rock. A stone is rolled against the door. The women see where he is laid, and rest on the Sabbath (Mark 15:42–47; John 19:38–42; Luke 23:55–56).",
          "Christians believe that in this death Jesus gave his life freely, out of love, for the sins of the world, and that by it the new covenant is sealed. That is the meaning of the Cross as the Church confesses it, explained in [Why did Jesus die?](/topic/why-did-jesus-die#christs-sacrifice-is-unique) and [A crucified Messiah](/topic/why-did-jesus-die#a-crucified-messiah). It does not mean that suffering is good in itself, or that anyone ought to seek it, or to endure abuse or refuse help in its name. Jesus took suffering upon himself to overcome it, and he spent his ministry healing the suffering of others. More: [Jesus and those who suffer](/topic/problem-of-evil#jesus-and-those-who-suffer).",
        ],
        note: {
          title: "What history can say about the Crucifixion",
          paragraphs: [
            "The fact: that Jesus was crucified under Pontius Pilate is one of the best attested facts about him. Besides the Gospels and Paul, the Roman historian Tacitus says that Christ suffered the extreme penalty under Pilate in the reign of Tiberius, and Josephus refers to it in a passage that later Christian copyists added to. More: [A Roman witness](/topic/was-jesus-crucified#a-roman-witness) and [Josephus's longer passage](/topic/did-jesus-exist#josephuss-longer-passage).",
            "The date: the Crucifixion took place on a Friday at Passover time, while Pilate was governor and Caiaphas high priest. Scholars most often propose AD 30 or AD 33, depending on how the Gospels' dating of Passover is matched with the calendar, but no date is certain.",
            "Crucifixion in the Roman world: Jesus was one of thousands of Jews crucified by the Romans (Mark Allan Powell, below). Archaeology has found few physical remains of crucifixion; one is the heel bone of a man named Jehohanan, found in a Jerusalem tomb with the nail still in it (John Granger Cook, below).",
          ],
        },
      },
      {
        id: "the-resurrection",
        title: "The Resurrection",
        paragraphs: [
          "Early on the first day of the week, Mary Magdalene and other women come to the tomb with spices to anoint the body, and find the stone rolled away and the tomb empty. In Luke's Gospel two men in dazzling clothes ask them, “Why seek you the living with the dead? He is not here, but is risen” (Luke 24:5–6, Douay-Rheims). The women run to tell the apostles, who at first do not believe them. Peter runs to the tomb and sees the linen cloths lying there (Luke 24:1–12; John 20:1–10).",
          "Then the risen Jesus appears. In John's Gospel he meets Mary Magdalene in the garden and calls her by name, and she goes to tell the disciples: “Mary Magdalen cometh and telleth the disciples: I have seen the Lord” (John 20:18, Douay-Rheims). That is why she has been called the apostle to the apostles. He walks with two disciples on the road to Emmaus, explains the Scriptures to them and is known to them in the breaking of the bread; when they return to Jerusalem they hear, “The Lord is risen indeed and hath appeared to Simon” (Luke 24:34, Douay-Rheims). He appears to the disciples behind locked doors, shows them his hands and side, eats with them, and breathes on them the Holy Spirit; to Thomas, who doubted, he says, Blessed are those who have not seen and yet believe (John 20:19–29). He meets them again in Galilee, by the lake (John 21; Matthew 28:16–20).",
          "The earliest written witness is Paul's, a summary of the faith he had himself received: “how that Christ died for our sins, according to the scriptures: And that he was buried: and that he rose again the third day, according to the scriptures: And that he was seen by Cephas, and after that by the eleven” (1 Corinthians 15:3–5, Douay-Rheims), and then by more than five hundred at once, by James, by all the apostles and last of all by Paul himself (1 Corinthians 15:6–8).",
          "The four Gospels tell the Easter morning differently: the number and names of the women, how many angels they saw, where and in what order Jesus appeared. They are not merged here into one account; they read like independent witnesses who agree on the heart of the matter, the empty tomb and the appearances, and differ in the details (see [The Resurrection accounts](/topic/understanding-the-four-gospels#the-resurrection-accounts)). What they proclaim is not that Jesus' memory lived on or that his cause continued, and not a return to ordinary life like that of Lazarus, but that he was raised bodily to a new and glorious life (CCC 643–646). More: [What the sources say](/topic/resurrection#what-the-sources-say), [Weighing the explanations](/topic/resurrection#weighing-the-explanations) and [Not a return to ordinary life](/topic/resurrection#not-a-return-to-ordinary-life).",
        ],
        note: {
          title: "The Resurrection, history and faith",
          paragraphs: [
            "History: historians can examine the evidence: the early tradition Paul hands on, written within about twenty-five years of the events (CCC 639 dates the letter to about AD 56), the agreement of the Gospels on the empty tomb and the women as its first witnesses, and the sudden faith of disciples who had fled. The Catechism notes that the empty tomb is not by itself a direct proof, since its emptiness could be explained otherwise (CCC 640), and that the disciples' faith was not born of credulity: they doubted and had to be convinced (CCC 643–644).",
            "Faith: the Catechism calls the Resurrection a real event, with manifestations that were historically verified, and also an event that transcends history: no one saw it happen, and the risen Christ showed himself to his disciples, not to the world (CCC 639; CCC 647). Historical study can show what the first witnesses claimed and weigh the explanations; it cannot by itself compel faith, and it is not a substitute for it.",
            "Women as witnesses: in a world where women's testimony was given little weight, all four Gospels make women the first to find the tomb empty, which many historians see as a sign that the tradition was not invented. The Catechism notes that the women were the first messengers of the Resurrection to the apostles themselves (CCC 641).",
          ],
        },
      },
      {
        id: "the-ascension",
        title: "The Ascension",
        paragraphs: [
          "For forty days, Luke says in Acts, the risen Jesus appears to the apostles and speaks to them about the kingdom of God. He tells them to wait in Jerusalem for the promise of the Father: “But you shall receive the power of the Holy Ghost coming upon you, and you shall be witnesses unto me in Jerusalem, and in all Judea, and Samaria, and even to the uttermost part of the earth” (Acts 1:8, Douay-Rheims). Then he is lifted up and a cloud hides him; two men in white garments promise the watching apostles that he will return as they have seen him go (Acts 1:1–11). In Matthew's Gospel he sends the eleven to make disciples of all nations and promises, “behold I am with you all days, even to the consummation of the world” (Matthew 28:20, Douay-Rheims).",
          "The apostles return to Jerusalem and devote themselves to prayer, with the women, with Mary the mother of Jesus and with his brothers (Acts 1:12–14). Peter leads them in choosing Matthias to take Judas's place among the Twelve (Acts 1:15–26). They are waiting for the gift of the Holy Spirit, which belongs to the next era. More: [What happened](/topic/ascension#what-happened), [Its meaning](/topic/ascension#its-meaning) and [Preparing for Pentecost](/topic/ascension#preparing-for-pentecost).",
        ],
      },
      {
        id: "four-gospels-one-jesus",
        title: "Four Gospels, one Jesus",
        paragraphs: [
          "Almost everything we know about Jesus comes from the four Gospels, written by believers some decades after his death, from the preaching and memories of the apostles and those who knew them. The Church holds that they faithfully hand on what Jesus really did and taught, and also that their authors selected, summarized and explained what they had received in view of the needs of their churches, always so as to tell the honest truth about Jesus (Dei Verbum 19). That is why they agree on the whole story and its meaning, and differ in order, wording and detail.",
          "Matthew, Mark and Luke, the Synoptic Gospels, share much material and often the same order, while John tells the story in his own way, with long discourses and a different chronology. This page has not silently merged their differences into one smooth account. Where they differ in a way that matters, as in the infancy stories, the cleansing of the Temple, the dating of the Last Supper, the trial and the Resurrection, it says so. How the Gospels came to be written, and how to read their differences, is explained in [Understanding the four Gospels](/topic/understanding-the-four-gospels#why-the-accounts-differ), [The Synoptic Gospels](/topic/understanding-the-four-gospels#the-synoptic-gospels) and [Why John is different](/topic/understanding-the-four-gospels#why-john-is-different).",
          "Outside the New Testament, Jewish and Roman writers mention Jesus briefly: Josephus, and Tacitus with other Roman authors. They show that he was a real person of history, executed under Pilate, whose followers continued after his death; they do not tell his story, and they could not show that he rose from the dead or that he is the Son of God. Archaeology helps us picture his world, its villages, synagogues, Temple and rulers, but it cannot settle the claims of faith one way or the other. Those rest on the witness of the apostles, received in the Church. More: [What history can and cannot show](/topic/did-jesus-exist#what-history-can-and-cannot-show) and [Other early witnesses](/topic/did-jesus-exist#other-early-witnesses).",
        ],
      },
      {
        id: "israels-story-fulfilled-in-christ",
        title: "Israel's story fulfilled in Christ",
        paragraphs: [
          "The earlier eras of this course each ended by looking ahead to Christ. Here the threads are gathered. For each, this section recalls the setting, names what the New Testament says explicitly, notes what belongs to later Christian reading, says why it matters, and links back to the era where the story began. None of these connections takes anything away from what the Old Testament meant to Israel, or from the covenant God made with the Jewish people, which has never been revoked (CCC 121; Nostra Aetate 4).",
          "Creation and Adam. Genesis tells of God creating all things good and of the first human beings turning away from him. John opens his Gospel with “In the beginning” (John 1:1, Douay-Rheims), and calls Jesus the Word through whom all things were made, who “was made flesh and dwelt among us” (John 1:14, Douay-Rheims). Paul calls Christ the new Adam, through whose obedience many are made righteous (Romans 5:12–21; 1 Corinthians 15:22, 45). Later writers saw the first day of the week, the day of the Resurrection, as the start of a new creation. It matters because the Christian faith is about the healing of the whole creation, not escape from it. See [In the Beginning](/learn/salvation-history/in-the-beginning).",
          "Abraham and Isaac. God promised Abraham that all the families of the earth would be blessed through him. Matthew begins Jesus' genealogy with Abraham (Matthew 1:1), and Paul says that the blessing of Abraham comes to the Gentiles in Christ (Galatians 3:8, 14). Christian writers from the early centuries saw in Isaac carrying the wood up the mountain a figure of Christ carrying his cross; that is typology, not something the New Testament states, and the binding of Isaac is not a model for anyone to imitate. It matters because the Church understands itself as the fulfillment of God's promise to bless the nations through Abraham's family. See [Abraham and the Patriarchs](/learn/salvation-history/abraham-and-the-patriarchs).",
          "Passover and the Exodus. The Passover lamb and the deliverance from Egypt were Israel's founding memory. The New Testament calls Christ our Passover, sacrificed for us (1 Corinthians 5:7), and Luke speaks of the exodus Jesus would accomplish at Jerusalem (Luke 9:31). John presents him as the bread from heaven greater than the manna (John 6:31–35). Later tradition read the crossing of the sea as a figure of Baptism. It matters because the Eucharist is celebrated as the Passover of the new covenant (CCC 1340), while Passover remains a living feast of the Jewish people. See [Passover and the Exodus](/learn/salvation-history/passover-and-the-exodus).",
          "Sinai, the covenant and the law. At Sinai God made Israel his people and gave the law, sealed with the blood of the covenant. At the Last Supper Jesus speaks of the blood of the covenant and the new covenant in his blood; Matthew presents his teaching on the mountain as fulfilling the law, not abolishing it (Matthew 5:17). The Church calls the Gospel the New Law, which perfects the old (CCC 1965–1968). It matters because Christian life is lived within a covenant, a relationship of love and fidelity, not a set of rules to earn God's favor. See [Sinai](/learn/salvation-history/sinai#the-covenant-sealed).",
          "Priesthood, sacrifice and Temple. Israel's priests offered sacrifice in the Tabernacle and the Temple, where God dwelt among his people. John says the Word dwelt, or pitched his tent, among us (John 1:14) and that Jesus spoke of the temple of his body (John 2:21). Hebrews calls Christ the high priest who offered himself once for all (Hebrews 9:11–14). The Church sees the Eucharist as the memorial of that one sacrifice, made present and not repeated. It matters because Christian worship grows from Israel's worship; it does not dismiss it. See [Sinai: the Tabernacle](/learn/salvation-history/sinai#the-tabernacle).",
          "The king of David's line. God promised David a lasting house. The New Testament calls Jesus the son of David, born in David's town, and the angel promises Mary that God will give him the throne of his father David (Luke 1:32–33). The Church confesses him as the Messiah, though his kingdom is not of this world (John 18:36). It matters because the promise to David is kept, not cancelled, and Israel's hope belongs to Israel's history. See [David and the Kingdom](/learn/salvation-history/david-and-the-kingdom).",
          "The prophets, the servant and the Son of Man. The prophets called Israel to justice and fidelity and promised a new covenant and a new heart. Jesus reads Isaiah 61 at Nazareth as fulfilled; Isaiah 53 is applied to his Passion (Luke 22:37; Acts 8:32–35); he speaks of the Son of Man of Daniel 7 coming on the clouds (Mark 14:62). Christians read these texts in the light of Christ, while respecting the Jewish reading of them, which the Biblical Commission says remains possible (2001, paragraph 22). It matters because Christ fulfills the prophets' hopes in ways that go beyond what any one prophecy foresaw. See [The Divided Kingdom and the Prophets](/learn/salvation-history/the-divided-kingdom-and-the-prophets) and [Exile and Restoration](/learn/salvation-history/exile-and-restoration).",
          "The hope of resurrection. Daniel and the Maccabean martyrs hoped that God would raise the dead. Paul calls the risen Christ the firstfruits of those who have fallen asleep (1 Corinthians 15:20). The Church confesses that what God did for Jesus he will do for all the faithful at the end. It matters because Christian hope is the hope of Israel, fulfilled in Christ and still awaited in its fullness. See [The Second Temple World](/learn/salvation-history/the-second-temple-world#the-martyrs-and-the-hope-of-resurrection).",
        ],
      },
    ],
    people: [
      { name: "Zechariah", section: "the-annunciation", line: "Priest of the Temple, father of John the Baptist." },
      { name: "Elizabeth", section: "the-annunciation", line: "Wife of Zechariah, mother of John, who greets Mary as the mother of her Lord." },
      { name: "Mary", section: "the-annunciation", line: "Young Jewish woman of Nazareth who consents to become the mother of Jesus." },
      { name: "Joseph", section: "the-annunciation", line: "Descendant of David, betrothed to Mary, who takes her as his wife and protects the child." },
      { name: "The shepherds", section: "the-birth-of-jesus", line: "The first to hear the news of Jesus' birth, in Luke's Gospel." },
      { name: "The magi", section: "the-birth-of-jesus", line: "Visitors from the east who worship the child, in Matthew's Gospel." },
      { name: "Herod the Great", section: "the-birth-of-jesus", line: "King of Judea who seeks to kill the child." },
      { name: "Simeon", section: "the-presentation-and-the-hidden-years", line: "A devout man who takes the child in his arms in the Temple." },
      { name: "Anna", section: "the-presentation-and-the-hidden-years", line: "Aged prophetess in the Temple who speaks of the child to all waiting for redemption." },
      { name: "John the Baptist", section: "john-the-baptist", line: "Prophet of repentance who baptizes Jesus and is put to death by Herod Antipas." },
      { name: "Herod Antipas", section: "john-the-baptist", line: "Son of Herod, ruler of Galilee, who executes John and questions Jesus." },
      { name: "Simon Peter", section: "the-twelve-and-the-women-who-followed-him", line: "Fisherman, first of the Twelve, who confesses Jesus as the Christ and later denies him." },
      { name: "Andrew, James and John", section: "the-twelve-and-the-women-who-followed-him", line: "Fishermen among the first disciples and the Twelve." },
      { name: "Matthew", section: "the-friend-of-sinners", line: "Tax collector called to follow Jesus, one of the Twelve." },
      { name: "Mary Magdalene", section: "the-twelve-and-the-women-who-followed-him", line: "Follower of Jesus from Galilee, witness of the Crucifixion and first witness of the Resurrection." },
      { name: "Joanna and Susanna", section: "the-twelve-and-the-women-who-followed-him", line: "Women who follow Jesus and provide for his mission." },
      { name: "Martha and Mary of Bethany", section: "the-friend-of-sinners", line: "Sisters and friends of Jesus." },
      { name: "Lazarus", section: "the-friend-of-sinners", line: "Their brother, whom Jesus calls back from the grave." },
      { name: "Zacchaeus", section: "the-road-to-jerusalem", line: "Chief tax collector of Jericho who welcomes Jesus and repays the poor." },
      { name: "Judas Iscariot", section: "the-road-to-jerusalem", line: "One of the Twelve, who hands Jesus over." },
      { name: "Caiaphas", section: "the-agony-and-the-trial", line: "High priest in Jerusalem at the time of Jesus' death." },
      { name: "Pontius Pilate", section: "the-agony-and-the-trial", line: "Roman governor of Judea who sentences Jesus to be crucified." },
      { name: "Barabbas", section: "the-agony-and-the-trial", line: "Prisoner released at the feast." },
      { name: "Simon of Cyrene", section: "the-crucifixion", line: "Passer-by made to carry Jesus' cross." },
      { name: "Joseph of Arimathea and Nicodemus", section: "the-crucifixion", line: "Members of the council who bury Jesus." },
      { name: "Thomas", section: "the-resurrection", line: "Apostle who doubts, then confesses the risen Jesus." },
      { name: "Matthias", section: "the-ascension", line: "Chosen to take Judas's place among the Twelve." },
    ],
    readings: [
      { passage: "Luke 1:26–38", url: bible("luke/1"), why: "New Testament reading: the Annunciation." },
      { passage: "Matthew 1:18–25", url: bible("matthew/1"), why: "New Testament reading: Joseph's dream." },
      { passage: "Luke 2:1–20", url: bible("luke/2"), why: "New Testament reading: the birth of Jesus and the shepherds." },
      { passage: "Matthew 2:1–23", url: bible("matthew/2"), why: "New Testament reading: the magi, the flight into Egypt and the return to Nazareth." },
      { passage: "Mark 1:1–15", url: bible("mark/1"), why: "New Testament reading: John the Baptist, the baptism and the first preaching." },
      { passage: "Luke 4:16–30", url: bible("luke/4"), why: "New Testament reading: Jesus in the synagogue at Nazareth." },
      { passage: "Matthew 5:1–20", url: bible("matthew/5"), why: "New Testament reading: the Beatitudes and the fulfilling of the law." },
      { passage: "Luke 15:1–32", url: bible("luke/15"), why: "New Testament reading: the lost sheep, the lost coin and the lost son." },
      { passage: "Matthew 16:13–28", url: bible("matthew/16"), why: "New Testament reading: Peter's confession and the way of the Cross." },
      { passage: "Mark 9:2–13", url: bible("mark/9"), why: "New Testament reading: the Transfiguration." },
      { passage: "John 11:1–44", url: bible("john/11"), why: "New Testament reading: the raising of Lazarus." },
      { passage: "Mark 11:1–19", url: bible("mark/11"), why: "New Testament reading: the entry into Jerusalem and the Temple." },
      { passage: "Luke 22:7–23", url: bible("luke/22"), why: "New Testament reading: the Last Supper." },
      { passage: "1 Corinthians 11:23–26", url: bible("1corinthians/11"), why: "New Testament reading: Paul hands on the tradition of the Lord's Supper." },
      { passage: "John 13:1–17", url: bible("john/13"), why: "New Testament reading: the washing of the feet." },
      { passage: "Mark 14:32–15:47", url: bible("mark/14"), why: "New Testament reading: Gethsemane, the trial, the Crucifixion and the burial (see the notes on reading the trial)." },
      { passage: "John 19:16–42", url: bible("john/19"), why: "New Testament reading: the Crucifixion in John's Gospel." },
      { passage: "Luke 24:1–35", url: bible("luke/24"), why: "New Testament reading: the empty tomb and the road to Emmaus." },
      { passage: "John 20:1–29", url: bible("john/20"), why: "New Testament reading: Mary Magdalene, the disciples and Thomas." },
      { passage: "1 Corinthians 15:1–11", url: bible("1corinthians/15"), why: "New Testament reading: the earliest summary of the Resurrection witnesses." },
      { passage: "Acts 1:1–14", url: bible("acts/1"), why: "New Testament reading: the Ascension and the waiting in prayer." },
      { passage: "Isaiah 52:13–53:12", url: bible("isaiah/52"), why: "The suffering servant, read on Good Friday." },
      { passage: "Exodus 24:3–8", url: bible("exodus/24"), why: "The blood of the covenant at Sinai." },
    ],
    leads: {
      nt: [
        "The Gospels of Matthew, Mark, Luke and John, written from the preaching of the apostles (Dei Verbum 19).",
        "Paul's tradition of the Lord's Supper (1 Corinthians 11:23–26) and of the Resurrection witnesses (1 Corinthians 15:3–8).",
        "The apostles' preaching of the crucified and risen Jesus (Acts 2:22–36), told in the next era.",
        "Hebrews on Christ as high priest of the new covenant (Hebrews 8–10).",
        "The Christ hymn of Philippians: he emptied himself and was exalted (Philippians 2:6–11).",
      ],
      tradition: [
        "The mysteries of Christ's life, from the Incarnation to the Ascension (CCC 512–560).",
        "The Eucharist as the memorial of Christ's sacrifice, made present and not repeated (CCC 1366–1367).",
        "No collective responsibility of the Jews for the death of Jesus, and the responsibility of all sinners (CCC 597–598; Nostra Aetate 4).",
        "The Resurrection as a real event that also transcends history (CCC 639–647).",
        "The liturgical year: Advent, Christmas, Epiphany, Lent, Holy Week, Easter and the Ascension celebrate these mysteries.",
      ],
      jewish: [
        "Passover, kept in Jewish homes with the Seder, whose order is first described in the Mishnah (Mishnah Pesachim 10).",
        "Jewish scholars, such as Amy-Jill Levine, who study Jesus as a Jew of his time, in the setting of Second Temple Judaism.",
        "Maimonides on the Messiah as a king of David's line who will restore Israel, a hope Jews still hold (Mishneh Torah, Kings 11).",
        "Hanukkah, the feast Jesus kept in the Temple (John 10:22), still kept by Jews today.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/did-jesus-exist#what-history-can-and-cannot-show", label: "What history can and cannot show" },
        { href: "/topic/understanding-the-four-gospels#why-the-accounts-differ", label: "Why the Gospel accounts differ" },
        { href: "/topic/what-did-jesus-teach#the-kingdom-has-begun", label: "What Jesus taught" },
        { href: "/topic/incarnation#god-with-us", label: "God with us" },
        { href: "/topic/who-is-mary#in-the-gospels", label: "Mary in the Gospels" },
        { href: "/topic/peter-the-rock#the-key-passages", label: "Peter: the key passages" },
        { href: "/topic/mass-in-scripture#the-last-supper-and-the-passover", label: "The Last Supper and the Passover" },
        { href: "/topic/mass-as-sacrifice#made-present-not-repeated", label: "Made present, not repeated" },
        { href: "/topic/was-jesus-crucified#no-collective-blame", label: "No collective blame" },
        { href: "/topic/why-did-jesus-die#the-blood-of-the-covenant", label: "The blood of the covenant" },
        { href: "/topic/resurrection#what-the-sources-say", label: "The Resurrection: what the sources say" },
        { href: "/topic/ascension#preparing-for-pentecost", label: "Preparing for Pentecost" },
      ],
      lessons: ["church-and-jewish-people", "eucharistic-sacrifice", "new-law-of-the-gospel"],
      resources: ["st-yale-nt-5", "st-yale-nt-13", "bibleodyssey-levine-jewish-context", "bibleodyssey-strange-nazareth", "bibleodyssey-jensen-herod", "bibleodyssey-landau-magi", "bibleodyssey-charlesworth-john-qumran", "bibleodyssey-freyne-twelve", "bibleodyssey-swenson-mary-magdalene", "holy-see-mary-magdalene-2016", "bibleodyssey-eberhart-last-supper", "bibleodyssey-meyers-passover", "benedict-holy-thursday-2007", "bibleodyssey-reinhartz-caiaphas", "bibleodyssey-carter-pilate", "bibleodyssey-powell-crucifixion-jews", "bibleodyssey-cook-crucifixion", "josephus-antiquities", "tacitus-annals-15", "nostra-aetate", "mjl-jews-and-jesus", "chabad-mt-kings-11", "video-barron-historical-jesus", "video-barron-kingdom-of-god", "video-ciy-233-beatitudes", "video-pitre-passover-last-supper", "video-barron-resurrection", "bk-ratzinger-jesus-nazareth", "bk-ratzinger-holy-week"],
    },
  },
  {
    status: "published",
    number: 11,
    slug: "pentecost-and-the-apostolic-church",
    title: "Pentecost and the Apostolic Church",
    short: "The gift of the Holy Spirit, the first Christians and the apostles' mission.",
    told: "The Acts of the Apostles; the letters of Paul; Hebrews and the letters of James, Peter, John and Jude; and, outside Scripture, Roman inscriptions and Jewish and Roman writers",
    when: "Acts sets these events in the generation after Jesus' death and Resurrection, under the emperors Tiberius, Caligula, Claudius and Nero, from Jerusalem to Rome. An inscription naming the governor Gallio gives one of the few fixed points; most other dates are approximate. See the notes on what history can say below.",
    description: "The Acts of the Apostles and the letters: the waiting in Jerusalem with Mary and the choice of Matthias, Pentecost and the Feast of Weeks, Peter's preaching and the first baptisms, the first community in Jerusalem, witness and opposition, the Seven and Stephen, Philip in Samaria and the Ethiopian official, the call of Saul, Peter and Cornelius, the church at Antioch, Paul's journeys and the cities of the Roman world, the meeting in Jerusalem, Paul's co-workers, women and men, the letters of the New Testament, Peter among the apostles, the road to Rome, Jews and the first Christians, and how the story continues.",
    contentNote: "This era includes persecution, imprisonment, the stoning of Stephen, the killing of James, sudden deaths, a shipwreck, and passages that Christians have misused against the Jewish people. They are told without graphic detail. The Church teaches that the Jewish people may not be blamed collectively for the persecution of the first Christians or for the death of Jesus, and that suffering is not good in itself: nothing here asks anyone to seek persecution, to stay in an abusive situation or to refuse help. Nothing here concerns any modern state or political question.",
    intro: [
      "Before his Ascension the risen Jesus tells his disciples to wait in Jerusalem for the promise of the Father: “But you shall receive the power of the Holy Ghost coming upon you, and you shall be witnesses unto me in Jerusalem, and in all Judea, and Samaria, and even to the uttermost part of the earth” (Acts 1:8, Douay-Rheims). That sentence is the plan of the Acts of the Apostles. The book begins with a small group praying in an upper room in Jerusalem and ends, about thirty years later, with Paul teaching in Rome.",
      "This page tells that story as Acts tells it, with Paul's letters alongside it, because the letters are the first Christian writings we have and sometimes tell the same events differently. It follows the Spirit given at Pentecost, the first community in Jerusalem, the welcome of Samaritans and Gentiles, Paul's journeys and the letters of the apostles. It does not explain at length what the Church teaches about the Holy Spirit, the Church, Peter, the sacraments or justification; it links to the topics of this site that do. Notes mark where history can help, where Acts and the letters differ, and where the Catholic reading of the evidence goes beyond what the texts themselves state.",
    ],
    sections: [
      {
        id: "waiting-in-jerusalem",
        title: "Waiting in Jerusalem",
        paragraphs: [
          "After the Ascension the eleven apostles go back to Jerusalem, to the upper room where they are staying. Luke names them, and then adds who else is there: “All these were persevering with one mind in prayer with the women, and Mary the mother of Jesus, and with his brethren” (Acts 1:14, Douay-Rheims). It is the last time Mary is named in the New Testament, and she is named at prayer, in the middle of the community. The Church has always remembered this: the time between the Ascension and Pentecost is kept as a time of prayer for the Spirit. More: [preparing for Pentecost](/topic/ascension#preparing-for-pentecost).",
          "The group is about a hundred and twenty people. Peter stands up among them and speaks about Judas, who had betrayed Jesus and had died. One of the men who had been with them from John's baptism to the Ascension must become, with the eleven, a witness of the Resurrection. Two are proposed, Joseph called Barsabbas and Matthias; the community prays, they cast lots, and the lot falls on Matthias (Acts 1:15–26). The Twelve are complete again, a sign, like the twelve tribes, that God is gathering his people. Catholics see in this choice the first sign that the apostles' charge is handed on, a reading explained in [Matthias](/topic/apostolic-succession#matthias).",
        ],
      },
      {
        id: "pentecost",
        title: "Pentecost and Shavuot",
        paragraphs: [
          "Fifty days after Passover comes the Feast of Weeks, Shavuot in Hebrew, called Pentecost (“fiftieth”) by Greek-speaking Jews. The law of Moses commands Israel to count seven weeks from the offering of the first sheaf of barley, and then to bring an offering from the new wheat harvest (Leviticus 23:15–21; Deuteronomy 16:9–12). It is one of the three feasts on which Jews went up to Jerusalem, and the city is full of pilgrims from all over the Jewish world.",
          "Luke tells it simply: “And when the days of the Pentecost were accomplished, they were all together in one place” (Acts 2:1, Douay-Rheims). There is a sound like a rushing wind filling the house, and something like tongues of fire resting on each of them. “And they were all filled with the Holy Ghost: and they began to speak with divers tongues, according as the Holy Ghost gave them to speak” (Acts 2:4, Douay-Rheims). A crowd gathers. Jews from Parthia and Mesopotamia, from Egypt and Libya, from Asia Minor, Crete, Arabia and Rome, each hear the disciples speaking in their own language about the mighty works of God. Some are amazed; others scoff that they are drunk.",
          "For the Church, Pentecost is the fulfillment of Easter: the risen Christ pours out the Spirit he promised, and the Church, which Christ had gathered, is shown openly to the world (CCC 731–732, 767). What the Church teaches about Pentecost and about the Holy Spirit is set out in [Pentecost](/topic/pentecost#its-meaning) and [the Spirit at Pentecost](/topic/who-is-the-holy-spirit#pentecost).",
        ],
        note: {
          title: "Pentecost and the Feast of Weeks",
          paragraphs: [
            "What the Bible says: in the law of Moses the Feast of Weeks is a harvest festival, the day of the first fruits of the wheat (Exodus 34:22; Leviticus 23:15–21; Deuteronomy 16:9–12). The Old Testament does not link it with the giving of the law at Sinai. Acts sets the coming of the Spirit on this feast, and Peter explains it with the prophet Joel (F. Scott Spencer, below); Acts itself does not say that Pentecost is a new Sinai.",
            "Later Jewish tradition: the rabbis worked out from Exodus 19 that the Torah was given on the sixth or the seventh day of the third month, the time of the Feast of Weeks, and called Shavuot the day on which the Torah was given (Talmud, Shabbat 86b; Pesachim 68b). Shavuot is still kept by Jews today as the feast of the giving of the Torah, as well as of the first fruits. Bible Odyssey notes that the link with Sinai belongs to later Jewish tradition (Laura Quick, below). It is not clear how widely it was known in the first century, and scholars disagree.",
            "Christian readings: many interpreters, ancient and modern, hear echoes of Sinai in Luke's wind and fire (compare Exodus 19:16–19) and see the many languages understood at Pentecost as the reversal of the scattering at Babel (Genesis 11). These are later Christian readings, not statements of Acts, and they do not empty the Jewish feast of its meaning: Shavuot remains a living feast of the Jewish people. St. Augustine already linked the fifty days of Pentecost with the fifty days from the Passover to Sinai (see [the feasts in era 4](/learn/salvation-history/sinai#the-feasts)); see also [Babel in era 1](/learn/salvation-history/in-the-beginning#babel).",
          ],
        },
      },
      {
        id: "peters-preaching",
        title: "Peter's preaching and the first baptisms",
        paragraphs: [
          "Peter stands up with the Eleven and speaks to the crowd. These men are not drunk, he says; it is only nine in the morning. This is what the prophet Joel foretold (Joel 2:28–32): “And it shall come to pass, in the last days, saith the Lord, I will pour out of my Spirit upon all flesh: and your sons and your daughters shall prophesy: and your young men shall see visions, and your old men shall dream dreams” (Acts 2:17, Douay-Rheims). Joel had promised a day when God's Spirit would be given not only to prophets and kings but to the whole people, young and old, men and women, servants and free. Peter says that day has come.",
          "Then he speaks of Jesus of Nazareth: God worked signs through him, he was put to death, and God raised him up, as the psalm of David had sung that God would not abandon his holy one to corruption (Psalm 16; Acts 2:22–36). Now exalted at God's right hand, Jesus has poured out the Spirit they are seeing and hearing. The hearers are cut to the heart and ask what they must do. Peter answers: repent and be baptized in the name of Jesus Christ for the forgiveness of sins, and you will receive the gift of the Holy Spirit, for the promise is for you and your children and for all who are far off (Acts 2:37–39). About three thousand are baptized that day.",
          "Peter's words are addressed to his own people, Jews and converts to Judaism gathered for the feast, and the hard words about the death of Jesus are spoken from within Israel, as the prophets had spoken. They are not a charge against the Jewish people as a whole, then or now (Nostra Aetate 4; CCC 597). Baptism and the gift of the Spirit, which belong together in this scene, are explained in [water and the Spirit](/topic/baptism#water-and-the-spirit) and [Confirmation in Scripture](/topic/confirmation#scripture).",
        ],
      },
      {
        id: "the-first-community",
        title: "The first community in Jerusalem",
        paragraphs: [
          "Luke sums up the life of the new believers in one sentence that the Church has never stopped reading: “And they were persevering in the doctrine of the apostles and in the communication of the breaking of bread and in prayers” (Acts 2:42, Douay-Rheims). What holds them together is the teaching of the apostles, a life shared in common, the breaking of the bread, and the prayers. They still go to the Temple every day, and they break bread in their homes with glad and simple hearts (Acts 2:46). The Catechism finds in this sentence the pattern of the Church's prayer and worship ever since (CCC 1342, 2624).",
          "They also share their goods. “And the multitude of believers had but one heart and one soul. Neither did any one say that aught of the things which he possessed was his own: but all things were common unto them” (Acts 4:32, Douay-Rheims). Those who own land or houses sell them and bring the money to the apostles, to be given to anyone in need. Luke names one of them, Joseph, a Levite from Cyprus, whom the apostles call Barnabas, “son of encouragement” (Acts 4:36–37).",
          "Luke does not hide failure. A couple, Ananias and Sapphira, sell a property and keep back part of the price while pretending to give all of it; when Peter confronts them, each falls dead, and great fear comes on the whole church (Acts 5:1–11). The story is hard, and Acts does not explain how it happened; it shows how seriously the first community took lying to God and to one another. Soon there is also a complaint that one group of widows is being neglected (Acts 6:1). From the start, the Church is holy because of the Spirit given to it, and made up of people who still fail. More: [holiness and sin](/topic/marks-of-the-church#holiness-and-sin).",
        ],
        note: {
          title: "What the first community was, and was not",
          paragraphs: [
            "Acts describes a Jewish community in Jerusalem that believed Jesus was the Messiah, worshiped in the Temple and met in houses. It had the apostles, then elders and the Seven, but it did not yet have church buildings, a written New Testament, or the fully developed offices and liturgy of later centuries. The shared ownership of goods was a free response, not a rule for every Christian community: Peter tells Ananias that the land and the money were his own to keep (Acts 5:4).",
            "Catholics see real continuity between this community and the Church today: the same apostolic teaching, Baptism, the breaking of the bread and prayer, handed on and developed over time. Other Christians read the same evidence differently. How that continuity and development are understood is explained in [what the sources show](/topic/early-church#what-the-sources-show), [continuity and interpretation](/topic/early-church#continuity-and-interpretation) and [how doctrine develops](/topic/what-is-sacred-tradition#how-doctrine-develops); the history of the Church after the apostles belongs to a later part of this course.",
          ],
        },
      },
      {
        id: "witness-and-opposition",
        title: "Witness and opposition",
        paragraphs: [
          "One afternoon Peter and John go up to the Temple to pray and meet a man who has been lame from birth, begging at the gate called Beautiful. Peter says he has no silver or gold, but what he has he gives: in the name of Jesus Christ of Nazareth, walk. The man leaps up and goes into the Temple with them, walking and praising God (Acts 3:1–10). Peter speaks to the crowd, and the Temple authorities, troubled that the apostles are preaching the resurrection in Jesus' name, arrest them.",
          "Before the council Peter and John speak boldly, and the council is surprised, because they are ordinary men without formal training. Ordered to stop teaching in Jesus' name, they answer that they cannot stop speaking of what they have seen and heard. Later, arrested again, they say: “We ought to obey God rather than men” (Acts 5:29, Douay-Rheims). It is a Pharisee, Gamaliel, a teacher respected by all the people, who advises the council to leave them alone: if this work is merely human, it will fail; if it is from God, they will not be able to stop it, and might find themselves fighting against God (Acts 5:34–39). The apostles are flogged and released, and they go on teaching.",
          "Acts shows opposition coming mainly from the high-priestly leadership in Jerusalem, while many ordinary people, including priests, come to believe (Acts 6:7), and a leading Pharisee speaks for patience. The disputes are between Jews about Jesus, the kind of argument the previous eras showed was common within Judaism. The Church teaches that the persecution described in these chapters cannot be laid on the Jewish people as a whole (Nostra Aetate 4).",
        ],
      },
      {
        id: "the-seven-and-stephen",
        title: "The Seven and Stephen",
        paragraphs: [
          "The Jerusalem community includes Jews whose first language is Greek, from the cities of the diaspora, and Jews whose language is Aramaic. The Greek speakers complain that their widows are being overlooked in the daily distribution of food. The Twelve call the community together: it is not right, they say, for them to neglect preaching to wait on tables. The community chooses seven men, all with Greek names, full of the Spirit and of wisdom; the apostles pray and lay their hands on them (Acts 6:1–6). Acts does not call them deacons, but tradition has seen in them the beginning of the diaconate. More: [the laying on of hands](/topic/bishops-priests-deacons#laying-on-of-hands).",
          "The first named is Stephen, a man full of faith and of the Spirit, who does great signs among the people. Some members of a synagogue of Greek-speaking Jews dispute with him and cannot answer him; they bring him before the council and accuse him of speaking against the Temple and the law. Stephen answers with a long retelling of Israel's story, from Abraham to Joseph, Moses, the Tabernacle and the Temple of Solomon, ending with the warning that God does not dwell in houses made with hands and with a sharp reproach to his hearers, in the manner of the prophets (Acts 7:1–53).",
          "His hearers are enraged. Stephen sees the heavens opened and the Son of Man standing at the right hand of God. They drive him out of the city and stone him, and the witnesses lay their cloaks at the feet of a young man named Saul. Stephen prays as Jesus had prayed, commending his spirit to the Lord, and then: “Lord, lay not this sin to their charge” (Acts 7:60; Acts 7:59 in the Douay-Rheims). He is honored as the first martyr; his story, and how the Church remembers him, is told in [Stephen](/topic/stephen-first-martyr#his-death).",
        ],
        note: {
          title: "Reading Stephen's death",
          paragraphs: [
            "Acts presents Stephen's death as the act of an angry crowd and a council, at a moment of conflict among Jews in Jerusalem about Jesus, the Temple and the law. It is not the act of the Jewish people, and it gives no ground for blaming Jews of any time (Nostra Aetate 4). Stephen's speech, like the prophets before him, is a reproach spoken within Israel, not a judgment on Israel from outside.",
            "The Church honors Stephen for his faithfulness and for his forgiveness, not for his suffering. His story does not ask anyone to seek persecution or to remain in danger or abuse; forgiving those who harm us does not mean staying where we are harmed. Forgiveness and safety are discussed in [what makes a martyr](/topic/martyrdom#what-makes-a-martyr) and in the pastoral topics on forgiveness linked from Stephen's page.",
          ],
        },
      },
      {
        id: "philip-and-the-ethiopian",
        title: "Philip in Samaria and the Ethiopian official",
        paragraphs: [
          "After Stephen's death a persecution breaks out against the church in Jerusalem, and many believers are scattered through Judea and Samaria; Saul goes from house to house, dragging men and women off to prison (Acts 8:1–3). Those who are scattered take the message with them. Philip, another of the Seven, not the apostle of the same name, goes down to a city of Samaria and proclaims the Messiah. The Samaritans, who kept their own form of the law of Moses and worshiped on Mount Gerizim (see [era 9](/learn/salvation-history/the-second-temple-world#pharisees-sadducees-and-essenes)), listen gladly; many are healed and baptized. Peter and John come from Jerusalem, pray for them and lay hands on them, and they receive the Holy Spirit (Acts 8:4–17).",
          "Then an angel sends Philip south to the desert road from Jerusalem to Gaza. A chariot passes, carrying a court official of the queen of the Ethiopians, her treasurer, who has been to Jerusalem to worship and is reading the prophet Isaiah aloud. “And Philip running thither, heard him reading the prophet Isaias. And he said: Thinkest thou that thou understandest what thou readest?” (Acts 8:30, Douay-Rheims). The man is reading the passage about the servant led like a sheep to the slaughter (Isaiah 53:7–8), and asks whom the prophet means. Philip begins from that passage and tells him the good news of Jesus. They come to some water, and the official is baptized and goes on his way rejoicing (Acts 8:26–39).",
          "The story looks forward. The official comes from what was, for Luke's readers, the far edge of the known world, and he is a eunuch, a man whom the law of Moses kept from the assembly (Deuteronomy 23:1) but to whom Isaiah had promised a name better than sons and daughters (Isaiah 56:3–5). His baptism is a sign of what Acts 1:8 promised: the witness is moving outward, toward the ends of the earth.",
        ],
      },
      {
        id: "the-call-of-saul",
        title: "The call of Saul",
        paragraphs: [
          "Saul is a Jew from Tarsus in Cilicia, trained in Jerusalem in the law, a Pharisee, zealous for the traditions of his ancestors (Acts 22:3; Philippians 3:5–6). He sees the followers of Jesus as a danger and sets out for Damascus with letters from the high priest to arrest any he finds there. Near the city a light from heaven flashes around him. “And falling on the ground, he heard a voice saying to him: Saul, Saul, why persecutest thou me?” (Acts 9:4, Douay-Rheims). He asks who is speaking, and hears: I am Jesus, whom you are persecuting. To persecute the disciples is to persecute Christ himself.",
          "Blinded, Saul is led by the hand into Damascus, and for three days he neither eats nor drinks. The Lord speaks in a vision to a disciple in Damascus named Ananias, telling him to go to Saul. Ananias is afraid; he has heard what this man has done. But he goes: “Brother Saul, the Lord Jesus hath sent me, he that appeared to thee in the way as thou camest, that thou mayest receive thy sight and be filled with the Holy Ghost” (Acts 9:17, Douay-Rheims). Something like scales fall from Saul's eyes, he is baptized, and soon he is preaching in the synagogues of Damascus that Jesus is the Son of God (Acts 9:1–22). This Ananias is a different person from the Ananias of Acts 5.",
          "The disciples in Jerusalem are afraid of Saul until Barnabas takes him to the apostles and vouches for him (Acts 9:26–27). Saul, also called by his Roman name, Paul, will become the apostle to the Gentiles. Acts tells the Damascus story three times, with small differences (Acts 9, 22 and 26). Paul himself, in his letters, describes it more briefly, as God revealing his Son to him and calling him by grace, in words that recall the call of the prophets (compare Jeremiah 1:5): “But when it pleased him who separated me from my mother’s womb and called me by his grace” (Galatians 1:15, Douay-Rheims). What the Church teaches about Paul's life and mission is the subject of the lessons linked below.",
        ],
        note: {
          title: "A conversion and a call",
          paragraphs: [
            "Paul did not stop being a Jew. Long after Damascus he still calls himself an Israelite, of the tribe of Benjamin (Romans 11:1; Philippians 3:5), and he speaks of his own people with love (Romans 9:1–5). Many scholars therefore prefer to speak of Paul's call, in the manner of the prophets, rather than of a conversion from one religion to another (Paula Fredriksen; Davina C. Lopez, below). Pope Benedict XVI spoke of it as a real conversion of his life, from persecutor to apostle, brought about by his encounter with the risen Christ, without any suggestion that Paul abandoned the God of Israel (Benedict XVI, below).",
            "The word “conversion” is used on this page in that sense: a turning of Paul's whole life to Christ, not a turning away from the people or the Scriptures of Israel. Reading Damascus as a flight from Judaism has fed Christian contempt for Jews, and scholars of many traditions now warn against it.",
          ],
        },
      },
      {
        id: "peter-and-cornelius",
        title: "Peter and Cornelius",
        paragraphs: [
          "Peter travels through the towns of Judea and the coast, and Acts tells of healings at Lydda and Joppa, where a disciple named Tabitha, known for her good works and her care for widows, is raised from death (Acts 9:32–43). Then comes a turning point in the story. At Caesarea, the Roman capital of the province, lives a centurion named Cornelius, a devout man who fears God, prays constantly and gives alms to the Jewish people. An angel tells him to send for Peter.",
          "At Joppa, at about the same hour, Peter sees a vision: a great sheet let down from heaven, full of animals that the law forbids Jews to eat, and a voice saying, kill and eat. Peter refuses; he has never eaten anything unclean. The voice answers: what God has cleansed, do not call common (Acts 10:9–16). While Peter is puzzling over this, Cornelius's messengers arrive. Peter goes with them to Caesarea and enters the house of a Gentile, something he says a Jew would not ordinarily do. “And Peter opening his mouth, said: in very deed I perceive that God is not a respecter of persons” (Acts 10:34, Douay-Rheims).",
          "While Peter is still speaking about Jesus, the Holy Spirit falls on everyone listening, and the Jewish believers who came with Peter are astonished that the gift of the Spirit has been poured out even on the Gentiles. Peter asks whether anyone can refuse water to those who have received the Spirit just as we have, and they are baptized (Acts 10:44–48). Back in Jerusalem some criticize Peter for eating with the uncircumcised; when he tells them what happened, they fall silent and praise God (Acts 11:1–18). The question of how Gentiles belong to the people of God, without becoming Jews, will occupy the rest of Acts and many of Paul's letters.",
        ],
      },
      {
        id: "antioch",
        title: "Antioch, and the name Christian",
        paragraphs: [
          "Some of the believers scattered after Stephen's death reach Antioch in Syria, one of the great cities of the Roman East. There, for the first time, some of them speak about Jesus not only to Jews but also to Greeks, and many believe. The church in Jerusalem sends Barnabas, who rejoices at what he finds and goes to Tarsus to bring Saul. For a whole year they teach in Antioch. “At Antioch the disciples were first named Christians” (Acts 11:26, Douay-Rheims). Antioch becomes the second center of the movement; when a famine is foretold, the disciples there send help to the believers in Judea (Acts 11:27–30).",
          "In Jerusalem, meanwhile, King Herod Agrippa, a grandson of Herod the Great, has James the brother of John, one of the Twelve, put to death with the sword, and he imprisons Peter. The church prays earnestly, and Peter is led out of the prison by an angel. He goes to the house of Mary, the mother of John Mark, where many are praying; a servant girl named Rhoda is so overjoyed to hear his voice that she runs to tell the others and leaves him knocking at the gate. Peter tells them to report this to James and the brothers, and then leaves for another place (Acts 12:1–17). From here on Acts follows Paul, and Peter appears only once more, at the meeting in Jerusalem.",
          "In the church at Antioch there are prophets and teachers: Barnabas, Simeon called Niger, Lucius of Cyrene, Manaen, who had been brought up with Herod Antipas, and Saul. While they are worshiping and fasting, the Holy Spirit says: set apart for me Barnabas and Saul for the work to which I have called them. After fasting and prayer they lay hands on them and send them off (Acts 13:1–3).",
        ],
        note: {
          title: "Two men named James, and the name Christian",
          paragraphs: [
            "The New Testament names several men called James. James the son of Zebedee, brother of John, one of the Twelve, is killed by Herod Agrippa I, who ruled all Judea from about AD 41 to 44 (Acts 12:2; Josephus, Antiquities 19.5.1; 19.8.2). Another James, called “the brother of the Lord” (Galatians 1:19, Douay-Rheims), leads the church in Jerusalem in later chapters of Acts (Acts 15:13; 21:18), and Paul counts him among the “pillars” (Galatians 2:9). The Jewish historian Josephus records his death at the hands of a high priest, about AD 62 (Antiquities 20.200). Catholics understand “brother” here as a relative, in the broader sense the word had; see [the brothers and sisters of Jesus](/topic/perpetual-virginity#the-brothers-and-sisters-of-jesus).",
            "The name Christian appears only three times in the New Testament (Acts 11:26; 26:28; 1 Peter 4:16) and came into common use only gradually. For a long time the followers of Jesus called themselves disciples, believers, brothers and sisters, saints, or followers of “the Way” (Acts 9:2), and many of them were Jews who saw no contradiction between their faith in Jesus and their Jewish life (Paula Fredriksen, below).",
          ],
        },
      },
      {
        id: "pauls-journeys",
        title: "Paul's journeys",
        paragraphs: [
          "Barnabas and Saul sail to Cyprus, Barnabas's home, and then to the southern part of Asia Minor, to Pisidian Antioch, Iconium, Lystra and Derbe. In each town they go first to the synagogue, where they find Jews and also Gentiles who worship the God of Israel, people Acts calls God-fearers. Some believe; others oppose them, and they are driven out of more than one town. At Lystra the crowd takes them for gods, and Paul and Barnabas tear their clothes and beg them to turn from idols to the living God who made heaven and earth (Acts 13–14). On their way back they appoint elders in each church, with prayer and fasting (Acts 14:23). It is on this journey, on Cyprus, that Acts first calls Saul by his Roman name, Paul (Acts 13:9).",
          "After the Council of Jerusalem (told in the next section), Paul sets out again, with Silas. At Lystra he is joined by Timothy, the son of a Jewish mother and a Greek father. In a dream at Troas he sees a man of Macedonia pleading, come over and help us, and they cross into Europe (Acts 16:1–10). At Philippi, a Roman colony, they find a place of prayer by the river where women have gathered. “And a certain woman named Lydia, a seller of purple, of the city of Thyatira, one that worshipped God, did hear: whose heart the Lord opened” (Acts 16:14, Douay-Rheims). She and her household are baptized, and her house becomes the home of the new church. Paul and Silas are beaten and imprisoned, and at midnight, in the stocks, they pray and sing hymns; an earthquake opens the doors, and the jailer and his household are baptized (Acts 16:11–40).",
          "At Thessalonica some Jews and many God-fearing Greeks believe, but there is uproar and Paul has to leave by night. At Athens he is distressed by the city's idols, debates in the marketplace and speaks before the council of the Areopagus about the altar he has seen inscribed “To the Unknown God” (Acts 17:23, Douay-Rheims): the God who made the world is not far from any of us, “For in him we live and move and are” (Acts 17:28, Douay-Rheims), words in which Paul quotes a Greek poet. When he speaks of the resurrection of the dead some mock, others want to hear more, and a few believe (Acts 17:16–34).",
          "At Corinth Paul stays a year and a half, working at his trade with Aquila and Priscilla, and is brought before the proconsul Gallio, who refuses to judge a dispute about Jewish law (Acts 18:1–17). On a third journey he spends more than two years at Ephesus, where his preaching so cuts into the trade in silver shrines of the goddess Artemis (Diana in Latin) that the silversmiths fill the theater shouting “Great is Diana of the Ephesians” (Acts 19:28, 34, Douay-Rheims). He takes leave of the elders of Ephesus at Miletus, in tears, telling them to shepherd the flock of God (Acts 20:17–38), and then goes up to Jerusalem, knowing that imprisonment awaits him.",
        ],
        note: {
          title: "What history can say about Paul's world",
          paragraphs: [
            "Paul traveled through a world held together by Roman rule, Roman roads such as the Via Egnatia through Macedonia, sea routes, and the Greek language, spoken in every city of the eastern Mediterranean. Jewish communities lived in most of these cities, with synagogues and their own customs, often alongside Gentiles who were drawn to the God of Israel. Corinth had been refounded as a Roman colony about a century before Paul came; Philippi was also a Roman colony; Thessalonica was the capital of the province of Macedonia; Ephesus was a great port with the famous temple of Artemis (David G. Horrell; Peter Oakes; Olivia Stewart Lester; Sarah F. Porter, below).",
            "One inscription gives a fixed point. A letter of the emperor Claudius, carved in stone at Delphi, names “Lucius Junius Gallio” as proconsul of Achaia. It is usually dated to about AD 52, so Gallio's term in Corinth, and Paul's appearance before him, are placed about AD 51–52 (C. D. Elledge, below). Pope Benedict XVI called this the one firm date in Paul's life. Most other dates for Paul, including the year of his birth, are reckoned from it and from the letters and are approximate. An inscription at Corinth names an official called Erastus, and Paul sends greetings from an Erastus, the city treasurer (Romans 16:23), but whether they are the same man is uncertain.",
            "Inscriptions like these show the real places and officials among whom Acts sets its story. They do not by themselves establish what Paul said or did there, which comes to us through Acts and the letters. Scholars also debate how Acts and the letters fit together; Acts tells of three journeys, but that division is Luke's way of ordering the story, and the letters give a fuller and sometimes different picture.",
          ],
        },
      },
      {
        id: "the-meeting-in-jerusalem",
        title: "The Council of Jerusalem",
        paragraphs: [
          "As more Gentiles believe, a question becomes urgent. Some believers from Judea come to Antioch and teach that Gentiles cannot be saved unless they are circumcised and keep the law of Moses. Paul and Barnabas disagree sharply, and the church sends them to Jerusalem to the apostles and elders (Acts 15:1–2). There some believers who belong to the party of the Pharisees argue for circumcision. After much discussion Peter speaks: God made no distinction between Jews and Gentiles, cleansing their hearts by faith, and we believe that we are saved through the grace of the Lord Jesus, just as they are. Barnabas and Paul tell of the signs God has done among the Gentiles (Acts 15:5–12).",
          "Then James speaks. He cites the prophet Amos, who foresaw the rebuilding of the fallen tent of David so that the rest of humanity might seek the Lord, and proposes that Gentile believers should not be burdened with circumcision, but should abstain from food offered to idols, from sexual immorality, from what has been strangled and from blood (Acts 15:13–21; Amos 9:11–12). The apostles and elders, with the whole church, send a letter to Antioch: “For it hath seemed good to the Holy Ghost and to us to lay no further burden upon you than these necessary things” (Acts 15:28, Douay-Rheims). The Gentile believers rejoice at its encouragement.",
          "The meeting does not say that the law of Moses is worthless or that Jewish believers should stop keeping it; in later chapters Paul himself joins in a Temple vow to show that he observes the law (Acts 21:20–26). It says that Gentiles are welcomed into God's people as Gentiles, through the grace of Christ. Tradition calls it the Council of Jerusalem; Pope Benedict XVI called it the Council of the Apostles, and described it as a decision on which the universal Church depended (Benedict XVI, below).",
        ],
        note: {
          title: "Acts 15 and Galatians 2",
          paragraphs: [
            "Paul tells of a visit to Jerusalem in Galatians 2:1–10: he went up with Barnabas and Titus, set out his gospel privately before James, Cephas (Peter) and John, who were reputed to be pillars, and they gave him and Barnabas the right hand of fellowship, agreeing that Paul would go to the Gentiles and they to the circumcised, asking only that he remember the poor. Most scholars think this is the same meeting as Acts 15, though some identify it with the famine visit of Acts 11:30. The accounts differ: Paul mentions no decree about food, and he presents the meeting as a private agreement among leaders, while Acts presents a gathering of the church with a letter (Todd Penner, below).",
            "Paul also tells of a later quarrel at Antioch, when Peter, who had been eating with Gentile believers, drew back after people came from James, and Paul opposed him to his face (Galatians 2:11–14). Acts does not tell this story. The New Testament is candid that the apostles disagreed, sometimes strongly, while holding to one faith.",
            "Catholic tradition has long seen in this meeting a pattern for later councils of the Church, in which the apostles and elders together, with the Spirit, settled a question of faith and practice (CCC 860–862; compare Lumen Gentium 22). That is a reading of the story's meaning; it does not mean that every feature of later councils was already present in Jerusalem.",
          ],
        },
      },
      {
        id: "co-workers",
        title: "Paul's co-workers, women and men",
        paragraphs: [
          "Paul never works alone. Acts and the letters name dozens of companions. Barnabas, who first trusted him, travels with him until they part over whether to take John Mark again, after Mark had left them on the first journey; Barnabas takes Mark to Cyprus and Paul takes Silas (Acts 15:36–41). Later letters speak warmly of Mark (Colossians 4:10; 2 Timothy 4:11). Timothy is so close to Paul that Paul calls him his son in the faith and sends him to the churches in his place (Philippians 2:19–22); Titus, a Gentile, goes with him to Jerusalem and is later sent to Corinth to mend a strained relationship (Galatians 2:1–3; 2 Corinthians 7:6–7; 8:16–17).",
          "Prisca, also called Priscilla, and her husband Aquila are Jews who have had to leave Rome when the emperor Claudius ordered Jews out of the city (Acts 18:2). Paul meets them in Corinth: “And because he was of the same trade, he remained with them and wrought. … they were tentmakers by trade” (Acts 18:3, Douay-Rheims). They travel with him to Ephesus, where a church meets in their house, and they take aside Apollos, a learned Jew of Alexandria and a powerful preacher, to explain the way of God to him more accurately (Acts 18:24–28; 1 Corinthians 16:19). Prisca is often named before her husband, which may mean she was the more prominent of the two (Romans 16:3).",
          "Paul's letters name women among his fellow workers. “And I commend to you Phebe, our sister, who is in the ministry of the church, that is in Cenchrae” (Romans 16:1, Douay-Rheims): the Greek word is diakonos, and Paul also calls her a patron or benefactor of many, including himself; she probably carried the letter to Rome. He greets Mary, Tryphaena, Tryphosa and Persis, who have worked hard in the Lord, and two people he calls his kinsfolk and fellow prisoners: “Salute Andronicus and Junias, my kinsmen and fellow prisoners: who are of note among the apostles, who also were in Christ before me” (Romans 16:7, Douay-Rheims). At Philippi he begs Euodia and Syntyche, who have struggled beside him in the gospel, to agree in the Lord (Philippians 4:2–3).",
          "These women and men are not on the edges of the story. Pope Benedict XVI, speaking of the women of the early Church, said that their witness cannot be forgotten (Benedict XVI, below). The Church's teaching on the offices of ministry is not settled by these greetings, and the next note says what they can and cannot show.",
        ],
        note: {
          title: "Phoebe, Junia and the words for ministry",
          paragraphs: [
            "The words used for ministry in Paul's letters were not yet the technical titles of later centuries. Diakonos means a servant or minister; Paul uses it of himself, of Apollos and of Christ (1 Corinthians 3:5; Romans 15:8). We do not know exactly what Phoebe's role as diakonos of the church at Cenchreae involved (Susan E. Hylen, below). Likewise, “apostle” in Paul's letters can mean more than the Twelve: Paul calls himself an apostle, and Acts calls Barnabas one (Acts 14:14).",
            "Junia is a woman's name, and the earliest interpreters read it so. St. John Chrysostom, preaching on Romans 16:7, marveled at the devotion of a woman counted worthy to be called an apostle (Homilies on Romans 31). The phrase “of note among the apostles” can be read as meaning that Junia and Andronicus were apostles in this wider sense, or that the apostles held them in high regard; scholars debate it (Yii-Jan Lin, below). The Church's teaching on ordained ministry rests on wider grounds than these verses, and is explained in [the sacrament of Holy Orders](/topic/bishops-priests-deacons#early-witnesses); this page does not argue that question.",
          ],
        },
      },
      {
        id: "the-letters",
        title: "The letters of the New Testament",
        paragraphs: [
          "While Acts tells the story, most of the New Testament is made of letters: twenty-one of its twenty-seven writings. Paul writes to the churches he has founded or hopes to visit, answering questions, correcting abuses, encouraging, and praying for them. His letters were dictated to a secretary, signed in his own hand, carried by trusted co-workers and read aloud to the gathered community (Romans 16:22; Galatians 6:11; Colossians 4:16). They are the earliest Christian writings we have, earlier than the Gospels in their written form.",
          "Thirteen letters bear Paul's name. To the Thessalonians, probably his first, he writes about hope for those who have died. To the Galatians, with passion, he insists that Gentile believers are children of Abraham through faith and need not be circumcised: “There is neither Jew nor Greek: there is neither bond nor free: there is neither male nor female. For you are all one in Christ Jesus” (Galatians 3:28, Douay-Rheims). To the Corinthians he writes about divisions, the Lord's Supper, the gifts of the Spirit and the resurrection, and the great hymn to love: “And now there remain faith, hope, and charity, these three: but the greatest of these is charity” (1 Corinthians 13:13, Douay-Rheims). To the Romans, a church he had not yet visited, he sets out the gospel of God's righteousness revealed in Christ for Jew and Gentile alike, and in chapters 9–11 he wrestles with the place of his own people in God's plan. To the Philippians he writes from prison, full of joy; to Philemon, about a slave named Onesimus, whom he sends back “Not now as a servant, but instead of a servant, a most dear brother” (Philemon 1:16, Douay-Rheims). Ephesians and Colossians speak of Christ as head of the Church, his body; the letters to Timothy and Titus speak of the care of the churches and of their leaders.",
          "Other letters bear other names. Hebrews, a long sermon on Christ the high priest of the new covenant, names no author. James insists that faith must show itself in deeds: “So faith also, if it have not works, is dead in itself” (James 2:17, Douay-Rheims). 1 Peter encourages Christians who suffer as strangers and exiles; 2 Peter and Jude warn against false teachers; the letters of John return again and again to love, because “God is charity” (1 John 4:8, Douay-Rheims). Through all of them run the same great themes: faith and grace, salvation in Christ, the gift of the Spirit, the unity of the Church, love of neighbor, worship and the Lord's Supper, the moral life, suffering, the resurrection, and the hope of Christ's coming.",
          "This page only introduces the letters. What they teach is explained elsewhere: on faith and works, [Paul and James](/topic/faith-and-works#paul-and-james) and [faith working through love](/topic/faith-and-works#faith-working-through-love); on grace, [grace in Scripture](/topic/what-is-grace#grace-in-scripture); on the Eucharist, [Paul in Corinth](/topic/mass-in-scripture#paul-in-corinth); on the Church as Christ's body, [body, people, temple and bride](/topic/what-is-the-church#body-people-temple-and-bride). A fuller study of each book belongs to a later part of this course.",
        ],
        note: {
          title: "Who wrote the letters",
          paragraphs: [
            "Tradition: the Church has received all thirteen letters that bear Paul's name, and Hebrews, James, 1 and 2 Peter, the three letters of John and Jude, as inspired Scripture, and has long attributed them to the apostles and their companions. Early writers already knew that Hebrews was unusual: Origen said that only God knows who wrote it (Eusebius, Church History 6.25).",
            "Scholarship: almost all scholars accept seven letters as written by Paul himself: Romans, 1 and 2 Corinthians, Galatians, Philippians, 1 Thessalonians and Philemon. Many think that 2 Thessalonians, Colossians and Ephesians, and most think that 1 and 2 Timothy and Titus, were written by followers of Paul in his name, a practice known in the ancient world; others defend Paul's authorship (Cavan W. Concannon, below). Similar questions are asked about James, 1 and 2 Peter and Jude, and about how the Gospel, letters and Revelation of John are related (Joel B. Green; Jeremy F. Hultin; William Brosend, below).",
            "For faith: the Church teaches that these books are inspired and canonical whatever the answer to these historical questions; authorship and inspiration are different questions (Dei Verbum 11, 19–20; see [how the New Testament was recognized](/topic/what-is-the-bible#how-the-new-testament-was-recognized)). This page uses the traditional names of the letters without settling who held the pen.",
          ],
        },
      },
      {
        id: "peter-among-the-apostles",
        title: "Peter among the apostles",
        paragraphs: [
          "In the first half of Acts, Peter is the leading figure. He stands up to propose the choice of Matthias, speaks for the Eleven at Pentecost, heals and preaches in the Temple, answers the council, confronts Ananias and Sapphira, goes with John to Samaria, baptizes the first Gentiles in the house of Cornelius, and speaks first at the meeting in Jerusalem. He is also shown as a man who can be wrong and can change his mind: he resists the vision at Joppa, and Paul writes that at Antioch he withdrew from eating with Gentiles and was rebuked (Galatians 2:11–14).",
          "Peter is never alone. He acts with John, with the Eleven and with the elders; James leads the church in Jerusalem in later chapters; and Paul speaks of James, Cephas and John together as the pillars. “And when they had known the grace that was given to me, James and Cephas and John, who seemed to be pillars, gave to me and Barnabas the right hands of fellowship” (Galatians 2:9, Douay-Rheims). After he leaves Jerusalem in Acts 12, the book says no more of his travels, except his speech at the meeting in Jerusalem.",
        ],
        note: {
          title: "What Acts shows about Peter, and how Christians read it",
          paragraphs: [
            "What the texts show: Peter's leadership among the apostles in the first chapters of Acts, his role in opening the Church to the Gentiles, his place among the pillars, his failures, and the shared leadership of the apostles, elders and James. Acts does not describe Peter governing the whole Church from one city, and it does not use the later language of the papacy.",
            "The Catholic reading: the Church teaches that Christ made Peter the visible foundation of the Church and that this office, like the apostles' office of shepherding, continues in Peter's successors, the bishops of Rome (CCC 552–553, 880–882). It reads Peter's role in Acts in the light of the Gospels' words to Peter and of the early Church's witness, not as if Acts alone proved the later office. The evidence, and the line between what is explicit and what is inferred, is set out in [Peter in Acts](/topic/peter-the-rock#peter-in-acts) and [what is explicit and what is inferred](/topic/peter-the-rock#what-is-explicit-and-what-is-inferred).",
            "Other Christians: Orthodox Christians honor Peter as first among the apostles and the bishop of Rome as first among bishops, but do not accept the Catholic understanding of his jurisdiction; many Protestants see Peter's role as personal to him and not passed on. These views are set out in [the Orthodox view](/topic/peter-the-rock#the-orthodox-view) and [how Christians differ](/topic/apostolic-succession#how-christians-differ).",
          ],
        },
      },
      {
        id: "the-road-to-rome",
        title: "The road to Rome",
        paragraphs: [
          "In Jerusalem Paul meets James and the elders, who tell him of the many thousands of Jewish believers, all zealous for the law, who have heard that he teaches Jews to abandon Moses. To show that this is not true, Paul joins four men in a vow in the Temple. Some Jews from Asia see him there and accuse him of bringing Gentiles into the Temple; a riot breaks out, and the Roman tribune rescues him by arresting him (Acts 21:17–36). Paul speaks to the crowd in Aramaic, telling of his call, and then, about to be flogged, asks whether it is lawful to flog a Roman citizen. He is held at Caesarea for two years under the governors Felix and Festus, and before King Agrippa II he tells his story once more. When he appeals to Caesar, as a citizen could, he is sent to Rome under guard (Acts 21–26).",
          "The voyage is told in vivid detail. A storm drives the ship for fourteen days; Paul encourages the frightened crew and passengers, takes bread, gives thanks to God before them all, breaks it and eats, and they take heart. The ship runs aground off Malta and breaks up, but everyone reaches the shore (Acts 27). In the spring they sail on, and believers come out along the Appian Way to meet Paul. In Rome he lives for two years in his own rented lodging, under guard, welcoming all who come to him. Acts ends with him there: “Preaching the kingdom of God and teaching the things which concern the Lord Jesus Christ, with all confidence, without prohibition” (Acts 28:31, Douay-Rheims).",
          "The book ends without telling of Paul's trial or death. The witness has reached the capital of the empire, and the story is left open, to be continued by the Church.",
        ],
        note: {
          title: "How the story of Peter and Paul ends",
          paragraphs: [
            "The New Testament does not narrate the deaths of Peter or Paul. Early Christian writers do. About the end of the first century, the letter of the church of Rome to the Corinthians known as 1 Clement speaks of Peter and Paul as witnesses who suffered and went to the place of glory (1 Clement 5). Later writers, gathered by Eusebius, say that Peter was crucified and Paul beheaded in Rome under the emperor Nero (Church History 2.25). The Roman historian Tacitus describes Nero's persecution of Christians in Rome after the great fire of AD 64 (Annals 15.44).",
            "These traditions are early and widely held, and the Church honors both apostles as martyrs of Rome; the exact dates and circumstances are not known. Paul's Roman citizenship is mentioned only in Acts, and historians debate it (Todd Penner, below). What the Church believes about Peter in Rome is set out in [Peter in Rome](/topic/peter-the-rock#peter-in-rome); the history of the Church after the apostles belongs to a later part of this course.",
          ],
        },
      },
      {
        id: "jews-and-the-first-christians",
        title: "Jews and the first Christians",
        paragraphs: [
          "Every apostle in this story is a Jew, and so is almost every believer in its first chapters. The first Christians pray in the Temple, read Israel's Scriptures as their Bible, and argue about Jesus with other Jews in the language of those Scriptures. Paul goes first to the synagogue in every city. When he writes to the Romans, years after Damascus, he speaks of his own people with grief and love: “Who are Israelites: to whom belongeth the adoption as of children and the glory and the testament and the giving of the law and the service of God and the promises” (Romans 9:4, Douay-Rheims). He is sure that God has not cast off his people, and that “the gifts and the calling of God are without repentance” (Romans 11:29, Douay-Rheims).",
          "Acts tells of many disputes between the apostles and other Jews, and some of its language about “the Jews” is sharp. These are arguments within a people, told from one side, at a time when most Jews did not accept Jesus as the Messiah and many Jewish believers still kept the law. There was no single moment when Christians and Jews parted; over several generations, and differently in different places, the two communities came to see themselves as separate. Scholars still study how and when that happened.",
          "The Church does not read this story as God turning away from Israel. Drawing on Romans 9–11, the Second Vatican Council taught that the Jews remain very dear to God, that God does not take back the gifts he makes or the calling he grants, and that the Jews must not be presented as rejected or accursed by God (Nostra Aetate 4). The Pontifical Biblical Commission has warned that New Testament passages about Jewish opponents must be read in their historical setting and never used to justify contempt (in its document of 2001 on the Jewish people and their Scriptures). More: [not a story of replacement](/topic/salvation-history#not-a-story-of-replacement) and [the Church's roots in Israel](/topic/marks-of-the-church#roots-in-israel).",
        ],
      },
      {
        id: "how-this-era-connects",
        title: "How this era connects the story",
        paragraphs: [
          "Acts reads the coming of the Spirit as the fulfillment of what God had promised to Israel. The prophets had looked for a time when God's Spirit would be poured out on all his people (Joel 2:28–32) and when God would give a new heart and a new spirit (Ezekiel 36:26–27; see [era 8](/learn/salvation-history/exile-and-restoration)). The welcome of the Gentiles recalls God's promise that through Abraham blessing would reach every family on earth (Genesis 12:3; see [era 2](/learn/salvation-history/abraham-and-the-patriarchs)), and James reads it in the light of Amos's promise of David's fallen tent rebuilt ([era 6](/learn/salvation-history/david-and-the-kingdom)). These are connections the New Testament itself makes.",
          "Other connections are made by later Christian reading: the Twelve as the new beginning of the twelve tribes, Pentecost as a new Sinai and the undoing of Babel, the Church as the gathered people of God. They are typology, the reading of earlier events as foreshadowing later ones, and they add to the meaning of the earlier stories without taking it away. Israel's covenant has never been revoked (CCC 121).",
          "The era ends with the Church spread from Jerusalem to Rome, praying, celebrating the Lord's Supper, and waiting for the Lord's return: “For as often as you shall eat this bread and drink the chalice, you shall shew the death of the Lord, until he come” (1 Corinthians 11:26, Douay-Rheims). That waiting, and the hope it carries, is the subject of the [final era](/learn/salvation-history/the-fulfillment-of-gods-plan).",
        ],
      },
    ],
    people: [
      { name: "Mary, the mother of Jesus", section: "waiting-in-jerusalem", line: "At prayer with the apostles before Pentecost; her last appearance in the New Testament." },
      { name: "Matthias", section: "waiting-in-jerusalem", line: "Chosen by lot to take Judas's place among the Twelve." },
      { name: "Peter (Simon, Cephas)", section: "peter-among-the-apostles", line: "Leading apostle in the first half of Acts; preaches at Pentecost and baptizes Cornelius." },
      { name: "John, son of Zebedee", section: "witness-and-opposition", line: "Apostle who goes with Peter to the Temple, the council and Samaria; one of the pillars." },
      { name: "Ananias and Sapphira", section: "the-first-community", line: "Couple in Jerusalem who lie about the price of their land (not the Ananias of Damascus)." },
      { name: "Gamaliel", section: "witness-and-opposition", line: "Respected Pharisee who counsels the council to leave the apostles alone." },
      { name: "Stephen", section: "the-seven-and-stephen", line: "One of the Seven; the first martyr, who dies forgiving his killers." },
      { name: "Philip", section: "philip-and-the-ethiopian", line: "One of the Seven, not the apostle Philip; preaches in Samaria and baptizes the Ethiopian official." },
      { name: "The Ethiopian official", section: "philip-and-the-ethiopian", line: "Treasurer of the Ethiopian queen, baptized on the desert road south of Jerusalem." },
      { name: "Saul, called Paul", section: "the-call-of-saul", line: "Pharisee from Tarsus, persecutor turned apostle to the Gentiles." },
      { name: "Ananias of Damascus", section: "the-call-of-saul", line: "Disciple who lays hands on Saul so that he sees again." },
      { name: "Tabitha (Dorcas)", section: "peter-and-cornelius", line: "Disciple of Joppa known for her care of widows, raised by Peter." },
      { name: "Cornelius", section: "peter-and-cornelius", line: "God-fearing Roman centurion at Caesarea; with his household, the first Gentiles baptized in Acts." },
      { name: "Barnabas", section: "antioch", line: "Levite from Cyprus; vouches for Saul and leads the first journey." },
      { name: "James, son of Zebedee", section: "antioch", line: "One of the Twelve, put to death by Herod Agrippa I." },
      { name: "James, the brother of the Lord", section: "the-meeting-in-jerusalem", line: "Leader of the church in Jerusalem; speaks at the meeting there." },
      { name: "Herod Agrippa I", section: "antioch", line: "King of Judea, grandson of Herod the Great; kills James and imprisons Peter." },
      { name: "John Mark", section: "co-workers", line: "Companion of Barnabas and Paul, over whom they part." },
      { name: "Silas (Silvanus)", section: "pauls-journeys", line: "Paul's companion on his second journey, imprisoned with him at Philippi." },
      { name: "Timothy", section: "co-workers", line: "Paul's close co-worker, son of a Jewish mother and a Greek father." },
      { name: "Titus", section: "co-workers", line: "Gentile co-worker of Paul, sent by him to Corinth." },
      { name: "Lydia", section: "pauls-journeys", line: "Seller of purple cloth from Thyatira, baptized at Philippi; the church meets in her house." },
      { name: "Gallio", section: "pauls-journeys", line: "Roman proconsul of Achaia who will not judge Paul's case." },
      { name: "Priscilla (Prisca) and Aquila", section: "co-workers", line: "Jewish tentmakers, Paul's co-workers at Corinth and Ephesus." },
      { name: "Apollos", section: "co-workers", line: "Learned Jewish preacher from Alexandria, taught by Priscilla and Aquila." },
      { name: "Phoebe", section: "co-workers", line: "Diakonos of the church at Cenchreae, commended by Paul in Romans." },
      { name: "Andronicus and Junia", section: "co-workers", line: "Paul's kinsfolk and fellow prisoners, “of note among the apostles”." },
    ],
    readings: [
      { passage: "Acts 1:12–26", url: bible("acts/1"), why: "New Testament reading: prayer in the upper room and the choice of Matthias." },
      { passage: "Acts 2:1–47", url: bible("acts/2"), why: "New Testament reading: Pentecost, Peter's preaching and the first community." },
      { passage: "Joel 2:28–32", url: bible("joel/2"), why: "The prophet's promise of the Spirit poured out on all flesh, quoted by Peter (in some Bibles, Joel 3:1–5)." },
      { passage: "Deuteronomy 16:9–12", url: bible("deuteronomy/16"), why: "The Feast of Weeks in the law of Moses." },
      { passage: "Acts 4:32–37", url: bible("acts/4"), why: "New Testament reading: one heart and one soul." },
      { passage: "Acts 6:1–7:60", url: bible("acts/6"), why: "New Testament reading: the Seven, and Stephen's speech and death (see the note on reading Stephen's death)." },
      { passage: "Acts 8:26–40", url: bible("acts/8"), why: "New Testament reading: Philip and the Ethiopian official." },
      { passage: "Acts 9:1–31", url: bible("acts/9"), why: "New Testament reading: the call of Saul and Ananias of Damascus." },
      { passage: "Galatians 1:11–24", url: bible("galatians/1"), why: "New Testament reading: Paul's own account of his call." },
      { passage: "Acts 10:1–48", url: bible("acts/10"), why: "New Testament reading: Peter and Cornelius." },
      { passage: "Acts 15:1–35", url: bible("acts/15"), why: "New Testament reading: the meeting in Jerusalem." },
      { passage: "Galatians 2:1–14", url: bible("galatians/2"), why: "New Testament reading: Paul's account of the meeting and of the quarrel at Antioch." },
      { passage: "Acts 16:11–40", url: bible("acts/16"), why: "New Testament reading: Lydia and the church at Philippi." },
      { passage: "Acts 17:16–34", url: bible("acts/17"), why: "New Testament reading: Paul at Athens." },
      { passage: "Acts 18:1–28", url: bible("acts/18"), why: "New Testament reading: Corinth, Priscilla and Aquila, Gallio and Apollos." },
      { passage: "Acts 20:17–38", url: bible("acts/20"), why: "New Testament reading: Paul's farewell to the elders of Ephesus." },
      { passage: "Acts 27:1–28:31", url: bible("acts/27"), why: "New Testament reading: the shipwreck and Paul in Rome." },
      { passage: "Romans 9:1–5; 11:25–36", url: bible("romans/9"), why: "New Testament reading: Paul on his own people and the irrevocable gifts of God." },
      { passage: "Romans 16:1–16", url: bible("romans/16"), why: "New Testament reading: Phoebe, Prisca, Junia and Paul's other co-workers." },
      { passage: "1 Corinthians 12:4–13:13", url: bible("1corinthians/12"), why: "New Testament reading: the gifts of the Spirit, one body, and the hymn to love." },
      { passage: "Philemon 1–25", url: bible("philemon/1"), why: "New Testament reading: Paul's shortest letter, about Onesimus." },
      { passage: "James 2:14–26", url: bible("james/2"), why: "New Testament reading: faith shown in works." },
    ],
    leads: {
      nt: [
        "The Spirit promised in the Gospels and given at Pentecost (John 14:16–17, 26; Luke 24:49; Acts 2).",
        "Paul's letters, the earliest Christian writings, and the other letters of the New Testament.",
        "Hebrews on Christ the high priest of the new covenant (Hebrews 8–10).",
        "Revelation's letters to seven churches of Asia, some founded in this era (Revelation 2–3), told in the next era.",
      ],
      tradition: [
        "Pentecost as the fulfillment of Easter and the manifestation of the Church (CCC 731–732, 767, 1076).",
        "The apostolic teaching, fellowship, breaking of bread and prayers as the pattern of the Church's life (CCC 1342, 2624).",
        "The apostles and their successors, the bishops, and the office of Peter (CCC 857–862, 880–882).",
        "Confirmation as perpetuating the grace of Pentecost (CCC 1287–1288).",
        "The feasts of Pentecost, of Stephen (December 26), of the Conversion of Paul (January 25), and of Peter and Paul (June 29).",
      ],
      jewish: [
        "Shavuot, still kept by Jews as the feast of the first fruits and of the giving of the Torah (Talmud, Shabbat 86b; Pesachim 68b).",
        "The Jewish communities of the diaspora, with their synagogues, among whom Paul preached.",
        "Josephus on the death of James, the brother of Jesus, in Jerusalem (Antiquities 20.200).",
        "Jewish scholars, such as Paula Fredriksen and Amy-Jill Levine, who study Jesus and Paul as Jews of their time.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/pentecost#its-meaning", label: "The meaning of Pentecost" },
        { href: "/topic/who-is-the-holy-spirit#a-person-in-the-new-testament", label: "The Spirit in the New Testament" },
        { href: "/topic/confirmation#the-spirit-promised-in-the-old-testament", label: "The Spirit promised and given" },
        { href: "/topic/early-church#what-the-sources-show", label: "The early Church: what the sources show" },
        { href: "/topic/apostolic-succession#in-the-new-testament", label: "Apostolic succession in the New Testament" },
        { href: "/topic/peter-the-rock#peter-in-acts", label: "Peter in Acts" },
        { href: "/topic/stephen-first-martyr#chosen-to-serve", label: "St. Stephen" },
        { href: "/topic/faith-and-works#works-of-the-law", label: "Paul and the works of the law" },
        { href: "/topic/what-is-the-church#what-jesus-gave-his-community", label: "What Jesus gave his community" },
        { href: "/topic/what-is-sacred-tradition#handing-on-in-the-new-testament", label: "Handing on in the New Testament" },
        { href: "/topic/marks-of-the-church#roots-in-israel", label: "The Church's roots in Israel" },
        { href: "/topic/salvation-history#death-resurrection-pentecost-and-the-church", label: "Pentecost and the Church" },
      ],
      lessons: ["the-spirit-in-the-church", "peter-and-the-early-church", "paul-life-and-mission", "paul-and-justification", "church-and-jewish-people"],
      resources: ["st-yale-nt-14", "st-yale-nt-16", "st-yale-nt-21", "yale-rlst152-lecture-10", "bibleodyssey-spencer-pentecost", "bibleodyssey-quick-festivals", "sefaria-shabbat-86b", "sefaria-pesachim-68b", "bibleodyssey-elledge-gallio", "bibleodyssey-horrell-corinth", "bibleodyssey-porter-ephesus", "bibleodyssey-oakes-philippi", "bibleodyssey-lester-thessalonica", "bibleodyssey-cohick-priscilla-aquila", "bibleodyssey-hylen-phoebe", "bibleodyssey-lin-junia", "bibleodyssey-lookadoo-barnabas", "bibleodyssey-fogg-antioch", "bibleodyssey-painter-james-paul", "bibleodyssey-penner-paul-acts", "bibleodyssey-penner-citizenship", "bibleodyssey-concannon-authorship", "bibleodyssey-thorsteinsson-letters", "bibleodyssey-fredriksen-paul-judaism", "bibleodyssey-fredriksen-christian", "bibleodyssey-lopez-new-perspective", "bibleodyssey-das-romans-israel", "bibleodyssey-green-1-peter", "bibleodyssey-hultin-2-peter", "bibleodyssey-holmes-hebrews", "bibleodyssey-brosend-james", "st-b16-paul-conversion", "st-b16-paul-council-jerusalem", "st-b16-peter-apostle", "b16-audience-paul-life", "b16-audience-barnabas-silas-apollos", "b16-audience-priscilla-aquila", "b16-audience-women-early-church", "b16-audience-timothy-titus", "b16-audience-stephen", "chrysostom-romans-31", "clement-1-corinthians", "eusebius-church-history-2", "tacitus-annals-15", "josephus-antiquities", "nostra-aetate", "pbc-jewish-people-2001", "lumen-gentium", "dei-verbum"],
    },
  },
  {
    status: "published",
    number: 12,
    slug: "the-fulfillment-of-gods-plan",
    title: "The Fulfillment of God's Plan",
    short: "The Church's hope: Christ's return, the resurrection and a new creation.",
    told: "The prophets, the Gospels, the letters of Paul and Peter, and the Book of Revelation, with the Church's teaching on the last things",
    when: "This era has no dates. It is not a period of the past but the hope toward which the whole story moves, from the time of the Church to the end of time. Christians believe that Christ will come again, but “It is not for you to know the times or moments, which the Father hath put in his own power” (Acts 1:7, Douay-Rheims).",
    description: "The end of the story and the hope it gives: God's purpose from the beginning, a story of faithfulness, Christ at the center, the time of the Church, Israel's hope of resurrection, Christ the first fruits, creation set free, the Book of Revelation, the Lamb and the throne, the new Jerusalem, Christ's coming in glory, death and judgment, heaven, purification and the warning of hell, hope without fear, the whole story in twelve eras, and where to go from here.",
    contentNote: "This era speaks of death, judgment, hell and the end of the world, and of the vivid and sometimes violent images of the Book of Revelation. They are presented without graphic detail and without predictions: no one knows the day or the hour, and nothing here names any person, nation or event as fulfilling a prophecy. The Church does not judge anyone's final destiny. Fear, grief or anxiety about these things is not a sign of failure in faith, and help is available; nothing here concerns any modern state or political question.",
    intro: [
      "Every story is told toward its ending, and Scripture is no different. It begins with God creating a world he saw was good, and it ends with a vision of God dwelling with his people in a new creation: “And God shall wipe away all tears from their eyes: and death shall be no more. Nor mourning, nor crying, nor sorrow shall be any more, for the former things are passed away” (Revelation 21:4, Douay-Rheims). Between the first page and the last lies everything told in the eleven eras before this one.",
      "This last era is different from the others. It does not tell events that have already happened but the hope that Christians hold about what God will do: Christ's coming in glory, the resurrection of the dead, the judgment, and the renewal of all things. The Church calls these the last things. This page gathers what Scripture says about them, distinguishes what the Church teaches from what is images or speculation, and ties together the whole story told in this course. It does not try to predict the future, and it does not dwell on fear. It links to the topics of this site that explain the Church's teaching more fully.",
    ],
    sections: [
      {
        id: "what-god-intended",
        title: "What God intended from the beginning",
        paragraphs: [
          "The story began with God creating out of love, not out of need. “And God saw all the things that he had made, and they were very good” (Genesis 1:31, Douay-Rheims). Human beings were made in God's image, to know and love him, to care for the earth, and to live in communion with one another (see [creation](/learn/salvation-history/in-the-beginning#creation) and [the image of God](/learn/salvation-history/in-the-beginning#image-of-god)). The Church teaches that the world was made for the glory of God, which is not something God gains from us but the sharing of his goodness with us (CCC 293–294). More: [out of love, not need](/topic/why-did-god-create-us#out-of-love-not-need).",
          "That purpose has never been withdrawn. Sin wounded the communion God intended, between human beings and God, with one another and with the earth (see [the fall](/learn/salvation-history/in-the-beginning#the-fall)), but it did not change what God wanted. The rest of Scripture is the story of God patiently drawing his people, and through them the whole human family, back into that communion. The end of the story is the beginning fulfilled: God dwelling with his people, and they with him. More: [fulfillment](/topic/why-did-god-create-us#fulfillment).",
        ],
      },
      {
        id: "a-story-of-faithfulness",
        title: "A story of faithfulness",
        paragraphs: [
          "Looking back over the eras, one thread runs through them all: God keeps faith. After the Flood he makes a covenant with Noah and every living creature (see [Noah](/learn/salvation-history/in-the-beginning#noah)). He calls Abraham and promises that in him all the families of the earth will be blessed (see [the call](/learn/salvation-history/abraham-and-the-patriarchs#the-call)). He hears the cry of his people in Egypt and brings them out at the Passover (see [the Passover](/learn/salvation-history/passover-and-the-exodus#the-passover)). At Sinai he binds himself to Israel in covenant and gives the law, and when they break it with the golden calf he forgives and renews it (see [the covenant sealed](/learn/salvation-history/sinai#the-covenant-sealed) and [mercy and renewal](/learn/salvation-history/sinai#mercy-and-renewal)).",
          "He gives them the land, and judges when they fall away (see [the cycle of the judges](/learn/salvation-history/the-promised-land-and-the-judges#the-cycle-of-the-judges)); he promises David a house that will last for ever (see [the promise to David](/learn/salvation-history/david-and-the-kingdom#the-promise-to-david)); he sends prophets to call the kings and the people back (see [what is a prophet?](/learn/salvation-history/the-divided-kingdom-and-the-prophets#what-is-a-prophet)). When the kingdom falls and the people go into exile, he promises a new covenant written on the heart and brings a remnant home (see [a new covenant](/learn/salvation-history/exile-and-restoration#a-new-covenant)). Under Persians, Greeks and Romans, faithful Jews keep the law, some at the cost of their lives, and hope for God's kingdom (see [hopes for a Messiah](/learn/salvation-history/the-second-temple-world#hopes-for-a-messiah)).",
          "Human beings are often unfaithful in this story, kings and priests and ordinary people alike; God is not. Paul sums it up: “For the gifts and the calling of God are without repentance” (Romans 11:29, Douay-Rheims). That faithfulness is the ground of Christian hope.",
        ],
      },
      {
        id: "christ-at-the-center",
        title: "Christ at the center",
        paragraphs: [
          "Christians believe that the story finds its center in Jesus Christ. In him the Word of God became flesh and lived among us; he proclaimed the kingdom of God, gave his life on the cross, and rose from the dead (see [era 10](/learn/salvation-history/jesus-christ-and-the-new-covenant#the-resurrection)). At the Last Supper he spoke of the new covenant in his blood (see [the Last Supper](/learn/salvation-history/jesus-christ-and-the-new-covenant#the-last-supper)). Paul sets him beside Adam: “And as in Adam all die, so also in Christ all shall be made alive” (1 Corinthians 15:22, Douay-Rheims). See [Adam and Christ](/topic/original-sin#adam-and-christ).",
          "Ephesians speaks of God's plan, hidden for ages and now made known, to gather up all things in Christ, things in heaven and things on earth (Ephesians 1:9–10), and Colossians says that through him God was pleased to reconcile all things to himself, “making peace through the blood of his cross” (Colossians 1:20, Douay-Rheims). The Catechism quotes these words when it speaks of the end: the renewal of all things will be the final realization of this plan (CCC 1043). The end of the story is not something added to Christ's work; it is that work brought to completion.",
        ],
      },
      {
        id: "the-time-of-the-church",
        title: "The time of the Church",
        paragraphs: [
          "Between Christ's Resurrection and his coming in glory lies the time in which we live, the time of the Church. The Catechism calls it the “last days”: with the coming of the Spirit at Pentecost, the kingdom Christ announced is already open to those who believe, “already inherited though not yet consummated” (CCC 732; see [Pentecost](/learn/salvation-history/pentecost-and-the-apostolic-church#pentecost)). Christ already reigns, and the Church is on earth the seed and the beginning of his kingdom, yet the world is not yet transformed and evil is not yet finally overcome (CCC 541, 669–671; Lumen Gentium 5, 48).",
          "This in-between time is a time of mission. The risen Christ sends his disciples to all nations, and Acts tells how the witness began to spread from Jerusalem (see [the road to Rome](/learn/salvation-history/pentecost-and-the-apostolic-church#the-road-to-rome)). It is a time of worship: every Eucharist proclaims the Lord's death “till he come” (1 Corinthians 11:26), and the Church prays, in words already used by the first Christians in Aramaic, Maranatha, “Our Lord, come!” (1 Corinthians 16:22). It is also a time of patience. When some asked why the Lord was delaying, 2 Peter answered: “The Lord delayeth not his promise, as some imagine, but dealeth patiently for your sake, not willing that any should perish, but that all should return to penance” (2 Peter 3:9, Douay-Rheims). More: [the Church and the kingdom](/topic/what-is-the-church#the-church-and-the-kingdom).",
        ],
      },
      {
        id: "israels-hope-of-resurrection",
        title: "Israel's hope of resurrection",
        paragraphs: [
          "The hope of resurrection was born in Israel. For much of the Old Testament the dead go down to Sheol, the shadowy place of all the dead, where they cannot praise God (Psalm 6:5; 88:10–12). Yet the psalmists also trust that God will not abandon them to death (Psalm 16:10–11; 73:23–26), and the prophets use the image of the dead rising for the restoration of God's people (Isaiah 26:19; Ezekiel 37). In the time of persecution under Antiochus, the book of Daniel speaks plainly: “And many of those that sleep in the dust of the earth, shall awake: some unto life everlasting, and others unto reproach, to see it always” (Daniel 12:2, Douay-Rheims).",
          "In 2 Maccabees, a mother and her seven sons die rather than break the law, trusting that the King of the universe will raise them up to everlasting life (2 Maccabees 7:9, 14, 23; see [era 9](/learn/salvation-history/the-second-temple-world#the-martyrs-and-the-hope-of-resurrection)). By the time of Jesus many Jews, including the Pharisees, believed in the resurrection of the dead, while the Sadducees did not (Mark 12:18–27; Acts 23:6–8). Jesus taught it firmly, and linked it to himself: “I am the resurrection and the life: he that believeth in me, although he be dead, shall live” (John 11:25, Douay-Rheims). In John's Gospel he speaks of the hour when all who are in the tombs will hear his voice and come out (John 5:28–29).",
          "This hope remains a Jewish hope: belief in the resurrection of the dead is one of Maimonides' thirteen principles of faith, and Jews still bless God who gives life to the dead in their daily prayer. Christians share it, and believe that it has begun in Christ. More: [Israel's hope of resurrection](/topic/resurrection#israels-hope-of-resurrection).",
        ],
      },
      {
        id: "the-first-fruits",
        title: "Christ the first fruits",
        paragraphs: [
          "When some Christians in Corinth said there was no resurrection of the dead, Paul answered with the oldest summary of the Easter faith (1 Corinthians 15:3–8) and then with an argument: if the dead are not raised, then Christ has not been raised, and our faith is in vain. “But now Christ is risen from the dead, the firstfruits of them that sleep” (1 Corinthians 15:20, Douay-Rheims). The first fruits were the first part of the harvest offered to God, the sign that the rest was coming. Christ's Resurrection is the beginning of the resurrection of all.",
          "What will the risen body be like? Paul uses the image of a seed: what is sown perishable is raised imperishable, what is sown in weakness is raised in power (1 Corinthians 15:35–44). The risen Christ was truly himself, with the marks of his wounds, and yet no longer subject to death (see [era 10](/learn/salvation-history/jesus-christ-and-the-new-covenant#the-resurrection)). The Church teaches that we will rise with our own bodies, transformed, and that how this happens goes beyond our imagination and is known only by faith (CCC 997–1000). Paul ends with a cry of victory: “O death, where is thy victory? O death, where is thy sting?” (1 Corinthians 15:55, Douay-Rheims).",
          "Resurrection is not reincarnation. Christians believe that each person lives one earthly life and dies once (Hebrews 9:27), and that there is no return to other earthly lives after death (CCC 1013). Nor is it only the survival of the soul: the whole person, body and soul, is meant for life with God (CCC 990, 997). More: [the resurrection of the body](/topic/what-happens-when-we-die#the-resurrection-of-the-body) and [not a return to ordinary life](/topic/resurrection#not-a-return-to-ordinary-life).",
        ],
      },
      {
        id: "creation-set-free",
        title: "Creation set free",
        paragraphs: [
          "The Christian hope is not only for human beings. Isaiah had heard God promise: “For behold I create new heavens, and a new earth: and the former things shall not be in remembrance, and they shall not come upon the heart” (Isaiah 65:17, Douay-Rheims), with a picture of long life, peace and the wolf and the lamb feeding together. Paul writes that creation itself waits with eager longing to be set free from its bondage to decay: “For we know that every creature groaneth and travaileth in pain, even till now” (Romans 8:22, Douay-Rheims). And 2 Peter: “But we look for new heavens and a new earth according to his promises, in which justice dwelleth” (2 Peter 3:13, Douay-Rheims).",
          "The Church teaches that at the end of time the universe itself will be renewed and transformed, sharing in the glory of the risen Christ, though we know neither the moment nor the way (CCC 1042–1048). This hope does not make the present world unimportant. The Second Vatican Council taught that the expectation of a new earth should spur Christians on to care for this one, because the good fruits of human work and love will be found again, cleansed and transfigured, in the kingdom (Gaudium et Spes 39, quoted in CCC 1049–1050). More: [the end of the story](/topic/salvation-history#the-end-of-the-story).",
        ],
      },
      {
        id: "the-book-of-revelation",
        title: "The Book of Revelation",
        paragraphs: [
          "The last book of the Bible is the one most often misunderstood. Its title in Greek is Apokalypsis, an unveiling. It belongs to a kind of writing, known from Jewish books such as Daniel and 1 Enoch, in which a seer is shown heavenly realities in visions full of symbols: beasts, numbers, colors, cosmic battles, angels and thrones. Such writing was meant to give courage to God's people in hard times by showing them, behind the powers of this world, the throne of God and the victory of good (Jacqueline Hidalgo, below).",
          "The book names its author as John, who was on the island of Patmos: “I, John, your brother and your partner in tribulation and in the kingdom and patience in Christ Jesus, was in the island which is called Patmos, for the word of God and for the testimony of Jesus” (Revelation 1:9, Douay-Rheims). It opens with messages from the risen Christ to seven churches in the Roman province of Asia, in what is now western Turkey: Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia and Laodicea. He praises their faithfulness, warns them against complacency and compromise with the worship of the emperor and the gods of their cities, and promises the one who conquers a share in his victory (Revelation 2–3).",
          "Pope Benedict XVI said that John wrote to Christians facing persecution and inner tensions, to strengthen their faith, and that all his vivid imagery aims to give consolation (Benedict XVI, below). Revelation is a book of hope, not a coded timetable of the future. Read in its setting, it speaks to Christians of every age who suffer for their faith or are tempted to give their loyalty to the powers of this world instead of to God.",
        ],
        note: {
          title: "Who wrote Revelation, and when",
          paragraphs: [
            "The author calls himself John (Revelation 1:1, 4, 9; 22:8). Many early Christian writers identified him with John the apostle, the son of Zebedee; already in the third century, scholars debated whether he was the same John as the author of the Gospel and the letters, because the book's Greek and style are so different. Pope Benedict XVI noted this ancient debate and, for convenience, called the author “the Seer of Patmos” (Benedict XVI; James F. McGrath, below). The Church receives the book as inspired Scripture whatever the answer (Dei Verbum 11).",
            "St. Irenaeus, writing about AD 180, said that the vision was seen toward the end of the reign of the emperor Domitian, that is, in the 90s AD (Against Heresies 5.30.3); some scholars date it earlier, near the time of Nero. Whether John was exiled to Patmos is plausible but not certain (Ian Boxall, below). How far the seven messages reflect particular situations in each city, and how far they are symbolic, is also debated (David Frankfurter, below).",
          ],
        },
      },
      {
        id: "the-lamb-and-the-throne",
        title: "The Lamb and the throne",
        paragraphs: [
          "At the heart of Revelation is a vision of worship. John sees a door open in heaven and a throne, surrounded by a rainbow, elders and living creatures who sing day and night: holy, holy, holy (Revelation 4). In the hand of the one on the throne is a scroll sealed with seven seals, and no one can open it. Then John is told that the Lion of the tribe of Judah has conquered, and he looks and sees: “in the midst of the throne and of the four living creatures and in the midst of the ancients, a Lamb standing, as it were slain” (Revelation 5:6, Douay-Rheims). The conquering lion is a slain lamb: Christ wins his victory not by force but by giving his life, and he alone can open the meaning of history (Revelation 5:1–14).",
          "The rest of the book unfolds in cycles of visions: seals, trumpets and bowls; a woman clothed with the sun, whom the Church sees as both Mary and the people of God, threatened by a dragon (Revelation 12; see [the woman clothed with the sun](/topic/who-is-mary#the-woman-clothed-with-the-sun)); beasts from the sea and the land who demand worship; and the fall of a great city called Babylon. Through them all, John keeps returning to heaven, where a great multitude “of all nations and tribes and peoples and tongues, standing before the throne and in sight of the Lamb” (Revelation 7:9, Douay-Rheims), singing praise.",
          "The Church hears in this heavenly worship the liturgy in which it already shares at every Mass, joining the praise of the angels and saints (CCC 1137–1139). More: [heaven's worship](/topic/mass-in-scripture#heavens-worship). And it reads the battle with the dragon as a promise of Christ's victory over evil, not as an invitation to fear: [Christ's victory and our confidence](/topic/satan-and-demons#christs-victory-and-our-confidence).",
        ],
        note: {
          title: "Reading the symbols",
          paragraphs: [
            "Many of Revelation's symbols drew on the world of its first readers. Most scholars think the beast from the sea stands for the power of Rome demanding worship, that “Babylon”, the name of the empire that had destroyed Jerusalem centuries before, is a code name for Rome, as it also seems to be in 1 Peter 5:13, and that the number 666 most likely spells the name of the emperor Nero in Hebrew letters (David A. deSilva; Nicola Denzey Lewis, below). These are scholarly readings of the book's first setting, not certainties.",
            "Over the centuries many people have claimed to identify Revelation's beasts, numbers or “Antichrist” with figures of their own day, or to calculate the date of the end; all such predictions have failed (Lorenzo DiTommaso, below). St. Irenaeus already refused to pronounce on the name of the Antichrist (Against Heresies 5.30.3). The word antichrist appears in the New Testament only in the letters of John, which speak of “many antichrists”, those who deny Christ (1 John 2:18–22; 2 John 7), and it has been misused against Jews and others (Jamie Davies, below). The Catechism speaks of a final trial and of deception, without naming any person or date (CCC 675–677). This page does not identify any person, nation, institution or event of any time with the figures of Revelation.",
            "The thousand years of Revelation 20 have also been read in many ways. St. Augustine understood them as the present time of the Church, in which the saints already reign with Christ (City of God 20.7–9), and the Church has rejected the expectation of a triumphant kingdom of Christ within history before the end (CCC 676; Lynn R. Huber, below).",
          ],
        },
      },
      {
        id: "the-new-jerusalem",
        title: "The new Jerusalem",
        paragraphs: [
          "Revelation ends not with destruction but with a wedding and a city. John sees a new heaven and a new earth, and the holy city, the new Jerusalem, coming down out of heaven from God, prepared as a bride adorned for her husband. “And I heard a great voice from the throne, saying: Behold the tabernacle of God with men: and he will dwell with them. And they shall be his people: and God himself with them shall be their God” (Revelation 21:3, Douay-Rheims). The words gather up the promises of the covenant (Leviticus 26:11–12; Ezekiel 37:27) and the Tabernacle in which God dwelt among his people in the wilderness (see [the Tabernacle](/learn/salvation-history/sinai#the-tabernacle)).",
          "“And he that sat on the throne, said: Behold, I make all things new” (Revelation 21:5, Douay-Rheims). The city has twelve gates named for the twelve tribes of Israel and twelve foundations named for the twelve apostles (Revelation 21:12–14): Israel and the Church together, not one in place of the other. There is no temple in the city, for its temple is God and the Lamb; there is no need of sun or moon, for the glory of God is its light; its gates are never shut, and the nations walk by its light (Revelation 21:22–26).",
          "Through the city flows the river of the water of life, and on either side of it grows the tree of life, whose fruit is given every month: “and the leaves of the tree for the healing of the nations” (Revelation 22:2, Douay-Rheims). The tree that was lost in the garden at the beginning (Genesis 3:22–24) is given back. The Bible ends where it began, in a garden with God, but now a garden-city where all the nations are healed. More: [heaven](/topic/heaven#beyond-words).",
        ],
      },
      {
        id: "christ-will-come-again",
        title: "The second coming of Christ",
        paragraphs: [
          "In the Creed the Church professes that Christ “will come again in glory to judge the living and the dead.” The New Testament speaks of this coming in many ways: as the Son of Man coming on the clouds (Mark 13:26), as the master returning to his servants (Matthew 25:14–30), as a thief in the night (1 Thessalonians 5:2), as the bridegroom arriving at the wedding (Matthew 25:1–13). The Greek word often used, parousia, meant the arrival or visit of a king.",
          "Paul wrote to the Thessalonians, who were grieving for members of their community who had died, so that they would not mourn “even as others who have no hope” (1 Thessalonians 4:13; 1 Thessalonians 4:12 in the Douay-Rheims). The Lord himself will come, he says, the dead in Christ will rise, and “so shall we be always with the Lord” (1 Thessalonians 4:17; 1 Thessalonians 4:16 in the Douay-Rheims). Paul's words are given to comfort the grieving, not to supply a map of events. Pope Benedict XVI noted that this was probably Paul's first letter, and that its message is one of hope and of freedom from fear (Benedict XVI, below).",
          "Jesus refused to give the day or the hour: no one knows it, not the angels, nor the Son, but only the Father (Mark 13:32). The Church teaches that Christ's coming could happen at any moment, and that no one can know when (CCC 673). Its response is not calculation but readiness: to watch, to pray, to love, and to live each day as a gift. The Bible's last prayer is the Church's prayer still: “Surely, I come quickly: Amen. Come, Lord Jesus” (Revelation 22:20, Douay-Rheims). More: [he will come again](/topic/ascension#he-will-come-again) and [two comings](/topic/advent#two-comings).",
        ],
      },
      {
        id: "death-and-judgment",
        title: "Death and judgment",
        paragraphs: [
          "Every human life passes through death. The Church teaches that death entered the world through sin, and that Christ, by his own death and Resurrection, has transformed it: for those who die in him it is a sharing in his death so that they may share his life (CCC 1006–1010). Paul could write: “For to me, to live is Christ: and to die is gain” (Philippians 1:21, Douay-Rheims). The Church prays at funerals that for the faithful life is changed, not ended (CCC 1012).",
          "Scripture speaks of judgment in two ways. Each person, at death, meets Christ and receives the reward of his or her life, in what the Church calls the particular judgment (CCC 1021–1022). At the end of time, when Christ returns, all the dead will rise and the Last Judgment will reveal the truth of every life and of all history (CCC 1038–1040). Jesus' own picture of that judgment is about love: what was done or not done for the hungry, the stranger, the sick and the prisoner was done or not done for him (Matthew 25:31–46). St. John of the Cross said that at the evening of life we shall be judged on love (quoted in CCC 1022).",
          "Judgment in Scripture is good news before it is a threat: it means that the injustices of history will not have the last word, that the truth will come to light and that God's love is stronger than death (CCC 1040). Pope Benedict XVI wrote that the question of justice is the strongest argument for eternal life, and that grace allows us all to hope and to go trustfully to meet the Judge who is also our advocate (Spe Salvi 43, 47). The judgment belongs to Christ alone; the Church never pronounces that any particular person has been lost, and it entrusts the judgment of persons to the justice and mercy of God (CCC 1861). More: [the particular judgment](/topic/what-happens-when-we-die#the-particular-judgment).",
        ],
      },
      {
        id: "heaven-purification-and-hell",
        title: "Heaven, purification and the warning of hell",
        paragraphs: [
          "Heaven is the fulfillment for which human beings were made: perfect life and communion with the Father, the Son and the Holy Spirit, with the Virgin Mary, the angels and all the saints (CCC 1023–1024). Because it goes beyond all description, Scripture can only point to it through images such as a feast, a home and a city of light (CCC 1027). Its heart is seeing God: “Dearly beloved, we are now the sons of God: and it hath not yet appeared what we shall be. We know that when he shall appear we shall be like to him: because we shall see him as he is” (1 John 3:2, Douay-Rheims). More: [seeing God](/topic/heaven#seeing-god).",
          "The Church teaches that those who die in God's grace and friendship but still imperfectly purified are assured of their salvation, and undergo a purification after death so as to enter the joy of heaven; it calls this purgatory (CCC 1030–1031). It is entirely different from the punishment of the lost. The tradition speaks of a cleansing fire; Pope Benedict XVI noted the view of some theologians that this fire is Christ himself, whose loving gaze burns away what is false and sets us free (Spe Salvi 47). The Church prays for the dead, a practice already found in 2 Maccabees 12 (see [era 9](/learn/salvation-history/the-second-temple-world#the-martyrs-and-the-hope-of-resurrection)). More: [doctrine and imagery](/topic/purgatory#doctrine-and-imagery).",
          "The Church also teaches, following the warnings of Jesus, that hell exists and is eternal: the state of definitive self-exclusion from communion with God of those who freely refuse his love to the end (CCC 1033–1035). God predestines no one to hell (CCC 1037). The Church's teaching on hell is a call to take our freedom seriously and to turn to God, not a pronouncement about any person (CCC 1036), and the Church prays that no one will be lost, since God wills all to be saved and nothing is impossible for him (CCC 1058). More: [not God's wish](/topic/hell#not-gods-wish).",
        ],
        note: {
          title: "Teaching, images and speculation",
          paragraphs: [
            "What the Church teaches: the resurrection of the body, the return of Christ in glory, the particular and the Last Judgment, heaven, the final purification of the elect, and the existence and eternity of hell (CCC 988–1060). These belong to the faith of the Church.",
            "What is image: much of Scripture's language about the last things is symbolic, the fire, the gates of pearl, the streets of gold, the trumpet, the clouds. The Church warns that heaven is beyond what words can describe (CCC 1027), and teaches that the chief pain of hell is separation from God (CCC 1035); the images point to realities they cannot fully picture.",
            "What is not known: the day and hour of Christ's coming (CCC 673), how the universe will be transformed (CCC 1048), how the dead will rise (CCC 1000), and the final state of any particular person (CCC 1861). Detailed timetables, maps of the end, and claims about who is in hell are speculation, and the Church does not teach them.",
          ],
        },
      },
      {
        id: "hope-without-fear",
        title: "Hope without fear",
        paragraphs: [
          "The last things are meant to give hope. Paul's great words in Romans are written for anyone afraid: “For I am sure that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, nor might, nor height, nor depth, nor any other creature, shall be able to separate us from the love of God which is in Christ Jesus our Lord” (Romans 8:38–39, Douay-Rheims). The Church describes Christian hope as a confident trust in God, between two opposites: despair, which gives up on God's mercy, and presumption, which takes it for granted (CCC 2091–2092). More: [hope, presumption and despair](/topic/how-are-we-saved#hope-presumption-and-despair) and [confidence without presumption](/topic/how-are-we-saved#confidence-without-presumption).",
          "Some people find that thinking about death, judgment, hell or the end of the world brings fear, anxiety or constant worry about sin. That is not a sign of weak faith or of being far from God. Jesus himself was distressed as he faced death (Mark 14:33–34). Worry about sin that will not go away, sometimes called scrupulosity, and anxiety that does not lift, are real burdens that a confessor, a doctor or a counselor can help with; prayer and care work together. More: [when anxiety does not lift](/topic/trusting-god-when-anxious#when-anxiety-does-not-lift), [loved before you did anything](/topic/does-god-still-love-me#loved-before-you-did-anything) and [being afraid of dying](/topic/what-happens-when-we-die#if-you-are-afraid-of-dying).",
          "Grief for those who have died is not a failure of hope either. Christians grieve, but not as people without hope, and the Church prays for the dead and commends them to God's mercy (CCC 1032, 1055). More: [Christian hope at a funeral](/topic/catholic-funerals-and-grief#christian-hope).",
        ],
      },
      {
        id: "the-whole-story",
        title: "The whole story, in twelve eras",
        paragraphs: [
          "Seen from its end, the whole story of Scripture comes into view. Some of the connections below are made by the New Testament itself; others are later Christian readings, typology, that see earlier events as foreshadowing later ones. Both are noted, and neither takes away the meaning each event had in its own time, or the meaning these stories still have in Jewish life today.",
          "Made explicitly in the New Testament: the new creation answers the first creation (Revelation 21:1–5; compare Genesis 1 and Isaiah 65:17) and the tree of life is given back (Revelation 22:2; Genesis 2–3; see [era 1](/learn/salvation-history/in-the-beginning#the-fall)); Christ is set beside Adam (Romans 5:12–21; 1 Corinthians 15:22, 45); the Flood is read as a figure of Baptism (1 Peter 3:20–21; see [Noah](/learn/salvation-history/in-the-beginning#noah)); those who believe are children of Abraham (Galatians 3:6–9; see [era 2](/learn/salvation-history/abraham-and-the-patriarchs#the-covenant)); Christ is called our Passover (1 Corinthians 5:7; see [era 3](/learn/salvation-history/passover-and-the-exodus#the-passover)); the new covenant promised by Jeremiah is quoted in Hebrews (Hebrews 8:8–12; see [era 8](/learn/salvation-history/exile-and-restoration#a-new-covenant)); Jesus is called the son of David (Romans 1:3; see [era 6](/learn/salvation-history/david-and-the-kingdom#the-promise-to-david)); the Spirit promised by Joel is poured out (Acts 2:16–21; see [era 11](/learn/salvation-history/pentecost-and-the-apostolic-church#peters-preaching)); and God's dwelling with his people, first in the Tabernacle, is fulfilled in the new Jerusalem (Revelation 21:3; see [era 4](/learn/salvation-history/sinai#the-tabernacle)).",
          "Made by later Christian reading: the land promised to Israel read as a sign of the heavenly homeland (compare Hebrews 11:13–16; see [era 5](/learn/salvation-history/the-promised-land-and-the-judges#the-land-in-the-light-of-christ)); Elisha's care for the poor and Elijah's ascent heard as echoes of Jesus' ministry and Ascension (see [era 7](/learn/salvation-history/the-divided-kingdom-and-the-prophets#the-prophets-in-the-light-of-christ)); the Maccabean martyrs seen as forerunners of the Christian martyrs (see [era 9](/learn/salvation-history/the-second-temple-world#the-second-temple-world-in-the-light-of-christ)); and the division of this whole story into twelve eras, which is a way of teaching, not something Scripture itself sets out.",
          "Through all of it runs the covenant: with Noah, with Abraham, at Sinai, with David, the new covenant promised by the prophets and given in Christ's blood (see [the Last Supper](/learn/salvation-history/jesus-christ-and-the-new-covenant#the-last-supper)), and fulfilled at the end when God dwells with his people. The Church teaches that the covenant with Israel has never been revoked (CCC 121), and that the Church has its roots in Israel's story (Nostra Aetate 4). This is not a story of one people taking the place of another, but of God's faithfulness widening to embrace all the nations. More: [how the Testaments fit together](/topic/salvation-history#how-the-testaments-fit-together) and the [covenant thread on the overview](/learn/salvation-history).",
        ],
      },
      {
        id: "where-to-go-from-here",
        title: "Where to go from here",
        paragraphs: [
          "This course has told the story of salvation from creation to the end of time in twelve eras. It is an introduction, not a final word: each era opens onto Scripture itself, and onto the Church's teaching, prayer and worship. Nothing more is required to have read it well. Those who want to continue can do so at their own pace, in any order.",
          "To read Scripture with the Church through the year, the [Liturgical Bible Study](/bible-study) follows the readings of Sunday Mass. To learn the basics of the Catholic faith in order, [Catholic Foundations](/learn/foundations) begins with who God is and who Jesus is. To explore who Jesus is, see [Who is Jesus?](/topic/who-is-jesus); to understand the Church he founded, [What is the Church?](/topic/what-is-the-church); to understand the Mass, where the Church remembers this whole story, [What happens at Mass?](/topic/what-happens-at-mass). To pray, the [prayer pages](/prayer) gather the Church's prayers, including the psalms. For deeper study, [Advanced Catholic Studies](/learn/studies) offers longer courses.",
          "Anyone thinking about becoming Catholic, or returning to the Church, will find a guide in [Journey to Catholicism & OCIA](/start), including [what OCIA is](/start#ocia). There is no pressure and no timetable: the story told here is God's invitation, and every person is free to respond in his or her own way and time.",
        ],
      },
    ],
    people: [
      { name: "John of Patmos", section: "the-book-of-revelation", line: "The seer who wrote the Book of Revelation; tradition has identified him with the apostle John." },
      { name: "The seven churches of Asia", section: "the-book-of-revelation", line: "Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia and Laodicea." },
      { name: "The Lamb", section: "the-lamb-and-the-throne", line: "Revelation's image of the crucified and risen Christ." },
      { name: "The woman clothed with the sun", section: "the-lamb-and-the-throne", line: "Revelation 12's figure, read by the Church as Mary and the people of God." },
      { name: "The mother and her seven sons", section: "israels-hope-of-resurrection", line: "Martyrs of 2 Maccabees 7 who die trusting in the resurrection." },
      { name: "Daniel", section: "israels-hope-of-resurrection", line: "Book that speaks plainly of the resurrection of the dead (Daniel 12:2)." },
      { name: "Paul", section: "the-first-fruits", line: "Apostle who writes of Christ as the first fruits of the resurrection." },
    ],
    readings: [
      { passage: "Genesis 1:26–31", url: bible("genesis/1"), why: "God's purpose at the beginning: the very good creation." },
      { passage: "Isaiah 65:17–25", url: bible("isaiah/65"), why: "The prophet's promise of new heavens and a new earth." },
      { passage: "Daniel 12:1–3", url: bible("daniel/12"), why: "The hope of resurrection in Daniel." },
      { passage: "2 Maccabees 7:1–42", url: bible("2maccabees/7"), why: "The mother and her seven sons, who trust in the resurrection (see the content note)." },
      { passage: "John 11:17–27", url: bible("john/11"), why: "New Testament reading: “I am the resurrection and the life.”" },
      { passage: "John 5:24–29", url: bible("john/5"), why: "New Testament reading: the hour when the dead will hear the voice of the Son." },
      { passage: "Matthew 25:31–46", url: bible("matthew/25"), why: "New Testament reading: the judgment of the nations, a judgment on love." },
      { passage: "Romans 8:18–39", url: bible("romans/8"), why: "New Testament reading: creation set free, and nothing can separate us from God's love." },
      { passage: "1 Corinthians 15:12–58", url: bible("1corinthians/15"), why: "New Testament reading: Christ the first fruits and the risen body." },
      { passage: "1 Thessalonians 4:13–18", url: bible("1thessalonians/4"), why: "New Testament reading: hope for those who have died." },
      { passage: "2 Peter 3:8–13", url: bible("2peter/3"), why: "New Testament reading: the Lord's patience and the new heavens and new earth." },
      { passage: "Revelation 1:9–20", url: bible("revelation/1"), why: "New Testament reading: John on Patmos and the vision of the risen Christ." },
      { passage: "Revelation 4:1–5:14", url: bible("revelation/4"), why: "New Testament reading: the throne and the Lamb." },
      { passage: "Revelation 7:9–17", url: bible("revelation/7"), why: "New Testament reading: the great multitude from every nation." },
      { passage: "Revelation 21:1–22:5", url: bible("revelation/21"), why: "New Testament reading: the new Jerusalem and the tree of life." },
      { passage: "Revelation 22:16–21", url: bible("revelation/22"), why: "New Testament reading: “Come, Lord Jesus.”" },
    ],
    leads: {
      nt: [
        "The Lord's coming in the Gospels (Mark 13; Matthew 24–25) and in Paul (1 Thessalonians 4–5; 1 Corinthians 15).",
        "The Book of Revelation, read as a book of hope for persecuted churches.",
        "Hebrews on the cloud of witnesses and the heavenly Jerusalem (Hebrews 12:1, 22–24).",
      ],
      tradition: [
        "The last things: death, judgment, heaven, purgatory and hell, and the resurrection of the body (CCC 988–1060).",
        "Christ's coming in glory and the time of the Church (CCC 668–682).",
        "The heavenly liturgy joined at every Mass (CCC 1137–1139).",
        "Advent, which looks to Christ's second coming as well as to Christmas, and the prayers for the dead, especially in November.",
        "Pope Benedict XVI's encyclical on Christian hope, Spe Salvi.",
      ],
      jewish: [
        "The resurrection of the dead, one of Maimonides' thirteen principles of faith, and the daily blessing of God “who gives life to the dead” in the Amidah.",
        "Jewish hope for the days of the Messiah and the world to come, still held by Jews today.",
        "Daniel 12 and 2 Maccabees 7, the Jewish roots of the hope of resurrection.",
      ],
    },
    deeper: {
      topics: [
        { href: "/topic/what-happens-when-we-die#christian-hope", label: "Death and Christian hope" },
        { href: "/topic/resurrection#israels-hope-of-resurrection", label: "The hope of resurrection" },
        { href: "/topic/heaven#seeing-god", label: "Heaven" },
        { href: "/topic/purgatory#what-the-church-teaches", label: "Purgatory" },
        { href: "/topic/hell#self-exclusion", label: "Hell" },
        { href: "/topic/ascension#he-will-come-again", label: "He will come again" },
        { href: "/topic/mass-in-scripture#heavens-worship", label: "Heaven's worship and the Mass" },
        { href: "/topic/who-is-mary#the-woman-clothed-with-the-sun", label: "The woman clothed with the sun" },
        { href: "/topic/problem-of-evil#the-hope-of-resurrection", label: "Suffering and the hope of resurrection" },
        { href: "/topic/how-are-we-saved#eternal-life", label: "Eternal life" },
        { href: "/topic/trusting-god-when-anxious#not-a-failure-of-faith", label: "Anxiety is not a failure of faith" },
        { href: "/topic/salvation-history#the-end-of-the-story", label: "The end of the story" },
      ],
      lessons: ["death-judgment-and-heaven", "purgatory-hell-and-hope", "resurrection-and-new-creation", "typology", "christian-and-jewish-readings"],
      resources: ["bibleodyssey-hidalgo-apocalypse", "bibleodyssey-boxall-patmos", "bibleodyssey-frankfurter-seven-cities", "bibleodyssey-desilva-beast", "bibleodyssey-denzey-lewis-rome", "bibleodyssey-ditommaso-apocalyptic", "bibleodyssey-davies-antichrist", "bibleodyssey-huber-millennium", "bibleodyssey-mcgrath-which-john", "bibleodyssey-hultin-2-peter", "b16-audience-john-seer", "b16-audience-paul-eschatology", "st-b16-resurrection-paul", "irenaeus-against-heresies-5-30", "augustine-city-of-god-20", "augustine-city-of-god-22", "spe-salvi", "chabad-thirteen-principles", "mjl-amidah", "lumen-gentium", "dei-verbum", "nostra-aetate", "book-lambs-supper"],
    },
  },
];

/** The covenant thread on the overview. `section` links into a published era; stops in future eras are text only. */
export const covenantThread: { title: string; passage: string; text: string; era: number; section?: string }[] = [
  { title: "Noah", passage: "Genesis 9:8–17", era: 1, section: "noah", text: "God's first covenant, with Noah, his descendants and every living creature: never again a flood to destroy all life. Its sign is the rainbow." },
  { title: "Abraham", passage: "Genesis 15; 17", era: 2, section: "the-covenant", text: "God binds himself to Abraham: a land, descendants, and blessing for all nations. Its sign is circumcision." },
  { title: "Sinai", passage: "Exodus 19–24", era: 4, section: "the-covenant-sealed", text: "Israel becomes God's own people and receives the Law, sealed with “the blood of the covenant” (Exodus 24:8, Douay-Rheims)." },
  { title: "David", passage: "2 Samuel 7; Psalm 89", era: 6, section: "the-promise-to-david", text: "God promises David a lasting royal house. 2 Samuel 7 does not use the word “covenant”; Psalm 89 and 2 Samuel 23:5 do." },
  { title: "A new covenant promised", passage: "Jeremiah 31:31–34", era: 8, section: "a-new-covenant", text: "Through the prophets God promises a new covenant, written on the heart." },
  { title: "The New Covenant in Christ", passage: "Luke 22:20; 1 Corinthians 11:25", era: 10, section: "the-last-supper", text: "At the Last Supper Jesus calls the cup the new covenant in his blood." },
  { title: "God with his people for ever", passage: "Revelation 21:1–4", era: 12, section: "the-new-jerusalem", text: "In John's vision of the end, “Behold the tabernacle of God with men: and he will dwell with them. And they shall be his people” (Revelation 21:3, Douay-Rheims). The verse does not use the word “covenant”, but it echoes the covenant promise of Leviticus 26:12 and Ezekiel 37:27, and Christians read it as the fulfillment of all the covenants. The city bears the names of the twelve tribes of Israel and of the twelve apostles (Revelation 21:12–14), and God's covenant with Israel has never been revoked (Romans 11:29; CCC 121)." },
];

export const covenantNote =
  "These are the covenants Scripture itself names. Some Christian writers also speak of a covenant with creation or with Adam, and some count the covenants in numbered schemes. Genesis 1–3 does not use the word “covenant”, and Hosea 6:7, sometimes cited, is uncertain: some translations read “like Adam”, while the King James Version reads “like men”. Such schemes are theological frameworks, helpful in their place, not Church doctrine.";

/** Two more threads on the overview (NE4A A7), each following one promise through the eras. Every stop links a published
 * section that tells its passage; each thread's note says what is explicit in Scripture and what is Christian reading. */
export type ThreadStop = { title: string; passage: string; text: string; era: number; section: string };
export const threads: { id: string; title: string; intro: string; stops: ThreadStop[]; note: string }[] = [
  {
    id: "presence",
    title: "The thread of God's presence",
    intro: "From the tent in the wilderness to the city at the end, Scripture tells of a God who chooses to live among his people.",
    stops: [
      { title: "The Tabernacle", passage: "Exodus 25:8; 40:34–35", era: 4, section: "the-tabernacle", text: "God tells Moses, “they shall make me a sanctuary, and I will dwell in the midst of them” (Exodus 25:8, Douay-Rheims). When the tent is finished, a cloud covers it and the glory of the LORD fills it (Exodus 40:34–35)." },
      { title: "The Temple", passage: "1 Kings 8:10–11, 27", era: 6, section: "the-temple", text: "When Solomon's Temple is dedicated, the cloud fills the house, “for the glory of the Lord had filled the house of the Lord” (1 Kings 8:11; 3 Kings 8:11 in the Douay-Rheims). Solomon knows that heaven itself cannot contain God, still less a house (1 Kings 8:27)." },
      { title: "The glory among the exiles", passage: "Ezekiel 1; 8–11; 43:1–5", era: 8, section: "ezekiel", text: "In Babylon, far from Jerusalem, Ezekiel sees the glory of the LORD. He sees it leave the Temple before the city falls, and return to a renewed Temple in his last vision." },
      { title: "The Word made flesh", passage: "John 1:14", era: 10, section: "israels-story-fulfilled-in-christ", text: "“And the Word was made flesh and dwelt among us” (John 1:14, Douay-Rheims). The Greek verb for “dwelt” is related to the word for a tent, and many readers hear the Tabernacle in it; John does not draw the link in so many words." },
      { title: "The Spirit poured out", passage: "Acts 2:1–4; 1 Corinthians 3:16", era: 11, section: "pentecost", text: "At Pentecost the Spirit comes upon the disciples (Acts 2:1–4). Paul later asks a Christian community, “Know you not that you are the temple of God and that the Spirit of God dwelleth in you?” (1 Corinthians 3:16, Douay-Rheims). Reading the two passages together is a Christian synthesis; each speaks in its own setting." },
      { title: "The new Jerusalem", passage: "Revelation 21:3, 22", era: 12, section: "the-new-jerusalem", text: "“Behold the tabernacle of God with men: and he will dwell with them” (Revelation 21:3, Douay-Rheims). In the new Jerusalem there is no temple, for God and the Lamb are its temple (Revelation 21:22)." },
    ],
    note: "The Tabernacle, the Temple, Ezekiel and Revelation speak explicitly of God dwelling with his people or of his glory. Christians read the whole line as leading to Christ and to the new creation; that is a reading of Scripture as a whole, not a claim each passage makes. It does not mean that God left Israel: “the gifts and the calling of God are without repentance” (Romans 11:29, Douay-Rheims), and the Old Covenant has never been revoked (CCC 121).",
  },
  {
    id: "king-and-messiah",
    title: "The thread of the King and the Messiah",
    intro: "God promises David a lasting throne. The prophets carry the hope forward, and the New Testament proclaims Jesus as the Son of David.",
    stops: [
      { title: "The promise to David", passage: "2 Samuel 7:12–16", era: 6, section: "the-promise-to-david", text: "God promises David a son whose kingdom will last: “thy throne shall be firm for ever” (2 Samuel 7:16; 2 Kings 7:16 in the Douay-Rheims)." },
      { title: "A child on David's throne", passage: "Isaiah 9:6–7; 11:1", era: 7, section: "immanuel", text: "Isaiah promises a child whose peace will have no end, “upon the throne of David” (Isaiah 9:7, Douay-Rheims), and a shoot from the roots of Jesse, David's father (Isaiah 11:1)." },
      { title: "Hopes for a Messiah", passage: "Luke 2:25", era: 9, section: "hopes-for-a-messiah", text: "By the time of Jesus, Jewish hopes took many forms: a king of David's line, a priestly Messiah, a prophet like Moses, or simply the reign of God. Some looked for no Messiah at all. Simeon is remembered as one who waited “for the consolation of Israel” (Luke 2:25, Douay-Rheims)." },
      { title: "The throne of his father David", passage: "Luke 1:32–33", era: 10, section: "the-annunciation", text: "Gabriel tells Mary that God will give her son “the throne of David his father” (Luke 1:32, Douay-Rheims), and that of his kingdom there will be no end (Luke 1:33)." },
      { title: "“The King of the Jews”", passage: "Matthew 27:37; John 19:19", era: 10, section: "the-crucifixion", text: "Over the cross the charge is written: “THIS IS JESUS THE KING OF THE JEWS” (Matthew 27:37, Douay-Rheims). Christians read the mocking title as true in a way its authors did not intend." },
      { title: "Lord and Christ", passage: "Acts 2:29–36", era: 11, section: "peters-preaching", text: "At Pentecost Peter recalls God's oath to David and proclaims that God has made Jesus “both Lord and Christ” (Acts 2:36, Douay-Rheims)." },
      { title: "The Lion of Judah, the Root of David", passage: "Revelation 5:5–6", era: 12, section: "the-lamb-and-the-throne", text: "In John's vision the one who can open the scroll is “the lion of the tribe of Juda, the root of David” (Revelation 5:5, Douay-Rheims); when John looks, he sees a Lamb that had been slain." },
    ],
    note: "Christians confess Jesus as the Messiah of David's line, as the New Testament stops say explicitly. Jewish hopes for the Messiah have their own history and their own integrity, and Jews and Christians both still look to the future, though in different ways (CCC 840). Nothing in this thread says that Jewish hope was mistaken.",
  },
];

/** Prose without its inline link markup ([text](/path) becomes text), for search and descriptions. */
export const plainText = (text: string) => text.replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, "$1");

export const publishedEras = eras.filter((e): e is PublishedEra => e.status === "published");
export const findEra = (slug: string) => publishedEras.find((e) => e.slug === slug);
/** The previous and next published eras, and the next era in the story when it is not yet written (never linked). */
export function eraNeighbors(era: PublishedEra) {
  const i = eras.findIndex((e) => e.slug === era.slug);
  const prev = eras.slice(0, i).reverse().find((e): e is PublishedEra => e.status === "published");
  const following = eras[i + 1];
  return { prev, next: following?.status === "published" ? following : undefined, upcoming: following?.status === "future" ? following : undefined };
}

/** Topic pages that offer a link to the journey (approved A1 entry point: the existing salvation-history topic). */
export const salvationHistoryTopics = ["salvation-history"];

/** Extra search terms per era (NE4A A7): book names, places and periods the era tells, indexed at keyword weight so
 * that doctrinal questions still open their topics first. Kept apart from the approved era data. Era 12's terms let an
 * anxious searcher find its careful treatment of the antichrist, the thousand years and 666; "rapture" is left out. */
export const eraSearchTerms: Record<number, string> = {
  1: "Genesis; Garden of Eden; the Flood; Noah; Noah's ark; Cain and Abel",
  2: "Genesis; Abrahamic covenant; covenant with Abraham",
  3: "Exodus; Moses; Pharaoh; ten plagues",
  4: "Exodus; Leviticus; Numbers; Deuteronomy; Shema; Law of Moses; Torah; Aaron",
  5: "Joshua; Judges; Ruth; conquest of Canaan; Jericho",
  6: "1 Samuel; 2 Samuel; Psalms; Psalter; monarchy; Proverbs; Ecclesiastes; Song of Songs; Davidic covenant; covenant with David",
  7: "1 Kings; 2 Kings; Isaiah; northern kingdom; Assyria",
  8: "Jeremiah; Ezekiel; Daniel; Babylon; Babylonian captivity; Persian period; new covenant promised",
  9: "Hellenistic period; intertestamental period; between the Testaments; Septuagint; Roman rule; Judaism in the time of Jesus; Maccabees; Maccabean revolt; Dead Sea Scrolls; Qumran",
  10: "life of Jesus; Gospels; Passion; Holy Week; ministry of Jesus",
  11: "Acts; Book of Acts; Acts of the Apostles; Paul; Saint Paul; apostle Paul; conversion of Paul; missionary journeys; Antioch; Gentiles; circumcision; letters of Paul; epistles",
  12: "Revelation; Apocalypse; end of the world; last things; seven churches; new Jerusalem; new creation; resurrection of the dead; heaven; purgatory; antichrist; millennium; thousand years; 666",
};

/** Topic pages that link to the era section where their subject is told (NE4A A7). A topic is listed only if an era
 * section narrates its subject; pastoral and crisis-adjacent topics, and the last things, are deliberately left out. */
export const storyTopics: Record<string, { era: number; section: string }> = {
  "original-sin": { era: 1, section: "the-fall" },
  "mass-in-scripture": { era: 3, section: "the-passover" },
  "ten-commandments": { era: 4, section: "the-ten-commandments" },
  "what-is-the-bible": { era: 9, section: "the-scriptures-in-greek" },
  ascension: { era: 10, section: "the-ascension" },
  pentecost: { era: 11, section: "pentecost" },
  "peter-the-rock": { era: 11, section: "peter-among-the-apostles" },
  "stephen-first-martyr": { era: 11, section: "the-seven-and-stephen" },
  "early-church": { era: 11, section: "the-first-community" },
};
