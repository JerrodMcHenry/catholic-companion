// The apostles and the first handing-on of their mission, for the Church History Explorer's Apostles mode
// (content/church-explorer.ts). Original prose. Every fact and every relationship carries its source and one of four
// labels: recorded in Scripture; documented in early Christian writings (the first three centuries, including those
// quoted by Eusebius); ancient tradition (later writers and legends); historically uncertain. Nothing here is a complete
// chain of ordination: the sources name some links and leave others unknown, and the page says so.

export type Evidence = "scripture" | "early" | "tradition" | "uncertain";
export const evidenceLabels: Record<Evidence, { label: string; description: string }> = {
  scripture: { label: "Recorded in Scripture", description: "Stated in the New Testament." },
  early: { label: "Early Christian writings", description: "Stated by a Christian writer of the first three centuries, such as Clement, Ignatius, Irenaeus or Tertullian." },
  tradition: { label: "Ancient tradition", description: "Handed down by later writers or legends; old and widely held, but not documented by the earliest sources." },
  uncertain: { label: "Historically uncertain", description: "The sources disagree, or are too late or unclear to say." },
};

export type Fact = { text: string; evidence: Evidence; source: string };
export type ApostleText = {
  id: string;
  name: string;
  row: number; // 0 Christ; 1 the Twelve; 2 Matthias, Paul and their companions; 3 the first bishops; 4 the next generation.
  role: string; // A few words under the name.
  summary: string;
  facts: Fact[];
  bible?: string; // A Biblical People id in the Bible Explorer.
  person?: string; // An id in the explorer's directory of saints, martyrs and Fathers.
  pope?: number; // Number in the papal succession.
};

export const apostles: ApostleText[] = [
  {
    id: "jesus-christ",
    name: "Jesus Christ",
    row: 0,
    role: "Calls and sends the apostles",
    summary:
      "Jesus chose twelve men from among his disciples, to be with him and to be sent out to preach (Mark 3:13–15). After his Resurrection he sent them to make disciples of all nations, promising to be with them always (Matthew 28:18–20). Everything on this page begins with that sending.",
    facts: [
      { text: "He chose the Twelve and named them apostles, “those who are sent”.", evidence: "scripture", source: "Mark 3:13–19; Luke 6:12–16" },
      { text: "He sent them to all nations after his Resurrection.", evidence: "scripture", source: "Matthew 28:18–20; Acts 1:8" },
    ],
    bible: "jesus-christ",
  },
  {
    id: "peter",
    name: "Peter",
    row: 1,
    role: "Leader of the Twelve",
    summary:
      "A fisherman of Galilee named Simon, whom Jesus called Cephas or Peter, “Rock”. He is first in every list of the Twelve, speaks for them, and leads the Jerusalem church in the first chapters of Acts. Catholics see in his role the origin of the papacy.",
    facts: [
      { text: "Called with his brother Andrew from their fishing nets.", evidence: "scripture", source: "Mark 1:16–18; John 1:40–42" },
      { text: "Named the rock on which Christ will build his Church, and given the keys of the kingdom.", evidence: "scripture", source: "Matthew 16:16–19" },
      { text: "Told by the risen Jesus to feed his sheep.", evidence: "scripture", source: "John 21:15–19" },
      { text: "Died a martyr in Rome, in the 60s.", evidence: "early", source: "1 Clement 5 (about 96); Ignatius, Letter to the Romans 4 (about 107)" },
      {
        text: "Crucified; Origen adds that he asked to be crucified head downward.",
        evidence: "tradition",
        source: "Tertullian, The Prescription Against Heretics 36 (about 200); Origen, quoted by Eusebius, Church History 3.1",
      },
    ],
    bible: "peter",
    person: "peter",
    pope: 1,
  },
  {
    id: "andrew",
    name: "Andrew",
    row: 1,
    role: "Peter's brother",
    summary:
      "A disciple of John the Baptist who brought his brother Simon to Jesus. Later writers place his mission around the Black Sea; the account of his crucifixion at Patras comes from a later legend.",
    facts: [
      { text: "Brought his brother Simon Peter to Jesus.", evidence: "scripture", source: "John 1:35–42" },
      { text: "Preached in Scythia, north of the Black Sea.", evidence: "tradition", source: "Origen, quoted by Eusebius, Church History 3.1" },
      { text: "Crucified at Patras in Greece.", evidence: "tradition", source: "The Acts of Andrew (later legend)" },
    ],
    bible: "andrew-james-and-john-10",
  },
  {
    id: "james-zebedee",
    name: "James, son of Zebedee",
    row: 1,
    role: "The first of the Twelve to die",
    summary: "A fisherman, with his brother John one of the three closest to Jesus. He is the only apostle whose death the New Testament records.",
    facts: [
      { text: "Called with his brother John.", evidence: "scripture", source: "Mark 1:19–20" },
      { text: "Killed with the sword by King Herod Agrippa I, about 44.", evidence: "scripture", source: "Acts 12:1–2" },
      { text: "Preached in Spain, and his body rests at Santiago de Compostela.", evidence: "uncertain", source: "Medieval tradition; not found in early sources" },
    ],
    bible: "james-son-of-zebedee-11",
  },
  {
    id: "john",
    name: "John, son of Zebedee",
    row: 1,
    role: "One of the three closest to Jesus",
    summary:
      "James's brother, a leader of the Jerusalem church with Peter and James the Lord's brother. Second-century writers remember him living to old age at Ephesus. Whether he is the “beloved disciple” and the author of the Gospel of John is held by tradition and debated by scholars.",
    facts: [
      { text: "One of the three pillars of the Jerusalem church.", evidence: "scripture", source: "Galatians 2:9" },
      { text: "Lived at Ephesus into the reign of Trajan (98–117).", evidence: "early", source: "Irenaeus, Against Heresies 3.1.1 and 3.3.4 (about 180)" },
      { text: "Author of the fourth Gospel.", evidence: "uncertain", source: "Irenaeus, Against Heresies 3.1.1; debated by modern scholars" },
    ],
    bible: "john-son-of-zebedee-11",
  },
  {
    id: "philip",
    name: "Philip",
    row: 1,
    role: "From Bethsaida",
    summary:
      "From Peter and Andrew's town, he brought Nathanael to Jesus. A bishop of Ephesus about 190 says one of the Twelve named Philip was buried at Hierapolis, though he may be confusing him with Philip the evangelist of Acts.",
    facts: [
      { text: "Called by Jesus, and brought Nathanael to him.", evidence: "scripture", source: "John 1:43–46" },
      { text: "Buried at Hierapolis in Asia Minor with his daughters.", evidence: "uncertain", source: "Polycrates of Ephesus (about 190), quoted by Eusebius, Church History 3.31 and 5.24" },
    ],
  },
  {
    id: "bartholomew",
    name: "Bartholomew",
    row: 1,
    role: "One of the Twelve",
    summary: "Named in every list of the Twelve but in no story. Later tradition identifies him with Nathanael and sends him to India or Armenia.",
    facts: [
      { text: "Named among the Twelve.", evidence: "scripture", source: "Mark 3:18; Acts 1:13" },
      { text: "Preached in India, leaving there a Gospel of Matthew in Hebrew.", evidence: "tradition", source: "Reported by Eusebius, Church History 5.10" },
      { text: "The same person as Nathanael.", evidence: "uncertain", source: "Later interpretation of John 1:45–49" },
    ],
  },
  {
    id: "thomas",
    name: "Thomas",
    row: 1,
    role: "Confessed Jesus as Lord and God",
    summary: "Remembered for doubting and then confessing the risen Christ. The St. Thomas Christians of India trace their church to him.",
    facts: [
      { text: "Confessed the risen Jesus as his Lord and his God.", evidence: "scripture", source: "John 20:24–29" },
      { text: "Preached in Parthia (Persia).", evidence: "tradition", source: "Origen, quoted by Eusebius, Church History 3.1" },
      { text: "Preached and died in India.", evidence: "tradition", source: "The Acts of Thomas (3rd century) and the living tradition of the St. Thomas Christians" },
    ],
    bible: "thomas-10",
  },
  {
    id: "matthew",
    name: "Matthew",
    row: 1,
    role: "The tax collector",
    summary: "A tax collector called from his booth; the first Gospel bears his name. What became of him later is not known with certainty.",
    facts: [
      { text: "Called from the tax office.", evidence: "scripture", source: "Matthew 9:9 (called Levi in Mark 2:14)" },
      { text: "Wrote down the Lord's sayings in the Hebrew language.", evidence: "early", source: "Papias (early 2nd century), quoted by Eusebius, Church History 3.39" },
    ],
    bible: "matthew-10",
  },
  {
    id: "james-alphaeus",
    name: "James, son of Alphaeus",
    row: 1,
    role: "One of the Twelve",
    summary: "Named in the lists of the Twelve. Some ancient writers identified him with James the Lord's brother; others did not, and the question is unresolved.",
    facts: [
      { text: "Named among the Twelve.", evidence: "scripture", source: "Mark 3:18; Acts 1:13" },
      { text: "The same person as James the Lord's brother.", evidence: "uncertain", source: "Debated since antiquity" },
    ],
  },
  {
    id: "jude",
    name: "Jude (Thaddeus)",
    row: 1,
    role: "Judas, son of James",
    summary: "Called Thaddeus in Mark and Matthew and Judas son of James in Luke and Acts. Later tradition sends him with Simon to Persia.",
    facts: [
      { text: "Named among the Twelve.", evidence: "scripture", source: "Mark 3:18; Luke 6:16; Acts 1:13" },
      { text: "Preached and died in Persia with Simon.", evidence: "tradition", source: "Later Western tradition" },
    ],
  },
  {
    id: "simon",
    name: "Simon the Zealot",
    row: 1,
    role: "One of the Twelve",
    summary: "Called the Cananaean or the Zealot, perhaps for his zeal. Nothing certain is known of his later life.",
    facts: [
      { text: "Named among the Twelve.", evidence: "scripture", source: "Mark 3:18; Luke 6:15" },
      { text: "His missions and death.", evidence: "uncertain", source: "Later traditions disagree" },
    ],
  },
  {
    id: "judas-iscariot",
    name: "Judas Iscariot",
    row: 1,
    role: "Betrayed Jesus",
    summary: "One of the Twelve, who betrayed Jesus and died soon afterward. His place among the Twelve was filled by Matthias.",
    facts: [
      { text: "Betrayed Jesus to the chief priests.", evidence: "scripture", source: "Mark 14:10–11, 43–46" },
      { text: "Died soon after; the two accounts differ in their details.", evidence: "scripture", source: "Matthew 27:3–5; Acts 1:18–19" },
    ],
    bible: "judas-iscariot-10",
  },
  {
    id: "matthias",
    name: "Matthias",
    row: 2,
    role: "Chosen to complete the Twelve",
    summary:
      "After the Ascension, Peter proposed that one who had been with them from John's baptism to the Ascension should take Judas's place, so that there would again be twelve, like the twelve tribes of Israel. Lots were cast, and Matthias was chosen.",
    facts: [
      { text: "Chosen to take Judas's office among the Twelve.", evidence: "scripture", source: "Acts 1:15–26" },
      { text: "His later missions.", evidence: "uncertain", source: "Later traditions disagree" },
    ],
    bible: "matthias",
  },
  {
    id: "paul",
    name: "Paul",
    row: 2,
    role: "Apostle to the Gentiles",
    summary:
      "Not one of the Twelve: a Pharisee who persecuted the Church until the risen Christ called him. He calls himself an apostle, the least of them, and his letters are the oldest Christian writings. The Jerusalem leaders recognized his mission to the Gentiles.",
    facts: [
      { text: "Called by the risen Christ on the road to Damascus.", evidence: "scripture", source: "Acts 9:1–19; Galatians 1:15–17; 1 Corinthians 15:8–10" },
      { text: "Recognized by James, Peter and John as apostle to the Gentiles.", evidence: "scripture", source: "Galatians 2:7–9" },
      { text: "Died a martyr in Rome.", evidence: "early", source: "1 Clement 5 (about 96)" },
      { text: "Beheaded.", evidence: "tradition", source: "Tertullian, The Prescription Against Heretics 36 (about 200)" },
    ],
    bible: "paul",
    person: "paul",
  },
  {
    id: "james-brother",
    name: "James, the Lord's brother",
    row: 2,
    role: "Leader of the Jerusalem church",
    summary:
      "Not counted among the Twelve in the Gospels, he led the church of Jerusalem. Catholic and Orthodox tradition understands “brother” as a close kinsman. The Jewish historian Josephus records his death in 62.",
    facts: [
      { text: "A pillar of the Jerusalem church, who spoke at the council there.", evidence: "scripture", source: "Galatians 1:19; 2:9; Acts 15:13–21" },
      { text: "The first bishop of Jerusalem, appointed by the apostles.", evidence: "early", source: "Clement of Alexandria (about 200), quoted by Eusebius, Church History 2.1" },
      { text: "Stoned in Jerusalem in 62.", evidence: "early", source: "Josephus, Antiquities 20.9.1 (90s)" },
    ],
    bible: "james-the-brother-of-the-lord-11",
    person: "james-the-lord-s-brother",
  },
  {
    id: "barnabas",
    name: "Barnabas",
    row: 2,
    role: "Paul's first companion",
    summary: "A Levite from Cyprus who vouched for Paul in Jerusalem and was sent out with him on his first mission. Acts calls both of them apostles.",
    facts: [{ text: "Brought Paul to the apostles, and was sent out with him from Antioch.", evidence: "scripture", source: "Acts 9:27; 13:1–3; 14:14" }],
    bible: "barnabas-11",
    person: "barnabas",
  },
  {
    id: "mark",
    name: "Mark",
    row: 2,
    role: "Peter's interpreter",
    summary: "John Mark travelled with Paul and Barnabas; Peter calls him his son. Papias says he wrote down Peter's preaching, the origin of the Gospel of Mark.",
    facts: [
      { text: "With Peter in Rome (“Babylon”), who calls him his son.", evidence: "scripture", source: "1 Peter 5:13" },
      { text: "Travelled with Paul and Barnabas.", evidence: "scripture", source: "Acts 12:25; 15:37–39; Colossians 4:10" },
      { text: "Wrote down what Peter taught, as his interpreter.", evidence: "early", source: "Papias, quoted by Eusebius, Church History 3.39" },
      { text: "Founded the church of Alexandria.", evidence: "tradition", source: "Eusebius, Church History 2.16 (“they say”)" },
    ],
    bible: "john-mark-11",
  },
  {
    id: "timothy",
    name: "Timothy",
    row: 3,
    role: "Paul's co-worker at Ephesus",
    summary: "Paul's closest co-worker, left at Ephesus to guard the teaching and appoint worthy leaders; the letters to him show the apostles' charge being handed on.",
    facts: [
      { text: "Left by Paul in Ephesus; ordained by the laying on of hands.", evidence: "scripture", source: "1 Timothy 1:3; 4:14; 2 Timothy 1:6" },
      { text: "Told to entrust what he received to faithful men who will teach others.", evidence: "scripture", source: "2 Timothy 2:2" },
      { text: "The first bishop of Ephesus.", evidence: "tradition", source: "Eusebius, Church History 3.4 (4th century)" },
    ],
    bible: "timothy-11",
  },
  {
    id: "titus",
    name: "Titus",
    row: 3,
    role: "Paul's delegate in Crete",
    summary: "A Gentile co-worker of Paul, left in Crete to appoint elders in every town.",
    facts: [
      { text: "Left in Crete to appoint elders in every town.", evidence: "scripture", source: "Titus 1:4–5" },
      { text: "The first bishop of Crete.", evidence: "tradition", source: "Eusebius, Church History 3.4 (4th century)" },
    ],
    bible: "titus-11",
  },
  {
    id: "linus",
    name: "Linus",
    row: 3,
    role: "Bishop of Rome after the apostles",
    summary: "Irenaeus, about 180, lists the bishops of Rome from the apostles to his own day: Peter and Paul entrusted the office to Linus, the Linus whom Paul mentions in 2 Timothy.",
    facts: [
      { text: "A Linus sends greetings with Paul.", evidence: "scripture", source: "2 Timothy 4:21" },
      { text: "Entrusted with the office of bishop in Rome by Peter and Paul.", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3 (about 180)" },
    ],
    pope: 2,
  },
  {
    id: "anacletus",
    name: "Anacletus",
    row: 3,
    role: "Next in Irenaeus's list",
    summary: "Named by Irenaeus as Linus's successor; also called Cletus. Nothing else certain is known of him.",
    facts: [{ text: "Succeeded Linus at Rome.", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3" }],
    pope: 3,
  },
  {
    id: "clement",
    name: "Clement of Rome",
    row: 3,
    role: "Wrote to Corinth about 96",
    summary:
      "The leader of the Roman church traditionally credited with 1 Clement, which says the apostles appointed successors. Irenaeus says he had seen the apostles; Tertullian says Peter ordained him, an order that differs from Irenaeus's list.",
    facts: [
      { text: "Third after the apostles in the Roman list, and one who had seen and heard them.", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3" },
      { text: "Ordained by Peter.", evidence: "early", source: "Tertullian, The Prescription Against Heretics 32 (about 200)" },
      { text: "Wrote that the apostles appointed leaders and provided for others to succeed them.", evidence: "early", source: "1 Clement 42–44" },
    ],
    person: "clement-of-rome",
    pope: 4,
  },
  {
    id: "simeon",
    name: "Simeon, son of Clopas",
    row: 3,
    role: "Leader in Jerusalem after James",
    summary: "A relative of Jesus chosen to lead the Jerusalem church after James's death, according to a second-century Jerusalem Christian quoted by Eusebius.",
    facts: [{ text: "Chosen to lead the church of Jerusalem after James.", evidence: "early", source: "Hegesippus (2nd century), quoted by Eusebius, Church History 3.11 and 4.22" }],
  },
  {
    id: "ignatius",
    name: "Ignatius of Antioch",
    row: 3,
    role: "Bishop and martyr",
    summary:
      "Bishop of Antioch, where the disciples were first called Christians. On his way to martyrdom in Rome, about 107, he wrote seven letters, the clearest early witness to churches led by a bishop with presbyters and deacons.",
    facts: [
      { text: "Wrote to the churches of Asia Minor and to Rome, and to Polycarp, on his way to martyrdom.", evidence: "early", source: "Ignatius's seven letters (about 107–110)" },
      { text: "The second bishop of Antioch after Peter, or after Evodius.", evidence: "tradition", source: "Origen, Homilies on Luke 6; Eusebius, Church History 3.22" },
    ],
    person: "ignatius-of-antioch",
  },
  {
    id: "polycarp",
    name: "Polycarp of Smyrna",
    row: 3,
    role: "Taught by apostles",
    summary:
      "Bishop of Smyrna for decades and a martyr about 155. Irenaeus, who knew him as a boy, says he had been taught by apostles and appointed bishop by them, and that he spoke of his time with John.",
    facts: [
      { text: "Received a letter from Ignatius on his way to martyrdom.", evidence: "early", source: "Ignatius, Letter to Polycarp" },
      {
        text: "Taught by apostles and appointed bishop in Smyrna by apostles; spoke of his time with John.",
        evidence: "early",
        source: "Irenaeus, Against Heresies 3.3.4; Letter to Florinus, in Eusebius, Church History 5.20",
      },
      { text: "Placed in Smyrna by John.", evidence: "early", source: "Tertullian, The Prescription Against Heretics 32" },
    ],
    person: "polycarp-of-smyrna",
  },
  {
    id: "papias",
    name: "Papias of Hierapolis",
    row: 3,
    role: "Collector of traditions",
    summary:
      "An early second-century bishop who collected what the elders remembered of the apostles' teaching; his work survives only in quotations. Irenaeus calls him a hearer of John, but Eusebius thought the John he heard was another, “John the elder”.",
    facts: [{ text: "A hearer of John and a companion of Polycarp.", evidence: "uncertain", source: "Irenaeus, Against Heresies 5.33.4; questioned by Eusebius, Church History 3.39" }],
  },
  {
    id: "irenaeus",
    name: "Irenaeus of Lyons",
    row: 4,
    role: "Heard Polycarp",
    summary:
      "From Asia Minor, where as a boy he listened to Polycarp, he became bishop of Lyons in Gaul. Against the Gnostics he argued that the apostles' teaching is found in the churches they founded, and listed the bishops of Rome to prove it.",
    facts: [
      { text: "Heard Polycarp as a boy.", evidence: "early", source: "Irenaeus, Letter to Florinus, in Eusebius, Church History 5.20; Against Heresies 3.3.4" },
      { text: "Listed the succession of bishops in Rome from the apostles to his day.", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3 (about 180)" },
    ],
    person: "irenaeus-of-lyons",
  },
];

/** Relationships between the people above, each with its source and evidence. "from" is the earlier person. */
export type Link = { from: string; to: string; label: string; evidence: Evidence; source: string };
const called = (id: string): Link => ({ from: "jesus-christ", to: id, label: "Called by Jesus", evidence: "scripture", source: "Mark 3:13–19; Luke 6:12–16" });
export const links: Link[] = [
  ...["peter", "andrew", "james-zebedee", "john", "philip", "bartholomew", "thomas", "matthew", "james-alphaeus", "jude", "simon", "judas-iscariot"].map(called),
  { from: "jesus-christ", to: "paul", label: "Called by the risen Christ", evidence: "scripture", source: "Acts 9:1–19; Galatians 1:15–17" },
  { from: "peter", to: "matthias", label: "Chosen to replace Judas", evidence: "scripture", source: "Acts 1:15–26" },
  { from: "peter", to: "andrew", label: "Brothers", evidence: "scripture", source: "John 1:40–42" },
  { from: "james-zebedee", to: "john", label: "Brothers", evidence: "scripture", source: "Mark 1:19" },
  { from: "peter", to: "paul", label: "Paul visits Peter", evidence: "scripture", source: "Galatians 1:18; 2:7–9" },
  { from: "james-brother", to: "paul", label: "Recognized Paul's mission", evidence: "scripture", source: "Galatians 1:19; 2:9" },
  { from: "barnabas", to: "paul", label: "Sent out together", evidence: "scripture", source: "Acts 9:27; 13:1–3" },
  { from: "peter", to: "mark", label: "Peter's son in the faith", evidence: "scripture", source: "1 Peter 5:13; Papias in Eusebius, Church History 3.39" },
  { from: "paul", to: "mark", label: "Travelled together", evidence: "scripture", source: "Acts 15:37–39; Colossians 4:10" },
  { from: "paul", to: "timothy", label: "Laid hands on him", evidence: "scripture", source: "2 Timothy 1:6; 1 Timothy 1:3" },
  { from: "paul", to: "titus", label: "Sent to appoint elders", evidence: "scripture", source: "Titus 1:4–5" },
  { from: "peter", to: "linus", label: "Entrusted Rome to him", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3" },
  { from: "paul", to: "linus", label: "Entrusted Rome to him", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3" },
  { from: "linus", to: "anacletus", label: "Succeeded him", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3" },
  { from: "anacletus", to: "clement", label: "Succeeded him", evidence: "early", source: "Irenaeus, Against Heresies 3.3.3" },
  { from: "peter", to: "clement", label: "Ordained him", evidence: "early", source: "Tertullian, The Prescription Against Heretics 32" },
  { from: "james-brother", to: "simeon", label: "Succeeded him", evidence: "early", source: "Hegesippus, in Eusebius, Church History 4.22" },
  { from: "peter", to: "ignatius", label: "Bishop of Antioch after him", evidence: "tradition", source: "Origen, Homilies on Luke 6; Eusebius, Church History 3.22" },
  { from: "john", to: "polycarp", label: "Taught him", evidence: "early", source: "Irenaeus, Against Heresies 3.3.4; Tertullian, Prescription 32" },
  { from: "ignatius", to: "polycarp", label: "Wrote to him", evidence: "early", source: "Ignatius, Letter to Polycarp" },
  { from: "john", to: "papias", label: "Heard him?", evidence: "uncertain", source: "Irenaeus, Against Heresies 5.33.4; Eusebius, Church History 3.39" },
  { from: "polycarp", to: "irenaeus", label: "Taught him", evidence: "early", source: "Irenaeus, Letter to Florinus, in Eusebius, Church History 5.20" },
];

/** What apostolic succession means, and how other Christians see it. Each paragraph cites what it rests on. */
export const succession = {
  scripture: [
    { ref: "Acts 1:20–26", why: "The apostles fill Judas's office (episkopē) so that the Twelve are complete." },
    { ref: "Acts 14:23", why: "Paul and Barnabas appoint elders in every church." },
    { ref: "2 Timothy 1:6; 2:2", why: "Timothy received his charge by the laying on of hands, and is to hand the teaching on to others who will teach in turn." },
    { ref: "Titus 1:5", why: "Titus is to appoint elders in every town." },
  ],
  teaching:
    "The Catholic Church teaches that the bishops have succeeded the apostles as shepherds of the Church, by Christ's will, and that the bishop of Rome succeeds Peter (Lumen Gentium 20 and 22; CCC 861–862, 880–882). Succession is not only a list of names: it is the handing on of the apostles' teaching and of their office by the laying on of hands, so that the Church remains apostolic (CCC 77, 857).",
  limits:
    "The sources name some links in the chain and leave others unknown. The earliest names in the Roman list are known from later writers, and historians debate when a single bishop came to preside in Rome. The evidence above shows a ministry handed on from the apostles; it does not record every ordination, and this page does not invent one.",
  others: [
    "The Orthodox Churches and the Oriental Orthodox Churches (Coptic, Syriac, Armenian, Ethiopian, Eritrean and Malankara) also hold that their bishops succeed the apostles, and the Catholic Church recognizes their bishops, priests and sacraments as true (Unitatis Redintegratio 15; CCC 838). What divides them from Rome is chiefly the role of Peter's successor.",
    "Most Protestant churches locate the Church's apostolic character in faithfulness to the apostles' teaching in Scripture rather than in a succession of bishops; some, such as the Anglican churches and certain Lutheran churches, have kept bishops in a historic line, which the Catholic Church assesses differently from the Orthodox.",
  ],
};
