// Salvation History (NE4A): the story of the Bible in twelve eras. Plan and decisions: docs/ne4a-salvation-history-plan.md;
// sources and verification for each batch: docs/evidence/ne4a-batch-a1.md (A1: the overview and eras 1–2).
//
// Rules (approved plan §6–7): topics stay the single home of each doctrine's explanation; an era tells the story and
// links the topic section (an anchor) instead of repeating it. Dates only where they can be given; none for Genesis 1–11.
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
  { status: "future", number: 3, slug: "passover-and-the-exodus", title: "Passover and the Exodus", short: "God frees Israel from slavery in Egypt, and the Passover is born." },
  { status: "future", number: 4, slug: "sinai", title: "Sinai: Covenant, Law and Worship", short: "The covenant at Mount Sinai, the Law, the Tabernacle, and Israel's priesthood and sacrifice." },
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
  { title: "Sinai", passage: "Exodus 19–24", era: 4, text: "Israel becomes God's own people and receives the Law, sealed with “the blood of the covenant” (Exodus 24:8)." },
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
