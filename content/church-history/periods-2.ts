import type { PeriodText, NewResource } from "./types";

export const periods: PeriodText[] = [
  // ───────────────────────────────────────────────────────────── 4. East and West after Chalcedon (451–800)
  {
    slug: "east-and-west",
    short:
      "As the Western empire gave way to new kingdoms, monks and missionaries carried the faith north while the East fought over Christ's will, icons and its own survival.",
    intro: [
      "The three and a half centuries after the Council of Chalcedon changed the map of Christianity. In the West, Roman government collapsed and new peoples, Franks, Goths, Irish, Anglo-Saxons and Germans, came into the Church, largely through the work of monks and bishops. In the East, the Roman Empire centered on Constantinople survived, but it was divided by quarrels over how to speak of Christ, and it lost Syria, Palestine, Egypt and North Africa to the armies of the new Islamic caliphate.",
      "This is the age of Benedict and Gregory the Great, of Justinian and Maximus the Confessor, of the councils that defined Christ's two wills and defended holy images, and of Charlemagne's coronation in Rome in 800. It also contains hard chapters: a pope condemned by an ecumenical council, and a forged document that later popes used to support their claims. Both are told here plainly, because the evidence matters more than a tidy story.",
    ],
    sections: [
      {
        id: "new-peoples",
        title: "The end of the Western empire and the conversion of the peoples",
        kind: "history",
        paragraphs: [
          "The deposition of the last Western emperor, Romulus Augustulus, in 476 is a conventional date rather than a moment anyone at the time saw as the end of an age. Historians now describe a long transformation in which Gothic, Frankish and other kingdoms took over Roman provinces. In many cities the bishop became the most stable public figure, organizing relief, negotiating with kings and keeping Latin learning alive.",
          "Many of the new rulers were Arian Christians, who denied that the Son is fully equal to the Father. The Frankish king Clovis instead accepted Catholic baptism at Reims; Gregory of Tours, writing his History of the Franks about a century later, is our main source, and historians debate whether the baptism took place around 496 or closer to 508. In Visigothic Spain, King Reccared renounced Arianism, and the Third Council of Toledo (589) confirmed the conversion of his people.",
          "Ireland received the faith in the fifth century. Patrick's own two writings, his Confession and his Letter to the soldiers of Coroticus, are the only secure sources for his life, and his exact dates are uncertain. Irish monks then became missionaries: Columba founded the monastery of Iona about 563, and from Iona the faith reached northern Britain.",
          "In 596 Pope Gregory the Great sent the Roman monk Augustine with companions to the English, and they landed in Kent in 597; the Northumbrian monk Bede tells the story in his Ecclesiastical History, finished in 731. A century later the English monk Boniface (about 675–754), commissioned by Pope Gregory II in 719, organized the Church among the Germans with close ties to Rome, and was killed with companions at Dokkum in Frisia.",
        ],
      },
      {
        id: "benedict-and-gregory",
        title: "Benedict, Gregory the Great and the monastic way",
        kind: "history",
        paragraphs: [
          "Benedict of Nursia (about 480 to about 547) wrote a short Rule for monks living together under an abbot, centered on common prayer, work, study and stability. Almost all we know of his life comes from the second book of Gregory the Great's Dialogues (593–594), a work written to edify rather than as critical biography. Scholars also debate how much the Rule borrows from an older anonymous text, the Rule of the Master.",
          "The Rule spread slowly alongside other monastic customs, including vigorous Irish ones, and only became the standard for Western monasteries in the Carolingian age. Its balance of prayer and work shaped European life for centuries, as monasteries copied books, farmed land, ran schools and welcomed guests. The Advanced Studies lesson on [Benedict and Western monasticism](/learn/studies/early-christianity-church-fathers/benedict-and-the-monastery) treats the Rule in more depth.",
          "Gregory the Great (pope 590–604) had been prefect of Rome before becoming a monk. As pope he fed the city's poor from the Church's estates, negotiated with the Lombards when imperial help failed, sent the mission to England and wrote the Pastoral Rule, a handbook on the duties of bishops. He styled himself “servant of the servants of God,” a title popes still use, and his letters show a bishop who claimed real authority for Rome while insisting that it be exercised humbly.",
        ],
      },
      {
        id: "justinian-and-the-councils",
        title: "Justinian and the councils on Christ's will",
        kind: "history",
        paragraphs: [
          "The emperor Justinian (reigned 527–565) codified Roman law, built Hagia Sophia (dedicated 537) and reconquered Italy and North Africa at great cost. He also sought to win back the many Eastern Christians who rejected Chalcedon. The Second Council of Constantinople (553) condemned the writings known as the Three Chapters, associated with Theodore of Mopsuestia, Theodoret and Ibas, hoping this would show that Chalcedon was not Nestorian. Pope Vigilius, held in Constantinople, resisted and wavered before accepting the condemnation, and several Western churches broke communion with Rome for decades over it.",
          "In the seventh century the emperor Heraclius and Patriarch Sergius tried another compromise: that Christ had one “energy” and then one will. This position, called Monothelitism, seemed to many to leave Christ's humanity incomplete. Maximus the Confessor (about 580–662) argued that a true human nature must have a true human will, freely obedient to the Father. A Lateran synod under Pope Martin I condemned Monothelitism in 649; Martin was arrested and died in exile in 655, and Maximus was mutilated and exiled and died in 662.",
          "The Third Council of Constantinople (680–681) vindicated them. Working from a long letter of Pope Agatho, it taught that Christ has two natural wills and two operations, human and divine, without opposition, his human will following the divine. The council's address to the emperor, according to its acts, said that Peter had spoken through Agatho.",
        ],
      },
      {
        id: "pope-honorius",
        title: "The condemnation of Pope Honorius",
        kind: "difficult",
        paragraphs: [
          "The same council also condemned by name Pope Honorius I (625–638), alongside the Eastern patriarchs who had taught Monothelitism. Around 634 Honorius had answered a letter from Sergius of Constantinople and spoken of “one will” in Christ. Pope Leo II confirmed the council's decrees and repeated the condemnation, faulting Honorius, in his letters, for failing to stamp out the error at its beginning and allowing it to spread through negligence.",
          "This is a real case of a pope judged by an ecumenical council and by his own successor, and it was argued at length when the First Vatican Council defined papal infallibility in 1870. Catholics who accept that definition note its narrow conditions: the pope must be teaching the whole Church definitively on faith or morals (CCC 891). On that view, Honorius's letter was a private pastoral reply rather than a definition, and some historians add that he may have meant only that Christ had no sinful human will opposed to God's. His fault, then, was a failure of vigilance, not a definition of heresy.",
          "Orthodox and Protestant writers often read the case differently, as evidence that early councils judged popes rather than the reverse. The facts are not in dispute; their meaning is. A fuller account of the doctrine is on the [Papal Infallibility](/topic/papal-infallibility) page.",
        ],
      },
      {
        id: "islam-and-the-east",
        title: "The rise of Islam and the Churches beyond Chalcedon",
        kind: "traditions",
        paragraphs: [
          "After Muhammad's death in 632, Arab armies conquered Syria and Palestine within a decade (Jerusalem surrendered around 637 or 638), Egypt by about 642, Carthage in 698 and most of Spain from 711. Three of the five ancient patriarchates, Alexandria, Antioch and Jerusalem, now lay under Muslim rule. Christians became protected but subordinate communities who paid a special tax; conversion to Islam was gradual, and when Christians ceased to be the majority in places like Egypt and Syria is still debated. The Latin Church of North Africa, the Church of Augustine, slowly disappeared over the following centuries.",
          "Many of these Eastern Christians had already separated from Constantinople and Rome. The Churches now called Oriental Orthodox, the Coptic, Syriac, Armenian and Ethiopian Churches among them, rejected Chalcedon because its language of “two natures” seemed to them to divide Christ; they confess one incarnate nature of the Word, in the tradition of Cyril of Alexandria. The Church of the East, which had not accepted the Council of Ephesus, spread across Persia into Central Asia, India and China, where a stone monument at Xi'an, erected in 781, records its mission.",
          "These Churches were not simply defeated remnants; they produced saints, scholars and liturgies that continue today. In recent decades the Catholic Church has signed Christological declarations with several of them, including the Syriac Orthodox (1984) and the Assyrian Church of the East (1994), acknowledging that they share the same faith in Christ though expressed in different words. The Advanced Studies lesson on [the Orthodox, Oriental Orthodox and Assyrian Churches](/learn/studies/ecumenism-orthodoxy-religions/churches-of-the-east) explains these traditions.",
          "John of Damascus (about 675 to about 749), who grew up in a Christian family serving the caliph's administration in Damascus, wrote under Muslim rule a summary of the faith that is still read in East and West. His life shows that Christian thought continued to flourish in the lands Islam ruled.",
        ],
      },
      {
        id: "icons",
        title: "Iconoclasm and the Second Council of Nicaea",
        kind: "history",
        paragraphs: [
          "In the eighth century Byzantine emperors moved against the veneration of icons, images of Christ, Mary and the saints. Traditional accounts date the start to Leo III in the 720s or 730s, though historians now note that most of our evidence comes from later writers who opposed iconoclasm, and the extent of Leo's policy is debated. His son Constantine V held a council at Hieria in 754 that condemned images, and monks who resisted suffered.",
          "John of Damascus answered that the Incarnation changed the question: the invisible God has become visible in Christ and may be depicted, and honor paid to an image passes to the one it represents. The Second Council of Nicaea (787), called under the empress Irene and attended by legates of Pope Hadrian I, restored icons and distinguished veneration, which may be given to images, from the worship due to God alone. The Catechism draws on this teaching (CCC 1159–1161).",
          "The West received Nicaea II unevenly. A poor Latin translation led Charlemagne's theologians, in the work known as the Libri Carolini, and the Council of Frankfurt (794) to reject what they took to be the worship of images, while the popes accepted the council. Iconoclasm returned in the East from 815 until 843. The page on [statues and images](/topic/statues-and-images) explains Catholic practice today.",
        ],
      },
      {
        id: "charlemagne",
        title: "The Filioque in the West and the coronation of Charlemagne",
        kind: "history",
        paragraphs: [
          "Latin theologians had long taught that the Holy Spirit proceeds from the Father and the Son (Filioque). The creed recited at the Third Council of Toledo (589), in the form its acts have come down to us, contains the phrase, and its use in the Creed spread in Spain and the Frankish lands. The Creed of 381 did not contain it, and the Catechism notes that the phrase entered the Latin liturgy only gradually, between the eighth and eleventh centuries (CCC 247). It would become one of the chief disputes between East and West.",
          "The popes, threatened by the Lombards and receiving little help from Constantinople, turned to the Franks. The Frankish king Pippin granted the pope lands in central Italy in 756, the beginning of the Papal States. On Christmas Day 800, in St. Peter's Basilica, Pope Leo III crowned Pippin's son Charlemagne emperor. Charlemagne's biographer Einhard, writing some years later, claimed the king would not have entered the church had he known what the pope intended; historians weigh that claim cautiously.",
          "To Constantinople, where the empress Irene was ruling, the coronation looked like a usurpation of the one Roman imperial title. For the West it sealed a partnership between the papacy and Frankish rulers that would shape the next period, described in [Christendom, Reform and the Great Schism](/learn/church-history/christendom-and-schism).",
        ],
      },
      {
        id: "donation-of-constantine",
        title: "The Donation of Constantine",
        kind: "difficult",
        paragraphs: [
          "Sometime in the eighth century, probably in the second half, someone composed a document claiming to be a grant from the emperor Constantine to Pope Sylvester I. In it Constantine, healed of leprosy and baptized, hands the pope imperial honors and authority over Rome and the western provinces. Where it was written, in Rome or in Frankish lands, and for what immediate purpose, are still debated.",
          "The Donation of Constantine was a forgery. From the eleventh century popes and canonists cited it in disputes with emperors and with Constantinople, and many people accepted it in good faith. Doubts were voiced over time, but in 1440 the Italian humanist Lorenzo Valla showed through its anachronistic Latin and historical errors that it could not date from Constantine's time.",
          "Catholic teaching on the primacy of the bishop of Rome does not rest on this document; it rests on Peter's role in the New Testament and on the early Church's testimony to Rome's place. But the Donation did shape medieval claims to temporal power, and Catholics have no reason to defend it. It is a reminder that churchmen sometimes bent the record to serve institutional interests.",
        ],
      },
      {
        id: "pentarchy",
        title: "Five patriarchates and the place of Rome",
        kind: "continuity",
        paragraphs: [
          "Throughout this period the Church remained one communion of local Churches led by bishops in succession from the apostles, celebrating the same sacraments and confessing the Creed of Nicaea and Constantinople. Justinian's laws treated the patriarchs of five sees, Rome, Constantinople, Alexandria, Antioch and Jerusalem, as the Church's highest bishops and ranked Rome first. Eastern writers such as Theodore the Studite in the early ninth century spoke of this “pentarchy” as the Church's governing structure.",
          "Rome's role went beyond honor in some important cases. In 519 the Formula of Pope Hormisdas, which affirmed that the faith had always been kept intact in the Roman see, was signed by the patriarch of Constantinople and many Eastern bishops to end a schism of thirty-five years. Bishops and monks in disputes appealed to Rome, as the canons of Serdica (343) allowed. Gregory the Great protested when the patriarch of Constantinople called himself “ecumenical patriarch” (Register 5.18), and Agatho's letter guided the Third Council of Constantinople.",
          "Catholics read this evidence as a primacy given to Peter's successor that would later be defined more precisely. The Orthodox read the same sources as showing a collegial Church in which Rome was first among equal patriarchs, whose voice carried weight when it agreed with the councils. Both readings recognize that the bishops of the five sees, in succession from the apostles, held the Church together, and that real communion between them lasted, with interruptions, long after 800.",
        ],
      },
    ],
    figures: [
      { name: "Patrick", dates: "fifth century (exact dates uncertain)", why: "British-born missionary bishop of Ireland whose own Confession is the main source for his life." },
      { name: "Benedict of Nursia", dates: "about 480 – about 547", why: "Wrote the Rule that became the pattern for Western monastic life." },
      { name: "Justinian I", dates: "about 482–565 (emperor 527–565)", why: "Codified Roman law, built Hagia Sophia and called the Second Council of Constantinople (553)." },
      { name: "Gregory the Great", dates: "about 540–604 (pope 590–604)", why: "Pastor, writer and administrator who sent the mission to England and shaped the medieval papacy." },
      { name: "Maximus the Confessor", dates: "about 580–662", why: "Defended Christ's true human will against Monothelitism and suffered for it." },
      { name: "Bede", dates: "673–735", why: "Northumbrian monk whose Ecclesiastical History is the main source for the conversion of the English." },
      { name: "John of Damascus", dates: "about 675 – about 749", why: "Christian theologian under Muslim rule whose defense of icons shaped the Second Council of Nicaea." },
      { name: "Boniface", dates: "about 675–754", why: "English missionary who organized the Church in Germany in close union with Rome and died a martyr." },
      { name: "Charlemagne", dates: "about 747–814", why: "Frankish king crowned emperor by Pope Leo III on Christmas Day 800." },
    ],
    sources: [
      { title: "The Rule of St. Benedict", author: "Benedict of Nursia", date: "sixth century", why: "The text that shaped Western monastic life for fourteen centuries.", resource: "benedict-rule" },
      { title: "Register, Book V, Letter 18, to John of Constantinople", author: "Gregory the Great", date: "595", why: "Gregory's protest against the title “ecumenical patriarch” shows how he understood the relations between the great sees.", resource: "gregory-register-5-18" },
      { title: "Ecclesiastical History of the English Nation, Book I", author: "Bede", date: "completed 731", why: "Tells, with Gregory's letters, how the Roman mission to Kent began in 596–597.", resource: "ch-bede-history-1" },
      { title: "Third Council of Constantinople: acts and definition", author: "Sixth Ecumenical Council", date: "680–681", why: "Defines Christ's two wills and records the condemnation of Pope Honorius.", resource: "st-npnf-constantinople-iii" },
      { title: "An Exposition of the Orthodox Faith, Book IV", author: "John of Damascus", date: "eighth century", why: "Includes his defense of images, written under Muslim rule.", resource: "st-damascene-exposition-4" },
      { title: "Second Council of Nicaea: decree", author: "Seventh Ecumenical Council", date: "787", why: "Restores the veneration of icons and distinguishes it from worship.", resource: "nicaea-ii" },
      { title: "The Donation of Constantine", author: "Anonymous forger", date: "about 750–800", why: "A forged grant of imperial authority to the pope, exposed by Lorenzo Valla in 1440.", resource: "ch-donation-of-constantine" },
      { title: "The Life of Charlemagne", author: "Einhard", date: "ninth century (exact date debated)", why: "A courtier's account of Charlemagne, including his coronation in 800.", resource: "ch-einhard-charlemagne" },
    ],
    topics: ["church-history-overview", "papal-infallibility", "what-is-the-pope", "statues-and-images", "catholics-and-muslims", "catholic-and-orthodox-differences"],
    studies: [
      "/learn/studies/early-christianity-church-fathers/benedict-and-the-monastery",
      "/learn/studies/early-christianity-church-fathers/fathers-of-the-west",
      "/learn/studies/ecumenism-orthodoxy-religions/churches-of-the-east",
      "/learn/studies/church-history-councils/the-filioque",
    ],
    resources: ["st-b16-benedict", "st-b16-gregory-great", "ce-gregory-the-great", "st-b16-maximus", "ce-honorius", "st-ce-monothelitism", "st-syrians-1984", "orientale-lumen"],
  },

  // ───────────────────────────────────────────────────────────── 5. Christendom, Reform and the Great Schism (800–1200)
  {
    slug: "christendom-and-schism",
    short:
      "From Charlemagne to the twelfth century the Church converted the Slavs, sank to a low point in Rome, reformed itself, and drifted apart from the Christian East.",
    intro: [
      "Between 800 and 1200 Western Europe became a society in which nearly everyone was baptized and the Church shaped law, learning and daily life, what historians call Christendom. The period opens with a revival of learning under Charlemagne and closes with new religious orders, cathedral schools on the edge of becoming universities, and some of the greatest theologians and mystics of the Middle Ages.",
      "It is also a period of grave failures and divisions. The papacy fell into the hands of Roman factions in the tenth century before a reform movement rebuilt it. Greek and Latin Christians, long drifting apart, exchanged excommunications in 1054. And the Crusades, launched in 1095, brought violence against Muslims, Eastern Christians and Jews that the Church today acknowledges with sorrow.",
    ],
    sections: [
      {
        id: "carolingian-renewal",
        title: "The Carolingian renewal",
        kind: "history",
        paragraphs: [
          "Charlemagne and his advisers, above all the English scholar Alcuin, set out to reform the clergy, improve preaching and bring the liturgy into line with Roman books. Monastic and cathedral schools were founded or strengthened, and scribes developed a clear new handwriting, Carolingian minuscule. A large share of the classical Latin literature that survives today does so in copies made in these monasteries.",
          "Under Charlemagne's son Louis the Pious, Benedict of Aniane led synods at Aachen (816–817) that made the Rule of Benedict the standard for monasteries across the empire. After the empire was divided in 843 and Viking, Magyar and Saracen raids struck Europe, much of this work was disrupted, but the books and schools it produced carried learning forward.",
          "In the mid-ninth century a group of clerics in Frankish lands produced the collection now called the False Decretals, which mixed genuine early papal letters with forged ones. The forgers mainly wanted to protect bishops from local rulers and archbishops by stressing the right of appeal to Rome. Like the Donation of Constantine described in [the previous period](/learn/church-history/east-and-west), they were accepted in good faith for centuries and later used to support papal authority, until scholars of the fifteenth and sixteenth centuries proved them false.",
        ],
      },
      {
        id: "photius-and-the-slavs",
        title: "Photius, Cyril and Methodius, and the conversion of Rus'",
        kind: "traditions",
        paragraphs: [
          "In 858 the learned layman Photius was made patriarch of Constantinople after his predecessor Ignatius was deposed. Pope Nicholas I refused to recognize him, and Photius in 867 denounced the Latin addition of the Filioque and Latin missionaries working in newly converted Bulgaria. A council in Constantinople in 869–870, later counted by Catholics as ecumenical, deposed him; another in 879–880, held with the legates of Pope John VIII, restored him. The Orthodox venerate Photius as a saint and value the council of 879–880; the episode shows both how fragile communion had become and how it could still be repaired.",
          "In 863 two brothers from Thessalonica, Constantine (who took the name Cyril as a monk) and Methodius, went to Great Moravia at the invitation of its prince. They created an alphabet for the Slavonic language and translated Scripture and the liturgy. Opposed by Frankish clergy, they went to Rome, where Pope Hadrian II approved their Slavonic liturgy. John Paul II named them co-patrons of Europe in 1980 and honored them as bridges between East and West.",
          "Prince Boris of Bulgaria was baptized in the 860s, and Princess Olga of Kyiv in the 950s. According to the Russian Primary Chronicle, compiled in the early twelfth century, her grandson Vladimir sent envoys to examine the religions of his neighbors and chose the Christianity of Constantinople; his baptism and that of his people are traditionally dated to 988. The Ukrainian, Russian and Belarusian Churches all trace their origins to this event.",
        ],
      },
      {
        id: "papal-low-point",
        title: "The papacy's dark century",
        kind: "difficult",
        paragraphs: [
          "In the late ninth and tenth centuries the papacy became a prize for Roman noble families. In 897 Pope Stephen VI had the corpse of his predecessor Formosus exhumed and put on trial, the so-called Cadaver Synod. For decades the family of the noble Theophylact and his daughter Marozia controlled papal elections, and several popes were deposed, imprisoned or killed. John XII, made pope while still a young man in 955, was accused of a scandalous life and deposed by a synod called by the emperor Otto I in 963.",
          "Some of our evidence comes from hostile writers such as Liutprand of Cremona, so details should be weighed cautiously. But the overall picture is not in doubt: the Catholic historian Cardinal Caesar Baronius, writing around 1600, frankly called the tenth century a dark age.",
          "Catholics do not claim that every pope has been holy. The Church teaches that the validity of the sacraments and the office does not depend on the personal holiness of the minister, and that Christ's promise concerns the Church's faith, not the conduct of individuals. What followed this low point was a reform movement that came, in large part, from within the Church itself.",
        ],
      },
      {
        id: "gregorian-reform",
        title: "Cluny and the Gregorian reform",
        kind: "history",
        paragraphs: [
          "In 910 Duke William of Aquitaine founded the monastery of Cluny in Burgundy and placed it directly under the protection of St. Peter, free from control by local lords and bishops. Under a series of long-lived abbots, Cluny's network of houses became a model of careful liturgy and independence from lay control. Reformers in Lorraine, England and Italy pursued similar goals.",
          "From the 1040s, reforming popes such as Leo IX (1049–1054) campaigned against simony, the buying and selling of church offices, and against married or concubinary clergy. A decree of 1059 gave the election of the pope to the cardinals. Gregory VII (pope 1073–1085), whose register includes the Dictatus Papae, a list of sweeping claims for papal authority, insisted that lay rulers could not appoint bishops by investing them with ring and staff.",
          "The emperor Henry IV refused, and in 1076 Gregory excommunicated him. In January 1077 Henry came as a penitent to the castle of Canossa; Gregory's own letter says the king stood at the gate for three days before being absolved. The conflict resumed, Henry set up a rival pope and took Rome, and Gregory died in exile at Salerno in 1085. The Concordat of Worms (1122) finally separated spiritual investiture by the Church from the ruler's grant of lands.",
          "The reform also enforced clerical celibacy in the Latin Church. Continence for clergy had been urged in the West since at least the early fourth century, but marriage among priests remained common; the First and Second Lateran Councils (1123 and 1139) declared marriages attempted by men in major orders invalid, at real cost to the wives and children of priests. This is a discipline of the Latin Church, not a doctrine: Eastern Churches, Catholic and Orthodox, ordain married men as priests while choosing bishops from celibates (CCC 1579–1580).",
        ],
      },
      {
        id: "1054",
        title: "The estrangement of East and West and the events of 1054",
        kind: "traditions",
        paragraphs: [
          "By the eleventh century Greek and Latin Christians spoke different languages, followed different customs (leavened or unleavened bread at the Eucharist, married or celibate priests, the Filioque in the Creed) and understood the authority of the pope differently. Norman conquests in southern Italy brought Greek churches under Latin bishops, and Patriarch Michael Cerularius responded by moving against Latin practices.",
          "Pope Leo IX sent legates led by Cardinal Humbert to Constantinople. On July 16, 1054, after Leo had already died, Humbert laid a bull on the altar of Hagia Sophia excommunicating Cerularius and his supporters; the patriarch's synod in turn condemned the legates. Neither side excommunicated the other Church as a whole. Cerularius's letter to Patriarch Peter of Antioch, written that summer, lists his complaints against Latin customs, while Peter urged moderation.",
          "Most historians now see a gradual estrangement rather than a single break. Communion between East and West continued in places for generations, and the Crusades, especially the sack of Constantinople in 1204, did more to harden the division than the events of 1054. On December 7, 1965, Pope Paul VI and Patriarch Athenagoras I lifted the excommunications and committed them to oblivion. The page on [the Great Schism](/topic/great-schism) gives the fuller story.",
        ],
      },
      {
        id: "crusades",
        title: "The Crusades",
        kind: "difficult",
        paragraphs: [
          "In November 1095 Pope Urban II, answering an appeal for help from the Byzantine emperor Alexios I, preached at Clermont in France and called on Western knights to aid Eastern Christians and free Jerusalem, promising remission of penance to those who went with right intention. No official text of his speech survives; the versions we have were written down by chroniclers several years or decades later.",
          "Why so many people took the cross is debated. Historians such as Jonathan Riley-Smith stressed sincere, costly piety and the desire to do penance; others emphasize the search for land and wealth, the culture of knightly violence, and Western expansion. Both kinds of motive appear in the sources. Muslim and Eastern Christian writers experienced the crusaders above all as invaders.",
          "On July 15, 1099 the crusaders took Jerusalem and killed much of its Muslim and Jewish population, as Latin chroniclers themselves record. The Arab historian Ibn al-Athir, writing more than a century later, gave a figure of 70,000, which most modern historians consider far too high; letters found in the Cairo Geniza show that some Jews were ransomed. The exact number is unknown, but the killing was indiscriminate.",
          "Jerusalem fell to Saladin in 1187. The Second Crusade (1147–1149), preached by Bernard of Clairvaux, failed, and the Third (1189–1192) did not retake the city. The Church's later acknowledgments, including John Paul II's Day of Pardon in 2000, confessed sins committed by Christians in the service of truth, including violence in the name of the faith.",
        ],
      },
      {
        id: "rhineland-1096",
        title: "The Rhineland massacres of 1096",
        kind: "difficult",
        paragraphs: [
          "In the spring of 1096, before the main crusading armies set out, bands of crusaders led by Count Emicho and others attacked the Jewish communities of the Rhineland, at Speyer, Worms, Mainz, Cologne and elsewhere, demanding baptism or death. Hebrew chronicles, including the account attributed to Solomon bar Samson written about 1140, and the Latin chronicler Albert of Aachen describe the killings. Many Jews chose to die rather than accept forced baptism. Estimates of the dead run into the thousands; the Hebrew chronicle gives more than a thousand at Mainz alone.",
          "Some bishops tried to protect the Jews. At Speyer Bishop John sheltered them and punished attackers, and most survived. At Worms and Mainz the bishops offered refuge in their palaces but could not or did not hold them; the Mainz chronicle says Archbishop Ruthard fled, and he was later accused of sharing in the plunder. Church law already forbade forced baptism, a principle popes repeated in the twelfth century, but it did not stop the mobs.",
          "When a monk named Radulf stirred up similar attacks in 1146, Bernard of Clairvaux went to the Rhineland and stopped him, and the Jewish chronicler Ephraim of Bonn remembered Bernard with gratitude. The Church today rejects every form of anti-Judaism, teaching that Jews may not be blamed collectively for Christ's death (Nostra Aetate 4); the lesson on [the Church and the Jewish people](/learn/studies/ecumenism-orthodoxy-religions/church-and-jewish-people) traces that history.",
        ],
      },
      {
        id: "monks-and-masters",
        title: "Anselm, Bernard, Hildegard and the Lateran councils",
        kind: "history",
        paragraphs: [
          "Anselm (1033–1109), a monk of Bec in Normandy and later archbishop of Canterbury, described theology as faith seeking understanding. His Proslogion (1077–1078) offered a famous argument for God's existence, and Why God Became Man (1098) explained the Atonement in terms of satisfaction for sin. In 1098, at a council at Bari, he defended the Filioque before Greek bishops of southern Italy.",
          "In 1098 Robert of Molesme and companions founded the monastery of Cîteaux to live the Rule of Benedict more strictly. Bernard (1090–1153) joined about 1113, founded Clairvaux in 1115, and made the Cistercians one of the most widespread orders in Europe. His sermons on the Song of Songs shaped Christian prayer, though he was also a fierce controversialist, as in his campaign against the theologian Peter Abelard.",
          "Hildegard of Bingen (1098–1179), abbess in the Rhineland, recorded her visions in Scivias, composed music and wrote on medicine and nature, and corresponded with popes and emperors. Benedict XVI declared her a Doctor of the Church in 2012. The three Lateran councils of 1123, 1139 and 1179, the first held in the West that Catholics count as ecumenical, confirmed the Concordat of Worms, ended a disputed papal election and, in 1179, required a two-thirds majority of cardinals to elect a pope, a rule that still governs conclaves.",
        ],
      },
      {
        id: "continuity",
        title: "One faith through reform and division",
        kind: "continuity",
        paragraphs: [
          "Through all of this, bishops continued to be ordained in succession, the same sacraments were celebrated in Latin, Greek and Slavonic, and the same Creed was confessed, with the Filioque as the one disputed phrase. Even after 1054, Latin and Greek Christians generally recognized each other's baptism, priesthood and Eucharist, which is why Catholics today speak of a communion with the Orthodox that lacks little to reach fullness (CCC 838).",
          "Catholics count among the ecumenical councils the Constantinople council of 869–870 and the Lateran councils, councils of the Western Church presided over by the pope. The list of twenty-one councils now familiar to Catholics took its settled form only in the sixteenth and early seventeenth centuries. The Orthodox recognize seven ecumenical councils, ending with Nicaea II in 787, and regard the later Western councils as local synods.",
          "The Gregorian reform made the papacy the center of the Western Church in a new way. Catholics see this as the fuller exercise of Peter's ministry, needed to free the Church from the control of lords and kings; Orthodox and many Protestant historians see it as a turn toward centralization that the first millennium had not known. Both accounts agree on the evidence: the reform drew heavily on canon law and on appeals to Rome that had older roots, some genuine and some forged.",
        ],
      },
    ],
    figures: [
      { name: "Cyril and Methodius", dates: "Cyril about 826–869; Methodius about 815–885", why: "Brothers from Thessalonica who brought Scripture and liturgy to the Slavs in their own language." },
      { name: "Photius", dates: "about 810 – about 893", why: "Learned patriarch of Constantinople whose disputes with Rome foreshadowed the later schism; a saint for the Orthodox." },
      { name: "Vladimir of Kyiv", dates: "died 1015", why: "Prince whose baptism, traditionally dated 988, began the Christianization of Rus'." },
      { name: "Gregory VII", dates: "about 1020–1085 (pope 1073–1085)", why: "Reform pope who fought lay investiture and confronted Henry IV at Canossa." },
      { name: "Michael Cerularius", dates: "about 1000–1059 (patriarch 1043–1058)", why: "Patriarch of Constantinople excommunicated by the papal legates in 1054." },
      { name: "Urban II", dates: "about 1035–1099 (pope 1088–1099)", why: "Called the First Crusade at Clermont in 1095." },
      { name: "Anselm of Canterbury", dates: "1033–1109", why: "Monk and archbishop whose “faith seeking understanding” prepared scholastic theology." },
      { name: "Bernard of Clairvaux", dates: "1090–1153", why: "Cistercian abbot, preacher and mystic who also halted anti-Jewish violence in 1146." },
      { name: "Hildegard of Bingen", dates: "1098–1179", why: "Abbess, visionary, composer and writer, declared a Doctor of the Church in 2012." },
    ],
    sources: [
      { title: "Letter to Patriarch Peter of Antioch", author: "Michael Cerularius", date: "1054", why: "The patriarch's own list of grievances against Latin practices in the summer of 1054.", resource: "ch-cerularius-letter-1054" },
      { title: "Dictatus Papae", author: "Gregory VII", date: "1075", why: "A list of claims for papal authority preserved in Gregory's register, central to the reform's self-understanding.", resource: "st-dictatus-papae" },
      { title: "Letters on the conflict with Henry IV, including the account of Canossa", author: "Gregory VII and Henry IV", date: "1075–1078", why: "Both sides of the investiture conflict in their own words, including Gregory's report of Canossa.", resource: "ch-gregory-vii-henry-iv" },
      { title: "Speech at the Council of Clermont, in five versions", author: "Fulcher of Chartres, Robert the Monk and others", date: "written about 1100–1120", why: "Shows how differently chroniclers remembered the call to crusade.", resource: "ch-urban-ii-clermont" },
      { title: "The Crusaders in Mainz", author: "Solomon bar Samson", date: "about 1140", why: "A Jewish chronicle of the massacres of 1096, told from the side of the victims.", resource: "ch-crusaders-mainz-1096" },
      { title: "Proslogion", author: "Anselm of Canterbury", date: "1077–1078", why: "The classic statement of faith seeking understanding.", resource: "st-anselm-proslogion" },
      { title: "Joint Catholic–Orthodox Declaration", author: "Paul VI and Athenagoras I", date: "1965", why: "Lifts the excommunications of 1054 and regrets the offenses on both sides.", resource: "common-declaration-1965" },
    ],
    topics: ["great-schism", "catholic-and-orthodox-differences", "what-is-the-pope", "bishops-priests-deacons", "church-history-overview"],
    studies: [
      "/learn/studies/church-history-councils/the-great-schism",
      "/learn/studies/church-history-councils/reform-and-papacy",
      "/learn/studies/church-history-councils/the-filioque",
      "/learn/studies/ecumenism-orthodoxy-religions/church-and-jewish-people",
    ],
    resources: ["oca-great-schism", "britannica-east-west-schism", "st-ce-gregory-vii", "st-b16-anselm", "st-b16-bernard-abelard", "st-b16-monastic-scholastic", "st-we-remember-1998", "ch-memory-and-reconciliation"],
  },

  // ───────────────────────────────────────────────────────────── 6. Friars, Universities and Crisis (1200–1417)
  {
    slug: "friars-universities-crisis",
    short:
      "The age of Francis, Dominic and Aquinas was also the age of the sack of Constantinople, the inquisition, Avignon, the Black Death and three rival popes.",
    intro: [
      "The thirteenth century is often called the high point of medieval Christianity. Francis and Dominic founded orders of friars who preached in the growing towns, universities grew up at Paris, Oxford and Bologna, and theologians such as Thomas Aquinas and Bonaventure produced lasting syntheses of faith and reason. The Fourth Lateran Council (1215) set patterns of Catholic life that still endure.",
      "The same two centuries brought some of the darkest episodes in the Church's history: the sack of Constantinople by crusaders, the crusade against the Cathars and the medieval inquisition, new restrictions on Jews and murderous violence against them during the Black Death, a papacy in exile at Avignon, and finally the Western Schism, when two and then three men claimed to be pope. The Council of Constance ended the schism in 1417, but it also burned the Czech reformer Jan Hus.",
    ],
    sections: [
      {
        id: "lateran-iv",
        title: "Innocent III and the Fourth Lateran Council",
        kind: "history",
        paragraphs: [
          "Innocent III (pope 1198–1216) was the most powerful pope of the Middle Ages, intervening in the politics of England, France and the empire and launching crusades. In November 1215 he gathered more than four hundred bishops and many abbots at the Lateran in Rome for a council whose decrees shaped Catholic practice for centuries.",
          "Its first canon, a profession of faith, taught that in the Eucharist the bread and wine are changed by divine power into Christ's body and blood, using the Latin word from which “transubstantiation” comes, a term theologians had used for some decades; Trent later took up the same language (CCC 1376). Canon 21 required every Catholic who had reached the age of discretion to confess his or her sins to a priest at least once a year and to receive Communion at least at Easter, the origin of the precept still in force (CCC 1457). Another canon forbade clergy to bless trials by ordeal, which helped bring that practice to an end.",
          "The council also passed canons against Jews and Muslims that must be stated honestly. It required them to wear clothing that marked them out from Christians, barred Jews from public office and restricted their moneylending, and forbade them to appear in public during the last days of Holy Week. These rules were enforced unevenly, but in many places they led to badges and other marks that set Jews apart and exposed them to contempt. The Church's later teaching, especially Nostra Aetate (1965), repudiates the contempt such laws expressed.",
        ],
      },
      {
        id: "sack-of-constantinople",
        title: "The sack of Constantinople",
        kind: "difficult",
        paragraphs: [
          "The Fourth Crusade, called by Innocent III, never reached the Holy Land. Owing money to Venice for its fleet, the army first attacked the Christian city of Zara on the Adriatic in 1202, for which Innocent excommunicated the crusaders. It was then drawn into a Byzantine succession dispute, and in April 1204 it stormed Constantinople and sacked the city for three days, killing citizens, looting churches and desecrating Hagia Sophia. Eyewitnesses on both sides, the French knights Villehardouin and Robert de Clari and the Byzantine historian Niketas Choniates, describe the plunder.",
          "Innocent III condemned the crusaders' violence in his letters, though he also accepted the Latin Empire they set up and the Latin patriarch installed in the city, which lasted until 1261. For Orthodox Christians the sack, more than the events of 1054, made the division between the Churches a wound felt by ordinary people.",
          "On May 4, 2001, in Athens, Pope John Paul II spoke of the “disastrous sack” of Constantinople and said that the fact that the attackers were Latin Christians “fills Catholics with deep regret.” He asked God's forgiveness for the sins of Catholics against their Orthodox brothers and sisters.",
        ],
      },
      {
        id: "lyon-ii",
        title: "The Second Council of Lyon and a failed reunion",
        kind: "traditions",
        paragraphs: [
          "After the Byzantines retook Constantinople in 1261, the emperor Michael VIII Palaiologos sought union with Rome, partly to prevent a new Western attack on his empire. At the Second Council of Lyon (1274), called by Pope Gregory X, the emperor's envoys accepted a profession of faith that included the Filioque and the primacy of the Roman Church, and the council defined that the Spirit proceeds from the Father and the Son “as from one principle.” Thomas Aquinas died on his way to the council, and Bonaventure died while it was in session.",
          "The union had little support among the Byzantine clergy and people, who saw it as imposed for political reasons, and Michael enforced it harshly. A later pope excommunicated Michael in 1281, and his son repudiated the union after his death in 1282. The episode taught both sides that reunion cannot be decreed from above; the Orthodox do not count Lyon II as ecumenical, and Catholic–Orthodox dialogue today looks for unity built on shared faith and mutual recognition rather than political bargains.",
        ],
      },
      {
        id: "friars-and-universities",
        title: "Francis, Dominic and the universities",
        kind: "history",
        paragraphs: [
          "Francis of Assisi (1181 or 1182–1226), son of a cloth merchant, renounced his inheritance to live in radical poverty and preach penance. Innocent III approved his way of life about 1209, and the Rule of 1223 still governs the Friars Minor; Clare of Assisi founded the women's branch. In 1219 Francis crossed the lines at Damietta in Egypt to speak with Sultan al-Kamil, a meeting remembered today as an early sign of peaceful encounter. His story is told on the page on [St. Francis of Assisi](/topic/francis-of-assisi).",
          "Dominic (about 1170–1221), a Castilian canon, preached among the Cathars of southern France and concluded that only learned, poor preachers could win them back. Pope Honorius III approved his Order of Preachers in 1216. The friars, Franciscan and Dominican, lived on alms, moved in the towns rather than in rural monasteries, and quickly took chairs in the new universities.",
          "Universities grew out of cathedral schools and guilds of masters and students at Bologna, Paris and Oxford around 1200. Latin translations of Aristotle and of Jewish and Muslim philosophers posed new questions, and scholastic theology answered them by careful argument. Thomas Aquinas (1225–1274) wrote the Summa Theologiae, Bonaventure (1221–1274) joined learning to Franciscan devotion, and John Duns Scotus (about 1266–1308) argued for the fittingness of Mary's Immaculate Conception. The lesson on [monastery, school and university](/learn/studies/church-history-councils/universities-and-scholastic-theology) explains the method.",
          "Medieval scholars did not think the earth was flat. The standard astronomy textbook in the universities, John of Sacrobosco's On the Sphere (about 1230), taught that it is a globe, and the flat-earth story is largely a nineteenth-century invention. Debate was real but had limits: in 1277 the bishop of Paris condemned 219 propositions, some touching positions held by Aquinas, a censure lifted for Thomas after his canonization in 1323.",
        ],
      },
      {
        id: "cathars-and-inquisition",
        title: "The Albigensian crusade and the medieval inquisition",
        kind: "difficult",
        paragraphs: [
          "In southern France and northern Italy, groups that their opponents called Cathars or Albigensians taught, according to Catholic sources, that the material world was the work of an evil principle and rejected the Church's sacraments. Historians debate how organized and uniform these groups were, since much of what we know comes from their inquisitors. After the papal legate Peter of Castelnau was murdered in 1208, Innocent III called a crusade. It began in 1209 with the massacre of the population of Béziers, which the papal legate reported to the pope as some twenty thousand dead, a figure historians consider exaggerated. The famous words “Kill them all, God will know his own” come from a chronicler writing a decade later, and their authenticity is doubtful. The war, increasingly a conquest of the south by northern French lords, lasted until 1229.",
          "From the 1230s popes commissioned Dominican and Franciscan friars as inquisitors to find and judge heretics. Suspects were summoned, questioned and urged to recant; most who were convicted received penances such as pilgrimages, fasting, distinctive crosses sewn on clothing or imprisonment. Those who refused to recant or relapsed were handed to secular authorities to be burned. In 1252 Pope Innocent IV allowed torture under limits, a practice the Church now repudiates.",
          "The numbers matter, because myths of millions are common. Bernard Gui, inquisitor at Toulouse from 1307 to 1323, whose manual for inquisitors survives, recorded sentences against more than six hundred people over those years; by historians' count of his surviving register, about forty of them were handed over to be burned. Every one of those deaths was a grave wrong, and the fear and denunciation the tribunals created harmed whole communities. The Church has asked pardon for the use of violence in the service of truth, notably at John Paul II's Day of Pardon in 2000, and the International Theological Commission's Memory and Reconciliation (1999) examines how such faults should be judged.",
        ],
      },
      {
        id: "boniface-and-avignon",
        title: "Boniface VIII, Unam Sanctam and Avignon",
        kind: "history",
        paragraphs: [
          "Pope Boniface VIII (1294–1303) clashed with King Philip IV of France over the king's taxation and trial of clergy. In 1302 he issued the bull Unam Sanctam, which argued that there is one Church outside which there is no salvation and that the spiritual power stands above the temporal, and closed by declaring it necessary for salvation that every human creature be subject to the Roman pontiff. In 1303 agents of the king seized the pope at Anagni; he was released but died weeks later.",
          "Catholic theologians generally regard the bull's closing sentence as a solemn teaching, but they read it in the light of the Church's fuller teaching that people who through no fault of their own do not know Christ or his Church may still be saved (CCC 847). The bull's medieval theory of the “two swords,” in which kings hold temporal power at the Church's direction, is not taught as doctrine today. The page on [salvation of non-Christians](/topic/salvation-of-non-christians) explains how Catholics understand the axiom.",
          "From 1309 the French pope Clement V and his successors lived at Avignon, near French territory. The Avignon popes built an efficient administration and a tax system that many resented, and critics such as the poet Petrarch denounced their worldliness. Under pressure from Philip IV, Clement V suppressed the Knights Templar at the Council of Vienne (1312) after confessions extracted under torture; their grand master was burned in Paris in 1314. Catherine of Siena (1347–1380), a Dominican laywoman, and Bridget of Sweden urged the popes to return, and Gregory XI came back to Rome in 1377.",
        ],
      },
      {
        id: "black-death",
        title: "The Black Death and the persecution of Jews",
        kind: "difficult",
        paragraphs: [
          "The plague that reached Europe in 1347 killed, by most estimates, between a third and a half of the population within a few years. Clergy who cared for the sick died in great numbers. Fear sought scapegoats, and Jews were accused of poisoning wells, sometimes on the basis of confessions extracted under torture.",
          "In 1348 and 1349 hundreds of Jewish communities in the Rhineland, Switzerland, Alsace and elsewhere were attacked and destroyed. At Strasbourg, on February 14, 1349, the town council that had tried to protect the Jews was overthrown and the Jews were burned; the chronicler Jacob von Königshofen put the dead at about two thousand and noted that debts owed to Jews were canceled. Economic resentment fed the violence as much as fear of the plague.",
          "Pope Clement VI, at Avignon, issued bulls in 1348 forbidding Christians to kill or rob Jews or force them to be baptized, pointing out that Jews were dying of the plague too and that it struck places where no Jews lived. He sheltered Jews in Avignon. His bulls were ignored in much of Germany. The episode shows both the protection popes sometimes gave and how far centuries of Christian contempt for Jews had prepared ordinary believers to murder them.",
        ],
      },
      {
        id: "schism-and-constance",
        title: "The Western Schism, the Council of Constance and Jan Hus",
        kind: "difficult",
        paragraphs: [
          "When Gregory XI died in 1378, the cardinals, under pressure from a Roman crowd demanding a Roman or Italian pope, elected Urban VI. Within months most of them declared the election invalid and chose Clement VII, who settled in Avignon. Europe divided its allegiance, and saints took both sides: Catherine of Siena supported Urban, while the Dominican preacher Vincent Ferrer long supported the Avignon line. In 1409 a council at Pisa tried to end the schism by deposing both claimants and electing a third, which left three rival popes.",
          "The Council of Constance (1414–1418), called by the Pisan pope John XXIII with the support of the emperor Sigismund, declared in the decree Haec Sancta (1415) that a general council holds its power immediately from Christ. It deposed John XXIII, accepted the resignation of the Roman pope Gregory XII, who first formally convoked the council, deposed the Avignon claimant Benedict XIII, and on November 11, 1417 elected Martin V, accepted by nearly the whole Church. Catholic tradition regards the Roman line as legitimate, and the binding force of Haec Sancta has been debated ever since; the idea that a council stands above the pope, called conciliarism, was later rejected by the popes and by the First Vatican Council.",
          "Constance also condemned the writings of John Wyclif and tried the Czech preacher Jan Hus (about 1370–1415), who had criticized the sale of indulgences and the wealth of the clergy. Hus came under the emperor's safe-conduct, was imprisoned, refused to recant positions he said he had never held, and was burned at Constance on July 6, 1415. His death led to the Hussite wars in Bohemia. In 1999 John Paul II expressed “deep regret for the cruel death inflicted on John Hus.”",
        ],
      },
      {
        id: "continuity",
        title: "Continuity through crisis",
        kind: "continuity",
        paragraphs: [
          "Even when three men claimed the papacy, Catholics on every side continued to be baptized, confess their sins, attend Mass and receive sacraments from priests and bishops ordained in apostolic succession. The dispute was not about whether there should be a pope, but about who he was. The schism ended through a council, a resignation and an election, and the line of bishops of Rome continued.",
          "The Catholic reading of this history is that the Church's structures, wounded by human failure, held, and that the definitions of Lateran IV and Lyon II developed what earlier councils had taught about the Eucharist and the Trinity. The Orthodox regard these councils as Western synods without ecumenical authority and see in Lyon II an attempt to impose Latin positions. Many Protestants see in the scandals of Avignon, the schism and the burning of Hus the abuses that made a later [Reformation](/learn/church-history/protestant-reformation) necessary. Each reading draws on the same documents; the evidence about what happened is largely shared.",
        ],
      },
    ],
    figures: [
      { name: "Innocent III", dates: "about 1160–1216 (pope 1198–1216)", why: "Called the Fourth Lateran Council and the Fourth Crusade, and approved Francis's way of life." },
      { name: "Francis of Assisi", dates: "1181 or 1182–1226", why: "Founded the Friars Minor and preached poverty, peace and penance.", topic: "francis-of-assisi" },
      { name: "Dominic", dates: "about 1170–1221", why: "Founded the Order of Preachers to preach the Gospel with learning and poverty." },
      { name: "Thomas Aquinas", dates: "1225–1274", why: "Dominican theologian whose Summa Theologiae joined faith and reason.", topic: "thomas-aquinas" },
      { name: "Bonaventure", dates: "1221–1274", why: "Franciscan theologian and minister general who united scholarship and mystical devotion." },
      { name: "John Duns Scotus", dates: "about 1266–1308", why: "Franciscan theologian who defended the fittingness of the Immaculate Conception." },
      { name: "Boniface VIII", dates: "about 1230–1303 (pope 1294–1303)", why: "Issued Unam Sanctam in his conflict with Philip IV of France." },
      { name: "Catherine of Siena", dates: "1347–1380", why: "Dominican laywoman and mystic who urged the pope's return from Avignon.", topic: "catherine-of-siena" },
      { name: "Jan Hus", dates: "about 1370–1415", why: "Czech reformer burned at the Council of Constance, whose death John Paul II deeply regretted." },
    ],
    sources: [
      { title: "Fourth Lateran Council: the canons", author: "Fourth Lateran Council", date: "1215", why: "Defines the Eucharistic change, requires annual confession and imposes distinctive dress on Jews and Muslims.", resource: "lateran-iv-canons" },
      { title: "The Fourth Crusade: collected sources", author: "Villehardouin, Robert de Clari, Niketas Choniates and others", date: "early thirteenth century", why: "Latin and Greek eyewitness accounts of the sack of Constantinople.", resource: "ch-fourth-crusade-sources" },
      { title: "Second Council of Lyon: decrees", author: "Second Council of Lyon", date: "1274", why: "The short-lived reunion with the Greeks and the definition of the Spirit's procession.", resource: "ch-lyon-ii" },
      { title: "Inquisitor's Manual: on the Albigensians", author: "Bernard Gui", date: "early fourteenth century", why: "An inquisitor's own description of the Cathars, to be read as a hostile witness.", resource: "ch-gui-albigensians" },
      { title: "Unam Sanctam", author: "Boniface VIII", date: "1302", why: "The fullest medieval statement of papal authority over temporal power.", resource: "unam-sanctam" },
      { title: "The Black Death and the Jews", author: "Jacob von Königshofen and other chroniclers", date: "fourteenth century", why: "Contemporary accounts of the massacres of Jews in 1348–1349.", resource: "ch-black-death-jews" },
      { title: "Haec Sancta (Sacrosancta)", author: "Council of Constance", date: "1415", why: "The decree claiming a council's authority directly from Christ, at the heart of the conciliarist debate.", resource: "ch-constance-sacrosancta" },
      { title: "Address in Athens to Archbishop Christodoulos", author: "John Paul II", date: "2001", why: "Expresses Catholic regret for the sack of Constantinople.", resource: "ch-jpii-athens-2001" },
    ],
    topics: ["francis-of-assisi", "thomas-aquinas", "catherine-of-siena", "real-presence", "confession", "salvation-of-non-christians", "faith-and-science", "church-history-overview"],
    studies: [
      "/learn/studies/church-history-councils/universities-and-scholastic-theology",
      "/learn/studies/church-history-councils/reform-and-papacy",
      "/learn/studies/logic-knowledge-history-of-philosophy/scholasticism",
      "/learn/studies/faith-science-technology/christianity-and-science-history",
    ],
    resources: ["b16-audience-francis", "st-b16-dominic", "b16-audience-aquinas", "st-b16-bonaventure", "b16-audience-catherine", "video-barron-francis-pivotal", "ch-memory-and-reconciliation", "ch-jpii-hus-1999"],
  },
];

// Note: "ch-memory-and-reconciliation" (used in the resources lists above) is already defined in content/church-history/periods-3.ts.
export const newResources: NewResource[] = [
  { id: "ch-bede-history-1", type: "source", title: "Ecclesiastical History of the English Nation, Book I", source: "Bede (Fordham Medieval Sourcebook)", year: 731, url: "https://sourcebooks.fordham.edu/basis/bede-book1.asp", note: "Includes Gregory the Great's sending of Augustine to Kent (chapters 23–33)." },
  { id: "ch-donation-of-constantine", type: "source", title: "The Donation of Constantine", source: "Fordham Medieval Sourcebook", url: "https://sourcebooks.fordham.edu/source/donatconst.asp", note: "The eighth-century forgery, dated on the page c. 750–800, with a note on Lorenzo Valla's exposure of it." },
  { id: "ch-einhard-charlemagne", type: "source", title: "The Life of Charlemagne", source: "Einhard, trans. Samuel Epes Turner (Fordham Medieval Sourcebook)", url: "https://sourcebooks.fordham.edu/basis/einhard.asp", note: "Section 28 describes the coronation of 800." },
  { id: "ch-cerularius-letter-1054", type: "source", title: "Michael Kerularios: Letter to Patriarch Peter of Antioch (concerning the Schism of 1054)", source: "Trans. Tia M. Kolbaba (Fordham Medieval Sourcebook)", year: 1054, url: "https://sourcebooks.fordham.edu/halsall/source/1054michael-kerularious-to-peter-of-antioch1.asp", note: "The patriarch's list of complaints against Latin practices, June or July 1054." },
  { id: "ch-gregory-vii-henry-iv", type: "source", title: "Gregory VII: Letters on the Conflict with Emperor Henry IV, 1075–1078", source: "Fordham Medieval Sourcebook", url: "https://sourcebooks.fordham.edu/source/1075GregoryVIIlettersandconflict1.asp", note: "Includes the depositions of 1076 and Gregory's letter to the German princes on Canossa (1077)." },
  { id: "ch-urban-ii-clermont", type: "source", title: "Urban II: Speech at the Council of Clermont, 1095 (five versions)", source: "Fordham Medieval Sourcebook", url: "https://sourcebooks.fordham.edu/source/urban2-5vers.asp", note: "Versions by Fulcher of Chartres, Robert the Monk, the Gesta Francorum, Balderic of Dol and Guibert de Nogent, plus Urban's letter of instruction." },
  { id: "ch-crusaders-mainz-1096", type: "source", title: "The Crusaders in Mainz, May 27, 1096", source: "Solomon bar Samson, from J. R. Marcus, The Jew in the Medieval World (Fordham Medieval Sourcebook)", url: "https://sourcebooks.fordham.edu/source/1096jews-mainz.asp", note: "Hebrew chronicle of the Rhineland massacres, written about 1140." },
  { id: "ch-fourth-crusade-sources", type: "source", title: "The Fourth Crusade 1204: Collected Sources", source: "Fordham Medieval Sourcebook", url: "https://sourcebooks.fordham.edu/source/4cde.asp", note: "Villehardouin, Robert de Clari, Niketas Choniates, Gunther of Pairis and others on the sack of Constantinople." },
  { id: "ch-jpii-athens-2001", type: "document", title: "Courtesy visit to His Beatitude Christodoulos, Archbishop of Athens and Primate of Greece", source: "Pope John Paul II (vatican.va)", year: 2001, url: "https://www.vatican.va/content/john-paul-ii/en/speeches/2001/may/documents/hf_jp-ii_spe_20010504_archbishop-athens.html", note: "May 4, 2001; expresses deep regret for the sack of Constantinople and asks forgiveness for Catholic sins against the Orthodox." },
  { id: "ch-lyon-ii", type: "document", title: "Second Council of Lyons (1274)", source: "Ecumenical council (Tanner translation, at Papal Encyclicals Online)", year: 1274, url: "https://www.papalencyclicals.net/councils/ecum14.htm", note: "Introduction and decrees, including the reunion with the Greeks, the procession of the Spirit and the conclave rules." },
  { id: "ch-gui-albigensians", type: "source", title: "Bernard Gui on the Albigensians", source: "Bernard Gui, trans. J. H. Robinson (Fordham Medieval Sourcebook)", url: "https://sourcebooks.fordham.edu/source/gui-cathars.asp", note: "Excerpt from Gui's inquisitor's manual describing the Cathars as he understood them." },
  { id: "ch-black-death-jews", type: "source", title: "The Black Death and the Jews, 1348–1349", source: "Jacob von Königshofen and others (Fordham Internet Jewish History Sourcebook)", url: "https://sourcebooks.fordham.edu/halsall/jewish/1348-jewsblackdeath.asp", note: "Contemporary accounts of the accusations and massacres, including Strasbourg in February 1349." },
  { id: "ch-constance-sacrosancta", type: "source", title: "Council of Constance: Sacrosancta (Haec Sancta), 1415", source: "Fordham Medieval Sourcebook", year: 1415, url: "https://sourcebooks.fordham.edu/source/constance1.asp", note: "The decree asserting that a general council holds its power immediately from Christ." },
  { id: "ch-jpii-hus-1999", type: "document", title: "Address to an International Symposium on John Hus", source: "Pope John Paul II (vatican.va)", year: 1999, url: "https://www.vatican.va/content/john-paul-ii/en/speeches/1999/december/documents/hf_jp-ii_spe_17121999_jan-hus.html", note: "December 17, 1999; expresses deep regret for the cruel death inflicted on Hus." },
];
