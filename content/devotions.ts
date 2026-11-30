// Novenas and Devotions (DL7): a curated introduction at /novenas-and-devotions. Curate rather than recreate: each
// novena links to one publisher's complete, free text (content/resources.ts), and no novena text is copied here.
// Prayers already in the Prayer Companion are linked, not repeated. The few sentences below are original framing,
// labelled as such on the page. Sources, permissions and exclusions: docs/evidence/dl7-devotions-sources.md.
// When each novena falls comes from lib/devotions.ts (the calendar for movable feasts). Nothing here records
// anyone's novenas, intentions or progress (scripts/checks/devotions.mjs).
import { ccc } from "./topics/refs";

export const DEVOTIONS_HREF = "/novenas-and-devotions";

type Ref = { label: string; href: string };
/** Directory on Popular Piety and the Liturgy (Congregation for Divine Worship, 2001): one page, cited by paragraph. */
export const DIRECTORY_URL = "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html";
const dir = (paragraphs: string): Ref => ({ label: `Directory on Popular Piety ${paragraphs}`, href: DIRECTORY_URL });
const cccRef = (paragraphs: string, page: string): Ref => ({ label: `CCC ${paragraphs}`, href: ccc(page) });

export type Link_ = { href: string; label: string };

export type Novena = {
  id: string; // = lib/devotions.ts NOVENA_TIMINGS id
  name: string;
  about: string; // concise explanation
  purpose: string; // spiritual purpose
  begin: string; // how to begin
  resource: string; // the registry id of the complete text
  more?: string[]; // other registry ids (official prayers, documents)
  related: Link_[];
  sources: Ref[];
  /** Approved private revelation behind the devotion, shown with the Church's teaching on it. */
  privateRevelation?: true;
};

export const novenas: Novena[] = [
  {
    id: "holy-spirit",
    name: "Novena to the Holy Spirit",
    about: "The first novena: after the Ascension, the apostles prayed with Mary for nine days while they waited for the Spirit (Acts 1:14). The Church calls it the Pentecost novena.",
    purpose: "To ask for the gifts of the Holy Spirit and to prepare for Pentecost.",
    begin: "Begin on the Friday after Ascension Thursday and pray one day's prayer each day until the eve of Pentecost.",
    resource: "novena-holy-spirit-la-crosse",
    related: [{ href: "/prayer/essential-prayers#mary-angels", label: "Come, Holy Spirit (Prayer Companion)" }, { href: "/topic/discernment", label: "Discernment" }],
    sources: [dir("155"), { label: "Acts 1:12–14", href: "https://bible.usccb.org/bible/acts/1" }],
  },
  {
    id: "divine-mercy",
    name: "Divine Mercy Novena",
    about: "Nine days of the Divine Mercy Chaplet, each with its own intention, from Good Friday to the eve of the Second Sunday of Easter, which the Church also calls Divine Mercy Sunday.",
    purpose: "To trust in the mercy of Christ poured out in his death and resurrection, and to pray for others.",
    begin: "Begin on Good Friday. Each day, pray the Chaplet for that day's intention.",
    resource: "novena-divine-mercy-marians",
    related: [{ href: "/prayer/divine-mercy", label: "How to pray the Chaplet (Prayer Companion)" }],
    sources: [dir("154")],
    privateRevelation: true,
  },
  {
    id: "sacred-heart",
    name: "Novena to the Sacred Heart of Jesus",
    about: "Nine days before the Solemnity of the Sacred Heart. The U.S. bishops' novena draws each day from the Litany of the Sacred Heart.",
    purpose: "To know the love of Christ's Heart and to answer it with love for him and for others.",
    begin: "Begin nine days before the solemnity, or at any time: the bishops invite people to pray it whenever they wish.",
    resource: "novena-sacred-heart-usccb",
    more: ["usccb-litany-sacred-heart", "dilexit-nos"],
    related: [{ href: "#devotion-sacred-heart", label: "Devotion to the Sacred Heart" }],
    sources: [dir("166–173")],
  },
  {
    id: "st-joseph",
    name: "Novena to St. Joseph",
    about: "The U.S. bishops composed this novena for the nine days before the Solemnity of St. Joseph, the guardian of the Holy Family and patron of the universal Church.",
    purpose: "To learn from Joseph's faith, obedience and care for Jesus and Mary, and to ask his prayers for families, workers and the Church.",
    begin: "Begin on March 10 and pray one day each day until March 18.",
    resource: "novena-st-joseph-usccb",
    more: ["usccb-litany-st-joseph", "patris-corde"],
    related: [{ href: "/topic/joseph-husband-of-mary", label: "St. Joseph" }],
    sources: [dir("218–223")],
  },
  {
    id: "st-monica",
    name: "Novena to St. Monica",
    about: "St. Monica prayed for years for her son Augustine and her husband, and both turned to Christ. Her novena ends the day before her memorial on August 27.",
    purpose: "To persevere in prayer and love for family members, especially those far from the faith, and to trust God's timing.",
    begin: "Begin on August 18, or whenever you want to pray for someone you love.",
    resource: "novena-st-monica-la",
    related: [{ href: "/topic/monica", label: "St. Monica" }],
    sources: [],
  },
  {
    id: "st-therese",
    name: "Novena to St. Thérèse",
    about: "St. Thérèse of Lisieux taught the \"little way\": trusting God like a child and doing small things with great love. Her novena ends the day before her memorial on October 1.",
    purpose: "To grow in simple trust and in love shown through everyday things.",
    begin: "Begin on September 22, or at any time.",
    resource: "novena-st-therese-little-flower",
    related: [{ href: "/topic/therese-of-lisieux", label: "St. Thérèse of Lisieux" }],
    sources: [],
  },
  {
    id: "st-jude",
    name: "Novena to St. Jude",
    about: "St. Jude Thaddeus, one of the Twelve, is invoked as a patron of hope in difficult situations. The National Shrine of St. Jude in Chicago, run by the Claretians, holds solemn novenas through the year.",
    purpose: "To keep hoping and praying in hard times, with an apostle who knew Jesus.",
    begin: "Begin on October 19, before the feast of Sts. Simon and Jude, or at any time of need.",
    resource: "novena-st-jude-shrine",
    related: [{ href: "/topic/unanswered-prayer", label: "Why doesn't God answer my prayers?" }],
    sources: [],
  },
  {
    id: "christmas",
    name: "Christmas Novena",
    about: "Nine days of prayer before Christmas, from December 16. The Church's own \"O Antiphons\" (December 17–23) carry the same longing.",
    purpose: "To prepare to welcome Christ at Christmas with the prophets' hope.",
    begin: "Begin on December 16 and pray each day until Christmas Eve. A family can pray it together, perhaps at the Advent wreath.",
    resource: "novena-christmas-catholic-culture",
    more: ["usccb-o-antiphons"],
    related: [{ href: "/topic/advent", label: "Advent" }],
    sources: [dir("103")],
  },
];

export type Devotion = {
  id: string;
  name: string;
  about: string;
  practice: string;
  /** The Church's own liturgical celebration, where there is one. */
  liturgy?: string;
  /** A traditional custom (not an obligation or a liturgical feast). */
  custom?: string;
  links: Link_[];
  resources?: string[];
  sources: Ref[];
  privateRevelation?: true;
};

export const devotions: Devotion[] = [
  {
    id: "sacred-heart",
    name: "The Sacred Heart of Jesus",
    about: "Devotion to the love of Christ, shown in his Heart pierced on the Cross (John 19:34). The Church recommends personal and family consecration and the Litany of the Sacred Heart.",
    practice: "Pray the Litany or a prayer of consecration; honor an image of the Sacred Heart in the home.",
    liturgy: "The Solemnity of the Sacred Heart, on the Friday after the Second Sunday after Pentecost.",
    links: [],
    resources: ["usccb-litany-sacred-heart", "dilexit-nos"],
    sources: [dir("166–173")],
  },
  {
    id: "first-fridays",
    name: "First Fridays",
    about: "Going to Mass and receiving Communion on the first Friday of the month, in reparation and love, grew from St. Margaret Mary Alacoque's experiences. The Directory asks that it be understood within the Eucharist rather than by counting Fridays.",
    practice: "On the first Friday of the month, go to Mass and receive Communion worthily, going to Confession when needed.",
    custom: "A traditional practice, recommended but not required.",
    links: [{ href: "/topic/how-to-go-to-confession", label: "How to go to Confession" }],
    sources: [dir("171")],
    privateRevelation: true,
  },
  {
    id: "divine-mercy",
    name: "The Divine Mercy",
    about: "Devotion to the mercy of Christ, from the writings of St. Faustina Kowalska. The Church asks that it be understood in the light of the Easter liturgy.",
    practice: "Pray the Chaplet, often at three in the afternoon; trust in Christ and show mercy to others.",
    liturgy: "The Second Sunday of Easter, also called Divine Mercy Sunday.",
    links: [{ href: "/prayer/divine-mercy", label: "The Divine Mercy Chaplet (Prayer Companion)" }],
    sources: [dir("154")],
    privateRevelation: true,
  },
  {
    id: "rosary",
    name: "The Holy Rosary",
    about: "A Gospel prayer: with Mary, we pray the Our Father, Hail Marys and Glory Be while meditating on the life of Christ.",
    practice: "Pray all five decades, or even one, on any day.",
    liturgy: "Our Lady of the Rosary, October 7.",
    custom: "October is traditionally the month of the Rosary, and May is dedicated to Mary.",
    links: [{ href: "/prayer/rosary", label: "How to pray the Rosary (Prayer Companion)" }, { href: "/topic/the-rosary", label: "Why Catholics pray the Rosary" }],
    sources: [dir("191, 197–202")],
  },
  {
    id: "adoration",
    name: "Eucharistic Adoration",
    about: "Prayer before Jesus truly present in the Blessed Sacrament, which flows from the Mass and leads back to it.",
    practice: "Visit a church to pray before the tabernacle, or spend time at Exposition. Many parishes publish adoration hours.",
    links: [{ href: "/prayer/eucharist#adoration", label: "Before the Blessed Sacrament (Prayer Companion)" }, { href: "/topic/eucharistic-adoration", label: "Eucharistic Adoration" }],
    sources: [dir("164–165")],
  },
  {
    id: "immaculate-heart",
    name: "The Immaculate Heart of Mary",
    about: "Mary \"kept all these things, reflecting on them in her heart\" (Luke 2:19). Devotion to her heart leads to her Son.",
    practice: "Ask Mary's prayers, entrust yourself and your family to her, and pray the Rosary.",
    liturgy: "The memorial of the Immaculate Heart of Mary, on the day after the Solemnity of the Sacred Heart.",
    links: [{ href: "/prayer/marian", label: "Praying with Mary (Prayer Companion)" }, { href: "/topic/why-honor-mary", label: "Why Catholics honor Mary" }],
    sources: [dir("174")],
  },
  {
    id: "first-saturdays",
    name: "First Saturdays",
    about: "Linked to the apparitions at Fatima, which the Church has approved. The Directory asks, as for First Fridays, that it be centered on the Eucharist rather than on counting Saturdays.",
    practice: "On the first Saturday of the month: Confession, Communion, the Rosary and time with its mysteries, in reparation and love.",
    custom: "A traditional practice, recommended but not required.",
    links: [{ href: "/prayer/rosary", label: "The Rosary (Prayer Companion)" }],
    resources: ["st-cdf-fatima-2000"],
    sources: [dir("174")],
    privateRevelation: true,
  },
  {
    id: "stations",
    name: "The Stations of the Cross",
    about: "Following Jesus on his way to Calvary, stopping at fourteen moments to pray.",
    practice: "Pray them in church or at home, especially on the Fridays of Lent.",
    custom: "Many parishes pray them together on Fridays in Lent.",
    links: [{ href: "/prayer/stations-of-the-cross", label: "The Stations of the Cross (Prayer Companion)" }, { href: "/topic/lent", label: "Lent" }],
    sources: [dir("131–135")],
  },
  {
    id: "seven-sorrows",
    name: "The Seven Sorrows of Mary",
    about: "Christian piety remembers seven sorrows of Mary, from Simeon's prophecy (Luke 2:35) to Jesus' burial. The Church has approved the Via Matris, a Way of the Mother of Sorrows modeled on the Stations.",
    practice: "Meditate on each sorrow with a Hail Mary, asking Mary to stand with you as she stood by the Cross.",
    liturgy: "Our Lady of Sorrows, September 15.",
    links: [{ href: "/prayer/marian", label: "Praying with Mary (Prayer Companion)" }],
    sources: [dir("136–137, 145")],
  },
  {
    id: "holy-souls",
    name: "The Holy Souls in Purgatory",
    about: "The Church has always prayed for the dead (CCC 958). We can help them with prayer, the Mass offered for them, almsgiving and indulgences (CCC 1032, 1479).",
    practice: "Pray \"Eternal rest\" for those who have died, have a Mass offered, and visit their graves.",
    liturgy: "All Souls' Day, November 2.",
    custom: "A novena for the dead before November 2, prayer through the week after it, and visits to cemeteries.",
    links: [{ href: "/prayer/essential-prayers#departed", label: "Eternal rest (Prayer Companion)" }, { href: "/topic/purgatory", label: "Purgatory" }, { href: "/topic/coping-with-grief", label: "Coping with grief" }],
    sources: [dir("256–260"), cccRef("958", "__P2B"), cccRef("1032", "__P2N"), cccRef("1471, 1479", "__P4G")],
  },
  {
    id: "precious-blood",
    name: "The Precious Blood of Jesus",
    about: "Devotion to the Blood that Christ shed for our redemption and gives us in the Eucharist (1 Peter 1:18–19).",
    practice: "Thank Christ for his sacrifice at Mass and in Communion, where his Precious Blood is offered.",
    custom: "In some places the feast of the Most Precious Blood is still kept on July 1.",
    links: [{ href: "/topic/real-presence", label: "The Real Presence" }],
    sources: [dir("175–179")],
  },
  {
    id: "st-joseph",
    name: "St. Joseph",
    about: "The guardian of the Holy Family, the just man who protected Jesus and Mary, and patron of the universal Church.",
    practice: "Pray the Litany of St. Joseph, or ask his prayers for your family and work. Wednesdays are traditionally dedicated to him.",
    liturgy: "St. Joseph, March 19 (solemnity), and St. Joseph the Worker, May 1.",
    links: [{ href: "/topic/joseph-husband-of-mary", label: "St. Joseph" }],
    resources: ["usccb-litany-st-joseph", "patris-corde"],
    sources: [dir("218–223")],
  },
];

/** Discovery by life circumstance: each points to existing prayers, topics and the novenas and devotions above.
 *  Group ids are the Faith & Life groups (content/faith-and-life.ts). None promises an outcome. */
export type Circumstance = { id: string; title: string; lifeGroup: string; text: string; novenas: string[]; devotions: string[]; links: Link_[] };
export const circumstances: Circumstance[] = [
  {
    id: "family", title: "Family and loved ones", lifeGroup: "family",
    text: "St. Monica prayed for her family for years; St. Joseph cared for the Holy Family. Many families consecrate their home to the Sacred Heart.",
    novenas: ["st-monica", "st-joseph"], devotions: ["sacred-heart"],
    links: [{ href: "/prayer/seasons-of-life#family", label: "Prayers for marriage, family and parenting" }],
  },
  {
    id: "work", title: "Work and finances", lifeGroup: "work",
    text: "St. Joseph, a working man, is the Church's patron of workers. Prayer goes together with practical steps and asking for help.",
    novenas: ["st-joseph"], devotions: ["st-joseph"],
    links: [{ href: "/prayer/seasons-of-life#hardship", label: "Prayers in financial hardship and work" }, { href: "/topic/money-worries-and-job-loss", label: "Money worries and job loss" }],
  },
  {
    id: "healing", title: "Healing and illness", lifeGroup: "suffering",
    text: "Christ cares for the sick, and the Church gives them a sacrament of their own. Pray, and keep seeing your doctor: devotion never replaces medical care.",
    novenas: ["sacred-heart"], devotions: ["divine-mercy"],
    links: [{ href: "/prayer/seasons-of-life#illness", label: "Prayers in illness" }, { href: "/topic/anointing-of-the-sick", label: "Anointing of the Sick" }],
  },
  {
    id: "grief", title: "Grief and loss", lifeGroup: "grief",
    text: "The Church prays for those who have died and with those who mourn. Grief is not a lack of faith.",
    novenas: [], devotions: ["holy-souls", "seven-sorrows"],
    links: [{ href: "/prayer/seasons-of-life#grief", label: "Prayers in grief" }, { href: "/topic/coping-with-grief", label: "Coping with grief" }],
  },
  {
    id: "peace", title: "Peace and guidance", lifeGroup: "fear",
    text: "The Holy Spirit is the Counselor Jesus promised. Quiet time before the Blessed Sacrament can help in a decision or a worry.",
    novenas: ["holy-spirit"], devotions: ["adoration"],
    links: [{ href: "/prayer/seasons-of-life#guidance", label: "Prayers for guidance" }, { href: "/topic/trusting-god-when-anxious", label: "Trusting God when anxious" }],
  },
  {
    id: "mercy", title: "Mercy and forgiveness", lifeGroup: "mercy",
    text: "God's mercy is greater than any sin. It is given above all in the sacrament of Confession.",
    novenas: ["divine-mercy"], devotions: ["divine-mercy", "first-fridays"],
    links: [{ href: "/examination-of-conscience", label: "Examination of Conscience" }, { href: "/prayer/seasons-of-life#forgiveness", label: "Prayers for forgiveness" }],
  },
  {
    id: "difficult", title: "Difficult circumstances", lifeGroup: "suffering",
    text: "St. Jude is invoked as a patron of hope, and Mary stood by the Cross. God hears every prayer, even when the answer is not the one we hoped for.",
    novenas: ["st-jude"], devotions: ["stations", "seven-sorrows"],
    links: [{ href: "/topic/unanswered-prayer", label: "Why doesn't God answer my prayers?" }, { href: "/prayer/seasons-of-life#anxiety", label: "Prayers in fear and anxiety" }],
  },
  {
    id: "closer", title: "Growing closer to God", lifeGroup: "purpose",
    text: "Devotions are ways of friendship with God. Start small: one decade of the Rosary, a short visit to a church, or St. Thérèse's little way.",
    novenas: ["st-therese", "christmas"], devotions: ["rosary", "adoration"],
    links: [{ href: "/topic/how-to-pray", label: "How to pray" }, { href: "/prayer", label: "Prayer Companion" }],
  },
];

/** Seasonal associations. `liturgy` items are the Church's own celebrations (from the calendar); `custom` items are
 *  traditional, optional practices. Neither creates an obligation. */
export const seasonal: { id: string; season: string; liturgy: string[]; custom: string[]; novenas: string[]; devotions: string[] }[] = [
  { id: "advent", season: "Advent and Christmas", liturgy: ["The Immaculate Conception, December 8, patronal feast of the United States", "The \"O Antiphons\" at Evening Prayer, December 17–23", "Christmas"], custom: ["The Advent wreath", "The Christmas novena, December 16–24"], novenas: ["christmas"], devotions: [] },
  { id: "lent", season: "Lent and Holy Week", liturgy: ["Ash Wednesday", "Palm Sunday and the Paschal Triduum"], custom: ["The Stations of the Cross on Fridays"], novenas: [], devotions: ["stations", "seven-sorrows"] },
  { id: "easter", season: "Easter Time", liturgy: ["The Second Sunday of Easter, also called Divine Mercy Sunday", "The Ascension and Pentecost"], custom: ["The Divine Mercy novena, from Good Friday", "The Pentecost novena, after the Ascension"], novenas: ["divine-mercy", "holy-spirit"], devotions: ["divine-mercy"] },
  { id: "june", season: "The Sacred Heart", liturgy: ["The Solemnity of the Sacred Heart and, the next day, the Immaculate Heart of Mary"], custom: ["First Fridays"], novenas: ["sacred-heart"], devotions: ["sacred-heart", "immaculate-heart", "first-fridays"] },
  { id: "marian", season: "Marian observances", liturgy: ["Our Lady of Sorrows, September 15", "Our Lady of the Rosary, October 7", "The Assumption, August 15"], custom: ["May as Mary's month and October as the month of the Rosary", "First Saturdays"], novenas: [], devotions: ["rosary", "immaculate-heart", "first-saturdays"] },
  { id: "november", season: "November and the faithful departed", liturgy: ["All Saints, November 1", "All Souls' Day, November 2"], custom: ["A novena for the dead before November 2", "Visiting cemeteries"], novenas: [], devotions: ["holy-souls"] },
  { id: "saints", season: "Saints' days", liturgy: ["St. Joseph, March 19", "St. Monica, August 27", "St. Thérèse, October 1", "Sts. Simon and Jude, October 28"], custom: ["A novena in the nine days before the feast"], novenas: ["st-joseph", "st-monica", "st-therese", "st-jude"], devotions: ["st-joseph"] },
];

/** Theological safeguards shown on the page, each with its source. Original wording. */
export const safeguards: { text: string; refs: Ref[] }[] = [
  { text: "Novenas and devotions are optional. They are good and recommended, but no one is obliged to pray any particular one.", refs: [dir("11–12"), cccRef("1674–1676", "__P58")] },
  { text: "They never replace Mass, the sacraments or ordinary Christian life. They come from the liturgy and lead back to it.", refs: [cccRef("1675", "__P58")] },
  { text: "Prayer is not magic or a transaction. Counting prayers or days does not make them work; what matters is a heart turned to God.", refs: [cccRef("2111", "__P7E")] },
  { text: "God is our Father, not a vending machine. He hears every prayer, but he is not obliged to grant what we ask, and he knows what we need.", refs: [cccRef("2735–2737", "__P9R")] },
  { text: "The saints pray for us; every grace comes from God through Christ, the one mediator.", refs: [cccRef("956", "__P2B")] },
  { text: "Approved private revelations, such as those behind the Divine Mercy, First Fridays and First Saturdays, can help us live the Gospel, but they are not part of the deposit of faith, and no one is bound to believe them.", refs: [cccRef("67", "__PH")] },
  { text: "Missing a day of a novena is not a failure. Simply continue, or pray the missed day later; there is no need to start over or to worry.", refs: [] },
  { text: "Promises attached to some devotions and prayer cards (\"never known to fail\", guaranteed results) are not Church teaching. Indulgences are real, but the conditions are set by the Church's current Manual of Indulgences, not by old prayer books.", refs: [cccRef("1471", "__P4G")] },
];

/** Candidates from the DL7 brief that were not included, and why (see the evidence file). */
export const notIncluded: { name: string; reason: string }[] = [
  { name: "Mary, Undoer of Knots", reason: "No official text: the novena commonly used was written in 1997, its rights could not be established, and no shrine or bishops' conference publishes an authoritative version." },
  { name: "Our Lady of Perpetual Help", reason: "The Redemptorists' perpetual novena exists in several differing versions, and no freely available official text was found." },
];
