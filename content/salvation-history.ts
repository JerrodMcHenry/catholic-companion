// Salvation History (NE4A): the story of the Bible in twelve eras. Plan and decisions: docs/ne4a-salvation-history-plan.md;
// sources and verification for each batch: docs/evidence/ne4a-batch-a1.md (A1: the overview and eras 1–2) and
// docs/evidence/ne4a-batch-a2.md (A2: eras 3–4).
//
// Rules (approved plan §6–7): topics stay the single home of each doctrine's explanation; an era tells the story and
// links the topic section (an anchor) instead of repeating it. Dates only where they can be given; none for Genesis 1–11.
// From Exodus on, dates appear only in the boxed notes that weigh historical evidence (A2).
// What Scripture narrates, what the Church teaches, what history can show and what scholars debate are kept apart in the
// prose, with an explicit note only where it helps. Scripture is linked (bible()), never reproduced; short quotations
// only from the King James Version, named, or as quoted by Church documents. Everything here is Draft until qualified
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

/** An era not yet written: shown on the overview as future content, never linked and never given a page. */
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
          "Genesis 2 tells the story again in a different style. Here God forms the man from the dust of the ground and breathes life into him (Genesis 2:7). The Hebrew word adam means a human being, and it sounds like adamah, the ground. God plants a garden, brings the animals to the man to be named, and makes the woman from his side. The man greets her with joy: “This is now bone of my bones, and flesh of my flesh” (Genesis 2:23, King James Version), and the chapter closes with the union of man and wife (Genesis 2:24). The Catechism notes that these opening texts “may have had diverse sources” (CCC 289), and that the dust and the breath are symbolic language for a truth: the whole human person, body and soul, is willed by God (CCC 362). On marriage in this chapter, see [From creation](/topic/marriage-sacrament#from-creation).",
        ],
      },
      {
        id: "adam-and-eve",
        title: "Adam and Eve, and friendship with God",
        paragraphs: [
          "The first man and woman live in the garden in harmony with God, with each other and with the world around them. The Church calls this an original “state of holiness and justice”, a sharing in God's own life (CCC 375–376), and describes God's invitation to them as one “to intimate communion with himself” (CCC 54). The man later names his wife Eve, “because she was the mother of all living” (Genesis 3:20, King James Version).",
          "Friendship has to be free. God gives the couple everything in the garden except the fruit of one tree, “the tree of the knowledge of good and evil” (Genesis 2:16–17). The Catechism explains that this tree “symbolically evokes the insurmountable limits” a creature must freely accept: human beings live God's friendship only by trusting him as creatures, not by making themselves gods (CCC 396). See [The beginning](/topic/original-sin#the-beginning).",
        ],
      },
      {
        id: "the-fall",
        title: "The Fall",
        paragraphs: [
          "In Genesis 3 a serpent asks the woman a question that plants a doubt: did God really say that? The fruit looks good, and it promises to make them like God. The woman eats and gives some to her husband, and he eats. Their eyes are opened, and what they see is their own nakedness. They hide. God comes walking in the garden and calls, “Where art thou?” (Genesis 3:9, King James Version). The man blames the woman, and the woman blames the serpent. Every relationship is now strained: with God, between the man and the woman, and with the earth itself (CCC 400).",
          "Even so, God does not abandon them. He makes them garments of skin (Genesis 3:21). Speaking to the serpent, he declares that the serpent and the woman will be enemies, and so will the serpent's offspring and hers (Genesis 3:15). In its own setting this is part of the judgment on the serpent. Christian tradition has heard more in it: the Church calls it the Protoevangelium, the “first gospel”, the first announcement of a Redeemer's victory over evil (CCC 410–411).",
          "The Church teaches that the account “uses figurative language, but affirms a primeval event, a deed that took place at the beginning of the history of man” (CCC 390). The words “original sin” are not in Genesis. The Catechism explains that the full meaning of this story is revealed only in the light of Christ's death and Resurrection, above all through St. Paul (CCC 388; Romans 5:12–21). What the Church teaches about original sin, and what it does not (it is not a personal guilt that anyone carries for Adam's act), is set out in [What Genesis teaches](/topic/original-sin#what-genesis-teaches), [Not personal guilt](/topic/original-sin#not-personal-guilt) and [Effects of the fall](/topic/original-sin#effects-of-the-fall).",
        ],
      },
      {
        id: "cain-and-abel",
        title: "Cain and Abel: sin spreads",
        paragraphs: [
          "Outside the garden, the first family grows, and so does wrongdoing. Cain, a farmer, and Abel, a shepherd, both bring offerings to God. When God looks with favor on Abel's, Cain is furious. God warns him that sin is crouching at the door, but that he can master it (Genesis 4:7). Cain kills his brother anyway. When God asks where Abel is, Cain answers, “I know not: Am I my brother's keeper?” (Genesis 4:9, King James Version). Abel's blood cries out from the ground, and Cain is driven away. Yet God puts a mark on Cain so that no one will kill him (Genesis 4:15). Even the first murderer remains under God's protection.",
          "Scholars have noticed how often the word “brother” recurs in the story. It teaches that human life is sacred, and that there is a moral law binding human beings before any written law was given. The Catechism reads it as showing anger and envy at work from the beginning of human history (CCC 2259). After Cain, the genealogies of Genesis 4–5 follow the generations. Among them Enoch “walked with God” (Genesis 5:24), and in the days of Seth's son people began to call on the name of the Lord (Genesis 4:26). The long lifespans in these lists belong to their literary form; they are not given here as a chronology.",
        ],
      },
      {
        id: "noah",
        title: "Noah, the Flood and the first covenant",
        paragraphs: [
          "As humanity spreads, the earth becomes “corrupt before God, and the earth was filled with violence” (Genesis 6:11, King James Version). The Hebrew word for violence there, hamas, covers bloodshed and every kind of injustice. Genesis says that God regretted making humankind and was grieved to his heart (Genesis 6:6). Noah alone is righteous, and like Enoch he walks with God. God tells him to build an ark for his family and for pairs of every kind of animal. The waters rise and cover the earth, and then they recede. A dove returns with an olive leaf, and Noah's family steps out onto dry ground.",
          "Noah's first act is to build an altar and offer sacrifice. God then makes a promise: never again will he destroy every living thing by a flood (Genesis 8:20–22). He makes a covenant, the first time the Bible uses the word, with Noah, with his descendants and with every living creature. Its sign is the rainbow: “I do set my bow in the cloud, and it shall be for a token of a covenant between me and the earth” (Genesis 9:13, King James Version). Because human beings are made in God's image, shedding human blood is forbidden (Genesis 9:6). The Catechism teaches that this covenant with Noah, God's covenant with all the nations, remains in force until the Gospel is proclaimed to all (CCC 56, 58).",
          "Older flood stories exist in Mesopotamia, in the Epic of Atrahasis and in the eleventh tablet of the Epic of Gilgamesh. In Atrahasis, the gods send the flood because human beings make so much noise that the gods cannot sleep. Genesis tells the story differently. God acts because the world is full of violence, and he saves Noah because he is righteous. Whether the story remembers a particular ancient flood cannot be settled. Its teaching about God's justice and mercy does not depend on any one reconstruction.",
          "After the Flood comes a short and troubling episode (Genesis 9:20–27). Noah becomes drunk, his son Ham sees his nakedness, and Noah curses Ham's son Canaan. Centuries later, slaveholders twisted this passage into a so-called “curse of Ham” to justify enslaving Africans. As the biblical scholar Mark Biddle points out, the text curses Canaan, not Ham, and says nothing about race or skin color. The Church teaches that every discrimination on grounds of race is “incompatible with God's design” (CCC 1935), and condemns the enslavement of human beings (CCC 2414).",
        ],
      },
      {
        id: "babel",
        title: "The nations and the Tower of Babel",
        paragraphs: [
          "Genesis 10 lists the peoples descended from Noah's three sons, Shem, Ham and Japheth. The point is simple and important: every nation on earth belongs to one human family. Then Genesis 11 tells of people who settle in a plain and decide to build a city and a tower reaching to the heavens, “to make a name” for themselves. God comes down, confuses their language and scatters them across the earth. The city is called Babel, the Hebrew name for Babylon. In Hebrew it sounds like the word for “confuse” (Genesis 11:9). Scholars connect the tower with the great temple towers, the ziggurats, of Babylon.",
          "The Catechism reads the division of humanity into nations as God's way of limiting “the pride of fallen humanity”, which wanted to forge its own unity “as at Babel” (CCC 57). The chapter ends by narrowing its view to one family: the descendants of Shem, down to Terah, his son Abram, and Abram's wife Sarai, who “was barren; she had no child” (Genesis 11:30). The story of all the nations becomes the story of one household, through whom, God will promise, all the families of the earth will be blessed.",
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
        "St. Paul calls Adam “the figure of him that was to come” (Romans 5:14, King James Version) and contrasts the two: as all die in Adam, so all will be made alive in Christ, “the last Adam” (1 Corinthians 15:22, 45). Life in Christ is “a new creature” (2 Corinthians 5:17).",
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
      "With Genesis 12 the story narrows from all humanity to one family. God calls Abram, later named Abraham, and his wife Sarai, later Sarah. He promises them a land, descendants, and a blessing that will reach “all families of the earth” (Genesis 12:3, King James Version). The rest of Genesis follows those promises through four generations.",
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
          "Sarah is not a background figure. The promise depends on her as much as on Abraham. When God changes her name, he promises, “she shall be a mother of nations” (Genesis 17:16, King James Version). When three visitors at Mamre say she will bear a son within the year, she laughs at the idea, at her age (Genesis 18:9–15). When Isaac is born, she says, “God hath made me to laugh” (Genesis 21:6, King James Version). The boy's name, Isaac, means “he laughs”. The New Testament honors her faith (Hebrews 11:11).",
          "Genesis also tells, twice, how Abraham passed Sarah off as his sister to protect himself, first in Egypt and later in Gerar, leaving her in a foreign king's household (Genesis 12:10–20; 20). The narrative does not hide his fear or her danger, and it is God who protects her. When Sarah dies, Abraham buys a burial cave at Machpelah, near Hebron (Genesis 23). It is the first piece of the promised land his family owns.",
        ],
      },
      {
        id: "melchizedek",
        title: "Melchizedek",
        paragraphs: [
          "After a war in which Abram rescues his nephew Lot, a mysterious figure meets him: Melchizedek, king of Salem and “priest of God Most High”. He brings out bread and wine and blesses Abram, and Abram gives him a tenth of everything (Genesis 14:18–20). He appears nowhere else in the stories of Genesis. Psalm 110 later speaks of a king who is “a priest for ever after the order of Melchizedek” (Psalm 110:4, King James Version).",
          "The Letter to the Hebrews reads Psalm 110 of Christ, a priest like Melchizedek rather than from the tribe of Levi (Hebrews 5–7). The Church's tradition sees in Melchizedek a figure of Christ the priest (CCC 58, 1544), and the Church sees in his gift of bread and wine a prefiguring of her own offering in the Eucharist (CCC 1333). See [Melchizedek and a priest for ever](/topic/mass-in-scripture#melchizedek-and-a-priest-for-ever).",
        ],
      },
      {
        id: "the-covenant",
        title: "God's covenant with Abraham",
        paragraphs: [
          "Genesis 15 opens with Abram's complaint: he still has no child. God brings him outside and tells him to count the stars, if he can; so shall his descendants be. Then comes one of the most important verses in the Bible: “And he believed in the LORD; and he counted it to him for righteousness” (Genesis 15:6, King James Version). That night God makes a covenant with Abram in an ancient form. Animals are cut in two, and a smoking fire pot and a flaming torch, signs of God's presence, pass between the pieces. Jeremiah 34:18–20 shows that people sealing such a covenant walked between the parts, as if to say, “may this happen to me if I break my word”. Many interpreters note that here God alone passes through: God binds himself.",
          "In Genesis 17 God renews the covenant, calls it “everlasting”, renames Abram “Abraham” (father of many nations) and Sarai “Sarah”, and gives circumcision as its sign. The Catechism counts circumcision among the signs of the covenant God gave his people (CCC 1150). For Jews it remains the sign of the covenant of Abraham to this day. God also promises to bless Ishmael and make him a great nation (Genesis 17:20).",
          "St. Paul and St. James both quote Genesis 15:6, to make different points. Paul stresses that Abraham was counted righteous by faith before he was circumcised, and so is father of all who believe (Romans 4; Galatians 3:6–9). James stresses that Abraham's faith was shown in what he did (James 2:21–23). How Catholics read the two together is explained in [What is the relationship between faith and works?](/topic/faith-and-works). The Catechism sees in the promise to Abraham's offspring the beginning of a blessing that will reach all nations through Christ and the Holy Spirit (CCC 706).",
        ],
      },
      {
        id: "hagar-and-ishmael",
        title: "Hagar and Ishmael",
        paragraphs: [
          "Hagar is an Egyptian slave in Sarai's household. When Sarai remains childless, she gives Hagar to Abram to bear a child for her (Genesis 16:1–3), a custom known from other ancient Near Eastern texts. Hagar conceives, the two women clash, Sarai treats her harshly, and Hagar runs away into the wilderness. There the angel of the Lord finds her by a spring, promises her many descendants and tells her to name her son Ishmael, “God hears”. Hagar, a foreign slave woman, gives God a name: “Thou God seest me” (Genesis 16:13, King James Version).",
          "Years later, after Isaac's birth, Sarah demands that Hagar and Ishmael be sent away, and Abraham sends them into the desert with bread and a skin of water (Genesis 21:9–21). When the water runs out, Hagar sets the boy under a bush so that she does not have to watch him die. God hears the boy, shows Hagar a well, and promises again to make him a great nation. The story does not hide the injustice done to Hagar, and God's care for her and her son is one of its clearest themes.",
          "In Galatians 4:21–31 St. Paul uses Hagar and Sarah as an allegory, his own word, in an argument about the Law. It is not a verdict on Hagar or on Ishmael's descendants. Muslims honor Ishmael as a prophet and, with Abraham, as a builder of the House of God at Mecca (Qur'an 2:127). The Second Vatican Council speaks of Abraham, “with whom the faith of Islam takes pleasure in linking itself” (Nostra Aetate 3). See [How do Catholics understand Muslims and the Qur'an?](/topic/catholics-and-muslims).",
        ],
      },
      {
        id: "mamre-and-sodom",
        title: "The visitors at Mamre, and Abraham's prayer for Sodom",
        paragraphs: [
          "Three visitors come to Abraham's tent by the oaks of Mamre, and he hurries to welcome them with water, bread and a meal (Genesis 18). They bring the promise of Isaac. The Catechism sees this hospitality as foreshadowing “the annunciation of the true Son of the promise” (CCC 2571), and the Letter to the Hebrews recalls that some have entertained angels unawares (Hebrews 13:2).",
          "Then Abraham learns that God will judge Sodom, where his nephew Lot lives. He bargains with God: will God destroy the righteous with the wicked? What if there are fifty righteous people there, or forty-five, or ten (Genesis 18:22–33)? The Catechism calls this bold intercession a sign that Abraham's heart had become “attuned to his Lord's compassion for men” (CCC 2571). The story of Sodom's destruction that follows (Genesis 19) includes a crowd threatening to assault Lot's guests and Lot offering his daughters to them. The narrative does not present that offer as right. Later Scripture names Sodom's sins as “pride, fulness of bread, and abundance of idleness”, and its failure to help “the poor and needy” (Ezekiel 16:49, King James Version).",
        ],
      },
      {
        id: "binding-of-isaac",
        title: "Isaac, and the binding of Isaac",
        paragraphs: [
          "Isaac is the long-promised son. In Genesis 22 God tests Abraham: take your son, your only son, whom you love, and offer him on a mountain in the land of Moriah. Abraham sets out. Isaac carries the wood and asks where the lamb is. Abraham answers, “God will provide himself a lamb for a burnt offering” (Genesis 22:8, King James Version). At the last moment the angel of the Lord stops him: do not harm the boy. A ram caught in a thicket is offered instead, and Abraham names the place “The LORD will provide” (Genesis 22:14). God renews his promise of blessing for all nations.",
          "In Abraham's world some peoples sacrificed children to their gods. Israel's Law and prophets condemned it outright (Leviticus 18:21; Deuteronomy 12:31; Jeremiah 7:31), and the story itself ends with God forbidding the sacrifice and providing a substitute. It is not an example to imitate. No one should ever harm a child, or anyone else, believing that God asks it. Later tradition placed Moriah at Jerusalem, where Solomon would build the Temple (2 Chronicles 3:1).",
          "In Jewish tradition the story is called the Akedah, “the binding”. The Talmud records that it is read on Rosh Hashanah, the New Year, to recall the merit of the binding of Isaac (Megillah 31a). The New Testament praises Abraham's faith here: he “considered that God was able to raise men even from the dead” (CCC 2572, quoting Hebrews 11:19; see also James 2:21). Christian tradition has seen more. St. Irenaeus wrote that Christians, sharing Abraham's faith, take up the cross as Isaac carried the wood (Against Heresies 4.5.4). The Catechism sees Abraham, the father of believers, conformed “to the likeness of the Father who will not spare his own Son” (CCC 2572; see Romans 8:32). These Christian readings come after the story; in Genesis it is first of all about Abraham's trust and God's provision.",
        ],
      },
      {
        id: "rebekah",
        title: "Rebekah",
        paragraphs: [
          "To find a wife for Isaac, Abraham sends his servant back to his kin in Mesopotamia. At a well, a young woman named Rebekah offers water to the stranger and to all his camels without being asked (Genesis 24). When her family asks whether she will go with this man to marry a husband she has never met, she answers for herself: “I will go” (Genesis 24:58, King James Version).",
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
          "On his flight, Jacob sleeps in the open with a stone for a pillow and dreams of a stairway between earth and heaven, with angels going up and down it. God stands beside him and renews the promise made to Abraham. Jacob wakes and says, “Surely the LORD is in this place; and I knew it not” (Genesis 28:16, King James Version), and names the place Bethel, “house of God”. Jesus echoes this dream when he tells Nathanael that he will see angels ascending and descending on the Son of Man (John 1:51).",
          "On his way home, Jacob wrestles through the night with a mysterious man and will not let go until he is blessed. He is given a new name: “Thy name shall be called no more Jacob, but Israel: for as a prince hast thou power with God and with men, and hast prevailed” (Genesis 32:28, King James Version). He leaves limping, and names the place Peniel, because he has seen God face to face. The whole people will bear the name of this struggling, wounded, blessed man.",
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
          "Judah, the fourth son, wrongs his widowed daughter-in-law Tamar by denying her the marriage that the custom of the time owed her. She disguises herself to claim her right, and when the truth comes out Judah admits, “She hath been more righteous than I” (Genesis 38:26, King James Version). Tamar is one of the four women named in Matthew's genealogy of Jesus (Matthew 1:3).",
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
          "Jacob, now called Israel, goes down to Egypt with his whole family, seventy people, and settles in the land of Goshen (Genesis 46). Before he dies he blesses his sons (Genesis 49). The blessing of Judah says that “the sceptre shall not depart from Judah” (Genesis 49:10, King James Version), a line later read, by Jews and Christians alike, as pointing to a king to come. Jacob is buried with Abraham and Isaac at Machpelah. Joseph dies in Egypt, asking that his bones be carried back to the promised land one day (Genesis 50:24–26).",
          "So Genesis ends with the promise still unfinished. The family has become numerous, but it lives in a foreign land and owns only a grave in Canaan. The next part of the story begins when a new king arises in Egypt “which knew not Joseph” (Exodus 1:8, King James Version).",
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
        "The Gospel of Matthew opens by calling Jesus “the son of David, the son of Abraham” (Matthew 1:1). In the Magnificat and the Benedictus, Mary and Zechariah praise God for remembering his promise to Abraham (Luke 1:55, 73).",
        "St. Paul calls Abraham the father of all who believe, Jews and Gentiles, and sees in the promise that all nations would be blessed through him the Gospel announced in advance (Romans 4; Galatians 3:8). St. James points to Abraham's faith shown in action (James 2:21–23).",
        "Hebrews 11:8–22 tells the faith of Abraham, Sarah, Isaac, Jacob and Joseph, who died without receiving what was promised. In his speech in Acts 7, St. Stephen retells the patriarchs' story. Hebrews 5–7 reads Melchizedek and Psalm 110 of Christ.",
        "Jesus says Abraham rejoiced to see his day (John 8:56), and that God is “the God of Abraham, and the God of Isaac, and the God of Jacob”, the God of the living (Matthew 22:32, King James Version).",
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
          "Exodus calls this oppression, and the whole book takes the side of the oppressed. The memory shaped Israel's own laws: “Thou shalt neither vex a stranger, nor oppress him: for ye were strangers in the land of Egypt” (Exodus 22:21, King James Version).",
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
          "In Midian he defends the seven daughters of a priest, Reuel, also called Jethro, from shepherds who drive them away from a well. He settles with the family and marries one of the daughters, Zipporah. They have a son, Gershom, and Moses explains the name: “I have been a stranger in a strange land” (Exodus 2:22, King James Version). Meanwhile the Israelites groan under their slavery and cry out, and their cry rises to God. God hears, remembers his covenant with Abraham, Isaac and Jacob, and takes notice of them (Exodus 2:23–25).",
        ],
      },
      {
        id: "the-burning-bush",
        title: "The burning bush and the name of God",
        paragraphs: [
          "While tending Jethro's flock at Horeb, “the mountain of God”, Moses sees a bush that is burning but not burnt up. When he turns aside to look, God calls him by name and tells him to remove his sandals, “for the place whereon thou standest is holy ground” (Exodus 3:5, King James Version). God says he has seen the misery of his people, heard their cry and come down to deliver them, and he sends Moses to Pharaoh (Exodus 3:7–10). The Catechism calls the scene “one of the primordial images of prayer in the spiritual tradition of Jews and Christians alike” (CCC 2575).",
          "Moses asks what he should answer if the people ask for God's name. God says, “I AM THAT I AM”, and tells him to say, “I AM hath sent me unto you” (Exodus 3:14, King James Version). Then he gives the name written with the four Hebrew letters YHWH: “this is my name for ever” (Exodus 3:15, King James Version). By revealing his name, the Catechism says, God shows himself as the one who is always there, present to his people in order to save them (CCC 207). Out of reverence for God's holiness, Jews do not pronounce the name, and in reading Scripture say instead Adonai, “Lord” (CCC 209). These pages follow the same practice and write “the LORD”. On what the name means, see [The name God gave](/topic/who-is-god#the-name-god-gave).",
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
          "Moses and Aaron go to Pharaoh with God's demand: “Let my people go, that they may hold a feast unto me in the wilderness” (Exodus 5:1, King James Version). The freedom they ask for is freedom to worship. Pharaoh answers that he does not know the LORD, and makes the labor harder: the slaves must now gather their own straw and still make the same number of bricks (Exodus 5:2–19). The Israelites' foremen blame Moses, and Moses complains to God (Exodus 5:20–23).",
          "God renews his promise in words that sum up the whole book: he will bring Israel out of slavery and redeem them, “And I will take you to me for a people, and I will be to you a God” (Exodus 6:6–7, King James Version). The people, broken by their labor, cannot listen (Exodus 6:9).",
        ],
      },
      {
        id: "the-plagues",
        title: "The plagues",
        paragraphs: [
          "Then comes a series of signs and blows against Egypt: the Nile turned to blood, frogs, gnats, flies, the death of livestock, boils, hail, locusts and darkness (Exodus 7–10). Exodus presents them as the LORD's judgment on Egypt and its gods (Exodus 12:12), and as a contest with a king who repeatedly promises to let Israel go and then refuses. Its interest is in what they reveal: “the Egyptians shall know that I am the LORD” (Exodus 7:5, King James Version).",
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
          "The night is to be remembered: “this day shall be unto you for a memorial; and ye shall keep it a feast to the LORD throughout your generations” (Exodus 12:14, King James Version). Seven days of unleavened bread are joined to it (Exodus 12:15–20; 13:3–10). When children ask, “What mean ye by this service?”, parents are to answer that it is the LORD's Passover, when he passed over the houses of Israel and spared them (Exodus 12:26–27, King James Version). Exodus adds that a “mixed multitude” went out with Israel, and that a foreigner who joined the people could keep the Passover too (Exodus 12:38, 48, King James Version). The meaning of the Hebrew name, pesach, is debated: it may mean “to pass over”, or “to protect”.",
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
          "This is one of the hardest passages in Scripture. It tells of the deaths of children who had done no wrong, and it does not soften them. Exodus presents them as God's judgment on a king who had ordered Israel's sons drowned, and who had been warned that Israel was God's own “firstborn” (Exodus 4:22–23, King James Version). Readers, Jewish and Christian, have long struggled with it. The Church does not ask anyone to explain these deaths away. It asks that such passages be read in their historical setting and in the light of Christ (Verbum Domini 42).",
          "Jewish tradition did not read the story with triumph. In a teaching recorded in the Talmud, the angels wish to sing as the Egyptians drown in the sea, and God rebukes them: the Egyptians too are the work of his hands (Megillah 10b).",
        ],
      },
      {
        id: "the-sea",
        title: "The crossing of the Red Sea",
        paragraphs: [
          "God does not lead the people by the short road along the coast but round by the wilderness toward the sea, going before them in a pillar of cloud by day and a pillar of fire by night (Exodus 13:17–22). Moses takes the bones of Joseph with them, as Joseph had asked (Exodus 13:19). Then Pharaoh changes his mind and pursues them with his chariots. Trapped between the army and the sea, the people cry out against Moses, and he answers: “Fear ye not, stand still, and see the salvation of the LORD” (Exodus 14:13, King James Version).",
          "Moses stretches out his hand over the sea, the LORD drives it back with a strong east wind all night, and the Israelites go through on dry ground, with the water a wall on either side. When the Egyptians follow, the waters return and cover them (Exodus 14:21–28). “Thus the LORD saved Israel that day out of the hand of the Egyptians” (Exodus 14:30, King James Version).",
          "The Hebrew name of the sea, yam suph, probably means “Sea of Reeds”. The ancient Greek translation called it the Red Sea, and so does much of Christian tradition. Where the crossing took place is unknown, and the many proposed sites are guesses.",
        ],
      },
      {
        id: "the-song-of-the-sea",
        title: "The song of Moses and Miriam",
        paragraphs: [
          "Moses and the Israelites sing a hymn of praise: “The LORD is my strength and song, and he is become my salvation” (Exodus 15:2, King James Version). Many scholars think this poem, or its opening verses, is one of the oldest passages in the Bible, and the oldest account of the crossing. Then Miriam, called “the prophetess”, takes a tambourine and leads all the women in dancing, and she sings to them: “Sing ye to the LORD, for he hath triumphed gloriously; the horse and his rider hath he thrown into the sea” (Exodus 15:20–21, King James Version).",
          "Miriam is the first woman the Bible calls a prophet. Centuries later the prophet Micah names her alongside Moses and Aaron as the leaders God sent before his people (Micah 6:4). The synagogue reads the crossing of the sea and the song on the last day of Passover (Megillah 31a), and the Church reads the crossing every year at the Easter Vigil, answering it with the song itself; see [The readings](/topic/easter-vigil#the-readings).",
        ],
      },
      {
        id: "manna-and-water",
        title: "Bread from heaven and water from the rock",
        paragraphs: [
          "Three days into the wilderness, the water at Marah is bitter, and God shows Moses how to make it sweet (Exodus 15:22–25). Then the people grumble for food, remembering the pots of meat in Egypt. God sends quail in the evening, and in the morning a fine, flaky substance lies on the ground. Exodus connects its name, manna, with the people's question when they first see it: “What is it?” Moses tells them, “This is the bread which the LORD hath given you to eat” (Exodus 16:15, King James Version).",
          "Each family is to gather only what it needs for the day, a double portion before the Sabbath, and none on the Sabbath itself; manna kept overnight goes bad (Exodus 16:16–30). The manna teaches daily trust. Deuteronomy says it was given so that Israel would learn that “man doth not live by bread only, but by every word that proceedeth out of the mouth of the LORD” (Deuteronomy 8:3, King James Version), and Psalm 78 calls it “the corn of heaven” and “angels' food” (Psalm 78:24–25, King James Version). At Rephidim, when there is no water, the people quarrel with Moses and put the LORD to the test, and God tells Moses to strike the rock at Horeb, and water flows (Exodus 17:1–7).",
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
        "Jesus dies at Passover. Matthew, Mark and Luke present the Last Supper as a Passover meal. John places the Crucifixion on the day of preparation for the Passover, and John the Baptist calls Jesus “the Lamb of God, which taketh away the sin of the world” (John 1:29, King James Version).",
        "St. Paul writes, “For even Christ our passover is sacrificed for us” (1 Corinthians 5:7, King James Version), and reads the cloud, the sea, the manna and the water from the rock as examples for Christians, with a warning not to presume on God's gifts (1 Corinthians 10:1–13).",
        "At the Transfiguration, Moses and Elijah speak with Jesus of his “decease” which he was about to accomplish at Jerusalem (Luke 9:31, King James Version). The Greek word is exodos: his death and Resurrection are his exodus.",
        "Matthew applies Hosea's words about Israel, “called my son out of Egypt” (Hosea 11:1, King James Version), to the child Jesus (Matthew 2:15), and many readers hear the story of Moses' birth behind Herod's massacre of the children of Bethlehem (Matthew 2:16–18).",
        "In John 6, near the Passover, Jesus feeds a crowd in the wilderness, recalls the manna and calls himself the bread of life (John 6:4, 31–35). Hebrews 11:23–29 praises the faith of Moses and his parents, and in Revelation the redeemed sing “the song of Moses the servant of God, and the song of the Lamb” (Revelation 15:3, King James Version).",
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
        "The Exodus is remembered in prayer every day, morning and evening (Mishnah Berakhot 1:5), and the third paragraph of the Shema ends with the words of Numbers 15:41: God is the LORD “which brought you out of the land of Egypt” (King James Version).",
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
          "At Sinai, God sends Moses to the people with an offer. He reminds them how he carried them “on eagles' wings” and brought them to himself (Exodus 19:4, King James Version). If they obey his voice and keep his covenant, they will be his own treasure among all peoples, “a kingdom of priests, and an holy nation” (Exodus 19:6, King James Version). The people answer together, “All that the LORD hath spoken we will do” (Exodus 19:8, King James Version). The order matters. God rescues first, and then invites. The Catechism says that the first of the commandments recalls that “God loved his people first” (CCC 2061).",
          "The people prepare for three days. Then come thunder and lightning, a thick cloud on the mountain, fire and smoke, and a trumpet blast growing louder, and the people tremble (Exodus 19:16–19). No one knows where Mount Sinai was. Deuteronomy calls it Horeb, and scholars are not even sure that it lay in what is now the Sinai peninsula. For the Bible, what happened at the mountain matters more than its place on a map.",
        ],
      },
      {
        id: "the-ten-commandments",
        title: "The Ten Commandments",
        paragraphs: [
          "God speaks the Ten Commandments to the whole people (Exodus 20:1–17), and Deuteronomy gives them again (Deuteronomy 5:6–21). They open with who God is and what he has done: “I am the LORD thy God, which have brought thee out of the land of Egypt, out of the house of bondage” (Exodus 20:2, King James Version). Then come Israel's obligations: no other gods, no carved images to worship, reverence for God's name, the Sabbath, honor for father and mother, and no murder, adultery, theft, false witness or coveting. Exodus calls them “the ten commandments”, literally “the ten words”, written on two tablets of stone by “the finger of God” (Exodus 34:28; 31:18, King James Version).",
          "The two versions give different reasons for the Sabbath. In Exodus it recalls God's rest after creation. In Deuteronomy it recalls the slavery in Egypt, and servants, foreigners and even animals are to rest as well (Exodus 20:8–11; Deuteronomy 5:12–15; CCC 2057, 2170). Jews, Catholics and Protestants divide the commandments differently without disagreeing about what they say; see [Why the numbering differs](/topic/ten-commandments#why-the-numbering-differs). On what the Church teaches about them today, see [Still binding](/topic/ten-commandments#still-binding).",
        ],
      },
      {
        id: "the-covenant-sealed",
        title: "The covenant sealed",
        paragraphs: [
          "After the Ten Commandments come laws for daily life, often called the Book of the Covenant (Exodus 21–23). They deal with slaves and free people, injuries and property, the stranger, the widow and the orphan, loans to the poor, honest courts, the Sabbath year and the feasts. Then the covenant is sealed (Exodus 24). Moses writes down the LORD's words, builds an altar with twelve pillars for the twelve tribes, and sends young men to offer sacrifices. He reads the book of the covenant aloud, and the people promise once more to do all that the LORD has said. Moses throws half the blood against the altar and sprinkles the rest on the people: “Behold the blood of the covenant, which the LORD hath made with you concerning all these words” (Exodus 24:8, King James Version). Then Moses, Aaron, Aaron's sons Nadab and Abihu, and seventy elders go up the mountain, see the God of Israel, and eat and drink in his presence (Exodus 24:9–11).",
          "Many scholars compare the covenant with ancient treaties between a great king and a subject people, which open with what the king has done, set out obligations, provide for a written copy and its public reading, call on witnesses, and end with blessings and curses. The comparison helps explain the form, especially in Deuteronomy. It does not reduce the covenant to a political contract. Scripture also speaks of it in the language of family and belonging: “I will walk among you, and will be your God, and ye shall be my people” (Leviticus 26:12, King James Version). Jesus' words over the cup at the Last Supper echo Exodus 24:8; see [The blood of the covenant](/topic/mass-in-scripture#the-blood-of-the-covenant).",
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
          "God tells Moses he will destroy the people and make a great nation of Moses instead. Moses refuses. He reminds God of his promises to Abraham, Isaac and Israel and of what the Egyptians would say, and the LORD relents (Exodus 32:7–14). Coming down, Moses sees the dancing, smashes the tablets, burns the calf, and confronts Aaron, who blames the people (Exodus 32:15–24). Then he goes back up and offers himself: forgive their sin, or else “blot me, I pray thee, out of thy book which thou hast written” (Exodus 32:32, King James Version). The Catechism sees in Moses the great intercessor who “stands in the breach” before God to save the people (CCC 2577), and in the whole story a revelation of God's love for an unfaithful people (CCC 210).",
          "The chapter also tells how the Levites, at Moses' call, killed about three thousand men in the camp, and how the LORD sent a plague (Exodus 32:25–35). These are among the most troubling verses in the Torah. They narrate an ancient judgment on the betrayal of the covenant; they give no person or group warrant to punish others in God's name. See the note “Reading the hard laws” above.",
        ],
      },
      {
        id: "mercy-and-renewal",
        title: "God's mercy, and the covenant renewed",
        paragraphs: [
          "Outside the camp Moses pitches a tent of meeting, where “the LORD spake unto Moses face to face, as a man speaketh unto his friend” (Exodus 33:11, King James Version). Moses asks to see God's glory. God places him in a cleft of the rock and passes by, proclaiming his own name: “The LORD, The LORD God, merciful and gracious, longsuffering, and abundant in goodness and truth” (Exodus 34:6, King James Version). He forgives, though he does not treat sin as nothing (Exodus 34:7). New tablets are cut, the covenant is renewed, and Moses comes down with his face shining (Exodus 34:1–10, 29–35).",
          "These words became one of the confessions of faith the Bible quotes most often (for example Numbers 14:18; Psalm 103:8; Joel 2:13; Jonah 4:2). Jewish tradition calls them the Thirteen Attributes of Mercy, and the Talmud teaches that whenever Israel sins and recites them before God in prayer, he will forgive (Rosh Hashanah 17b). The story of the golden calf ends in mercy. See [Mercy in Israel, then and now](/topic/confession#mercy-in-israel-then-and-now).",
        ],
      },
      {
        id: "the-tabernacle",
        title: "The Tabernacle and the ark",
        paragraphs: [
          "Much of the rest of Exodus describes the Tabernacle, a tent-sanctuary that can travel with the people: first God's instructions (Exodus 25–31), then, after the golden calf, the building (Exodus 35–40). Its purpose is stated at the start: “let them make me a sanctuary; that I may dwell among them” (Exodus 25:8, King James Version). The people give so generously that they have to be told to stop (Exodus 36:5–7). The craftsmen Bezalel and Oholiab, whom God fills with his spirit and with skill, lead the work, and the skilled women spin the yarn and the goats' hair (Exodus 31:1–6; 35:25–35).",
          "In the innermost room stands the ark of the covenant, a chest overlaid with gold that holds the tablets of the Law, covered by a golden lid, the mercy seat, with two cherubim above it. There God promises to meet Moses and speak with him (Exodus 25:10–22). When the work is finished, a cloud covers the tent and “the glory of the LORD filled the tabernacle” (Exodus 40:34, King James Version). The God of Sinai now goes with his people on their journey.",
        ],
      },
      {
        id: "priests-and-levites",
        title: "Aaron, the priests and the Levites",
        paragraphs: [
          "The whole people is called “a kingdom of priests” (Exodus 19:6, King James Version). Within it, God sets apart Aaron and his sons as priests, and the tribe of Levi for the service of the sanctuary (Exodus 28–29; Leviticus 8–9; Numbers 3; 8; CCC 1539). The priests are clothed in special vestments and ordained over seven days. The high priest wears the names of the twelve tribes on his breastpiece, carrying the people before the LORD (Exodus 28:29). The priests offer the sacrifices, teach the people, and tell the holy from the common and the clean from the unclean (Leviticus 10:10–11).",
          "They also bless the people, in words still used by Jews and Christians: “The LORD bless thee, and keep thee: The LORD make his face shine upon thee, and be gracious unto thee: The LORD lift up his countenance upon thee, and give thee peace” (Numbers 6:24–26, King James Version). The priesthood begins with a disaster. On the day of its inauguration, Aaron's sons Nadab and Abihu offer “strange fire” and die (Leviticus 10:1–2, King James Version). Scripture does not fully explain their offense, and the story underlines how holy God's presence is. See [Old Testament priesthood](/topic/bishops-priests-deacons#old-testament-priesthood).",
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
          "“Ye shall be holy: for I the LORD your God am holy” (Leviticus 19:2, King James Version). Leviticus teaches Israel how to live near a holy God. Its laws of clean and unclean, about food, childbirth, skin disease, bodily discharges and contact with the dead (Leviticus 11–15), are often misunderstood. Becoming ritually unclean was usually not a sin. It came from ordinary and often unavoidable parts of life, such as birth, death, illness and sexuality, and it was removed by washing, waiting or an offering. It mattered because the people lived around the sanctuary. Scholars such as Jacob Milgrom and Jonathan Klawans distinguish this ritual impurity from the moral impurity caused by grave sins such as idolatry, murder and sexual crimes, which defiled the land itself (Leviticus 18:24–28; Numbers 35:33–34).",
          "The laws about childbirth and menstruation do not teach that women or their bodies are sinful. The impurity they describe was ritual and temporary, and a man's discharges made him unclean in the same way (Leviticus 12; 15).",
          "The chapters that follow, often called the Holiness Code (Leviticus 17–26), join worship and daily life. A single chapter speaks of offerings, of leaving part of the harvest for the poor and the stranger, of paying wages on time, of honest weights, of respect for the deaf and the blind, and of the command, “thou shalt love thy neighbour as thyself” (Leviticus 19:18, King James Version). The stranger is to be loved in the same way, “for ye were strangers in the land of Egypt” (Leviticus 19:34, King James Version). Jesus names love of neighbor as the second great commandment (Mark 12:31), and declares all foods clean (Mark 7:19; CCC 582).",
        ],
      },
      {
        id: "the-day-of-atonement",
        title: "The Day of Atonement",
        paragraphs: [
          "Once a year, on the tenth day of the seventh month, the high priest alone enters the innermost room of the sanctuary (Leviticus 16). He offers a sacrifice for his own sins and his household's, then for the people's, and sprinkles the blood on and before the mercy seat to cleanse the sanctuary of Israel's impurities and transgressions. Then he lays both hands on the head of a second goat, confesses over it all the people's sins, and sends it away into the wilderness (Leviticus 16:21–22). The people are to “afflict your souls” and do no work, “For on that day shall the priest make an atonement for you, to cleanse you” (Leviticus 16:29–30, King James Version).",
          "For Jews the day, Yom Kippur, remains the holiest of the year. Leviticus 16 is still read in the synagogue on that day (Megillah 31a). After the Temple was destroyed it became above all a day of fasting, prayer and repentance, and the Mishnah teaches that it brings atonement for sins against God, but for wrongs done to another person only once that person has been appeased (Mishnah Yoma 8:9). The Letter to the Hebrews reads Christ's death and his entry into heaven against this day; see [Sacrifice and the Day of Atonement](/topic/why-did-jesus-die#sacrifice-and-the-day-of-atonement).",
        ],
      },
      {
        id: "the-feasts",
        title: "The Sabbath and the feasts",
        paragraphs: [
          "Leviticus 23 sets out Israel's holy days: the weekly Sabbath; Passover and the feast of Unleavened Bread in the spring; the feast of Weeks fifty days later; and in the autumn a day of trumpet blasts, the Day of Atonement, and the feast of Booths, when Israel lives in shelters to remember how God made them dwell in booths after the Exodus (Leviticus 23:42–43). Several feasts join the harvest to the memory of what God has done. Every seventh year the land itself rests, and in the fiftieth year, the jubilee, Israel is to “proclaim liberty throughout all the land”: land returns to its families, and Israelites who have sold themselves into service go free (Leviticus 25:10, King James Version).",
          "The Church kept this rhythm in its own way. Pentecost, the Greek name for the feast of Weeks, is the day on which the Holy Spirit came upon the disciples (Acts 2:1). St. Augustine, following a reckoning of fifty days from the first Passover to the giving of the Law at Sinai, saw the same fifty days between Easter and Pentecost, and read the “finger of God” that wrote the Law as the Holy Spirit (Letter 55.16.29). On the Sabbath and the Lord's Day, see [The Sabbath and the Lord's Day](/topic/why-go-to-mass-on-sunday#the-sabbath-and-the-lords-day).",
        ],
      },
      {
        id: "the-wilderness",
        title: "Through the wilderness",
        paragraphs: [
          "Numbers begins with a census and the ordering of the camp around the Tabernacle. Then Israel sets out from Sinai, moving when the cloud lifts and stopping when it settles (Numbers 1–10). The journey is marked by complaint. The people weep for the fish, cucumbers, leeks and onions of Egypt, and Moses tells God that the burden of the whole people is too heavy for him to carry alone. God shares Moses' spirit with seventy elders. When two of them prophesy in the camp and Joshua wants them stopped, Moses answers, “would God that all the LORD's people were prophets” (Numbers 11:29, King James Version).",
          "Miriam and Aaron speak against Moses because of the Cushite woman he has married, and question whether God speaks only through him. God defends Moses, and Miriam is struck with a skin disease. Aaron pleads with Moses, and Moses cries out, “Heal her now, O God, I beseech thee” (Numbers 12:13, King James Version). The people do not move on until she is brought back into the camp seven days later (Numbers 12:15). Readers have long noticed that only Miriam is punished, and why remains debated. Miriam dies at Kadesh, and the next verse says there was no water for the people (Numbers 20:1–2).",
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
          "Jesus tells Nicodemus, “as Moses lifted up the serpent in the wilderness, even so must the Son of man be lifted up” (John 3:14, King James Version), so that whoever believes in him may have eternal life. That reading belongs to the New Testament itself. The Catechism names the bronze serpent, with the ark of the covenant and the cherubim, among the images God commanded or permitted that “pointed symbolically toward salvation by the incarnate Word” (CCC 2130).",
        ],
      },
      {
        id: "balaam",
        title: "Balaam",
        paragraphs: [
          "As Israel camps on the plains of Moab, across the Jordan from Jericho, Balak, king of Moab, sends for Balaam, a famous seer, to curse them. On the way, Balaam's donkey sees the angel of the LORD blocking the road before Balaam does, and speaks to her master (Numbers 22). Three times Balaam tries to curse Israel, and three times he can only bless. In his last oracle he sees a distant figure: “there shall come a Star out of Jacob, and a Sceptre shall rise out of Israel” (Numbers 24:17, King James Version). The ancient Aramaic translation of the Torah, the Targum Onkelos, reads the star as a king and the sceptre as the Messiah, and Christian writers from Origen onward connected it with the star of the Magi (Against Celsus 1.60; Matthew 2:2).",
          "Scripture also remembers Balaam less kindly. At Peor, Israelite men join in the worship of a Moabite god, and Numbers tells of a plague and of Phinehas, a priest, killing an Israelite man and a Midianite woman (Numbers 25). Later passages blame Balaam's counsel for the apostasy (Numbers 31:16; Revelation 2:14). Like the golden calf, it is a story of covenant betrayal, and its violence is not a model for anyone.",
        ],
      },
      {
        id: "the-daughters-of-zelophehad",
        title: "The daughters of Zelophehad",
        paragraphs: [
          "Near the end of the wilderness years, five sisters, Mahlah, Noah, Hoglah, Milcah and Tirzah, stand before Moses, the priest Eleazar, the leaders and the whole assembly. Their father has died without sons, and under the custom of the time his inheritance would pass out of the family. They ask for a share among their father's brothers. Moses brings their case before the LORD, and the LORD answers, “The daughters of Zelophehad speak right” (Numbers 27:7, King James Version). The law is changed so that when a man dies without a son, his inheritance passes to his daughter (Numbers 27:1–11; see also Numbers 36).",
        ],
      },
      {
        id: "deuteronomy",
        title: "Deuteronomy and the Shema",
        paragraphs: [
          "Deuteronomy presents itself as Moses' farewell teaching on the plains of Moab, forty years after Sinai, to a new generation about to enter the land (Deuteronomy 1:1–5). He retells the journey, repeats the Ten Commandments and the Law, and urges the people again and again to remember. At its heart is the Shema, named from its first Hebrew word, “Hear”: “Hear, O Israel: The LORD our God is one LORD: And thou shalt love the LORD thy God with all thine heart, and with all thy soul, and with all thy might” (Deuteronomy 6:4–5, King James Version). These words are to be kept on the heart, taught to children, spoken of at home and on the road, bound on the hand and written on the doorposts (Deuteronomy 6:6–9).",
          "The love asked for here is more than a feeling. It is the undivided loyalty of a people to the God who saved it. The first line can be read in more than one way; see [The Shema in its setting](/topic/who-is-god#the-shema-in-its-setting). Jews recite the Shema every morning and evening to this day, and the Mishnah explains that its first paragraph comes before the paragraphs about the commandments so that one first accepts the kingship of God, and only then the commandments (Mishnah Berakhot 2:2). Jesus names the Shema the first commandment, and joins to it the love of neighbor from Leviticus 19:18 (Mark 12:29–31); see [The Shema and Jesus](/topic/trinity-in-scripture#the-shema-and-jesus).",
          "Deuteronomy insists that the covenant rests on God's love, not on Israel's merit. The LORD did not choose them because they were many, “But because the LORD loved you” (Deuteronomy 7:7–8, King James Version). God “doth execute the judgment of the fatherless and widow, and loveth the stranger”, and Israel must love the stranger too, “for ye were strangers in the land of Egypt” (Deuteronomy 10:18–19, King James Version). Its laws set aside part of the harvest and of the tithe for the Levite, the stranger, the orphan and the widow (Deuteronomy 14:28–29; 24:19–22). Moses promises that God will raise up “a Prophet… like unto me” (Deuteronomy 18:15, King James Version), and at the end he sets a choice before the people: “I have set before you life and death, blessing and cursing: therefore choose life” (Deuteronomy 30:19, King James Version).",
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
          "Moses lays his hands on Joshua, who is “full of the spirit of wisdom”, as his successor (Deuteronomy 34:9, King James Version; Numbers 27:18–23). Then Moses climbs Mount Nebo, and the LORD shows him the whole land that he will not enter. Moses dies there in the land of Moab, the LORD buries him, and no one knows his grave (Deuteronomy 34:1–6). Israel mourns him thirty days. “And there arose not a prophet since in Israel like unto Moses, whom the LORD knew face to face” (Deuteronomy 34:10, King James Version).",
          "So the Torah ends with the people still outside the land and the promise still ahead of them. The story continues with Joshua in the next era.",
        ],
        note: {
          title: "What history can say",
          paragraphs: [
            "What Scripture narrates: the covenant at Sinai is remembered throughout the Bible as the moment Israel became God's people. The Church teaches that God “established with them the covenant of Mount Sinai and, through Moses, gave them his law” (CCC 62).",
            "What is not known: no one knows where Mount Sinai was, and archaeology has found no trace of Israel's camps in the wilderness. As with the Exodus, the silence of the evidence neither proves nor disproves the events.",
            "How the books took shape: most scholars think the Torah's laws grew over centuries in several collections, among them the Book of the Covenant (Exodus 21–23), the priestly laws of Leviticus and Numbers, and Deuteronomy, and that the five books reached their present form during or after the Babylonian exile, in the sixth and fifth centuries BC. Many link Deuteronomy with the reform of King Josiah in the late seventh century BC, when “the book of the law” was found in the Temple (2 Kings 22:8, King James Version). The covenant's form has been compared both with Hittite treaties of the second millennium BC and with Assyrian treaties of the seventh century BC, and scholars disagree about which fits better. Christine Hayes's Yale lectures 8 to 11 set out these views.",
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
          "The Tabernacle and God's presence. In Exodus the Tabernacle is where God dwells among his people on their journey. John's Gospel says that the Word was made flesh and “dwelt among us” (John 1:14, King James Version), using a Greek verb related to the word for a tent. Catholics call the place where the Blessed Sacrament is reserved a tabernacle, a name that recalls God's dwelling with his people. The comparison comes from tradition, not from the text of Exodus. See [The tabernacle](/topic/eucharistic-adoration#the-tabernacle).",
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
        "John's Gospel says the Word “dwelt among us” (John 1:14, King James Version), and that the Law was given through Moses while grace and truth came through Jesus Christ (John 1:17). Jesus compares his being lifted up to the bronze serpent (John 3:14).",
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
  { status: "future", number: 5, slug: "the-promised-land-and-the-judges", title: "The Promised Land and the Judges", short: "Israel in the land: Joshua, the Judges and Ruth." },
  { status: "future", number: 6, slug: "david-and-the-kingdom", title: "David and the Kingdom", short: "Saul, David and Solomon, Jerusalem and the Temple; the Psalms and Israel's wisdom." },
  { status: "future", number: 7, slug: "the-divided-kingdom-and-the-prophets", title: "The Divided Kingdom and the Prophets", short: "Two kingdoms, and the prophets who called them back to God." },
  { status: "future", number: 8, slug: "exile-and-restoration", title: "Exile and Restoration", short: "The fall of Jerusalem, exile in Babylon, the return and the rebuilding of the Temple." },
  { status: "future", number: 9, slug: "the-second-temple-world", title: "The Second Temple World", short: "Jewish life and hope from the return to the time of Jesus, including the Maccabees." },
  { status: "future", number: 10, slug: "jesus-christ-and-the-new-covenant", title: "Jesus Christ and the New Covenant", short: "The life, death and Resurrection of Jesus, and the New Covenant." },
  { status: "future", number: 11, slug: "pentecost-and-the-apostolic-church", title: "Pentecost and the Apostolic Church", short: "The gift of the Holy Spirit, the first Christians and the apostles' mission." },
  { status: "future", number: 12, slug: "the-fulfillment-of-gods-plan", title: "The Fulfillment of God's Plan", short: "The Church's hope: Christ's return, the resurrection and a new creation." },
];

/** The covenant thread on the overview. `section` links into a published era; stops in future eras are text only. */
export const covenantThread: { title: string; passage: string; text: string; era: number; section?: string }[] = [
  { title: "Noah", passage: "Genesis 9:8–17", era: 1, section: "noah", text: "God's first covenant, with Noah, his descendants and every living creature: never again a flood to destroy all life. Its sign is the rainbow." },
  { title: "Abraham", passage: "Genesis 15; 17", era: 2, section: "the-covenant", text: "God binds himself to Abraham: a land, descendants, and blessing for all nations. Its sign is circumcision." },
  { title: "Sinai", passage: "Exodus 19–24", era: 4, section: "the-covenant-sealed", text: "Israel becomes God's own people and receives the Law, sealed with “the blood of the covenant” (Exodus 24:8)." },
  { title: "David", passage: "2 Samuel 7; Psalm 89", era: 6, text: "God promises David a lasting royal house. 2 Samuel 7 does not use the word “covenant”; Psalm 89 and 2 Samuel 23:5 do." },
  { title: "A new covenant promised", passage: "Jeremiah 31:31–34", era: 7, text: "Through the prophets God promises a new covenant, written on the heart." },
  { title: "The New Covenant in Christ", passage: "Luke 22:20; 1 Corinthians 11:25", era: 10, text: "At the Last Supper Jesus calls the cup the new covenant in his blood." },
];

export const covenantNote =
  "These are the covenants Scripture itself names. Some Christian writers also speak of a covenant with creation or with Adam, and some count the covenants in numbered schemes. Genesis 1–3 does not use the word “covenant”, and Hosea 6:7, sometimes cited, is uncertain: some translations read “like Adam”, while the King James Version reads “like men”. Such schemes are theological frameworks, helpful in their place, not Church doctrine.";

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
