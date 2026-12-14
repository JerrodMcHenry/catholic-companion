// OCIA Companion (F3D): seven learning areas and 43 subjects, the subjects a parish commonly covers in OCIA. The
// owner's 2026–2027 parish curriculum was the practical reference; it is one parish's sequence, not a universal or
// mandatory schedule, and the page says so. Descriptions were refined in F3D Checkpoint 4 (2026-12-01). Data only: every subject links existing pages and registry resources
// (checked by scripts/checks/learning.mjs). Nothing here is new teaching. The one-line "learn" descriptions are
// navigational and await review by an OCIA director (docs/review-packages.md, package 3).
//
// Each subject offers, where suitable: what you will learn; one place to start; one video (or other resource) as an
// alternative; Scripture and Church history (existing pages, plus the start page's own Scripture and Catechism
// references); common questions and objections (existing apologetics pages); living the faith; and going deeper.
// Not every subject has every part. `coverage` records how well the app covers the subject (docs/evidence/f3d-checkpoint1.md);
// `note` is shown to readers only where the app has no page of its own yet, so nothing looks complete that is not.

export type OciaLink = { href: string; label: string };
export type OciaSubject = {
  id: string; // anchor: #ocia-<id>
  title: string;
  learn: string;
  applies?: string; // who a rite or step concerns, where it differs (catechumens, baptized candidates)
  start: string; // topic slug
  watch?: string; // registry resource id (video or audio), never a held recording
  foundations?: string[]; // topic slugs: Scripture, Tradition and Church history
  questions?: string[]; // topic slugs that answer common questions and objections
  live?: OciaLink[];
  deeper?: OciaLink[];
  note?: string;
  coverage: "strong" | "adequate" | "partial" | "missing";
};
export type OciaArea = { id: string; title: string; subjects: OciaSubject[] };

const unit = (n: number, title: string): OciaLink => ({ href: `/learn/foundations#unit-${n}`, label: `Foundations, Unit ${n}: ${title}` });
const lesson = (path: string, label: string): OciaLink => ({ href: `/learn/studies/${path}`, label: `Advanced: ${label}` });
const prayer = (slug: string, label: string): OciaLink => ({ href: `/prayer/${slug}`, label });
const journey = (id: string, label: string): OciaLink => ({ href: `/spiritual-journeys#journey-${id}`, label });
const study = (id: string, label: string): OciaLink => ({ href: `/bible-study#study-${id}`, label: `Bible Study: ${label}` });

export const ociaAreas: OciaArea[] = [
  {
    id: "encountering-god",
    title: "Encountering God",
    subjects: [
      { id: "faith-journey", title: "Beginning the faith journey", learn: "What OCIA is, what faith means, and how God makes himself known.", start: "what-is-ocia", watch: "video-where-do-i-start", foundations: ["what-do-catholics-believe", "divine-revelation", "what-is-faith"], questions: ["does-god-exist"], live: [{ href: "/find-a-parish", label: "Find a parish near you" }], deeper: [unit(1, "Discovering God"), lesson("introduction/faith-and-reason", "Faith and Reason")], coverage: "adequate" },
      { id: "prayer", title: "Prayer life", learn: "What prayer is, how to begin, and the prayers Catholics know by heart.", start: "what-is-prayer", watch: "video-schmitz-prayer-beginners", foundations: ["our-father"], questions: ["praying-directly-to-god"], live: [prayer("learning-to-pray", "Learning to pray"), prayer("essential-prayers", "Essential Catholic prayers"), { href: "/today", label: "Daily Catholic Companion" }], deeper: [unit(8, "Prayer & Spiritual Growth"), lesson("sacraments-liturgy-spirituality/growth-in-holiness", "Holiness, Prayer and Growth")], coverage: "strong" },
      { id: "trinity", title: "The Trinity", learn: "One God in three persons: what Christians believe and where it comes from.", start: "what-is-the-trinity", watch: "video-barron-meaning-of-trinity", foundations: ["who-is-god", "who-is-the-holy-spirit", "what-is-the-creed"], questions: ["trinity-in-scripture", "council-of-nicaea"], deeper: [unit(5, "Essential Beliefs: the Creed"), lesson("church-history-councils/nicaea-and-constantinople", "Nicaea and Constantinople")], coverage: "strong" },
      { id: "jesus", title: "Who is Jesus?", learn: "Jesus Christ, truly God and truly man: his life, death and Resurrection.", start: "who-is-jesus", watch: "video-barron-who-jesus-truly-is", foundations: ["what-did-jesus-teach", "incarnation", "why-did-jesus-die", "resurrection", "understanding-the-four-gospels"], questions: ["divinity-of-jesus", "did-jesus-exist", "was-jesus-crucified"], live: [prayer("scripture", "Praying with Scripture")], deeper: [unit(2, "Discovering Jesus Christ"), lesson("sacred-scripture/the-historical-jesus", "The Quest for the Historical Jesus")], coverage: "strong" },
    ],
  },
  {
    id: "understanding-the-church",
    title: "Understanding the Church",
    subjects: [
      { id: "mass", title: "The Mass", learn: "What happens at Mass, step by step, and why it is the center of Catholic life.", start: "what-happens-at-mass", watch: "video-cc-the-mass", foundations: ["mass-in-scripture", "fathers-on-the-eucharist"], questions: ["mass-as-sacrifice", "real-presence"], live: [{ href: "/topic/first-time-at-mass", label: "Going to Mass for the first time" }, { href: "/topic/mass-responses", label: "The Mass responses" }, { href: "/topic/mass-postures", label: "Standing, sitting and kneeling" }], deeper: [unit(7, "The Mass & Sacraments"), lesson("sacraments-liturgy-spirituality/what-liturgy-is", "What Liturgy Is")], coverage: "strong" },
      { id: "why-catholic", title: "Reasons to become Catholic", learn: "The Catholic case: Christ, the apostles, Scripture and Tradition, the sacraments, and what the Church teaches about other Christians.", start: "why-become-catholic", watch: "video-schmitz-why-be-catholic", foundations: ["did-jesus-found-a-church", "apostolic-succession", "early-church", "church-history-overview", "what-does-catholic-mean"], questions: ["are-catholics-christians", "catholic-and-protestant-differences", "catholic-and-orthodox-differences"], deeper: [unit(4, "The Catholic Church"), lesson("revelation-tradition-magisterium/magisterium-and-infallibility", "Apostolic Succession and Infallibility")], coverage: "adequate" },
      { id: "sacred-spaces", title: "The church building and sacred spaces", learn: "The altar, ambo, tabernacle, font, confessional and images in a Catholic church, and what they mean.", start: "inside-a-catholic-church", watch: "video-veym-entering-church", foundations: ["mass-holy-water", "mass-genuflection", "mass-reverence-to-the-altar", "sacramentals"], questions: ["statues-and-images"], live: [{ href: "/topic/eucharistic-adoration", label: "Eucharistic adoration" }], coverage: "adequate" },
      { id: "scripture", title: "Sacred Scripture", learn: "What the Bible is, how it came together, and how Catholics read it.", start: "what-is-the-bible", watch: "video-bible-in-10-minutes", foundations: ["inspiration-of-scripture", "salvation-history", "how-to-read-the-bible", "understanding-the-four-gospels"], questions: ["catholic-bible-books", "sola-scriptura"], live: [{ href: "/topic/where-to-start-reading-the-bible", label: "Where to start reading the Bible" }, { href: "/bible-study", label: "Liturgical Bible Study" }], deeper: [unit(3, "Sacred Scripture"), lesson("sacred-scripture/the-canon", "How the Canon Formed"), { href: "/learn/salvation-history", label: "The Story of Salvation, era by era" }], coverage: "strong" },
      { id: "tradition", title: "Sacred Tradition", learn: "How the faith of the apostles is handed on, and how it relates to Scripture.", start: "what-is-sacred-tradition", watch: "video-ascension-scripture-and-tradition", foundations: ["divine-revelation", "who-are-the-church-fathers", "what-is-the-magisterium"], questions: ["sola-scriptura", "what-is-dogma"], deeper: [unit(4, "The Catholic Church"), lesson("introduction/levels-of-church-teaching", "Dogma, Doctrine and Theological Opinion")], coverage: "strong" },
      { id: "church", title: "The Church: a community of believers", learn: "The Church as the family of God, the Body of Christ, and the communion of saints.", start: "what-is-the-church", watch: "video-schmitz-straight-to-jesus", foundations: ["what-does-catholic-mean", "bishops-priests-deacons", "what-is-the-pope"], questions: ["peter-the-rock", "papal-infallibility"], live: [{ href: "/find-a-parish", label: "Find a parish near you" }], deeper: [unit(4, "The Catholic Church"), lesson("church-mary-saints/people-of-god-and-communion", "People of God and Communion")], coverage: "adequate" },
      { id: "all-souls", title: "All Souls' Day and praying for the dead", learn: "Why Catholics pray for those who have died, and what the Church hopes for them.", start: "purgatory", watch: "video-ascension-what-is-purgatory", foundations: ["what-happens-when-we-die", "heaven"], questions: ["purgatory"], live: [{ href: "/novenas-and-devotions#devotion-holy-souls", label: "Praying for the holy souls" }, { href: "/topic/catholic-funerals-and-grief", label: "Catholic funerals and grief" }], deeper: [unit(5, "Essential Beliefs: the Creed"), lesson("creation-grace-salvation/purgatory-hell-and-hope", "Purgatory, Hell and Christian Hope")], coverage: "adequate" },
    ],
  },
  {
    id: "spiritual-and-liturgical-life",
    title: "Catholic spiritual and liturgical life",
    subjects: [
      { id: "rosary", title: "The Rosary", learn: "How to pray the Rosary and meditate on the life of Christ with Mary.", start: "the-rosary", watch: "video-barron-how-to-pray-rosary", foundations: ["hail-mary"], questions: ["the-rosary"], live: [{ href: "/prayer/rosary#today", label: "Pray today's Rosary" }], deeper: [unit(8, "Prayer & Spiritual Growth")], coverage: "strong" },
      { id: "calendar", title: "The Church calendar", learn: "The seasons and feasts of the Church's year, and the days Catholics keep.", start: "liturgical-year", watch: "video-cc-liturgical-year", foundations: ["holy-days-of-obligation"], live: [{ href: "/liturgical-calendar", label: "Liturgical Calendar" }, { href: "/today", label: "Daily Catholic Companion" }], deeper: [lesson("sacraments-liturgy-spirituality/liturgical-year-and-hours", "Sanctifying Time")], coverage: "strong" },
      { id: "advent", title: "Advent", learn: "Four weeks of preparation for Christ's coming at Christmas and at the end of time.", start: "advent", watch: "video-ascension-meaning-advent", foundations: ["christmas"], live: [journey("advent", "The Advent journey"), { href: "/novenas-and-devotions#novena-christmas", label: "The Christmas Novena" }], coverage: "strong" },
      { id: "seasonal-liturgy", title: "Seasonal changes in the liturgy", learn: "How the Mass changes through the Church's year: colors, the Gloria and Alleluia, music and seasonal customs.", start: "how-the-mass-changes-through-the-year", watch: "video-cc-liturgical-year", foundations: ["liturgical-year", "advent", "lent", "holy-week"], live: [{ href: "/liturgical-calendar", label: "Liturgical Calendar (each day's color)" }], note: "This is our reading of the subject: seasonal changes in the Mass. Your parish's session may cover something else.", coverage: "adequate" },
      { id: "mary", title: "Mary and Marian devotions", learn: "Who Mary is, what the Church teaches about her, and how Catholics honor her.", start: "who-is-mary", watch: "video-barron-why-mary-matters", foundations: ["mother-of-god", "immaculate-conception", "perpetual-virginity", "assumption"], questions: ["why-honor-mary", "praying-to-saints", "praying-directly-to-god"], live: [prayer("marian", "Praying with Mary"), { href: "/category/mary-and-the-saints#mary", label: "The Blessed Virgin Mary" }], deeper: [unit(6, "Mary, Saints & Martyrs"), lesson("church-mary-saints/mother-of-god-ever-virgin", "Mother of God and Ever-Virgin")], coverage: "strong" },
      { id: "incarnation", title: "The Incarnation and the infancy of Jesus", learn: "God became man: the birth and childhood of Jesus in the Gospels.", start: "incarnation", watch: "video-schmitz-why-incarnation", foundations: ["christmas", "epiphany"], questions: ["divinity-of-jesus"], live: [study("L16", "Christmas, Mass during the Day"), study("L20", "The Epiphany")], deeper: [unit(2, "Discovering Jesus Christ"), lesson("god-trinity-christ/new-testament-christology", "Jesus in the New Testament")], coverage: "adequate" },
    ],
  },
  {
    id: "sacraments",
    title: "The seven sacraments",
    subjects: [
      { id: "sacraments", title: "The seven sacraments", learn: "What a sacrament is, and the seven Christ gave the Church.", start: "seven-sacraments", watch: "video-ai-seven-sacraments", foundations: ["what-is-a-sacrament"], deeper: [unit(7, "The Mass & Sacraments"), lesson("sacraments-liturgy-spirituality/signs-of-grace", "Signs That Give Grace")], coverage: "strong" },
      { id: "baptism", title: "Baptism", learn: "The sacrament of new life: what it does, and why it is never repeated.", applies: "Catechumens are baptized; baptized candidates are not baptized again.", start: "baptism", watch: "video-cc-baptism", foundations: ["already-baptized", "how-are-we-saved"], questions: ["infant-baptism", "baptism", "faith-and-works"], deeper: [lesson("sacraments-liturgy-spirituality/christian-initiation", "Christian Initiation")], coverage: "strong" },
      { id: "confirmation", title: "Confirmation", learn: "The gift of the Holy Spirit that completes Baptism.", start: "confirmation", watch: "video-cc-confirmation", foundations: ["who-is-the-holy-spirit"], deeper: [lesson("sacraments-liturgy-spirituality/christian-initiation", "Christian Initiation")], coverage: "adequate" },
      { id: "eucharist", title: "The Eucharist", learn: "Christ's Body and Blood: the Real Presence, the sacrifice of the Mass, and Holy Communion.", start: "what-is-the-eucharist", watch: "video-pitre-john-6", foundations: ["fathers-on-the-eucharist", "mass-in-scripture"], questions: ["real-presence", "mass-as-sacrifice"], live: [{ href: "/topic/who-can-receive-communion", label: "Who can receive Communion" }, prayer("eucharist", "Prayers before and after Communion")], deeper: [unit(7, "The Mass & Sacraments"), lesson("sacraments-liturgy-spirituality/real-presence", "The Real Presence and Transubstantiation")], coverage: "strong" },
      { id: "holy-orders", title: "Holy Orders", learn: "Bishops, priests and deacons: the sacrament of ordained ministry.", start: "bishops-priests-deacons", watch: "video-cc-holy-orders", foundations: ["apostolic-succession"], questions: ["bishops-priests-deacons", "peter-the-rock"], deeper: [lesson("sacraments-liturgy-spirituality/orders-and-matrimony", "Holy Orders and Matrimony")], coverage: "adequate" },
      { id: "reconciliation", title: "Reconciliation", learn: "How Christ forgives sins after Baptism, and how to go to Confession.", applies: "Baptism forgives all sins of those being baptized. Baptized candidates should ask their parish about the Sacrament of Penance before they are received.", start: "confession", watch: "video-cc-reconciliation", foundations: ["mortal-and-venial-sin"], questions: ["why-confess-to-a-priest"], live: [{ href: "/topic/how-to-go-to-confession", label: "How to go to Confession" }, { href: "/examination-of-conscience", label: "Examination of Conscience" }], deeper: [lesson("sacraments-liturgy-spirituality/penance-and-anointing", "Penance and the Anointing of the Sick")], coverage: "strong" },
      { id: "anointing", title: "Anointing of the Sick", learn: "Christ's strength and healing for those who are seriously ill or elderly.", start: "anointing-of-the-sick", watch: "video-cc-anointing", live: [prayer("seasons-of-life", "Prayers in illness and every season of life")], deeper: [lesson("sacraments-liturgy-spirituality/penance-and-anointing", "Penance and the Anointing of the Sick")], coverage: "adequate" },
      { id: "matrimony", title: "Matrimony", learn: "Marriage as a lifelong covenant and a sacrament.", start: "marriage-sacrament", watch: "video-cc-marriage", foundations: ["married-before-ocia"], deeper: [lesson("sacraments-liturgy-spirituality/orders-and-matrimony", "Holy Orders and Matrimony")], coverage: "adequate" },
    ],
  },
  {
    id: "preparing",
    title: "Preparing to enter the Church",
    subjects: [
      { id: "sponsors", title: "Sponsors and godparents", learn: "What sponsors and godparents do, who can be one, and how to walk together before and after you are received.", start: "sponsors-and-godparents", watch: "video-springfield-confirmation-sponsor", foundations: ["how-to-become-catholic", "catechumen-or-candidate"], coverage: "adequate" },
      { id: "rite-of-acceptance", title: "The Rite of Acceptance", learn: "The first public step, now also called the Rite for Entrance: those who are not baptized become catechumens.", applies: "For those who are not baptized. Baptized candidates may have a parallel Rite of Welcoming.", start: "stages-of-ocia", watch: "video-cc-become-catholic-unbaptized", foundations: ["catechumen-or-candidate"], coverage: "partial" },
      { id: "rite-of-sending", title: "The Rite of Sending", learn: "Where a parish celebrates it, the community sends its catechumens to the bishop for the Rite of Election.", applies: "An optional parish rite; not every parish celebrates it.", start: "stages-of-ocia", foundations: ["sponsors-and-godparents"], note: "The stages page describes this rite briefly; the ritual book itself has not been consulted. Your parish will tell you whether and how it celebrates it.", coverage: "partial" },
      { id: "rite-of-election", title: "The Rite of Election", learn: "At the start of Lent, the bishop chooses the catechumens for the sacraments.", applies: "For catechumens, who then become “the elect”. Baptized candidates may take part in a parallel Call to Continuing Conversion.", start: "stages-of-ocia", foundations: ["lent"], coverage: "partial" },
      { id: "lent", title: "Lent and conversion", learn: "Forty days of prayer, fasting and almsgiving before Easter.", start: "lent", watch: "video-cc-lent", foundations: ["fasting-and-abstinence"], live: [journey("lent", "The Lent journey"), prayer("stations-of-the-cross", "The Stations of the Cross")], deeper: [lesson("sacraments-liturgy-spirituality/liturgical-year-and-hours", "Sanctifying Time")], coverage: "strong" },
      { id: "ash-wednesday", title: "Ash Wednesday", learn: "The day Lent begins, with ashes and a call to repentance.", start: "ash-wednesday", watch: "video-cc-ash-wednesday", foundations: ["fasting-and-abstinence"], coverage: "strong" },
      { id: "scrutinies", title: "The Scrutinies", learn: "Three Lenten rites of healing and strengthening for the elect.", applies: "For the elect (catechumens). Baptized candidates do not celebrate the Scrutinies.", start: "stages-of-ocia", watch: "video-san-antonio-scrutinies", live: [study("L28", "Third Sunday of Lent, Year A (the woman at the well)"), study("L31", "Fourth Sunday of Lent, Year A (the man born blind)"), study("L34", "Fifth Sunday of Lent, Year A (Lazarus)")], coverage: "partial" },
      { id: "preparing-for-initiation", title: "Preparing for the sacraments", learn: "What changes for catechumens and for baptized candidates as reception draws near.", start: "stages-of-ocia", watch: "video-helena-catechumens-candidates", foundations: ["catechumen-or-candidate", "already-baptized"], live: [{ href: "/topic/how-to-go-to-confession", label: "How to go to Confession" }, { href: "/topic/who-can-receive-communion", label: "Preparing for Holy Communion" }], coverage: "adequate" },
    ],
  },
  {
    id: "holy-week",
    title: "Holy Week and Christian initiation",
    subjects: [
      { id: "holy-thursday", title: "Holy Thursday", learn: "The Mass of the Lord's Supper: the Eucharist, the priesthood and Christ's command of love.", start: "holy-week", watch: "video-formed-holy-week", foundations: ["what-is-the-eucharist"], live: [study("L39", "Holy Thursday"), journey("holy-week", "The Holy Week journey")], coverage: "adequate" },
      { id: "good-friday", title: "Good Friday", learn: "The Celebration of the Lord's Passion and the meaning of the Cross.", start: "why-did-jesus-die", watch: "video-cc-good-friday", foundations: ["holy-week", "was-jesus-crucified"], live: [study("L40", "Good Friday"), prayer("stations-of-the-cross", "The Stations of the Cross")], deeper: [lesson("creation-grace-salvation/theories-of-the-atonement", "How Christ Saves")], coverage: "adequate" },
      { id: "easter-vigil", title: "The Easter Vigil", learn: "The Church's great night of the Resurrection, when adults are often baptized and received.", start: "easter-vigil", watch: "video-usccb-easter-vigil", foundations: ["resurrection"], questions: ["resurrection"], live: [study("L41-A", "The Easter Vigil")], deeper: [lesson("god-trinity-christ/the-resurrection-of-christ", "The Resurrection of Jesus Christ")], coverage: "strong" },
      { id: "initiation", title: "Celebrating the sacraments of initiation", learn: "Baptism, Confirmation and First Communion: how catechumens and candidates are received.", applies: "Catechumens receive all three sacraments. Baptized candidates make a profession of faith and are confirmed and receive Communion, not always at the Easter Vigil.", start: "catechumen-or-candidate", foundations: ["already-baptized", "easter-vigil", "baptism", "confirmation", "what-is-the-eucharist"], deeper: [lesson("sacraments-liturgy-spirituality/christian-initiation", "Christian Initiation")], coverage: "adequate" },
    ],
  },
  {
    id: "mystagogy",
    title: "Mystagogy and life after OCIA",
    subjects: [
      { id: "continuing", title: "Continuing the faith journey", learn: "Becoming Catholic is a beginning: the time after reception and the years that follow.", start: "after-becoming-catholic", watch: "ca-focus-first-year-catholic", foundations: ["daily-spiritual-life"], questions: ["after-becoming-catholic"], live: [{ href: "/today", label: "Daily Catholic Companion" }], deeper: [{ href: "/learn/foundations", label: "Foundations of the Catholic Faith" }, { href: "/learn/studies", label: "Advanced Catholic Studies" }], coverage: "adequate" },
      { id: "holy-spirit", title: "The Holy Spirit", learn: "The third person of the Trinity, and his work in the Church and in you.", start: "who-is-the-holy-spirit", watch: "video-schmitz-holy-spirit-does", foundations: ["confirmation", "pentecost"], live: [{ href: "/novenas-and-devotions#novena-holy-spirit", label: "The Novena to the Holy Spirit" }], deeper: [lesson("god-trinity-christ/the-divinity-of-the-spirit", "The Divinity of the Holy Spirit")], coverage: "strong" },
      { id: "gifts", title: "Spiritual gifts", learn: "The seven gifts and the fruits of the Holy Spirit, charisms, and how they differ from talents and vocation.", start: "gifts-of-the-holy-spirit", watch: "video-ascension-confirmation-effects", foundations: ["confirmation", "virtues"], deeper: [lesson("god-trinity-christ/the-spirit-in-the-church", "The Spirit as Gift: Grace, Gifts and Charisms")], coverage: "adequate" },
      { id: "service", title: "Ministries and service", learn: "Ways to serve in your parish and in the world, from the works of mercy to ministries that need formation.", start: "serving-in-your-parish", watch: "video-barron-answering-gods-call", foundations: ["discovering-your-vocation", "what-is-catholic-social-teaching"], live: [{ href: "/find-a-parish", label: "Find a parish near you" }], deeper: [lesson("sacraments-liturgy-spirituality/states-of-life", "States of Life")], coverage: "adequate" },
      { id: "pentecost", title: "Pentecost", learn: "The coming of the Holy Spirit and the birth of the Church's mission.", start: "pentecost", foundations: ["who-is-the-holy-spirit"], live: [journey("pentecost", "The Pentecost journey"), study("L63-A", "Pentecost Sunday")], coverage: "strong" },
      { id: "practicing", title: "Living as a practicing Catholic", learn: "Sunday Mass, Confession, prayer and the habits of Catholic life.", start: "why-go-to-mass-on-sunday", watch: "video-schmitz-sunday-obligation", foundations: ["holy-days-of-obligation", "fasting-and-abstinence", "ten-commandments"], questions: ["after-becoming-catholic", "how-catholics-decide-right-and-wrong"], live: [{ href: "/today", label: "Daily Catholic Companion" }, { href: "/examination-of-conscience", label: "Examination of Conscience" }], deeper: [unit(9, "Living the Faith")], coverage: "strong" },
    ],
  },
];

export const ociaSubjects = ociaAreas.flatMap((a) => a.subjects);
export const ociaSlugs = [...new Set(ociaSubjects.flatMap((s) => [s.start, ...(s.foundations ?? []), ...(s.questions ?? [])]))];
