// Seasonal Spiritual Journeys (DL8): seven guided collections of existing Catholic Companion resources at
// /spiritual-journeys. Curate rather than recreate: each journey links topics, prayers, Bible studies, novenas and
// devotions that already exist, and adds only a few original sentences (labelled on the page as written for Catholic
// Companion). Which journey is current comes from the calendar (lib/journeys.ts). Nothing here tracks anyone: no
// progress, checklists or stored reflections (scripts/checks/journeys.mjs). Audit: docs/evidence/dl8-journeys.md.
import type { JourneyId } from "@/lib/journeys";
import { ccc } from "./topics/refs";

export const JOURNEYS_HREF = "/spiritual-journeys";

export type Link_ = { href: string; label: string };
/** A Sunday or celebration with a study in each year (A, B, C) or one study for every year. */
export type StudyRef = { label: string; ids: string | [string, string, string] };
/** Kinds, shown on the page: the Church's own celebration or law, an optional practice, a popular custom, or a
 *  suggestion written for Catholic Companion. */
export type Invitation = { kind: "obligation" | "practice" | "custom" | "suggestion"; text: string; link?: Link_ };
/** Guidance for a particular day or week, matched by the calendar's celebration id or subdivision. */
export type Moment = { celebrations?: string[]; subdivision?: string; novena?: true; title: string; text: string; links: Link_[] };

export type Journey = {
  id: JourneyId;
  title: string;
  theme: string;
  /** How the Church classifies the time (the journey is a way to browse, not a liturgical category). */
  classification: string;
  about: string;
  significance: string;
  cccRefs: { label: string; href: string }[];
  scripture: Link_[];
  studies: StudyRef[];
  prayers: Link_[];
  devotions: Link_[];
  teaching: string[]; // topic slugs
  sacraments: Link_[];
  invitations: Invitation[];
  questions: string[];
  moments: Moment[];
  more?: Link_[];
  /** A safeguard shown at the top of the journey. */
  notice?: { text: string; link: Link_ };
};

const bible = (book: string, chapter: number, label: string): Link_ => ({ href: `https://bible.usccb.org/bible/${book}/${chapter}`, label });
const study = (id: string) => `/bible-study#study-${id}`;
const nd = (anchor: string, label: string): Link_ => ({ href: `/novenas-and-devotions#${anchor}`, label });
const THIS_SUNDAY: Link_ = { href: "/bible-study#this-sunday", label: "This Sunday's Bible study" };
const C = (label: string, page: string) => ({ label: `CCC ${label}`, href: ccc(page) });

export const journeys: Journey[] = [
  {
    id: "advent",
    title: "Advent",
    theme: "Preparing our hearts for Christ",
    classification: "A liturgical season: the four Sundays before Christmas, beginning the Church's year.",
    about: "Advent prepares for Christmas and looks ahead to Christ's coming again at the end of time.",
    significance: "It is a time of hope and watchful prayer, with an element of repentance, so that Christ finds room in us.",
    cccRefs: [C("524", "__P1L")],
    scripture: [bible("isaiah", 40, "Isaiah 40: Comfort my people"), bible("luke", 1, "Luke 1: The Annunciation"), bible("mark", 13, "Mark 13: Be watchful")],
    studies: [
      { label: "First Sunday of Advent", ids: ["L1", "L2", "L3"] },
      { label: "Second Sunday of Advent", ids: ["L4", "L5", "L6"] },
      { label: "Third Sunday of Advent (Gaudete)", ids: ["L7", "L8", "L9"] },
      { label: "Fourth Sunday of Advent", ids: ["L10", "L11", "L12"] },
    ],
    prayers: [{ href: "/prayer/marian#angelus", label: "The Angelus" }, { href: "/prayer/scripture", label: "Praying with Scripture" }, { href: "/prayer/liturgy-of-the-hours", label: "The Liturgy of the Hours" }],
    devotions: [nd("novena-christmas", "The Christmas Novena (December 16–24)"), nd("devotion-rosary", "The Rosary")],
    teaching: ["advent", "incarnation", "who-is-mary", "joseph-husband-of-mary"],
    sacraments: [{ href: "/examination-of-conscience", label: "Examination of Conscience" }, { href: "/topic/how-to-go-to-confession", label: "Confession before Christmas" }],
    invitations: [
      { kind: "obligation", text: "Sunday Mass, and Mass on the Immaculate Conception (December 8), a holy day of obligation in the United States in most years.", link: { href: "/liturgical-calendar", label: "Check the calendar" } },
      { kind: "custom", text: "An Advent wreath at home. Many families name its candles hope, peace, joy and love; these names are a popular custom, not part of the liturgy." },
      { kind: "practice", text: "Make a good Confession before Christmas." },
      { kind: "suggestion", text: "Set aside a few quiet minutes each day, and give something to someone in need." },
    ],
    questions: ["Where do I most need Christ to come into my life this year?", "What could I set aside to make room for prayer?"],
    moments: [
      { celebrations: ["advent-3"], title: "Gaudete Sunday", text: "The Third Sunday of Advent is a Sunday of joy: the Lord is near.", links: [] },
      { celebrations: ["immaculate-conception"], title: "The Immaculate Conception", text: "Mary, preserved from all sin from her conception, is the patroness of the United States.", links: [{ href: "/topic/who-is-mary", label: "Mary" }] },
      { subdivision: "late-advent", title: "The last days before Christmas", text: "From December 17 the Church prays the \"O Antiphons\" at Evening Prayer, and many pray the Christmas Novena.", links: [nd("novena-christmas", "The Christmas Novena")] },
    ],
  },
  {
    id: "christmas",
    title: "Christmas",
    theme: "Celebrating the Incarnation",
    classification: "A liturgical season: Christmas Time, from Evening Prayer on Christmas Eve to the Baptism of the Lord.",
    about: "Christmas Time celebrates the Word made flesh: Jesus' birth, the Holy Family, Mary the Mother of God, the Epiphany and the Baptism of the Lord.",
    significance: "The Church keeps Christmas as a season, not a single day. It continues after the civil holiday is over.",
    cccRefs: [C("525–528", "__P1L"), C("535–537", "__P1L")],
    scripture: [bible("luke", 2, "Luke 2: The birth of Jesus"), bible("john", 1, "John 1: The Word became flesh"), bible("matthew", 2, "Matthew 2: The Magi")],
    studies: [
      { label: "Christmas: Mass during the Night", ids: "L14" },
      { label: "Christmas: Mass during the Day", ids: "L16" },
      { label: "The Holy Family", ids: ["L17-A", "L17-B", "L17-C"] },
      { label: "Mary, the Holy Mother of God", ids: "L18" },
      { label: "The Epiphany", ids: "L20" },
      { label: "The Baptism of the Lord", ids: ["L21-A", "L21-B", "L21-C"] },
    ],
    prayers: [{ href: "/prayer/marian", label: "Praying with Mary" }, { href: "/prayer/eucharist", label: "The Eucharist" }],
    devotions: [nd("devotion-rosary", "The Rosary (the Joyful Mysteries)")],
    teaching: ["christmas", "epiphany", "incarnation", "mother-of-god", "baptism"],
    sacraments: [{ href: "/topic/baptism", label: "Baptism: remember your own" }, { href: "/topic/why-go-to-mass-on-sunday", label: "Sunday Mass" }],
    invitations: [
      { kind: "obligation", text: "Mass on Christmas, and usually on Mary, the Holy Mother of God (January 1). The calendar shows each year's obligation.", link: { href: "/liturgical-calendar", label: "Check the calendar" } },
      { kind: "custom", text: "Keep the crib and decorations through Christmas Time, and bless your home at Epiphany." },
      { kind: "suggestion", text: "Visit someone who is alone, and find out the date of your Baptism." },
    ],
    questions: ["What does it mean to me that God became a child?", "How can my family imitate the Holy Family?"],
    moments: [
      { celebrations: ["christmas"], title: "The Nativity of the Lord", text: "Christmas has four Masses, each with its own readings.", links: [{ href: "/topic/christmas", label: "Christmas" }, { href: study("L16"), label: "Christmas Bible study" }] },
      { celebrations: ["holy-family"], title: "The Holy Family", text: "Jesus grew up in a family; every family can learn from Nazareth.", links: [{ href: "/topic/raising-children-in-faith", label: "Raising children in faith" }] },
      { celebrations: ["mary-mother-of-god"], title: "Mary, the Holy Mother of God", text: "The octave of Christmas ends with Mary, who bore the Son of God.", links: [{ href: "/topic/mother-of-god", label: "Mother of God" }] },
      { celebrations: ["epiphany"], title: "The Epiphany", text: "Christ is revealed to the nations, represented by the Magi.", links: [{ href: "/topic/epiphany", label: "The Epiphany" }, { href: study("L20"), label: "Epiphany Bible study" }] },
      { celebrations: ["baptism-of-the-lord"], title: "The Baptism of the Lord", text: "Christmas Time ends; Ordinary Time begins the next day.", links: [{ href: "/topic/baptism", label: "Baptism" }] },
    ],
  },
  {
    id: "ordinary",
    title: "Ordinary Time",
    theme: "Growing in everyday holiness",
    classification: "A liturgical season: the weeks between the Baptism of the Lord and Lent, and from Pentecost to Advent. \"Ordinary\" means counted (ordinal), not unimportant.",
    about: "In Ordinary Time the Church follows Jesus' public life and teaching, Sunday by Sunday, through one Gospel each year.",
    significance: "It is the time for everyday discipleship: prayer, Scripture, the virtues and charity in the ordinary circumstances of life.",
    cccRefs: [C("1163–1173", "__P39"), C("2013", "__P71")],
    scripture: [bible("matthew", 5, "Matthew 5: The Beatitudes"), bible("luke", 10, "Luke 10: The Good Samaritan"), bible("1corinthians", 13, "1 Corinthians 13: Love")],
    studies: [
      { label: "The Most Holy Trinity", ids: ["L164", "L165", "L166"] },
      { label: "The Body and Blood of Christ", ids: ["L167", "L168", "L169"] },
      { label: "Christ the King", ids: ["L160", "L161", "L162"] },
    ],
    prayers: [{ href: "/prayer/morning", label: "Morning prayer" }, { href: "/prayer/through-the-day", label: "Prayer through the day" }, { href: "/prayer/evening", label: "Evening prayer" }],
    devotions: [nd("devotion-sacred-heart", "The Sacred Heart"), nd("devotion-adoration", "Eucharistic Adoration"), nd("devotion-holy-souls", "Praying for the dead (November)")],
    teaching: ["virtues", "daily-spiritual-life", "what-is-catholic-social-teaching", "discovering-your-vocation"],
    sacraments: [{ href: "/topic/why-go-to-mass-on-sunday", label: "Sunday Mass" }, { href: "/topic/how-to-go-to-confession", label: "Regular Confession" }],
    invitations: [
      { kind: "obligation", text: "Sunday Mass, every week.", link: { href: "/topic/why-go-to-mass-on-sunday", label: "Why Sunday Mass" } },
      { kind: "practice", text: "Read the coming Sunday's Gospel during the week." },
      { kind: "suggestion", text: "Choose one virtue to practice for a month, and one work of mercy." },
    ],
    questions: ["Where is God asking me to be faithful in small things?", "Whom could I serve this week?"],
    moments: [
      { celebrations: ["trinity"], title: "The Most Holy Trinity", text: "The Sunday after Pentecost celebrates the one God, Father, Son and Holy Spirit.", links: [] },
      { celebrations: ["corpus-christi"], title: "The Body and Blood of Christ", text: "A celebration of the Eucharist; many parishes hold processions and adoration.", links: [nd("devotion-adoration", "Eucharistic Adoration")] },
      { celebrations: ["sacred-heart"], title: "The Sacred Heart of Jesus", text: "A solemnity of Christ's love.", links: [nd("devotion-sacred-heart", "The Sacred Heart")] },
      { celebrations: ["all-saints", "all-souls"], title: "All Saints and All Souls", text: "November begins by honoring all the saints and praying for all the faithful departed.", links: [nd("devotion-holy-souls", "The Holy Souls"), { href: "/topic/purgatory", label: "Purgatory" }] },
      { celebrations: ["christ-the-king"], title: "Christ the King", text: "The last Sunday of the Church's year: Christ reigns by serving.", links: [] },
    ],
    more: [{ href: "/bible-study#browse", label: "Every Ordinary Time Sunday study" }, { href: "/category/mary-and-the-saints", label: "Saints and Martyrs" }],
  },
  {
    id: "lent",
    title: "Lent",
    theme: "Returning to God",
    classification: "A liturgical season: from Ash Wednesday to the Mass of the Lord's Supper on Holy Thursday. Holy Week is its last week.",
    about: "Lent prepares for Easter through prayer, fasting and almsgiving, and prepares those to be baptized at the Easter Vigil.",
    significance: "It is a time of conversion: turning back to God with the whole heart, trusting his mercy.",
    cccRefs: [C("1434–1438", "__P4B"), C("540", "__P1L")],
    scripture: [bible("joel", 2, "Joel 2: Return to me with your whole heart"), bible("matthew", 6, "Matthew 6: Prayer, fasting and almsgiving"), bible("luke", 15, "Luke 15: The prodigal son")],
    studies: [
      { label: "First Sunday of Lent", ids: ["L22", "L23", "L24"] },
      { label: "Second Sunday of Lent", ids: ["L25", "L26", "L27"] },
      { label: "Third Sunday of Lent", ids: ["L28", "L29", "L30"] },
      { label: "Fourth Sunday of Lent", ids: ["L31", "L32", "L33"] },
      { label: "Fifth Sunday of Lent", ids: ["L34", "L35", "L36"] },
    ],
    prayers: [{ href: "/prayer/stations-of-the-cross", label: "The Stations of the Cross" }, { href: "/prayer/divine-mercy", label: "The Divine Mercy Chaplet" }, { href: "/prayer/seasons-of-life#forgiveness", label: "Prayers for forgiveness" }],
    devotions: [nd("devotion-stations", "The Stations of the Cross"), nd("devotion-seven-sorrows", "The Seven Sorrows of Mary"), nd("novena-st-joseph", "The St. Joseph Novena (March 10–18)")],
    teaching: ["lent", "fasting-and-abstinence", "confession", "why-did-jesus-die"],
    notice: { text: "Penance should never harm your health. If fasting is unsafe for you, or Lent makes you anxious or scrupulous, talk with a doctor and a priest; the Church does not ask the impossible.", link: { href: "/examination-of-conscience#peace", label: "If examining your conscience makes you anxious" } },
    sacraments: [{ href: "/examination-of-conscience", label: "Examination of Conscience" }, { href: "/topic/how-to-go-to-confession", label: "How to go to Confession" }],
    invitations: [
      { kind: "obligation", text: "In the United States: fasting and abstinence on Ash Wednesday and Good Friday, and abstinence from meat on the Fridays of Lent. Ages, health and other exceptions apply.", link: { href: "/topic/fasting-and-abstinence", label: "Who is bound, and who is excused" } },
      { kind: "obligation", text: "Confess serious sins at least once a year, and receive Communion at least once in Easter Time.", link: { href: "/topic/confession", label: "Confession" } },
      { kind: "practice", text: "Choose a little more prayer, a simple fast and a gift to the poor. Choose what you can sustain; Lent is not a test." },
      { kind: "custom", text: "The Stations of the Cross on Fridays in many parishes." },
    ],
    questions: ["What is God inviting me to turn away from, and to turn toward?", "Whom do I need to forgive, or ask forgiveness from?"],
    moments: [
      { celebrations: ["ash-wednesday"], title: "Ash Wednesday", text: "Lent begins. Today is a day of fasting and abstinence for those bound by it.", links: [{ href: "/topic/fasting-and-abstinence", label: "Fasting and abstinence" }] },
      { celebrations: ["lent-4"], title: "Laetare Sunday", text: "Midway through Lent, a Sunday of joy as Easter draws near.", links: [] },
      { celebrations: ["joseph-spouse"], title: "St. Joseph", text: "A solemnity within Lent.", links: [{ href: "/topic/joseph-husband-of-mary", label: "St. Joseph" }] },
      { celebrations: ["annunciation"], title: "The Annunciation", text: "The Word became flesh in Mary's womb.", links: [{ href: "/topic/incarnation", label: "The Incarnation" }] },
    ],
  },
  {
    id: "holy-week",
    title: "Holy Week and the Paschal Triduum",
    theme: "Walking with Jesus",
    classification: "Holy Week runs from Palm Sunday to Holy Saturday; until Holy Thursday evening it is the last part of Lent. The Paschal Triduum is its own time: from the evening Mass of the Lord's Supper on Holy Thursday to Evening Prayer on Easter Sunday.",
    about: "The Church follows Jesus into Jerusalem, to the Last Supper, the Cross and the tomb, and keeps vigil for his Resurrection.",
    significance: "The Triduum is the high point of the whole liturgical year. Its liturgies are best prayed in person with your parish.",
    cccRefs: [C("1168–1169", "__P39"), C("597–598", "__P1O")],
    scripture: [bible("mark", 11, "Mark 11: The entry into Jerusalem"), bible("john", 13, "John 13: The washing of the feet"), bible("john", 19, "John 19: The Passion")],
    studies: [
      { label: "Palm Sunday", ids: ["L38-A", "L38-B", "L38-C"] },
      { label: "Holy Thursday", ids: "L39" },
      { label: "Good Friday", ids: "L40" },
      { label: "The Easter Vigil", ids: ["L41-A", "L41-B", "L41-C"] },
    ],
    prayers: [{ href: "/prayer/stations-of-the-cross", label: "The Stations of the Cross" }, { href: "/prayer/eucharist#adoration", label: "Before the Blessed Sacrament" }, { href: "/prayer/divine-mercy", label: "The Divine Mercy Chaplet" }],
    devotions: [nd("novena-divine-mercy", "The Divine Mercy Novena (from Good Friday)"), nd("devotion-seven-sorrows", "The Seven Sorrows of Mary")],
    teaching: ["holy-week", "why-did-jesus-die", "was-jesus-crucified", "easter-vigil"],
    notice: { text: "The Passion accounts must never be read as blaming the Jewish people, then or now. The Church teaches that all sinners share responsibility for Christ's sufferings (CCC 597–598).", link: { href: "/topic/was-jesus-crucified", label: "The Crucifixion" } },
    sacraments: [{ href: "/topic/what-is-the-eucharist", label: "The Eucharist, instituted on Holy Thursday" }, { href: "/topic/how-to-go-to-confession", label: "Confession before Easter" }],
    invitations: [
      { kind: "obligation", text: "Good Friday is a day of fasting and abstinence for those bound by it.", link: { href: "/topic/fasting-and-abstinence", label: "Fasting and abstinence" } },
      { kind: "practice", text: "Take part in the Triduum liturgies: the Mass of the Lord's Supper, the Celebration of the Lord's Passion and the Easter Vigil. They are not holy days of obligation, but they are the heart of the year." },
      { kind: "custom", text: "Visit the altar of repose on Holy Thursday night, and keep Holy Saturday quiet." },
    ],
    questions: ["Where am I in the Passion story: with the disciples who fled, with Mary at the Cross, with the women at the tomb?", "What does Jesus' love to the end ask of me?"],
    moments: [
      { celebrations: ["palm-sunday"], title: "Palm Sunday", text: "Two Gospels: Jesus' entry into Jerusalem, and the Passion.", links: [{ href: "/topic/holy-week", label: "Holy Week" }] },
      { celebrations: ["holy-thursday"], title: "Holy Thursday", text: "Lent ends with the evening Mass of the Lord's Supper, which begins the Triduum.", links: [{ href: study("L39"), label: "Holy Thursday Bible study" }] },
      { celebrations: ["good-friday"], title: "Good Friday", text: "No Mass is celebrated; the Church gathers for the Celebration of the Lord's Passion.", links: [{ href: study("L40"), label: "Good Friday Bible study" }] },
      { celebrations: ["holy-saturday"], title: "Holy Saturday", text: "The Church waits at the tomb; after nightfall, the Easter Vigil begins.", links: [{ href: "/topic/easter-vigil", label: "The Easter Vigil" }] },
    ],
  },
  {
    id: "easter",
    title: "Easter",
    theme: "Living in the hope of the Resurrection",
    classification: "A liturgical season: the fifty days from Easter Sunday to Pentecost, celebrated as one great Sunday.",
    about: "Easter Time celebrates Christ risen from the dead, his appearances to the disciples, and the new life of Baptism.",
    significance: "Christian hope rests on the Resurrection. The newly baptized and all the faithful are invited to live as people made new.",
    cccRefs: [C("638–655", "__P1S"), C("1168–1169", "__P39")],
    scripture: [bible("john", 20, "John 20: The empty tomb"), bible("luke", 24, "Luke 24: The road to Emmaus"), bible("acts", 2, "Acts 2: The first Christians")],
    studies: [
      { label: "Easter Sunday", ids: ["L42-A", "L42-B", "L42-C"] },
      { label: "Divine Mercy Sunday", ids: ["L43", "L44", "L45"] },
      { label: "The Ascension", ids: ["L58-A", "L58-B", "L58-C"] },
    ],
    prayers: [{ href: "/prayer/marian#angelus", label: "The Regina Caeli (in place of the Angelus)" }, { href: "/prayer/divine-mercy", label: "The Divine Mercy Chaplet" }, { href: "/prayer/eucharist", label: "The Eucharist" }],
    devotions: [nd("devotion-divine-mercy", "The Divine Mercy"), nd("devotion-rosary", "The Rosary (the Glorious Mysteries)")],
    teaching: ["resurrection", "ascension", "baptism", "heaven"],
    sacraments: [{ href: "/topic/baptism", label: "Baptism: renew your promises" }, { href: "/topic/what-is-the-eucharist", label: "Easter Communion" }],
    invitations: [
      { kind: "obligation", text: "Receive Communion at least once during Easter Time.", link: { href: "/topic/what-is-the-eucharist", label: "The Eucharist" } },
      { kind: "practice", text: "Keep the joy of Easter for fifty days, not one; pray the Regina Caeli." },
      { kind: "suggestion", text: "Welcome someone who was baptized or received into the Church at Easter." },
    ],
    questions: ["Where do I need the hope of the Resurrection?", "How does my Baptism shape the way I live?"],
    moments: [
      { celebrations: ["easter"], subdivision: "octave-of-easter", title: "The Octave of Easter", text: "The eight days from Easter Sunday are celebrated as solemnities of the Lord.", links: [{ href: "/topic/resurrection", label: "The Resurrection" }] },
      { celebrations: ["easter-2"], title: "Divine Mercy Sunday", text: "The Second Sunday of Easter, also called Divine Mercy Sunday.", links: [nd("devotion-divine-mercy", "The Divine Mercy")] },
      { celebrations: ["ascension"], title: "The Ascension", text: "Christ ascends to the Father. Most U.S. provinces celebrate the Ascension on the Seventh Sunday of Easter; a few keep it on the Thursday before.", links: [{ href: "/topic/ascension", label: "The Ascension" }] },
    ],
  },
  {
    id: "pentecost",
    title: "Pentecost",
    theme: "Growing in the Holy Spirit",
    classification: "Not a separate season: Pentecost Sunday concludes Easter Time, and the days before it are the Church's original novena.",
    about: "Pentecost celebrates the Holy Spirit poured out on Mary and the apostles, and the beginning of the Church's mission.",
    significance: "The same Spirit is given in Baptism and Confirmation, with his gifts and fruits, so that we can live and share the Gospel.",
    cccRefs: [C("731–732", "__P24"), C("1830–1832", "__P67"), C("849", "__P29")],
    scripture: [bible("acts", 1, "Acts 1: Praying together in the upper room"), bible("acts", 2, "Acts 2: Pentecost"), bible("galatians", 5, "Galatians 5: The fruit of the Spirit")],
    studies: [
      { label: "Pentecost: Vigil Mass", ids: "L62" },
      { label: "Pentecost: Mass during the Day", ids: ["L63-A", "L63-B", "L63-C"] },
    ],
    prayers: [{ href: "/prayer/essential-prayers#mary-angels", label: "Come, Holy Spirit" }, { href: "/prayer/seasons-of-life#guidance", label: "Prayers for guidance" }],
    devotions: [nd("novena-holy-spirit", "The Novena to the Holy Spirit")],
    teaching: ["pentecost", "who-is-the-holy-spirit", "confirmation", "what-is-the-church"],
    sacraments: [{ href: "/topic/confirmation", label: "Confirmation" }, { href: "/topic/baptism", label: "Baptism" }],
    invitations: [
      { kind: "obligation", text: "Pentecost is a Sunday: Mass, as every Sunday." },
      { kind: "practice", text: "Pray the Novena to the Holy Spirit in the days before Pentecost." },
      { kind: "suggestion", text: "Ask which gift of the Spirit you most need, and share your faith with one person." },
    ],
    questions: ["Where do I need the Spirit's courage, wisdom or peace?", "How is God calling me to share the Gospel where I live?"],
    moments: [
      { novena: true, title: "The Pentecost novena", text: "The Church's first novena: the apostles prayed with Mary between the Ascension and Pentecost.", links: [nd("novena-holy-spirit", "The Novena to the Holy Spirit")] },
      { celebrations: ["pentecost"], title: "Pentecost Sunday", text: "Easter Time ends today; Ordinary Time resumes tomorrow.", links: [{ href: "/topic/pentecost", label: "Pentecost" }, { href: study("L62"), label: "Pentecost Vigil Bible study" }] },
    ],
  },
];

/** Shown on the page: what a journey is and is not. Original wording. */
export const journeyPrinciples = [
  "A journey is a set of suggestions, not a program. Take one thing that helps; there is nothing to complete.",
  "The Mass and the sacraments come first. Prayers and devotions follow the seasons of the liturgy and lead back to it.",
  "Only some items are obligations, and each is marked. Everything else is optional; illness, age, work and family circumstances are taken into account by the Church, and by God.",
  "No practice guarantees a spiritual, financial, physical or emotional result. God's grace is a gift, not a reward for effort.",
];

export const THIS_SUNDAY_STUDY = THIS_SUNDAY;
