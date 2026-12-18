// Learn › Mary, Saints & Martyrs: the Marian topics and the foundational teaching on the saints.
// Saint and martyr profiles are in ./saints.ts.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const maryAndSaints: Topic[] = [
  {
    slug: "who-is-mary",
    core: 3,
    title: "Mary",
    question: "Who is Mary?",
    alsoKnownAs: ["Blessed Virgin Mary", "Our Lady", "Mother of Jesus"],
    category: "mary-and-the-saints",
    keywords: ["Mary", "Virgin Mary", "Blessed Mother", "Our Lady", "mother of Jesus", "Annunciation", "Hail Mary", "Mary in the Bible", "Mother of the Church", "Assumption", "ever-virgin", "brothers of Jesus", "did Mary have other children", "perpetual virginity", "ever-virgin", "Mary at Cana", "Behold your mother"],
    summary:
      "Mary is the Jewish woman of Nazareth whom God chose to be the mother of Jesus. She said yes to God at the Annunciation, conceived Jesus by the power of the Holy Spirit, stood by him at the cross, and prayed with the apostles at Pentecost. Catholics honor her as the Mother of God, the first and model disciple, and a mother to all Christians, while always pointing to her Son.",
    explanation: [
      "Everything about Mary points to Christ: “What the Catholic faith believes about Mary is based on what it believes about Christ, and what it teaches about Mary illumines in turn its faith in Christ” (CCC 487).",
      "In the Gospels: the angel Gabriel greets her as one highly favored by God, with whom the Lord is present (Luke 1:28), and she answers by giving herself completely to God's will: let it happen to me as you have said (Luke 1:38). Elizabeth greets her as the mother of her Lord (Luke 1:43). At Cana she tells the servants to do whatever Jesus tells them (John 2:5). From the cross Jesus entrusts her to the beloved disciple, telling him that she is now his mother (John 19:27). She prays with the apostles before Pentecost (Acts 1:14).",
      "What the Church teaches about her: she is truly the Mother of God (CCC 495); she was preserved from original sin from her conception (the Immaculate Conception, CCC 491); she remained a virgin, and the liturgy calls her “Ever-virgin” (CCC 499); and at the end of her earthly life she was taken up body and soul into heavenly glory (the Assumption, defined in 1950; CCC 966).",
      "Model and mother: Mary is the Church's “model of faith and charity” (CCC 967) and “a mother to us in the order of grace” (CCC 968). Her role “in no way obscures or diminishes” Christ's unique mediation (CCC 970). How Catholics honor her is explained in “Do Catholics worship Mary?”",
      "Did Mary have other children? In Mark's Gospel, Jesus' neighbors name James, Joses, Judas, and Simon as his brothers and mention his sisters (Mark 6:3). The Church teaches that Mary remained a virgin (CCC 499) and reads these passages as referring to Jesus' relatives: James and Joseph are elsewhere called sons of another Mary, whom Matthew distinguishes from the mother of Jesus (Matthew 27:56; 28:1), and the Catechism explains that they are “close relations of Jesus, according to an Old Testament expression” (CCC 500; compare Genesis 13:8). The passages themselves do not settle the question; this is how the Church has understood them. In the fourth century Helvidius argued, citing Tertullian, that Mary had later children; St. Jerome answered him, while Damasus was pope, that the “brethren” were kinsmen (Against Helvidius). Matthew 1:25 says that Joseph did not have relations with Mary until she gave birth; but the Greek word for “until” (heōs) describes what happened up to a point without implying what happened afterward, as the NABRE's own note on the verse points out. At the cross Jesus entrusted his mother to the beloved disciple (John 19:26–27), which Catholics find hard to explain if she had other sons, though this is an inference rather than a proof.",
      "Two early explanations: Christians who held that Mary remained a virgin did not all explain the “brothers” the same way. Around 250, Origen reported that some, following the Gospel of Peter or the Book of James, held that they were Joseph's sons by an earlier wife (Commentary on Matthew 10.17); St. Jerome, about 383, argued that they were cousins or other kinsmen. Jimmy Akin notes that the Protoevangelium of James, from around the middle of the second century, is the earliest record of the stepbrother view. He finds some support for the cousin view in the fact that Aramaic has no word for “cousin,” but calls the suggestion that “brother” and “sister” were used to mean cousin “somewhat speculative” [cite:akin-fathers-perpetual-virginity]. The Church teaches that Mary remained a virgin (CCC 499–500); it has not defined which explanation of the “brothers” is correct.",
      "The Assumption: in 1950 Pope Pius XII defined that Mary, “when the course of her earthly life was finished, was taken up body and soul into heavenly glory” (CCC 966, quoting the Second Vatican Council's restatement of the definition, Munificentissimus Deus 44). The definition leaves open whether her earthly life ended in death; a Byzantine hymn quoted in the Catechism speaks of her “Dormition,” her falling asleep (CCC 966). Scripture does not narrate the Assumption. Pius XII held that the case for it rests ultimately on Scripture (Munificentissimus Deus 38), while acknowledging that theologians and preachers had been “rather free” in applying particular texts to it (Munificentissimus Deus 26). He rested the definition chiefly on the Church's shared belief and teaching (Munificentissimus Deus 12) and saw it as the completion of Christ's victory over sin and death, in which Mary, the new Eve, shares (Munificentissimus Deus 39). The early record should be stated honestly. Late in the fourth century St. Epiphanius wrote that he could find no authoritative tradition about how Mary's life ended: he would say neither that she remained immortal nor that she died (Panarion 78.11.4, as discussed by Stephen Shoemaker). Shoemaker, a historian of these traditions, finds the first four centuries largely silent on the subject, with what little evidence there is suggesting that Mary died, and shows that narratives and feasts of her Dormition and Assumption entered the mainstream of the Church in the late fifth and sixth centuries, though he argues that the traditions existed in some form before then (Ancient Traditions of the Virgin Mary's Dormition and Assumption, 2002). Catholics believe it as part of the faith handed down, not as something proven from early documents. The Church calls it “a singular participation in her Son's Resurrection and an anticipation of the resurrection of other Christians” (CCC 966).",
      // NE3 Batch 7: added paragraphs (the paragraphs above are kept word for word; docs/evidence/ne3-batch-7.md).
      "A woman of Israel: Mary (in Hebrew, Miriam) was a Jewish woman of Nazareth in Galilee, betrothed to Joseph, a descendant of David (Luke 1:26–27; Matthew 1:18). Betrothal was a binding first stage of marriage, before the couple lived together. The Gospels show the family keeping the Law of Moses: Jesus was circumcised on the eighth day, Mary and Joseph presented him in the Temple with the offering the Law allowed to the poor, a pair of doves or young pigeons, and they went up to Jerusalem every year for Passover (Luke 2:21–24, 41; compare Leviticus 12:8). Her song of praise, the Magnificat (Luke 1:46–55), is woven from Israel's Scriptures and echoes the song of Hannah, the mother of Samuel (1 Samuel 2:1–10): God lifts up the lowly and keeps his promise to Abraham. The Second Vatican Council calls her the “exalted Daughter of Sion,” in whom the long expectation of the promise is fulfilled (Lumen Gentium 55).",
      "What Scripture tells us, and what it does not: Mary appears in Luke 1–2 (the Annunciation, the Visitation, the birth of Jesus, his presentation and his finding in the Temple), in Matthew 1–2 (told from Joseph's side), during Jesus' ministry (Mark 3:31–35; 6:3; John 2:1–12), at the cross (John 19:25–27), and in prayer with the apostles before Pentecost (Acts 1:14). Paul names her only as the woman of whom God's Son was born (Galatians 4:4), and John's Gospel never gives her name, calling her “the mother of Jesus.” Scripture does not tell us her age, her parents' names, where she lived after Pentecost, or how her earthly life ended. The names Joachim and Anne, and the stories of her childhood in the Temple, come from the Protoevangelium of James, a second-century writing the Church never received as Scripture; the Church honors Saints Joachim and Anne in its liturgy, but the details of that book are not historical record. Statements about her age at the Annunciation are estimates from the customs of the time, not facts.",
      "A disciple, not a passive instrument: the Second Vatican Council teaches that the Fathers rightly see Mary as used by God “not merely in a passive way, but as freely cooperating in the work of human salvation through faith and obedience” (Lumen Gentium 56). In the Gospels she asks how the angel's message can be fulfilled (Luke 1:34), ponders what she does not yet understand (Luke 2:19, 50–51), and stands by her Son at the cross (John 19:25). St. John Paul II called this her “pilgrimage of faith” (Redemptoris Mater 14; compare Lumen Gentium 58). When a woman in the crowd blessed the womb that bore Jesus, he answered that those who hear God's word and keep it are blessed (Luke 11:27–28). St. Augustine saw Mary as the first to do so: she was “more blessed in receiving the faith of Christ, than in conceiving the flesh of Christ” (On Holy Virginity 3; compare CCC 506).",
      "Reading the Old Testament with Mary in view: Christians read the Old Testament in the light of Christ, and the Church finds Mary foreshadowed there: read in the Church in the light of full revelation, these texts bring the figure of the Mother of the Redeemer “into a gradually clearer light” (Lumen Gentium 55). The readings are of different kinds and should not be confused. Some fulfilment is stated by the New Testament itself, as when Matthew quotes Isaiah 7:14 (Matthew 1:22–23). Some are literary echoes the evangelists seem to intend, such as Luke's account of the Visitation and the journey of the ark in 2 Samuel 6. Some are typology developed by the early Fathers, such as Mary as the new Eve. Some are later interpretations, such as titles the liturgy draws from the Psalms or the Song of Songs. And some are disputed, among Catholics as well as between Christians. The Pontifical Biblical Commission adds that Christian readings of this kind are retrospective: they do not mean that Jews fail to see what is in the text, and the Jewish reading of these Scriptures is “a possible one” (The Jewish People and their Sacred Scriptures in the Christian Bible, 21–22).",
      "The woman and her offspring: in Genesis 3:15 God puts enmity between the serpent and the woman, and between the serpent's offspring and hers; in the Hebrew it is her offspring who strikes the serpent's head. Christian tradition calls this promise the “first gospel” and reads it of Christ, the woman's offspring, and of Mary, the woman who bore him (CCC 410–411; Lumen Gentium 55). The Latin Vulgate translated the pronoun as “she” (ipsa), and many older images of Mary crushing the serpent come from that reading; modern Catholic translations follow the Hebrew. The Marian reading rests on Tradition, and on the link the Church sees between this woman and the “woman” of John 2:4, John 19:26 and Revelation 12 (Mater Populi Fidelis 5–6), not on the Vulgate's pronoun.",
      "A virgin shall conceive: Matthew sees Jesus' virginal conception as fulfilling Isaiah 7:14 (Matthew 1:22–23). In its first setting the sign was given to King Ahaz while Jerusalem was threatened, during the Syro-Ephraimite war (about 735–732 BC). The Hebrew word ‘almah means a young woman of marriageable age and does not by itself specify virginity; the Septuagint, the Greek translation made by Jews before Christ, rendered it parthenos, “virgin,” and Matthew quotes the Greek. Jewish interpreters read the oracle of a child born in Ahaz's own day, and many scholars, Catholic as well as Jewish, think it first pointed there. Catholics hold that Matthew saw its fullest meaning in Jesus. The Church's faith in the virginal conception rests on the Gospel accounts themselves (Matthew 1:18–25; Luke 1:34–35; CCC 496–498), not on one Hebrew word.",
      "Daughter of Zion: the prophets call on “daughter Zion,” the people of Jerusalem, to rejoice because the Lord, their king, is in their midst (Zephaniah 3:14–17; Zechariah 9:9). Many interpreters hear an echo of these calls in Gabriel's greeting, whose first word in Greek, chaire, can mean “rejoice” (Luke 1:28), and the Church sees in Mary the Daughter of Zion in whom Israel's hope is fulfilled (Lumen Gentium 55; Mater Populi Fidelis 8). Luke does not say this in so many words; it is a reading of his text. Mary remains a daughter of Israel, not a replacement for it.",
      "The woman clothed with the sun: Revelation 12 shows a woman crowned with twelve stars who gives birth to the Messiah, is pursued by the dragon, and has other offspring who keep God's commandments (Revelation 12:1–6, 17). Many interpreters, Catholic and Protestant, see the woman first as God's people: Israel, from whom the Messiah came, and the Church, persecuted in the world. Catholic tradition also sees in her Mary, the mother of the Messiah (Mater Populi Fidelis 6), and the Church reads this passage at Mass on the solemnity of the Assumption. The readings belong together, since Mary is a member of the Church and its model (Lumen Gentium 53, 63). Some details, such as the woman's birth pangs and her flight into the wilderness, fit the people of God more easily than the Mother of Jesus.",
      "The wedding at Cana: in John's Gospel Mary first appears at a wedding in Cana, where she tells Jesus that the wine has run out. He answers with an idiom, literally what is that to me and to you, woman, and says that his hour has not yet come; she tells the servants to do whatever he tells them, and he works the first of his signs, so that his disciples believe in him (John 2:1–11). Addressing a woman this way was not rude in Greek, though it is unusual from a son to his mother; John uses it again at the cross (John 19:26). Many Protestant interpreters read the scene as Jesus gently setting his mission apart from his mother's wishes, showing that his hour is the Father's to decide. Catholic tradition reads it as Mary bringing a human need to her Son and sending others to obey him. St. John Paul II, granting that the reply “sounds like a refusal,” saw here a mediation “in the nature of intercession,” exercised by Mary as a mother, not as an outsider (Redemptoris Mater 21) [cite:st-redemptoris-mater]. The text plainly shows her concern, her trust and her instruction to obey Jesus. That it reveals a lasting role of intercession is a theological reading, not something John states.",
      "Mother of the beloved disciple: at the cross Jesus entrusts his mother to the disciple he loved, and the disciple to her, and from that hour the disciple takes her into his home (John 19:25–27). At the least, the scene shows a son providing for his mother, and many Protestant interpreters read it in that way. Catholic tradition also reads it as a new relationship given from the cross: the Second Vatican Council says that Christ gave Mary “as a mother to His disciple” (Lumen Gentium 58) [cite:lumen-gentium], and St. John Paul II saw in these words her motherhood toward every disciple (Redemptoris Mater 23; compare CCC 964). Reasons offered for the wider reading are that John never names the beloved disciple, who can stand for every disciple, and that Jesus again calls Mary woman, as at Cana. The passage does not say in so many words that Mary is the mother of all Christians; the Church's teaching on her spiritual motherhood rests on this reading together with Tradition, and its purpose is to lead disciples to her Son.",
      "With the Church at Pentecost: the last time Scripture names Mary, she is praying with the apostles, the women and Jesus' brothers in the upper room before Pentecost (Acts 1:14). The Second Vatican Council sees her there imploring the gift of the Spirit who had overshadowed her at the Annunciation (Lumen Gentium 59). Luke shows her as one disciple among others, praying in the community. Catholics see in this her place in the Church: a member who prays with and for the others, not a figure set apart from them.",
      "More on her virginity and the Assumption: the questions about Jesus' “brothers” and about how Mary's earthly life ended are treated at greater length in “Was Mary always a virgin?” and “What is the Assumption?”, with the evidence, the early witnesses, and the views of other Christians. How Catholics honor her, and what her titles mean and do not mean, is explained in “Do Catholics worship Mary?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "487–495, 499–500", url: ccc("__P1K") },
        { paragraphs: "963–971", url: ccc("__P2C") },
        { paragraphs: "410–411", url: ccc("__P1C") },
      ],
      scripture: [
        { passage: "Luke 1:26–56", url: bible("luke/1"), note: "The Annunciation, the Visitation and the Magnificat. Luke presents Mary as a believer who asks, consents and praises God; her song echoes Hannah's (1 Samuel 2:1–10)." },
        { passage: "John 2:1–11", url: bible("john/2"), note: "At Cana, John calls her only “the mother of Jesus.” Jesus' address “Woman” was courteous but unusual toward one's mother; she sends the servants to her Son." },
        { passage: "John 19:25–27", url: bible("john/19"), note: "From the cross Jesus entrusts his mother and the beloved disciple to each other. The scene has a literal sense, and the Church also reads in it Mary's motherhood of believers (CCC 964)." },
        { passage: "Acts 1:14", url: bible("acts/1"), note: "Mary prays with the apostles, the women and Jesus' “brothers” before Pentecost: the last time Scripture names her." },
        { passage: "Luke 2:15–52", url: bible("luke/2"), note: "The shepherds, the presentation in the Temple and the finding of Jesus: Mary keeps and ponders what she does not yet understand (2:19, 50–51)." },
        { passage: "Genesis 3:15", url: bible("genesis/3"), note: "Enmity between the serpent and the woman, and between their offspring. Christian tradition calls it the “first gospel” and sees Mary as the woman whose offspring is Christ (CCC 410–411)." },
        { passage: "Isaiah 7:14", url: bible("isaiah/7"), note: "The sign given to King Ahaz. The Hebrew ‘almah means a young woman; the Greek Septuagint has parthenos, “virgin,” the form Matthew quotes (Matthew 1:23)." },
        { passage: "Zephaniah 3:14–17", url: bible("zephaniah/3"), note: "Daughter Zion is called to rejoice because the Lord is in her midst. The Church sees in Mary the Daughter of Zion (Lumen Gentium 55)." },
        { passage: "Revelation 12:1–6", url: bible("revelation/12"), note: "The woman who bears the Messiah: God's people, Israel and the Church, and in Catholic tradition also Mary, his mother." },
      ],
      documents: ["lumen-gentium", "munificentissimus-deus", "st-redemptoris-mater", "st-mater-populi-fidelis"],
    },
    resources: ["st-redemptoris-mater", "lumen-gentium", "ca-mother-of-god-early", "ca-immaculate-conception-assumption", "jerome-against-helvidius", "ca-brethren-of-the-lord", "akin-fathers-perpetual-virginity", "akin-jesus-brothers", "origen-commentary-matthew-10", "ce-assumption", "video-barron-why-mary-matters", "video-ciy-71-marys-virginity", "video-akin-jesus-brothers", "video-akin-assumption-early-belief", "shoemaker-dormition", "augustine-holy-virginity", "pbc-jewish-people-2001"],
    related: ["why-honor-mary", "mother-of-god", "immaculate-conception", "incarnation", "perpetual-virginity", "assumption", "the-rosary"],
  },
  {
    slug: "why-honor-mary",
    core: 2,
    title: "Honoring Mary",
    question: "Do Catholics worship Mary?",
    alsoKnownAs: ["Marian devotion", "Hyperdulia", "Veneration of Mary"],
    category: "mary-and-the-saints",
    keywords: ["worship Mary", "do Catholics worship Mary", "Mary devotion", "hyperdulia", "dulia", "latria", "Hail Mary", "Rosary", "Mary idolatry", "why pray to Mary", "Marian devotion", "Queen of Heaven", "Mediatrix"],
    summary:
      "No. Catholics worship God alone. They honor Mary with special love because God himself honored her by choosing her to be the mother of his Son, and because Scripture says “all ages” will call her blessed. The Church teaches that devotion to Mary “differs essentially from the adoration” given to God and is meant to lead people to Christ.",
    explanation: [
      "Honor, not adoration: the Church's devotion to Mary “differs essentially from the adoration which is given to the incarnate Word and equally to the Father and the Holy Spirit, and greatly fosters this adoration” (CCC 971). Traditional theology calls the worship due to God alone latria, the honor shown to the saints dulia, and the greater honor shown to Mary hyperdulia, which remains essentially different from the worship of God.",
      "Why honor her: Mary herself foretold that every generation would call her blessed (Luke 1:48). Elizabeth, filled with the Holy Spirit, called her the most blessed of women (Luke 1:41–42). Honoring the mother is a way of honoring the Son.",
      "Praying with Mary: when Catholics pray the Hail Mary, they repeat the angel's and Elizabeth's words and ask Mary to pray for them. Such prayer asks for her intercession; it does not treat her as a source of grace apart from Christ. Her role “depends entirely” on Christ's mediation and “draws all its power from it” (CCC 970), and it does not get in the way of anyone's direct union with Christ but fosters it (Lumen Gentium 60). The Second Vatican Council asked theologians and preachers to avoid both exaggeration about Mary and narrow-mindedness, and to show how all her privileges point to Christ, the source of all truth, holiness, and devotion (Lumen Gentium 67). Marian devotion does not replace the Mass and the sacraments, Scripture, or prayer to God.",
      "She points to Jesus: in the traditional image, Mary “shows the way” (hodigitria) and is herself the sign of the way to her Son (CCC 2674). Her words at Cana sum up all Marian devotion: do whatever Jesus tells you (John 2:5).",
      "Queen of Heaven: the title rests on her Son's kingship. In the kingdom of David the king's mother held an honored place: when Bathsheba came to King Solomon, he rose to meet her, bowed, and had a throne set for her at his right hand (1 Kings 2:19), though he then refused the request she brought (1 Kings 2:20–24). Catholics read Mary's queenship in the light of this office and of the crowned woman of Revelation 12:1, whom Catholics read as Mary as well as Israel and the Church; the New Testament does not call her queen in so many words. Pope Pius XII taught that, in the full and strict sense, only Jesus Christ, God and man, is King, and that Mary shares in his royal dignity in a limited way, by analogy (Ad Caeli Reginam 39). Some object that Jeremiah condemned the people for making cakes for “the queen of heaven” (Jeremiah 7:18; 44:17–19). Tim Staples answers that Jeremiah condemns the worship of a pagan goddess, a figure unrelated to Mary; that what the prophet condemns is offering sacrifice, which Catholics offer to God alone; and that a counterfeit queen does not rule out a true one [cite:staples-queen-of-heaven].",
      "Other Christians: many Protestants honor Mary as a model of faith but reject prayers addressed to her. Their views and the Catholic responses are set out below.",
      // NE3 Batch 7: added paragraphs (the paragraphs above are kept word for word; docs/evidence/ne3-batch-7.md).
      "Worship and honor in plain words: worship, in the full sense of adoration and sacrifice, is given to God alone; the Mass is offered to God, never to Mary or a saint. Honor is the love and respect we show people because of what God has given them, as children honor their mother. Catholics ask Mary to pray “for us,” and the Church's liturgical prayers are addressed to the Father, through Christ, in the Holy Spirit. The Council warned that true devotion is neither “sterile or transitory affection” nor “a certain vain credulity”: it comes from faith and leads to imitating her virtues (Lumen Gentium 67).",
      "Titles and their limits: the Church gives Mary many titles, and none may be understood in a way that takes anything from Christ. The Council names Advocate, Helper, Benefactress and Mediatrix, adding that this “neither takes away from nor adds anything to the dignity and efficaciousness of Christ the one Mediator” (Lumen Gentium 62; CCC 969). In 2025 the Dicastery for the Doctrine of the Faith, with Pope Leo XIV's approval, published a doctrinal note on such titles, Mater Populi Fidelis. It judges that “it is always inappropriate to use the title ‘Co-redemptrix’ to define Mary's cooperation,” because the title risks obscuring Christ's unique saving mediation (22). It asks for “special prudence” with “Mediatrix” (24): the word may be used of Mary only in a subordinate sense, for her cooperation and intercession, without adding anything to the mediation of Christ (25), since “strictly speaking” there is no mediation of grace other than that of the incarnate Son (27). Her intercession is that of a mother, not a priestly mediation like Christ's (37).",
      "Mediatrix of all graces: the same note explains that this expression has limits. Mary, the first of the redeemed, could not have been the mediatrix of the grace she herself received, and the phrase risks presenting her as distributing spiritual goods apart from our relationship with Christ (Mater Populi Fidelis 67–68); “no human person,” not even the apostles or Mary, can act as “a universal dispenser of grace” (53). Understood as her motherly help in the many needs of life, for which she intercedes with her Son, the plural “graces” can have an acceptable meaning (68). The note concerns how titles are used and explained in teaching; it is not a review of particular prayers.",
      "The queen mother, and its limits: the image of the Davidic queen mother helps explain Mary's queenship, but it has limits. The office brought honor and access to the king, not holiness or power of its own: King Asa removed Maacah from her position as queen mother because she had made an idol (1 Kings 15:13), and Solomon refused the request Bathsheba brought him (1 Kings 2:20–24). Mary's queenship is a share, by analogy, in her Son's kingship (Ad Caeli Reginam 39), not a rule alongside his.",
      "Apparitions and private revelation: public revelation was completed in Christ, and private revelations, even those the Church recognizes, “do not belong … to the deposit of faith”; they can help people live the Gospel more fully in a certain period, but they do not improve or complete it (CCC 66–67). Under the Dicastery's 2024 norms, the usual positive judgment on an alleged apparition is a nihil obstat, which permits devotion; even then such phenomena “do not become objects of faith,” and the faithful are not obliged to believe them (Norms for Proceeding in the Discernment of Alleged Supernatural Phenomena, 12). Many Catholics find great help at shrines such as Guadalupe, Lourdes and Fatima; no Catholic is required to believe an apparition, and no message adds to what Christ revealed.",
      "When devotion goes wrong: the Church acknowledges that Marian devotion can be distorted. The Second Vatican Council asked preachers to avoid both exaggeration and narrowness (Lumen Gentium 67). St. Paul VI rejected “vain credulity, which substitutes reliance on merely external practices for serious commitment,” and “sterile and ephemeral sentimentality,” saying that such attitudes “must have no place in Catholic worship” (Marialis Cultus 38) [cite:marialis-cultus]. He asked that every care be taken to avoid any exaggeration that could mislead other Christians about Catholic teaching (32), and gave Christ as the test: Marian devotion must express the Trinitarian and Christological note that is “intrinsic and essential” to it (25). Excesses, in any age, are measured by this teaching, not the teaching by them.",
      "Not a goddess: some critics hold that Marian devotion continued the worship of pagan mother goddesses. Christian art drew on the visual forms of its surrounding culture, and historians discuss possible borrowings in particular images, but shared forms do not show shared beliefs. The earliest Christian statements about Mary are about Christ: the virgin of Isaiah 7:14 as Matthew read it, the new Eve, the Theotokos of Ephesus. When a fourth-century group, the Collyridians, offered bread to Mary, St. Epiphanius condemned it: “Honor Mary, but let the Father, the Son, and the Holy Spirit be worshiped, but let no one worship Mary” (Panarion 79, as quoted by Catholic Answers) [cite:ca-collyridianism]. Epiphanius is the only witness to the group, and his account is polemical, but it shows that the Church treated worship of Mary as heresy.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "963–971", url: ccc("__P2C") },
        { paragraphs: "2673–2675", url: ccc("__P9F") },
      ],
      scripture: [
        { passage: "Luke 1:39–56", url: bible("luke/1"), note: "Elizabeth calls Mary blessed for her belief, and Mary foretells that all generations will call her blessed, for what God has done in her (1:45, 48–49)." },
        { passage: "John 2:1–11", url: bible("john/2"), note: "Mary brings the need to Jesus and tells the servants to do whatever he says: the pattern of Marian devotion (CCC 2674)." },
        { passage: "1 Kings 2:13–25", url: bible("1kings/2"), note: "Solomon honors his mother with a throne at his right hand, then refuses her request: the queen mother's dignity came from her son and had limits." },
        { passage: "Revelation 12:1–6", url: bible("revelation/12"), note: "The crowned woman who bears the Messiah: God's people, and in Catholic tradition also Mary. The New Testament does not call Mary queen in so many words." },
        { passage: "Jeremiah 7:16–20", url: bible("jeremiah/7"), note: "Jeremiah condemns offerings to a pagan “queen of heaven,” a goddess. The passage concerns idolatry, not the mother of Jesus." },
        { passage: "1 Kings 15:9–13", url: bible("1kings/15"), note: "King Asa removes Maacah from her place as queen mother because of an idol: the office brought honor, not holiness of its own." },
      ],
      documents: ["lumen-gentium", "ad-caeli-reginam", "st-mater-populi-fidelis", "st-ddf-norms-2024"],
    },
    resources: ["marialis-cultus", "ca-collyridianism", "rosarium-virginis-mariae", "ca-saint-worship", "ca-mother-of-god-early", "staples-queen-of-heaven", "westminster-confession", "spc-mother-and-queen", "video-ciy-133-devotion-to-mary", "video-pitre-queen-mother", "video-barron-queenship-of-mary", "video-broussard-worship-mary", "marialis-cultus"],
    related: ["who-is-mary", "praying-to-saints", "praying-directly-to-god", "statues-and-images", "mother-of-god", "immaculate-conception", "the-rosary", "divine-revelation"],
    debate: {
      catholicPosition: {
        summary:
          "Catholics worship God alone. They give Mary a unique honor, greater than that given to the other saints, because God chose her to be the Mother of his Son. This honor “differs essentially from the adoration” given to God, and her role “depends entirely” on Christ's unique mediation (CCC 970–971). Marian devotions are recommended, but private revelations, even those the Church recognizes, do not belong to the deposit of faith (CCC 67).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants honor Mary as the mother of Jesus and a model of faith, but object that Catholic devotion gives her a place that belongs to Christ. The Westminster Confession teaches that religious worship is to be given to God alone, “not to angels, saints, or any other creature” (21.2). The Lutheran Apology of the Augsburg Confession, while saying that Mary “is most worthy of the most ample honors,” objected that in popular devotion she had “succeeded altogether to the place of Christ” (Article XXI).",
          variations:
            "Lutheran confessions keep a high regard for Mary: the Formula of Concord confesses that “she is truly the mother of God” (Solid Declaration VIII), and the Apology grants that she may pray for the Church while rejecting prayers addressed to her. Reformed confessions direct all religious worship to God alone (Westminster 21.2).",
          arguments: [
            {
              id: "worship-mary",
              claim: "Catholics worship Mary.",
              response: "The Church teaches that worship belongs to God alone. The honor given to Mary, though special, differs in kind from the adoration given to God and to the incarnate Word (CCC 971). The Mass, the Church's central act of worship, is offered to God alone, never to Mary or a saint. Prayers to Mary, such as the Hail Mary, ask her to pray for us: they are requests for her intercession, like asking another Christian to pray, and they praise God's work in her, as Elizabeth did (Luke 1:42).",
              authority: "doctrine",
              reply: { objection: "Whatever the official teaching, the practice looks like worship: processions, crowned statues, hymns and prayers that ask Mary for help directly.", response: "The Church judges devotion by its own teaching, and it warns against both exaggeration and narrow-mindedness: the Second Vatican Council asked theologians and preachers to avoid every exaggeration as well as narrowness, and to show how Mary's gifts lead to Christ (Lumen Gentium 67). Crowning, singing and processions are forms of honor long used for kings, queens and mothers, not only for God. Where popular practice blurs the line, the Church's answer is to correct the practice, not to abandon the honor Scripture itself gives her (Luke 1:48)." },
              standing: "Catholics and Orthodox honor Mary with intense devotion and hold that it is not worship; Lutherans honor her as Mother of God but reject prayers addressed to her; Reformed and many evangelical Christians hold that such devotion risks giving a creature what belongs to God. The disagreement is less about whether Mary may be honored than about where honor ends and worship begins.",
              verses: ["Luke 1:48", "Luke 1:42"],
              ask: ["Catholics worship Mary","Mary worship"],
            },
            {
              id: "mediatrix-titles",
              claim: "Titles such as Advocate, Mediatrix, and Queen of Heaven give Mary roles that belong to Christ.",
              response:
                "The Church uses some of these titles, always in a sense that takes nothing from Christ. Mary's role “in no way obscures or diminishes this unique mediation of Christ, but rather shows its power”; it “rests on his mediation, depends entirely on it, and draws all its power from it” (CCC 970). Calling her Advocate or Mediatrix “neither takes away from nor adds anything to the dignity and efficaciousness of Christ the one Mediator” (Lumen Gentium 62). In 2025 the Holy See judged the title “Co-redemptrix” always inappropriate, and asked for special prudence with “Mediatrix,” which may be used only in a subordinate sense (Mater Populi Fidelis 22, 24–25). The title of queen draws on the queen mother of the Davidic kings, whose dignity came entirely from her son's kingship (1 Kings 2:19).",
              authority: "doctrine",
              standing: "Catholics may use Advocate, Mediatrix and Queen in a sense subordinate to Christ, and the Holy See has warned against Co-redemptrix and asked for care with Mediatrix. Protestants generally reject such titles as unnecessary or misleading. The disagreement is less about Christ's unique mediation, which all affirm, than about whether creatures share in it.",
              ask: ["Mary co-redemptrix","Queen of Heaven"],
            },
            {
              id: "jesus-turned-attention-away",
              claim: "Jesus himself turned attention away from his mother, saying that those who hear God's word and keep it are even more blessed (Luke 11:28).",
              response:
                "Catholics read this as praising what Mary did above all: she heard God's word and accepted it with her whole life (Luke 1:38). The same Gospel records her prophecy that all ages would call her blessed (Luke 1:48). Honoring her is a way of honoring the faith Jesus praised.",
              authority: "apologetic-argument",
              reply: { objection: "Jesus also asked who his mother and brothers were and pointed to his disciples instead (Mark 3:33–35). Mary had no special status in his ministry.", response: "Jesus was teaching that faith and obedience matter more than kinship, which is why Catholics honor Mary above all as a disciple: she is the first to hear God's word and keep it (Luke 1:38, 45; 2:19, 51). St. Augustine said that she was more blessed in receiving the faith of Christ than in conceiving his flesh (On Holy Virginity 3). Catholic honor for Mary rests on that faith as well as on her motherhood." },
              standing: "Catholics and Protestants agree that these sayings put hearing God's word first. They differ on whether Mary's faith and motherhood together warrant the honor Catholic devotion gives her.",
            },
            {
              id: "apparitions-required",
              claim: "Catholics are required to believe in Marian apparitions and to practice devotions like the Rosary.",
              response:
                "No. Private revelations, including approved apparitions, “do not belong … to the deposit of faith” (CCC 67), so Catholics are not bound to believe them. The Church recommends Marian prayer such as the Rosary (CCC 971), but such devotions are not articles of faith; what Catholics must believe about Mary concerns Christ and is found in the Creed and the Church's defined teaching.",
              authority: "doctrine",
              standing: "This is a misunderstanding of Catholic teaching: no apparition, however well known, is an article of faith, and no devotion is required. The Church does recommend Marian prayer and approves some apparitions as worthy of belief, which critics may still regard as unwise.",
            },
            {
              id: "too-much-attention",
              claim: "Catholics give Mary more attention than Jesus.",
              response:
                "Catholic worship centers on Christ. The Mass is offered to the Father through Christ, the liturgical year celebrates his mysteries, and almost all the mysteries of the Rosary are events in his life. St. Paul VI asked that Marian devotion always express its Christological note (Marialis Cultus 25), and the Second Vatican Council warned against exaggeration (Lumen Gentium 67). Where a person's devotion loses that balance, Catholic teaching corrects it.",
              authority: "doctrine",
              reply: { objection: "Look at shrines, processions and the number of Hail Marys. Practice speaks louder than documents.", response: "Popular devotion varies, and some of it loses focus; Paul VI rejected devotion that relies on external practices without conversion (Marialis Cultus 38). But the measure of devotion to Mary is the one she gave at Cana: do whatever he tells you (John 2:5). St. John Paul II wrote that although the Hail Mary is addressed to Mary, “it is to Jesus that the act of love is ultimately directed” (Rosarium Virginis Mariae 26)." },
              standing: "Catholics and their critics can agree on the standard, Christ at the center, while differing on whether particular practices meet it. Catholic teaching sides with the standard, not with any excess.",
              ask: ["Catholics focus on Mary more than Jesus"],
            },
            {
              id: "queen-of-heaven-jeremiah",
              claim: "Jeremiah condemned devotion to “the queen of heaven” (Jeremiah 7:18; 44:17–19), so the Catholic title revives idolatry.",
              response:
                "The queen of heaven in Jeremiah was a goddess to whom the people of Judah burned incense, poured libations and offered cakes, which is worship. The Church offers sacrifice to God alone, and calls Mary queen only because she is the mother of the King, sharing in his kingship by analogy (Ad Caeli Reginam 39). Tim Staples adds that a false queen does not rule out a true one [cite:staples-queen-of-heaven].",
              authority: "apologetic-argument",
              reply: { objection: "Even if the meaning differs, why use a title so closely tied to idolatry?", response: "The Church does not take the title from Jeremiah. It draws it from Mary's relation to her Son, the Davidic king, whose mother held an honored place (1 Kings 2:19), and from the crowned woman of Revelation 12:1. Titles are judged by what they mean in use: Christians call Christ Lord and Savior, titles Roman emperors also claimed, without borrowing the emperors' cult." },
              standing: "Few interpreters connect Jeremiah's goddess with Mary. The real disagreement is whether the queen-mother typology and Revelation 12 justify the title, which Catholics affirm and many Protestants doubt. The typology illustrates the title rather than proving it.",
              verses: ["Jeremiah 44:17–19", "Jeremiah 7:18"],
              ask: ["Queen of Heaven in Jeremiah","Jeremiah queen of heaven"],
            },
            {
              id: "pagan-goddess",
              claim: "Marian devotion grew out of pagan goddess cults.",
              response:
                "Mary is a historical Jewish woman, the mother of Jesus in the Gospels, and the Church explained her titles through Christ: she is called Mother of God because her Son is God (CCC 495). When some in the fourth century offered her worship, St. Epiphanius condemned it: “let no one worship Mary” (Panarion 79). The Church teaches that worship belongs to God alone and that the honor given to Mary differs in kind (CCC 971).",
              authority: "apologetic-argument",
              reply: { objection: "Mother, queen and virgin with child are found in goddess cults too. The resemblance is too close to be chance.", response: "Similar forms are not the same beliefs. Christians also used words such as Lord and Savior, and images such as the shepherd, that pagans used, filling them with new meaning. The Marian doctrines were argued from Scripture and from faith in Christ, as the Council of Ephesus shows, and the Church condemned the one group known to have offered Mary sacrifice." },
              standing: "Historians debate pagan influence on particular images and customs. The core Marian doctrines were argued in Christological terms, and the early Church rejected worship of Mary; claims that Marian devotion is a renamed goddess cult are not supported by the sources.",
              ask: ["Mary is a pagan goddess", "Isis and Mary"],
            },
          ],
          sources: ["westminster-confession", "apology-augsburg-confession", "formula-of-concord-sd8"],
        },
      ],
      fathers: [
        {
          name: "St. Irenaeus of Lyons",
          work: "Against Heresies, Book 3, Chapter 22 (c. 180)",
          note: "Contrasts Eve and Mary: “the knot of Eve's disobedience was loosed by the obedience of Mary.”",
          url: "https://www.newadvent.org/fathers/0103322.htm",
        },
      ],
    },
  },
  {
    slug: "mother-of-god",
    core: 2,
    title: "Mother of God",
    question: "Why is Mary called the Mother of God?",
    alsoKnownAs: ["Theotokos", "Council of Ephesus", "God-bearer"],
    category: "mary-and-the-saints",
    keywords: ["Mother of God", "Theotokos", "God-bearer", "Council of Ephesus", "431", "Nestorius", "how can God have a mother", "mother of my Lord", "Mary mother of God"],
    summary:
      "Because her Son is God. Jesus is one divine person, the eternal Son of the Father, who became man. Mary did not give him his divinity, but the one she conceived and bore is truly God, so she is truly the Mother of God. The Council of Ephesus confirmed the title Theotokos (“God-bearer”) in 431 to protect the truth that Jesus is one person, both God and man.",
    explanation: [
      "A title about Jesus: Elizabeth greets Mary as the mother of her Lord (Luke 1:43). The one Mary conceived “was none other than the Father's eternal Son, the second person of the Holy Trinity. Hence the Church confesses that Mary is truly ‘Mother of God’ (Theotokos)” (CCC 495).",
      "Not the source of God: the Church does not say Mary existed before God or gave him his divine nature. As St. Cyril of Alexandria wrote in a letter read at the Council of Ephesus, she is called mother of God “not as though the nature of the Word or his godhead received the origin of their being from the holy virgin,” but because the Word was united to the flesh born of her.",
      "Why it was defined: the Nestorian teaching regarded Christ as a human person joined to the divine Son. Opposing it, the Council of Ephesus (431) confessed that Christ's humanity has no other subject than the divine person of the Son, and so proclaimed that Mary truly became the Mother of God (CCC 466). Paul writes that God sent his Son, born of a woman (Galatians 4:4).",
      "Mothers bear persons: Trent Horn puts a question to those who say Mary bore only Jesus' human nature or body: where was God the Son while Mary was pregnant? Women do not carry and give birth to natures or mere bodies; they carry and give birth to persons, and the person in Mary's womb was the eternal Son. Horn adds that the title does not mean Mary produced the Son's divine nature, or even his human soul, which God creates directly [cite:horn-mother-of-god-rebutted].",
      "Before Ephesus: the idea is older than the council. Around 110, St. Ignatius of Antioch wrote that “our God, Jesus Christ” was conceived in the womb by Mary (Letter to the Ephesians 18). The earliest undisputed use of the title comes in the early fourth century, when Bishop Alexander of Alexandria, writing against Arius, spoke of “Mary Mother of God” (Epistles on Arianism 1.12). Ephesus did not invent the title; it defended it.",
      // NE3 Batch 7: added paragraphs (the paragraphs above are kept word for word; docs/evidence/ne3-batch-7.md).
      "Another witness before Ephesus: around 382, St. Gregory of Nazianzus wrote, “If anyone does not believe that Holy Mary is the Mother of God, he is severed from the Godhead” (Letter 101). By then the title was in ordinary use among Greek-speaking Christians.",
      "An early prayer, of uncertain date: one of the oldest Marian prayers, known by its Latin opening Sub tuum praesidium (“We fly to your protection”), addresses Mary as Theotokos on a Greek papyrus fragment from Egypt now in Manchester (P. Rylands III 470). Its date is disputed. Its first editor placed it no earlier than the fourth century, others have argued for the third, and more recent papyrologists for the sixth century or later; it cannot be relied on as evidence from before Ephesus. The Second Vatican Council notes that from early times the faithful took refuge under the protection of the Mother of God in their dangers and needs (Lumen Gentium 66).",
      "Nestorius and Cyril: the controversy broke out after 428, when Nestorius, the new archbishop of Constantinople, objected to calling Mary Theotokos and proposed Christotokos, “mother of Christ,” fearing that the older title confused Christ's divinity and humanity. St. Cyril of Alexandria answered that refusing the title divided Christ into two subjects. The Council of Ephesus (431) approved Cyril's letter, deposed Nestorius, and upheld the title. Historians still debate how far Nestorius himself held the teaching later named after him; the Church's judgment concerns the teaching that divides Christ, which it rejects (CCC 466).",
      "The Assyrian Church of the East: the Church of the East, which did not receive the Council of Ephesus, has often been called “Nestorian” by others, a name the Catholic Church's 1994 common declaration with it does not use. In that declaration Pope John Paul II and Patriarch Mar Dinkha IV confessed the same faith in Christ, true God and true man in one person. It records that the Assyrian Church prays to Mary as “the Mother of Christ our God and Saviour,” that the Catholic tradition calls her “the Mother of God” and also “the Mother of Christ,” and that both “recognize the legitimacy and rightness of these expressions of the same faith” (Common Christological Declaration, 1994).",
      "The Oriental Orthodox Churches: the Coptic, Syriac, Armenian, Ethiopian, Eritrean and Malankara Orthodox Churches received the Council of Ephesus and give the title Theotokos a central place in their prayer and hymns (compare CCC 2678). They separated from Rome and Constantinople over the Council of Chalcedon (451). In 1984 Pope John Paul II and the Syriac Orthodox Patriarch Ignatius Zakka I declared that the later confusions and schisms between their Churches arose from differences of terminology and culture and do not touch the substance of their shared faith in the Incarnation.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "466", url: ccc("__P1J") },
        { paragraphs: "495", url: ccc("__P1K") },
        { paragraphs: "963", url: ccc("__P2C") },
      ],
      scripture: [
        { passage: "Luke 1:39–45", url: bible("luke/1"), note: "Filled with the Holy Spirit, Elizabeth greets Mary as “the mother of my Lord” (1:43), using the title by which the Greek Old Testament names God." },
        { passage: "Galatians 4:4–5", url: bible("galatians/4"), note: "God sent his Son, born of a woman: the Son who existed with the Father is the one born of Mary." },
        { passage: "John 1:14", url: bible("john/1"), note: "The Word, who was God (1:1), became flesh. The one born of Mary is the eternal Word, so his mother is the Mother of God." },
      ],
      documents: ["council-of-ephesus", "lumen-gentium"],
    },
    resources: ["marialis-cultus", "ca-mother-of-god-early", "spc-why-mother-of-god", "horn-mother-of-god-rebutted", "ignatius-ephesians", "alexander-epistles-arianism", "gregory-nazianzen-letter-101", "st-ccd-assyrian-1994", "st-syrians-1984", "ce-nestorius", "vid-mary-the-ark-of-the-new-covenant"],
    related: ["who-is-mary", "divinity-of-jesus", "incarnation", "why-honor-mary", "immaculate-conception"],
    debate: {
      catholicPosition: {
        summary:
          "Mary is truly the Mother of God because the one she conceived and bore is the eternal Son of God made man. She did not give him his divinity: a mother is mother of a person, and that person is God the Son. The Council of Ephesus (431) confessed the title Theotokos to safeguard the unity of Christ's person (CCC 466, 495).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants affirm with the early councils that Jesus is one person, true God and true man. Lutheran confessions use the title: the Formula of Concord says Mary “is truly the mother of God” (Solid Declaration VIII). The Westminster Confession teaches the same union of “two whole, perfect, and distinct natures” in “one person,” conceived in the virgin Mary “of her substance,” without using the title (8.2). Some Protestants avoid the title and prefer “mother of Jesus” or “mother of the Lord.”",
          arguments: [
            {
              id: "god-has-no-mother",
              claim: "God is eternal and has no mother; Mary is the mother of Jesus' human nature only.",
              response:
                "A mother is mother of a person, not of a nature, and the one Mary conceived is the eternal Son. The Church calls her Mother of God “not as though the nature of the Word or his godhead received the origin of their being from the holy virgin,” but because the Word was united to the flesh born of her (St. Cyril, in the acts of the Council of Ephesus). Denying the title risks dividing Christ into two persons (CCC 466).",
              authority: "doctrine",
              reply: { objection: "“Mother of God” sounds as though God had a beginning, or as though Mary were divine. Why not keep to “mother of Jesus” or “mother of the Lord,” which are biblical?", response: "Catholics use those titles too. The title Theotokos was confirmed in 431 because the alternative was being used to say that the one born of Mary was not the same subject as the eternal Son. To call Mary Mother of God is to say that Jesus is God; no Christian means by it that God began in Mary or that she is divine (CCC 495). The Catholic Church has also recognized that “Mother of Christ,” the title used by the Assyrian Church of the East, expresses the same faith when the same faith in Christ lies behind it (Common Christological Declaration, 1994)." },
              standing: "Christians who accept the Councils of Ephesus and Chalcedon agree that the one born of Mary is God the Son. Catholics, the Orthodox and the Oriental Orthodox use the title Theotokos constantly; the Lutheran Formula of Concord confesses it; the Westminster Confession teaches the same union of two natures in one person without using it. Many Protestants avoid the title because of how it may be heard, not because they deny what it means.",
            },
            {
              id: "title-not-in-the-bible",
              claim: "The title “Mother of God” is not in the Bible.",
              response:
                "Elizabeth, filled with the Holy Spirit, greets Mary as the mother of her Lord (Luke 1:41–43), and John writes that the Word became flesh (John 1:14). The title states in one word what these passages teach, much as the word “Trinity” names what Scripture reveals (see “Is the Trinity in the Bible?”).",
              authority: "apologetic-argument",
              standing: "The phrase is not in Scripture; what it states is. Christians who accept the doctrine of the Incarnation as the councils defined it generally accept the reasoning behind the title, whether or not they use it.",
            },
            {
              id: "exalts-mary-over-christ",
              claim: "The title exalts Mary instead of Christ.",
              response:
                "The council confessed the title to protect the truth about Christ: his humanity “has no other subject than the divine person of the Son of God” (CCC 466). The title is first a statement about who Jesus is.",
              authority: "doctrine",
              reply: { objection: "Whatever the council meant, in practice the title invites people to treat Mary as a heavenly power in her own right.", response: "The title says that Mary is the mother of the Son of God, not that she is divine, and the Church that uses it teaches that the honor given to her differs in kind from the adoration given to God (CCC 971). St. Paul VI asked that every Marian devotion clearly express the Christological note that is “intrinsic and essential” to it (Marialis Cultus 25). Where devotion forgets this, the remedy the Church gives is the title's own meaning: Mary matters because of who her Son is." },
              standing: "The title states a truth about Christ that Catholics, the Orthodox and the Lutheran confessions share. Disagreement concerns the devotion that grew around it, which the Church itself says must lead to Christ (Lumen Gentium 67).",
            },
          ],
          sources: ["formula-of-concord-sd8", "westminster-confession"],
        },
      ],
      fathers: [
        {
          name: "St. Cyril of Alexandria",
          work: "Letter to Nestorius, in the acts of the Council of Ephesus (431)",
          note: "Explains that Mary is called mother of God not because she gave the Word his divinity, but because he was born of her in the flesh.",
          url: "https://www.papalencyclicals.net/councils/ecum03.htm",
        },
      ],
    },
  },
  {
    slug: "immaculate-conception",
    core: 3,
    title: "The Immaculate Conception",
    question: "What is the Immaculate Conception?",
    alsoKnownAs: ["Mary conceived without sin", "Ineffabilis Deus", "1854 definition"],
    category: "mary-and-the-saints",
    keywords: ["Immaculate Conception", "Mary without sin", "original sin", "full of grace", "1854", "Pius IX", "Ineffabilis Deus", "December 8", "is the Immaculate Conception the virgin birth", "did Mary need a savior", "New Eve", "Ark of the Covenant", "Mary typology"],
    summary:
      "The Immaculate Conception is the Catholic dogma that Mary, from the first moment of her conception, was preserved by God's grace from original sin, in view of the merits of Jesus Christ. It is not about Jesus' conception (that is the virgin birth). Mary was redeemed too, but in a more exalted way: kept from sin rather than cleansed of it. Pope Pius IX defined it in 1854.",
    explanation: [
      "The definition: in 1854 Pope Pius IX declared that “the most Blessed Virgin Mary was, from the first moment of her conception, by a singular grace and privilege of almighty God and by virtue of the merits of Jesus Christ, Saviour of the human race, preserved immune from all stain of original sin” (Ineffabilis Deus, as quoted in CCC 491). It is a defined dogma.",
      "Mary needed a Savior: her holiness “comes wholly from Christ: she is ‘redeemed, in a more exalted fashion, by reason of the merits of her Son’” (CCC 492). God preserved her in advance through the same grace that saves us.",
      "Why: God prepared Mary to give the free assent of faith at the Annunciation, “wholly borne by God's grace” (CCC 490). The angel greets her as one who is already full of God's favor (Luke 1:28). By God's grace Mary also remained free from personal sin throughout her life (CCC 493).",
      "Not the virgin birth: people often confuse the two. The Immaculate Conception concerns Mary's own conception by her parents; the virginal conception concerns Jesus, conceived by the Holy Spirit (CCC 496–498).",
      "Four different teachings: the Immaculate Conception concerns Mary's own conception: from its first moment she was preserved from original sin. The virginal conception concerns Jesus' conception in her womb without a human father. Her perpetual virginity concerns her whole life: she remained a virgin before, in and after his birth. The Assumption concerns the end of her earthly life: she was taken body and soul into heavenly glory. The Catholic Church teaches all four; many Christians who accept one do not accept the others, and each rests on its own evidence.",
      "East and West: the Fathers of the Eastern tradition call Mary “the All-Holy” (Panagia) and celebrate her as free from any stain of sin (CCC 493). Orthodox and Protestant Christians understand Mary's holiness in different ways and have not accepted the 1854 definition; their views and the Catholic responses are set out below.",
      "The New Eve: after the fall, God promises lasting hostility between the serpent and the woman, and between their offspring (Genesis 3:15). Around 155, Justin Martyr contrasted Eve, who “having conceived the word of the serpent, brought forth disobedience and death,” with Mary, who “received faith and joy” at the Annunciation (Dialogue with Trypho 100). About 180, Irenaeus wrote that “the knot of Eve’s disobedience was loosed by the obedience of Mary” (Against Heresies 3.22.4; CCC 494). Many Fathers and Doctors of the Church see Mary as the “woman” of Genesis 3:15, “the ‘new Eve’” (CCC 411).",
      "The Ark of the Covenant: Luke’s account of the Visitation echoes the ark’s journey in 2 Samuel 6. David set out to bring the ark up to Jerusalem (2 Samuel 6:2), and Mary set out in haste for the hill country of Judah (Luke 1:39). David asks how the ark of the Lord could come to him (2 Samuel 6:9), and Elizabeth asks how it is that the mother of her Lord should come to her (Luke 1:43). David danced before the Lord (2 Samuel 6:16), and the unborn John leaped for joy in Elizabeth's womb (Luke 1:41, 44). The ark stayed in the house of Obed-edom for three months (2 Samuel 6:11), and Mary stayed with Elizabeth for about three months (Luke 1:56). Luke's verb for Elizabeth's loud cry, anaphōneō, appears nowhere else in the New Testament; in the Greek Old Testament it is used for the Levites' music and praise before the ark (1 Chronicles 15:28; 16:4–5; 2 Chronicles 5:13), and also for worship at the tabernacle in Gibeon (1 Chronicles 16:42). It was also an ordinary Greek word, so this echo is suggestive, not conclusive. The Church calls Mary “the ark of the covenant, the place where the glory of the Lord dwells” (CCC 2676).",
      "What typology shows, and what it does not: these parallels are interpretations. Luke does not state them outright, and they do not by themselves prove the Immaculate Conception. They show how Christians have read Mary’s unique holiness in the light of the Old Testament; the dogma itself rests on the Church’s definition (Ineffabilis Deus), read together with Scripture and Tradition.",
      "A debated doctrine that developed: belief in Mary's freedom from original sin was not held in the same way by everyone, and in the medieval West it was openly debated. Leading theologians, including St. Bernard, St. Bonaventure, and St. Thomas Aquinas, did not accept it in the form later defined (Catholic Encyclopedia, “Immaculate Conception,” 1910, which notes that the word “conception” was then used in different senses). In the Summa, Aquinas held that Mary contracted original sin and was cleansed of it before her birth, because otherwise, he reasoned, she would not have needed redemption by Christ, the Savior of all (Summa Theologiae III, q. 27, a. 2), though the Catholic Encyclopedia notes that in his earlier commentary on the Sentences he had spoken in favor of it. The Franciscan John Duns Scotus (d. 1308) answered that being preserved from sin is the most perfect form of redemption, not an exception to it (as summarized in the Catholic Encyclopedia, “Immaculate Conception”). The 1854 definition reflects that answer: Mary was preserved “by virtue of the merits of Jesus Christ” (Ineffabilis Deus, as quoted in CCC 491), and the Second Vatican Council calls her “redeemed, in a more exalted fashion” (CCC 492). Catholics see here a doctrine that the Church came to understand more fully; Protestant and Orthodox critics point to the lack of early consensus. What the Church teaches today is clear: the Immaculate Conception is a dogma, revealed by God, that Catholics are to believe (CCC 491).",
      // NE3 Batch 7: added paragraphs (the paragraphs above are kept word for word; docs/evidence/ne3-batch-7.md).
      "Full of grace: Gabriel greets Mary with a single Greek word, kecharitōmenē, a form of the verb “to grace” that speaks of a favor already given and lasting; the Dicastery for the Doctrine of the Faith notes that it is found only here in the Bible (Mater Populi Fidelis 38). The Church sees in it the fullness of grace that prepared Mary to be the Mother of God (CCC 490–491; Redemptoris Mater 8–9). The word does not by itself prove the dogma: the same verb is used of all believers, whom God has graced in his beloved Son (Ephesians 1:6). The dogma rests on the Church's understanding of revelation over the centuries, which this greeting supports.",
      "Augustine on Mary and sin: writing against Pelagius in 415, St. Augustine made an exception for Mary “out of honour to the Lord” when he spoke of the sins of the saints (On Nature and Grace 42). He was speaking of personal sins; he did not address the later question of her conception in the terms used in 1854, and scholars disagree about what he held on original sin in her case.",
      "Settled step by step: as the medieval debate grew sharp, Pope Sixtus IV forbade either side to accuse the other of heresy, “since up to this time there has been no decision made by the Roman Church and the Apostolic See” (Grave nimis, 1483). The Council of Trent declared in 1546 that its decree on original sin did not intend to include “the blessed and immaculate Virgin Mary, the mother of God” (Session 5). A feast of Mary's conception was kept in the East and spread in the West during the Middle Ages, and Pius IX defined the doctrine in 1854 after consulting the bishops of the world (Ineffabilis Deus).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "490–494, 496–498", url: ccc("__P1K") },
        { paragraphs: "411", url: ccc("__P1C") },
        { paragraphs: "2676", url: ccc("__P9F") },
      ],
      scripture: [
        { passage: "Luke 1:26–38", url: bible("luke/1"), note: "Gabriel calls Mary kecharitōmenē, “graced” or “full of grace” (1:28). The word supports the doctrine but does not by itself prove it." },
        { passage: "Genesis 3:15", url: bible("genesis/3"), note: "Enmity between the serpent and the woman. The Hebrew has her offspring strike the serpent's head; the Vulgate's “she” shaped later images of Mary." },
        { passage: "Ephesians 1:3–4", url: bible("ephesians/1"), note: "God chose us in Christ before the foundation of the world to be holy and without blemish. Two verses later Paul uses Gabriel's verb, “graced,” of all believers (1:6)." },
        { passage: "2 Samuel 6:1–16", url: bible("2samuel/6"), note: "David brings the ark to Jerusalem. Luke's Visitation echoes this story, though Luke never calls Mary the ark." },
        { passage: "Luke 1:39–56", url: bible("luke/1"), note: "The Visitation and the Magnificat, in which Mary rejoices in “God my Saviour” (1:47): Catholics agree she was saved, by being preserved." },
        { passage: "Romans 3:21–26", url: bible("romans/3"), note: "All have sinned and are justified freely by God's grace through Christ. Catholics read Mary's preservation as the work of this same grace." },
      ],
      documents: ["ineffabilis-deus", "lumen-gentium", "trent-session-5"],
    },
    resources: ["st-arcic-mary", "ca-immaculate-conception-assumption", "justin-dialogue-trypho-100", "irenaeus-against-heresies-3-22", "aquinas-summa-iii-q27", "ce-immaculate-conception", "video-pitre-new-eve-immaculate-conception", "video-schmitz-immaculate-conception", "st-augustine-nature-grace"],
    related: ["who-is-mary", "mother-of-god", "baptism", "papal-infallibility", "bernadette-soubirous", "why-honor-mary", "assumption", "original-sin"],
    debate: {
      catholicPosition: {
        summary:
          "From the first moment of her conception, Mary was preserved from all stain of original sin by a singular grace of God, in view of the merits of Jesus Christ, the Savior of the human race. She was redeemed, “in a more exalted fashion,” by her Son. Pope Pius IX defined this as a dogma in 1854 (CCC 491–492).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestants generally hold that Scripture does not teach the Immaculate Conception and that every human being except Christ inherits original sin. They point to Mary's own words, in which she rejoices in God her Savior (Luke 1:47), and to Paul's teaching that all have sinned and fall short of God's glory (Romans 3:23). The Westminster Confession teaches that the corruption of original sin is “conveyed to all their posterity descending from them by ordinary generation” (6.3).",
          arguments: [
            {
              id: "mary-needed-a-savior",
              claim: "Mary called God her Savior (Luke 1:47), so she was a sinner who needed saving.",
              response:
                "Catholics agree that Mary needed a Savior. The dogma says she was preserved “by virtue of the merits of Jesus Christ, Saviour of the human race” (CCC 491): she was “redeemed, in a more exalted fashion, by reason of the merits of her Son” (CCC 492), saved in advance rather than cleansed afterward.",
              authority: "doctrine",
              standing: "On this point Catholics and Protestants agree more than it seems: Mary needed a Savior and had one. They differ on how she was saved: by being preserved from sin, as the dogma teaches, or by being forgiven like everyone else. Luke 1:47 is consistent with both, so it cannot decide between them.",
              verses: ["Luke 1:47"],
              ask: ["Mary called God her Savior","Mary was a sinner"],
            },
            {
              id: "all-have-sinned",
              claim: "Paul's statement that all have sinned (Romans 3:23) leaves no room for exceptions.",
              response:
                "Catholics read Paul as describing humanity's universal need for grace rather than listing every individual; Christ himself is the obvious exception. The Church holds that God's grace also preserved Mary, so that her holiness “comes wholly from Christ” (CCC 492).",
              authority: "apologetic-argument",
              reply: { objection: "Christ is an exception because Scripture explicitly says so: he was tempted in every way, yet without sin (Hebrews 4:15). No text says that of Mary.", response: "That is true, and Catholics do not claim that Scripture states the Immaculate Conception. The point is narrower: Romans 3:23 cannot rule it out, since Paul is showing that Jews and Gentiles alike need God's grace (Romans 3:9, 22–24), and the dogma agrees that Mary needed grace and received it. Catholics believe the doctrine because the Church received and defined it, finding it fitting with Mary's call as the one the angel greeted as full of grace (Luke 1:28) and with her role as the new Eve." },
              standing: "Romans 3:23 does not refute the Immaculate Conception, and Scripture does not state it either. Catholics hold it as revealed truth handed on in the Church and defined in 1854. Protestants who reject it, and the Orthodox, who honor Mary as all-holy but do not accept the definition, differ chiefly on the authority that defined it. That is the deeper disagreement.",
              verses: ["Romans 3:23","Romans 3:10","Hebrews 4:15"],
              ask: ["All have sinned","All have sinned and fall short","Mary was not sinless","No one is righteous"],
            },
            {
              id: "defined-only-in-1854",
              claim: "The doctrine is not in Scripture and was defined only in 1854.",
              response:
                "The Church holds that this truth belongs to revelation and was grasped more fully over time: “Through the centuries the Church has become ever more aware that Mary, ‘full of grace’ through God, was redeemed from the moment of her conception” (CCC 491). Catholics cite the angel's greeting to Mary as one full of God's favor (Luke 1:28), and the Eastern Fathers' title for Mary, “the All-Holy” (CCC 493).",
              authority: "apologetic-argument",
              reply: { objection: "If the doctrine was revealed, why did great theologians such as Bernard and Aquinas not hold it?", response: "Because the Church's understanding of it grew. Aquinas's main concern, that Mary had to be redeemed by Christ, is kept in the dogma, which says she was preserved “by virtue of the merits of Jesus Christ” (CCC 491); Duns Scotus answered that preservation is the more perfect redemption. Catholics see the medieval debate as part of how the Church came to recognize what it had received, not as evidence that the doctrine was invented." },
              standing: "Scripture does not state the doctrine, and it was debated among Catholic theologians for centuries; Catholics accept it on the authority of the 1854 definition, which Protestants and the Orthodox do not accept as binding. The Anglican–Roman Catholic International Commission judged in 2005 that the teaching of the 1854 and 1950 definitions, understood within the biblical pattern of grace and hope, “can be said to be consonant with the teaching of the Scriptures and the ancient common traditions,” while recording Anglican questions about requiring it as an article of faith (Mary: Grace and Hope in Christ 60). That is the statement of a commission, not an official position of either communion.",
              verses: ["Luke 1:28"],
              ask: ["Full of grace"],
            },
          ],
          sources: ["westminster-confession"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "Orthodox Christians venerate the Mother of God as all-holy and celebrate her as free from personal sin, but the Orthodox Churches have not accepted the 1854 definition. In an explanation published by the Orthodox Church in America, Mary, as a human being, “could indeed have sinned, but chose not to,” and the Orthodox “do not accept that humans share the guilt of the first sin but, rather, only the consequences.” Mary herself calls God her Savior (Luke 1:47).",
          variations:
            "The same Orthodox source notes that the Orthodox Church has not developed as detailed a Marian theology as the West, and Orthodox explanations of Mary's holiness vary in emphasis.",
          arguments: [
            {
              id: "inherited-guilt",
              claim: "The doctrine assumes that everyone inherits the guilt of Adam's sin, which the Orthodox do not accept.",
              response:
                "Part of this difference is terminology. The Catechism teaches that original sin “does not have the character of a personal fault in any of Adam's descendants”; it is “a deprivation of original holiness and justice” (CCC 405). The dogma affirms that Mary possessed grace and holiness from her first moment, not that others bear personal guilt for Adam's act. Substantive differences remain in theological anthropology, how East and West understand original sin and its effects, and in doctrinal authority, whether a dogma could be defined in the West without an ecumenical council of East and West.",
              authority: "doctrine",
              standing: "Orthodox and Catholics both hold Mary to be all-holy and without personal sin. Much of the Orthodox objection concerns the Western understanding of original sin, which the Catholic Church describes as a state deprived of original holiness and justice, “contracted” and not committed (CCC 404–405), rather than personal guilt in the ordinary sense. Some of the disagreement is about terms; some, about the authority of a definition made in the West alone.",
            },
            {
              id: "freedom-of-marys-yes",
              claim: "If Mary was preserved from sin from conception, her free “yes” at the Annunciation would mean less.",
              response:
                "The Church teaches that grace makes freedom possible rather than removing it: Mary gave “the free assent of her faith” at the Annunciation because she was “wholly borne by God's grace” (CCC 490), and she gave herself to her Son's work “without a single sin to restrain her” (CCC 494).",
              authority: "doctrine",
              standing: "Catholics hold that grace does not take away freedom but makes it possible, and that Mary's preservation from sin made her consent at the Annunciation entirely free. The Orthodox emphasis on Mary's free cooperation is shared by Catholics; the disagreement is about when and how God prepared her.",
            },
            {
              id: "defined-without-a-council",
              claim: "The pope defined this dogma alone, without an ecumenical council of East and West.",
              response:
                "Catholics hold that the pope's solemn definitions express the infallibility of the whole Church (CCC 891) and that the definition expressed a faith already present, including in the Eastern liturgy's praise of the Mother of God as “All-Holy” and free from every stain (CCC 493). How doctrines defined in the West after the separation relate to Eastern theology remains a question for Catholic–Orthodox dialogue.",
              authority: "apologetic-argument",
              standing: "Pius IX consulted the bishops of the Catholic Church before the definition of 1854, but no Orthodox bishops took part. For the Orthodox, a dogma defined without an ecumenical council cannot bind the whole Church; for Catholics, the pope can define with the authority later described at the First Vatican Council. The disagreement over this doctrine is bound up with the disagreement over papal authority.",
            },
          ],
          sources: ["oca-qa-sinlessness-of-mary"],
        },
      ],
    },
  },
  // NE3 Batch 7: two topics authorized by the owner's Batch 7 brief, as planned in docs/master-curriculum.md
  // (`perpetual-virginity`, `assumption`). Sources: docs/evidence/ne3-batch-7.md.
  {
    slug: "perpetual-virginity",
    core: 2,
    title: "The Perpetual Virginity of Mary",
    question: "Was Mary always a virgin?",
    alsoKnownAs: ["Ever-Virgin", "Brothers of Jesus", "Aeiparthenos"],
    category: "mary-and-the-saints",
    keywords: ["perpetual virginity", "ever-virgin", "always a virgin", "Mary always a virgin", "brothers of Jesus", "brothers and sisters of Jesus", "did Mary have other children", "did Jesus have siblings", "James the brother of the Lord", "Matthew 1:25", "until she bore a son", "firstborn son", "Helvidius", "Jerome", "Aeiparthenos", "virgin birth"],
    summary:
      "Yes. The Church teaches that Mary was a virgin before, in, and after the birth of Jesus, and calls her “Ever-Virgin.” The “brothers and sisters” of Jesus in the Gospels are understood as relatives, a reading Scripture allows though it does not by itself settle the question. Mary's virginity points to Jesus, who has God alone as Father, and to her undivided gift of herself to God; it is not a judgment that marriage or married love is less holy.",
    explanation: [
      "What the Church teaches: the Church confesses Mary's “real and perpetual virginity even in the act of giving birth to the Son of God made man,” and the liturgy calls her “Ever-virgin” (CCC 499). Three aspects are usually distinguished: she conceived Jesus without a human father, by the power of the Holy Spirit (Matthew 1:18–25; Luke 1:34–35); his birth “did not diminish his mother's virginal integrity but sanctified it” (CCC 499); and she had no other children (CCC 500–501). St. Augustine put it simply: she remained a virgin in conceiving her Son and in giving birth to him, “always a virgin” (CCC 510).",
      "Why it matters: the teaching is first about Christ. Mary's virginity “manifests God's absolute initiative in the Incarnation”: Jesus has only God as Father (CCC 503). It is also the sign of her faith and of her “undivided gift of herself to God's will” (CCC 506), and an image of the Church, which is both virgin and mother (CCC 507).",
      "Not a judgment on marriage: the Church teaches that the acts by which spouses are intimately united are “noble and honorable” (CCC 2362, quoting the Second Vatican Council). Matthew calls Joseph Mary's husband and has him take her into his home (Matthew 1:19, 24). Mary's virginity belongs to her unique vocation and points to Christ; it does not imply that married intimacy is impure or sinful. Some ancient writers, defending virginity, spoke of marriage in ways the Church has not made its own.",
      "The brothers and sisters of Jesus: the Gospels name James, Joses (or Joseph), Judas and Simon as Jesus' brothers and mention his sisters (Mark 6:3; Matthew 13:55–56). They come with his mother to see him (Mark 3:31–35), do not yet believe in him during his ministry (John 7:5), and are with the disciples after the Resurrection (Acts 1:14); Paul calls James “the Lord's brother” (Galatians 1:19). The Greek word adelphos normally means brother, but in the Greek Old Testament and in Semitic usage “brother” also covered nephews and other kinsmen: Abraham calls his nephew Lot his brother (Genesis 13:8; 14:14), and Laban calls his nephew Jacob his brother (Genesis 29:15). Matthew names James and Joseph as sons of another Mary at the cross (Matthew 27:56), and the Church teaches that the “brothers” are “close relations of Jesus” (CCC 500).",
      "Three ancient explanations: Christians have explained the “brothers” in three main ways. Late in the fourth century Helvidius held that they were children born to Mary and Joseph after Jesus; many Protestants hold this view today. An older view, found in the second-century Protoevangelium of James and reported by Origen, holds that they were Joseph's children by an earlier marriage; it remains common in the Eastern Churches. St. Jerome argued that they were cousins or other kinsmen, a view widely held in the West since. The Church teaches Mary's perpetual virginity but has not defined which explanation of the “brothers” is correct.",
      "Until and firstborn: Matthew says Joseph had no relations with Mary until she bore a son (Matthew 1:25). The Greek word for “until” (heōs) states what happened up to a point without saying what came afterward: Michal “had no child to the day of her death” (2 Samuel 6:23; 2 Kings 6:23 in the Douay-Rheims), and Jesus promises to be with his disciples until the end of the age (Matthew 28:20). The note on Matthew 1:25 in the U.S. bishops' translation says the word neither implies nor excludes later marital relations. Luke calls Jesus Mary's “firstborn” son (Luke 2:7), a legal term for the son who opened the womb and was consecrated to God (Exodus 13:2; Luke 2:22–23), whether or not other children followed.",
      "Mother and disciple at the cross: dying, Jesus entrusted his mother to the beloved disciple, who took her into his home (John 19:26–27). Many have asked why he would do so if she had other sons to care for her. The question is a fair one, but the answer is an inference, not a proof: his “brothers” did not yet believe in him (John 7:5), and John's scene also carries a meaning for the whole Church (CCC 964).",
      "Honest about the evidence: no argument from language settles the question. The words “brother,” “until” and “firstborn” do not prove that Mary had other children, and they do not prove that she had none. The note on Mark 6:3 in the U.S. bishops' translation acknowledges that the question of who these “brothers” were would hardly have arisen without the Church's faith in Mary's perpetual virginity. Catholics accept that: the doctrine comes through Tradition, read together with Scripture, which allows it and does not contradict it.",
      "Early witnesses: the Protoevangelium of James, from the middle of the second century, already defends Mary's virginity in giving birth. Around 250 Origen held that she remained a virgin, calling her the first fruits of purity among women (Commentary on Matthew 10.17). Not everyone agreed: around 200 Tertullian wrote that Mary was a virgin as regards a husband but not as regards childbirth (On the Flesh of Christ 23), and he appears to have held that she lived as a married woman after Jesus' birth (On Monogamy 8); Helvidius later appealed to him. By the fourth century “ever-virgin” was a common title, and Jerome answered Helvidius about 383 (Against Helvidius). The Second Council of Constantinople (553) calls Mary “ever-virgin,” and the Lateran Synod of 649 taught that her virginity remained intact even after the birth (cited in CCC 496).",
      "Helvidius and Jerome: Helvidius is known only through Jerome's reply, the only contemporary notice of him that survives, so his arguments reach us as his opponent reported them. According to Jerome, Helvidius argued from the Gospels' “brethren” of the Lord, from Matthew's until and from Luke's firstborn, and appealed to Tertullian and to Victorinus of Pettau; Jerome replied that Tertullian “did not belong to the Church” and that Victorinus meant kinsmen (Against Helvidius 19) [cite:jerome-against-helvidius]. Jerome held that Scripture knows “four kinds of brethren — by nature, race, kindred, love”. He rejected the view that the brothers were Joseph's sons by an earlier marriage as an invention held “with a rashness which springs from audacity not from piety,” and went further, holding that Joseph too remained a virgin (21). Jerome's own view of the brothers as cousins became the common Western one; the earlier-marriage view, which Jerome rejected, remained common in the East.",
      "Epiphanius: in the late fourth century St. Epiphanius of Salamis wrote against two opposite errors about Mary. One group, which he called the Antidicomarianites, held that Mary had relations with Joseph after the birth of Christ; the other, the Collyridians, offered her worship (Panarion 78–79, as quoted by Catholic Answers) [cite:ca-collyridianism]. Epiphanius defended her lasting virginity and, in the same work, insisted that she was to be honored but not worshiped. His evidence shows that by his time both the denial of Mary's perpetual virginity and its defense were known, and that he regarded the defense as the faith of the Church.",
      "Calvin on until and firstborn: the Reformers did not read this verse as many later Protestants do. John Calvin wrote that “no just and well-grounded inference can be drawn from these words of the Evangelist, as to what took place after the birth of Christ,” and that Jesus is called firstborn “for the sole purpose of informing us that he was born of a virgin” (Commentary on a Harmony of the Evangelists, on Matthew 1:25) [cite:calvin-harmony-matthew-1-25]. Calvin did not use this to argue for Mary's perpetual virginity; he set the question aside as one raised from curiosity. His comment shows that the linguistic arguments on both sides are weaker than they are often presented.",
      "Evidence, inference and doctrine: four kinds of reasons meet in this question and should be kept apart. The biblical evidence is that Jesus had “brothers and sisters,” that two of them bear the names of sons of another Mary, that Jesus entrusted his mother to the beloved disciple, and that Matthew's until and Luke's firstborn are open in meaning. The historical testimony is that Mary's virginity in giving birth was defended from the second century, that some, like Tertullian, thought otherwise, and that by the late fourth century “ever-virgin” was the common faith of East and West. Explanations of who the brothers were are theological inferences, which the Church has not settled. What the Church teaches as defined faith is Mary's perpetual virginity itself (CCC 499–501).",
      "Other Christians: the Orthodox Churches, Eastern and Oriental, honor Mary as Ever-Virgin in their liturgy. The Lutheran confessions also speak of her lasting virginity: the Formula of Concord says she “remained a virgin” (Solid Declaration VIII), and the Smalcald Articles, in the English text of the Book of Concord, call her the “pure, holy [and always] Virgin Mary” (Part I, Article IV). Many Protestants today, especially in Reformed, Baptist and evangelical churches, hold that Mary and Joseph had children after Jesus, reading the Gospels' “brothers” in the ordinary sense. Their arguments and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "496–507, 510", url: ccc("__P1K") },
        { paragraphs: "964", url: ccc("__P2C") },
        { paragraphs: "2362", url: ccc("__P86") },
      ],
      scripture: [
        { passage: "Luke 1:26–38", url: bible("luke/1"), note: "Mary asks how she will conceive, since she has no relations with a man (1:34), and the angel answers that the Holy Spirit will come upon her." },
        { passage: "Matthew 1:18–25", url: bible("matthew/1"), note: "Jesus is conceived by the Holy Spirit; Joseph takes Mary as his wife. “Until” in verse 25 neither implies nor excludes later relations." },
        { passage: "Luke 2:1–7", url: bible("luke/2"), note: "Mary gives birth to her “firstborn” son, a legal title for the son who opened the womb, used whether or not other children followed." },
        { passage: "Mark 6:1–6", url: bible("mark/6"), note: "The people of Nazareth name Jesus' brothers and mention his sisters. The Gospel does not call them Mary's children." },
        { passage: "Mark 3:31–35", url: bible("mark/3"), note: "Jesus' mother and brothers come for him; he answers that whoever does God's will is his brother, sister and mother." },
        { passage: "Matthew 27:55–56", url: bible("matthew/27"), note: "At the cross Matthew names a Mary who is the mother of James and Joseph, the names of two of Jesus' “brothers” (Mark 6:3)." },
        { passage: "John 19:25–27", url: bible("john/19"), note: "Jesus entrusts his mother to the beloved disciple. Catholics find this hard to explain if she had other sons, though it is an inference, not a proof." },
        { passage: "Galatians 1:18–19", url: bible("galatians/1"), note: "Paul meets James, “the Lord's brother,” in Jerusalem. The phrase is read as a close kinsman by Catholics and as a sibling by many Protestants." },
        { passage: "Genesis 13:8", url: bible("genesis/13"), note: "Abraham calls his nephew Lot his brother: in biblical usage “brother” could mean a close kinsman." },
      ],
      documents: ["lumen-gentium"],
    },
    resources: ["calvin-harmony-matthew-1-25", "ca-collyridianism", "jerome-against-helvidius", "origen-commentary-matthew-10", "akin-fathers-perpetual-virginity", "akin-jesus-brothers", "ca-brethren-of-the-lord", "tertullian-de-carne-christi", "tertullian-de-monogamia", "formula-of-concord-sd8", "smalcald-articles-i", "video-ciy-71-marys-virginity", "video-akin-jesus-brothers"],
    related: ["who-is-mary", "mother-of-god", "incarnation", "immaculate-conception", "assumption", "marriage-sacrament"],
    debate: {
      catholicPosition: {
        summary:
          "Mary remained a virgin before, in, and after the birth of Jesus; the liturgy calls her “Ever-virgin” (CCC 499). The “brothers and sisters” of Jesus are close relatives, not other children of Mary (CCC 500). Her virginity is a sign of God's initiative in the Incarnation and of her total gift of herself to God (CCC 503, 506), not a judgment against marriage.",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Many Protestants, especially in Reformed, Baptist and evangelical churches, hold that Mary was a virgin when she conceived and bore Jesus, but that she and Joseph afterward lived as husband and wife and had other children, the “brothers and sisters” named in the Gospels (Mark 6:3). They read Matthew 1:25 and Luke 2:7 as pointing the same way.",
          variations:
            "The Lutheran confessions keep the older belief: the Formula of Concord says Mary “remained a virgin” (Solid Declaration VIII), and the Smalcald Articles call her “always” virgin (Part I, Article IV). Evangelical and Baptist statements of faith commonly affirm the virginal conception without addressing Mary's later life.",
          arguments: [
            {
              id: "brothers-of-jesus",
              claim: "The Gospels plainly name Jesus' brothers and sisters (Mark 6:3), and the natural reading is that they were Mary's children.",
              response:
                "The Gospels never call them Mary's children, and two of them, James and Joses, are elsewhere named as sons of another Mary (Mark 15:40; Matthew 27:56). In biblical usage “brother” also covered nephews and other kinsmen (Genesis 13:8; 29:15). The Church therefore reads them as close relations of Jesus (CCC 500), while granting that these passages alone do not settle the question.",
              authority: "doctrine",
              reply: { objection: "Mark 6:3 names them alongside Jesus' mother in a passage about his family, and Greek had a word for cousin (anepsios, Colossians 4:10). If they were cousins, why not say so?", response: "Catholics grant that Mark 6:3, read alone, could suggest siblings. But the Gospels never call these men Mary's sons, and two of the names, James and Joses, are given for the sons of another Mary at the cross (Mark 15:40), though it is debated whether they are the same men. The Gospels were written in a Jewish-Greek idiom shaped by the Greek Old Testament, which uses “brother” for wider kin. And at the cross Jesus entrusts his mother to the beloved disciple (John 19:26–27), which would be strange if she had other living sons." },
              standing: "Scripture alone does not settle the question: the texts are compatible with brothers, half-brothers or cousins. Early Christians held two views consistent with Mary's lifelong virginity: the brothers were Joseph's children by an earlier marriage (the view of the second-century Protoevangelium of James and of Epiphanius, still common in the East), or they were cousins (Jerome, against Helvidius, about 383). The belief is old, held also by Luther, Zwingli and the Lutheran confessions; whether it is binding depends on the authority of Tradition, which is where Catholics and many Protestants differ.",
              verses: ["Mark 6:3","Matthew 13:55","Galatians 1:19"],
              ask: ["Jesus had brothers","Jesus had brothers and sisters","Did Mary have other children","Brothers of Jesus"],
            },
            {
              id: "until-she-bore-a-son",
              claim: "Matthew 1:25 says Joseph did not know Mary “until” she bore a son, which implies that he did afterward.",
              response:
                "The Greek heōs marks what happened up to a point without implying a change afterward, as when Michal had no child unto the day of her death (2 Samuel 6:23). Matthew's concern is that Jesus was conceived and born without a human father; he says nothing about Mary's later life.",
              authority: "apologetic-argument",
              reply: { objection: "In ordinary speech, “he did not … until” implies that he did afterward.", response: "Often, but not always, and the context decides. Scripture uses the same construction where no change follows, as with Michal, who had no child to the day of her death (2 Samuel 6:23). Even John Calvin, who did not argue for Mary's perpetual virginity, held that “no just and well-grounded inference can be drawn” from Matthew 1:25 about what happened after Jesus' birth (on Matthew 1:25)." },
              standing: "“Until” does not by itself imply what happened afterwards, nor does it rule it out: the verse is about the virgin birth and leaves Mary's later life untouched. Those who believe Mary had other children and those who do not can both read Matthew 1:25 consistently; the question is decided on other grounds.",
              verses: ["Matthew 1:25"],
              ask: ["Joseph knew her not until","Mary and Joseph had relations after Jesus was born"],
            },
            {
              id: "firstborn-son",
              claim: "Luke calls Jesus Mary's “firstborn” son (Luke 2:7), implying later children.",
              response:
                "“Firstborn” was a legal title for the son who opened the womb and was consecrated to God at his presentation (Exodus 13:2; Luke 2:22–23). It was given whether or not other children followed.",
              authority: "apologetic-argument",
              reply: { objection: "The legal sense does not exclude later children either, and “firstborn” sits naturally with the brothers of Mark 6:3.", response: "Agreed: the word neither proves nor excludes later children. Calvin made the same point, that Jesus is called firstborn only to show that he was born of a virgin (on Matthew 1:25). The question is decided on other grounds, which is why the Church rests the doctrine on Tradition read together with Scripture, not on this word." },
              standing: "“Firstborn” was used whether or not other children followed, so it settles nothing either way. Protestant and Catholic scholars generally agree on this; the question of Mary's later life turns on the brothers of Jesus and on Tradition.",
              verses: ["Luke 2:7"],
            },
            {
              id: "ascetic-ideal",
              claim: "The doctrine reflects a later ascetic ideal that looked down on marriage.",
              response:
                "The Church holds marriage holy and the union of spouses good (CCC 2362). It teaches Mary's virginity as a sign of God's initiative in the Incarnation and of her total gift to God (CCC 503, 506), not as a rule for others. The belief was indeed defended in an age that prized virginity, but it is attested before the rise of monasticism, in the second-century Protoevangelium of James.",
              authority: "apologetic-argument",
              reply: { objection: "Jerome's defense was bound up with ranking virginity above marriage; Helvidius was defending marriage.", response: "Jerome did rank virginity above marriage, as Paul in a sense does (1 Corinthians 7:38), while insisting that he did not disparage marriage (Against Helvidius 22). The Church has not made all of his rhetoric its own (see “Not a judgment on marriage”). The doctrine rests on testimony older than Jerome and on the common faith of East and West, not on his arguments." },
              standing: "Historians agree that fourth-century debates about Mary's virginity were tied to debates about asceticism. The belief itself is older than those debates, and the Church teaches it as a sign about Christ, not as a judgment on marriage.",
            },
          ],
          sources: ["formula-of-concord-sd8", "smalcald-articles-i"],
        },
      ],
      fathers: [
        {
          name: "Origen",
          work: "Commentary on Matthew, Book 10, Chapter 17 (c. 250)",
          note: "Reports that some held the “brothers” to be Joseph's sons by an earlier wife, and calls Mary the first fruits of purity among women.",
          url: "https://www.newadvent.org/fathers/101610.htm",
        },
        {
          name: "St. Jerome",
          work: "Against Helvidius (c. 383)",
          note: "Answers Helvidius's claim that Mary had later children, arguing that the “brethren” were kinsmen.",
          url: "https://www.newadvent.org/fathers/3007.htm",
        },
      ],
    },
  },
  {
    slug: "assumption",
    core: 2,
    title: "The Assumption of Mary",
    question: "What is the Assumption?",
    alsoKnownAs: ["Dormition", "Assumption of the Blessed Virgin Mary", "Munificentissimus Deus"],
    category: "mary-and-the-saints",
    keywords: ["Assumption", "Assumption of Mary", "Dormition", "Dormition of the Theotokos", "Koimesis", "August 15", "Munificentissimus Deus", "1950", "Pius XII", "did Mary die", "body and soul", "is the Assumption in the Bible", "tomb of Mary", "Transitus Mariae"],
    summary:
      "The Assumption is the Catholic dogma that Mary, “having completed the course of her earthly life, was assumed body and soul into heavenly glory.” Pope Pius XII defined it in 1950. Scripture does not narrate it, and the Church has not defined whether Mary died first. Catholics see in it a share in Christ's Resurrection and a sign of the hope promised to all who belong to him.",
    explanation: [
      "What was defined: on 1 November 1950 Pope Pius XII declared it a divinely revealed dogma “that the Immaculate Mother of God, the ever Virgin Mary, having completed the course of her earthly life, was assumed body and soul into heavenly glory” (Munificentissimus Deus 44; CCC 966). The definition says what God did for Mary; it does not say when or where, or whether her earthly life ended in death.",
      "Why it matters: the Church calls the Assumption “a singular participation in her Son's Resurrection and an anticipation of the resurrection of other Christians” (CCC 966). Christ is the first fruits of those who have fallen asleep, and those who belong to him will be raised at his coming (1 Corinthians 15:20–23). In Mary, the Second Vatican Council says, the Church already sees the image and beginning of what it will be in the world to come, and a sign of sure hope and comfort for God's people on their pilgrimage (Lumen Gentium 68).",
      "Whether Mary died: the definition leaves the question open. Many Fathers, the Eastern liturgy and the old Roman liturgy speak of her death or her “falling asleep” (the Dormition), and Pius XII noted that the faithful readily accepted that she had passed from this life like her Son (Munificentissimus Deus 14, 17). Some Catholic theologians have argued that she did not die. The words “having completed the course of her earthly life” leave the matter undecided, and Catholics may hold either view.",
      "Ascension and Assumption: Christ ascended by his own power, as the risen Lord returning to the Father. Mary was taken up by God's power, as one redeemed by her Son. The Ascension belongs to Christ's saving work; the Assumption is its fruit in one of the redeemed, “an anticipation of the resurrection of other Christians” (CCC 966; compare 1 Corinthians 15:23).",
      "What Scripture says and does not say: Scripture does not narrate the Assumption. Pius XII taught that the arguments of the Fathers and theologians rest on Scripture as their ultimate foundation, because Scripture shows Mary intimately joined to her Son and sharing his lot (Munificentissimus Deus 38), and that she, the new Eve, shares in his victory over sin and death (Munificentissimus Deus 39; compare 1 Corinthians 15:54). He also acknowledged that preachers had been “rather free” in applying particular texts to it, such as the psalm that bids the Lord arise to his resting place with the ark (Psalm 132:8), or the queen at the king's right hand (Psalm 45:10) (Munificentissimus Deus 26). These are readings in the light of faith, not proofs drawn from the texts alone. On the solemnity the Church reads the vision of the ark in God's temple and of the woman clothed with the sun (Revelation 11:19; 12:1–10).",
      "The early record: the first four centuries say little about the end of Mary's life. Late in the fourth century St. Epiphanius wrote that he could not say whether she died or remained immortal (Panarion 78.11.4, as discussed by Stephen Shoemaker). Narratives of her death and of her body being taken to heaven, often called the Transitus Mariae (“the Passing of Mary”), circulated in several versions from the late fifth century, and feasts of her Dormition spread in the same period; Shoemaker argues that these traditions existed in some form earlier. The Catholic Encyclopedia's article on the feast states plainly that about the day, year and manner of her death “nothing certain is known.”",
      "Legends and the faith: the Transitus narratives tell how the apostles gathered at Mary's deathbed and, in some versions, how Thomas arrived late and found her tomb empty. Their details are legendary, and the Church does not rest its faith on them. Pius XII grounded the definition in the agreement of the bishops' teaching with the faith of the Christian people (Munificentissimus Deus 12), and the liturgy of East and West had long celebrated the mystery (Munificentissimus Deus 16–17).",
      "The feast in East and West: the Dormition (in Greek, Koimēsis) is one of the great feasts of the Byzantine year, kept on 15 August after a two-week fast. A feast of Mary in August was kept in Palestine before 500; the Emperor Maurice (d. 602) is reported to have fixed 15 August for the whole empire, and by about 700 it was one of the principal feasts in Rome (Catholic Encyclopedia, “The Feast of the Assumption”). In the Latin Church the solemnity of the Assumption is kept on 15 August, a holy day of obligation in many countries.",
      "Tombs and relics: Jerusalem and Ephesus have both been named as the place where Mary's earthly life ended, and a traditional tomb of Mary is shown in Jerusalem, near Gethsemane. No church has claimed to possess her body. This fits belief in the Assumption, but neither a tomb nor the absence of relics can prove it; the Assumption is held as part of the faith handed down, not as a historical finding.",
      "Defined after consultation: before the definition, Pius XII asked every bishop in 1946 whether the bodily Assumption could be defined and whether they, with their clergy and people, desired it; the response was almost unanimous, which he took as a sign of the Church's common faith (Munificentissimus Deus 11–12). Theologians generally regard it as the only solemn papal definition since the First Vatican Council; the Catechism describes such definitive acts in CCC 891.",
      "Other Christians: the Orthodox Churches celebrate the Dormition with great solemnity, and their liturgy holds that Mary died and was taken body and soul into heaven; they do not regard the papal definition as binding. Most Protestants do not accept the Assumption, because Scripture does not record it; some Anglicans and Lutherans keep 15 August as a feast of St. Mary without affirming a bodily assumption. Their views and the Catholic responses are set out below.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "966, 972–974", url: ccc("__P2C") },
      ],
      scripture: [
        { passage: "1 Corinthians 15:20–23", url: bible("1corinthians/15"), note: "Christ is the first fruits of the dead, and those who belong to him will be raised at his coming. Catholics see Mary as the first to share fully in this." },
        { passage: "1 Corinthians 15:51–57", url: bible("1corinthians/15"), note: "Death is swallowed up in victory. Pius XII cites this passage for Mary's share in her Son's victory (Munificentissimus Deus 39)." },
        { passage: "Revelation 11:19–12:6", url: bible("revelation/11"), note: "The ark appears in God's temple, then the woman clothed with the sun. The Church reads this on the solemnity of the Assumption; it does not narrate the event." },
        { passage: "Psalm 132:8", url: bible("psalms/132"), note: "Arise, Lord, to your resting place, you and the ark of your strength. Pius XII mentions this as a text preachers applied freely to the Assumption." },
        { passage: "Genesis 5:24", url: bible("genesis/5"), note: "Enoch walked with God and was no more, for God took him. Scripture knows of God taking people to himself, though it says nothing of Mary." },
        { passage: "2 Kings 2:11", url: bible("2kings/2"), note: "Elijah is taken up to heaven in a whirlwind, another example sometimes cited to show that the idea is not foreign to Scripture." },
      ],
      documents: ["munificentissimus-deus", "lumen-gentium"],
    },
    resources: ["st-arcic-mary", "ce-assumption", "shoemaker-dormition", "ca-immaculate-conception-assumption", "video-akin-assumption-early-belief", "oca-dormition", "vid-the-assumption-of-mary-is-it-biblical"],
    related: ["who-is-mary", "immaculate-conception", "resurrection", "heaven", "perpetual-virginity", "liturgical-year"],
    debate: {
      catholicPosition: {
        summary:
          "Mary, having completed the course of her earthly life, was taken up body and soul into heavenly glory, a singular share in her Son's Resurrection and an anticipation of the resurrection of other Christians (CCC 966). Pope Pius XII defined this as a dogma in 1950. Whether she died first is not defined.",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Most Protestants reject the Assumption because Scripture does not record it, and a doctrine absent from Scripture cannot, in their view, be required of Christians (compare Westminster Confession 1.6). They note that it was defined only in 1950 and that the earliest narratives are apocryphal.",
          variations:
            "Some Anglicans and Lutherans honor Mary with a feast on 15 August without affirming a bodily assumption; most other Protestant churches keep no such feast.",
          arguments: [
            {
              id: "not-in-the-bible",
              claim: "The Bible never mentions the Assumption.",
              response:
                "Catholics agree that Scripture does not narrate it. The Church holds that revelation is handed on through Scripture and Tradition together (CCC 80–82), and Pius XII presented the Assumption as fitting what Scripture shows of Mary's union with her Son and his victory over death (Munificentissimus Deus 38–39). Scripture also tells of Enoch and Elijah being taken by God (Genesis 5:24; 2 Kings 2:11), so the idea is not foreign to it.",
              authority: "apologetic-argument",
              reply: { objection: "Scripture records Enoch and Elijah being taken up; it records nothing like this of Mary. That suggests it did not happen.", response: "Scripture says nothing at all about the end of Mary's life, so its silence cannot settle the question either way, and it does not claim to record everything (John 21:25). The comparison with Enoch and Elijah shows only that God's taking someone bodily is not foreign to Scripture. Catholics hold the doctrine because of the Church's Tradition and definition, not because any text implies it." },
              standing: "Scripture neither narrates nor excludes the Assumption. Catholics and the Orthodox hold it from Tradition and the liturgy; Protestants who hold that binding doctrine must be proved from Scripture reject it as a dogma. The Anglican–Roman Catholic International Commission judged in 2005 that the teaching of the 1950 definition, understood within the biblical pattern of grace and hope, “can be said to be consonant with the teaching of the Scriptures and the ancient common traditions,” while recording Anglican questions about requiring it (Mary: Grace and Hope in Christ 60).",
              ask: ["The Assumption is not in the Bible"],
            },
            {
              id: "apocryphal-legends",
              claim: "The earliest stories of the Assumption are apocryphal legends from the fifth century or later.",
              response:
                "The narratives are indeed late and legendary in their details, and the Church does not rely on them. Historians such as Stephen Shoemaker argue that they draw on older traditions, but Catholics hold the doctrine as part of the faith handed down and solemnly confirmed by the Church, not as a conclusion from these texts.",
              authority: "apologetic-argument",
              reply: { objection: "If the earliest accounts are legendary, a doctrine resting on them cannot be historical.", response: "The dogma does not rest on the legends' details. It affirms only that Mary was taken body and soul into heavenly glory, not how, when or where (Munificentissimus Deus 44). The narratives witness that by the late fifth century Christians in many regions believed her body did not remain in the tomb; whether that belief reaches back to the apostles cannot be shown from the surviving documents, and Catholics do not claim that it can." },
              standing: "Historians agree that the Transitus narratives are late in their surviving form and legendary in detail; they debate how old their core is. The Catholic case is theological and liturgical, not a historical demonstration.",
            },
            {
              id: "early-silence",
              claim: "If the Assumption were apostolic, early writers would have mentioned it; Epiphanius said he did not know how Mary's life ended.",
              response:
                "The early silence and Epiphanius's uncertainty are real, and Catholic historians acknowledge them. Catholics hold that the Church's understanding of what was handed down can grow over time (CCC 94), so that a truth may be believed and celebrated before it is expressly formulated.",
              authority: "apologetic-argument",
              reply: { objection: "Development cannot create content. If no one knew how Mary's life ended, a later belief is a guess, not a tradition.", response: "Catholics agree that development must unfold what was received, not add to it (CCC 66, 94). Their argument is that the Assumption follows from what was received: Mary's unique union with her Son and her sharing, as the new Eve, in his victory over sin and death (Munificentissimus Deus 38–39). Epiphanius's uncertainty shows that he knew no explicit account; Catholics answer this objection theologically, not with documents." },
              standing: "This is the strongest historical objection. Catholics hold that the Church can come to recognize a truth implicit in revelation, and point to the liturgy of East and West from the sixth century; critics hold that a truth unknown to the early Church cannot be required as revealed. The disagreement concerns the nature of Tradition and doctrinal authority.",
            },
          ],
          sources: ["westminster-confession"],
        },
        {
          tradition: "eastern-orthodoxy",
          position:
            "The Orthodox Churches celebrate the Dormition of the Theotokos on 15 August as one of the great feasts. Their liturgical tradition holds that Mary truly died, was buried, and was taken bodily into heaven by her Son; the Orthodox Church in America's account of the feast tells how the apostles found her tomb empty. Orthodox Christians hold this as the faith of the Church's worship, not as a dogma defined by a pope.",
          variations:
            "Orthodox writers differ in how they express the belief; their objections concern the papal definition, and its connection with the 1854 dogma of the Immaculate Conception, more than the Dormition itself.",
          arguments: [
            {
              id: "did-mary-die",
              claim: "Mary truly died; the Catholic definition seems to avoid saying so.",
              response:
                "The Catholic Church also celebrates her passing, and its own liturgy long spoke of her death (Munificentissimus Deus 17). The definition leaves the question open; it does not deny that she died, and many Catholics share the Eastern belief that she died and was then raised.",
              authority: "doctrine",
              standing: "Catholics may hold that Mary died, and many do; the definition leaves the question open. Catholics and the Orthodox agree that her body did not remain in the tomb; they differ on the authority of the papal definition.",
            },
            {
              id: "no-need-to-define",
              claim: "A belief kept in the liturgy did not need to be made a dogma by the pope alone.",
              response:
                "Catholics hold that the pope's solemn definitions express the infallibility promised to the whole Church (CCC 891), and Pius XII defined the Assumption after consulting the bishops and pointing to the ancient liturgies of East and West (Munificentissimus Deus 12, 16). How doctrines defined in the West after the separation relate to Orthodox faith remains a question for dialogue.",
              authority: "apologetic-argument",
              standing: "Catholics and the Orthodox share the faith celebrated in the feast. The difference concerns whether a pope may define a doctrine as binding on the whole Church, which is the same question that divides them about the papacy.",
            },
          ],
          sources: ["oca-dormition"],
        },
      ],
    },
  },
  {
    slug: "what-is-a-saint",
    title: "Saints",
    question: "What is a saint?",
    alsoKnownAs: ["Canonization", "Communion of saints", "Holy men and women"],
    category: "mary-and-the-saints",
    keywords: ["saint", "saints", "what is a saint", "communion of saints", "patron saint", "feast day", "are all Christians saints", "holiness", "universal call to holiness", "can anyone be a saint", "can I be a saint", "saints next door", "All Saints"],
    summary:
      "A saint is someone who is with God in heaven. In a broad sense the New Testament calls all believers “saints” (holy ones), and every Christian is called to holiness. When the Church canonizes someone, it solemnly declares that this person lived a life of heroic virtue and is now in heaven, and proposes them as a model and an intercessor.",
    explanation: [
      "Holy ones: Paul addresses his letters to the saints, God's holy people, in the churches (for example Philippians 1:1). Every baptized person is called to be holy; the Church calls the bond between all the faithful, living and dead, “the communion of saints” (CCC 946–948).",
      "Canonized saints: “By canonizing some of the faithful, i.e., by solemnly proclaiming that they practiced heroic virtue and lived in fidelity to God's grace,” the Church recognizes the Spirit's work and proposes them “as models and intercessors” (CCC 828). Canonization does not make someone a saint; it recognizes what God has done.",
      "Three states of the Church: some disciples are pilgrims on earth, some have died and are being purified, and others are in glory with God; all share one charity (CCC 954). The union between us and those who have died in Christ “is in no way interrupted” (CCC 955).",
      "Why they matter: the saints show that holiness is possible in every time and state of life, and they surround us like a great crowd of witnesses (Hebrews 12:1). Catholics also ask their prayers; see “Why do Catholics pray to saints?”",
      "Everyone is called to holiness: “All Christians in any state or walk of life are called to the fullness of Christian life and to the perfection of charity” (CCC 2013, quoting Lumen Gentium 40). Holiness is not only for priests and religious sisters, or for people with dramatic stories. It is growing in love of God and neighbor, by his grace, in the life you actually have: as a student, a parent, a worker, a friend, someone who is ill, a child.",
      "The saints next door: Pope Francis wrote about “the saints next door”, the parents raising their children with love, the people working hard to support their families, the sick, and elderly religious who never lose their smile: a holiness found in patience and daily perseverance (Gaudete et Exsultate 7). Most saints will never be canonized. Every Christian who dies in God's friendship and reaches heaven is a saint, and the Church honors them all on All Saints' Day, November 1.",
      "Holiness at any age: the Church has recognized the holiness of children and teenagers, among them St. Carlo Acutis (died at 15), St. Dominic Savio (14), and Sts. Francisco and Jacinta Marto (10 and 9). Most of them were not martyrs. They loved Jesus at school, with their friends and family, in prayer, and in illness. See the collection Young Saints & Martyrs.",
      "Titles on the way to canonization: Servant of God (a cause has opened), Venerable (the Church has recognized heroic virtue, martyrdom, or the offering of one's life), Blessed (beatified), and Saint (canonized). See “How does someone become a saint?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "828", url: ccc("__P29") },
        { paragraphs: "946–948, 954–959", url: ccc("__P2B") },
        { paragraphs: "2013", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "Philippians 1:1", url: bible("philippians/1") },
        { passage: "Matthew 5:48", url: bible("matthew/5") },
        { passage: "Hebrews 12:1–2", url: bible("hebrews/12") },
        { passage: "Revelation 7:9–17", url: bible("revelation/7") },
      ],
      documents: ["lumen-gentium", "gaudete-et-exsultate"],
    },
    resources: ["ca-saint-worship", "video-ascension-who-are-saints", "video-schmitz-canonization", "vid-day-130-the-communion-of-saints"],
    related: ["canonization", "martyrdom", "doctors-of-the-church", "carlo-acutis", "praying-to-saints", "statues-and-images", "heaven", "why-honor-mary"],
  },
  {
    slug: "canonization",
    title: "Canonization",
    question: "How does someone become a saint?",
    alsoKnownAs: ["Beatification", "Servant of God, Venerable, Blessed, Saint", "Cause for canonization"],
    category: "mary-and-the-saints",
    keywords: ["canonization", "canonized", "canonize", "beatification", "beatified", "how does someone become a saint", "how are saints made", "how do you become a saint", "Servant of God", "Venerable", "Blessed", "sainthood", "cause for sainthood", "process of canonization", "miracle for canonization", "heroic virtue", "offering of life", "Dicastery for the Causes of Saints"],
    summary:
      "The Church does not make saints; God does. Canonization is the Church's solemn declaration that someone is with God in heaven and may be honored by the whole Church. The usual path has four titles: Servant of God, when a cause opens; Venerable, when the Church recognizes heroic virtue, martyrdom, or the offering of one's life; Blessed, at beatification; and Saint, at canonization.",
    explanation: [
      "Where it begins: a cause starts with a reputation for holiness among the people who knew the person. Usually no sooner than five years after their death, the bishop of the place where they died can open an inquiry, gathering their writings and the testimony of witnesses. From then on the person is called a Servant of God (Divinus Perfectionis Magister).",
      "Three paths the Church examines: heroic virtue, meaning faith, hope and love lived to an exceptional degree over a lifetime; martyrdom, being killed out of hatred for the faith; and, since 2017, the offering of life: freely accepting a certain and early death out of love for others (Maiorem hac dilectionem).",
      "Venerable: the Dicastery for the Causes of Saints in Rome studies the evidence. If it is convincing, the Pope approves a decree, and the person is called Venerable.",
      "Blessed: beatification normally requires a miracle obtained through the person's prayers after their death, examined by doctors and by theologians. A martyr can be beatified without one. A Blessed may be honored publicly in particular places, such as their diocese or religious community, but not yet throughout the whole Church.",
      "Saint: canonization requires a further miracle recognized after beatification. In it the Pope declares, definitively and solemnly, that this person may be honored publicly by the whole Church. Canonization does not make anyone holy or bring them to heaven: the Church recognizes what God's grace has already done, and proposes the saint “as models and intercessors” (CCC 828).",
      "The early saints: St. Stephen, St. Polycarp, Sts. Perpetua and Felicity and many others were honored by the local churches from the time of their deaths, long before a formal process existed. The process has developed over centuries; its current rules come from John Paul II's apostolic constitution Divinus Perfectionis Magister (1983).",
      "The titles in this app: St. (Saint) or Sts. (Saints), Bl. (Blessed), and Ven. (Venerable). Each profile gives the title the Church has actually given, with its date. Bl. Chiara Badano, for example, has been beatified but not canonized, so she is called Blessed.",
    ],
    teaching: {
      catechism: [{ paragraphs: "828", url: ccc("__P29") }],
      scripture: [
        { passage: "Hebrews 12:1", url: bible("hebrews/12") },
        { passage: "Revelation 7:9–10", url: bible("revelation/7") },
      ],
      documents: ["divinus-perfectionis-magister", "maiorem-hac-dilectionem"],
    },
    resources: ["dicastery-path-to-holiness", "video-schmitz-canonization", "video-ewtn-canonization-process"],
    related: ["what-is-a-saint", "martyrdom", "chiara-badano", "carlo-acutis", "praying-to-saints"],
  },
  {
    slug: "martyrdom",
    title: "Martyrdom",
    question: "What is a martyr, and why does the Church honor martyrs?",
    alsoKnownAs: ["Martyrs", "Witness unto death"],
    category: "mary-and-the-saints",
    keywords: ["martyr", "martyrs", "martyrdom", "what is a martyr", "why honor martyrs", "Christian martyrs", "persecution", "persecuted Christians", "martyred for the faith", "killed for being Christian", "blood of the martyrs", "witness", "in odium fidei"],
    summary:
      "A martyr is a Christian who is killed because of their faith in Christ, and who accepts death rather than deny him. The word means “witness”. Martyrdom is “the supreme witness given to the truth of the faith” (CCC 2473). The Church honors martyrs because they loved Christ more than their own lives, and because many, like Jesus, forgave the people who killed them.",
    explanation: [
      "The word: “martyr” comes from the Greek word for a witness. Jesus told his disciples they would be his witnesses to the ends of the earth (Acts 1:8), and warned them that, as he had been persecuted, they would be too (John 15:20). The first Christian martyr was St. Stephen, who prayed that God would not hold the sin against the people stoning him (Acts 7:59–60).",
      "What makes a martyr: the Church recognizes as martyrs those who were killed out of hatred for the faith and who accepted death freely, with love. A martyr does not seek death, does not take revenge, and does not harm anyone. Someone who kills other people in the name of religion is never a martyr.",
      "Why the Church honors them: the Second Vatican Council calls martyrdom an exceptional gift and the greatest proof of love, in which a disciple becomes like the Master who freely accepted death for the world (Lumen Gentium 42). From the beginning, Christians kept the records of their martyrs, which the Catechism calls “the archives of truth written in letters of blood” (CCC 2474), and gathered each year on the anniversary of their deaths. In the liturgy, the Church still keeps their memorials (CCC 1173).",
      "In every century: martyrs have died on every continent, among them the Martyrs of Japan (1597), the Korean Martyrs (1839–1867), the Uganda Martyrs (1885–1887), and St. Maximilian Kolbe at Auschwitz (1941). Some Anglicans died for Christ beside the Catholic martyrs of Uganda. Christians in many countries are persecuted for their faith today.",
      "Young martyrs: some martyrs were very young. Their courage was about loving Jesus and refusing to do what was wrong, never about putting up with being hurt. God never wants a child to stay where they are in danger in order to prove their faith; telling a trusted adult when someone is hurting you is right and good. For nearly everyone, including nearly all young saints, holiness is lived in ordinary days, not in martyrdom.",
      "Witness in everyday life: most Christians will never be asked to die for their faith. All are asked to witness to Christ by how they live, and not to be ashamed of him (CCC 2471–2472): telling the truth, forgiving, standing up for people who are treated unjustly, and being honest about their faith with kindness.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2471–2474", url: ccc("__P8J") },
        { paragraphs: "1173", url: ccc("__P39") },
      ],
      scripture: [
        { passage: "Acts 7:54–60", url: bible("acts/7") },
        { passage: "Matthew 5:10–12", url: bible("matthew/5") },
        { passage: "John 15:18–20", url: bible("john/15") },
      ],
      documents: ["lumen-gentium"],
    },
    resources: ["martyrdom-of-polycarp", "passion-perpetua-felicity", "ignatius-romans", "b16-audience-stephen"],
    related: ["stephen-first-martyr", "polycarp-of-smyrna", "perpetua-and-felicity", "maximilian-kolbe", "canonization", "what-is-a-saint"],
  },
  {
    slug: "doctors-of-the-church",
    title: "Doctors of the Church",
    question: "What is a Doctor of the Church?",
    alsoKnownAs: ["Doctor of the Church", "Doctors of the Universal Church"],
    category: "mary-and-the-saints",
    keywords: ["Doctor of the Church", "Doctors of the Church", "doctors", "teachers of the Church", "great teachers", "38 doctors", "women Doctors of the Church", "Newman Doctor of the Church", "Irenaeus Doctor"],
    summary:
      "A Doctor of the Church is a saint whom the Church has formally recognized as an outstanding teacher of the faith, whose writings help the whole Church. “Doctor” here means teacher (from the Latin for “to teach”), not a physician. There are 38, from St. Irenaeus in the second century to St. John Henry Newman, proclaimed a Doctor on 1 November 2025.",
    explanation: [
      "Three conditions: the Church has traditionally required eminent teaching, outstanding holiness of life, and a formal declaration by the Pope or a general council. Being a saint, or a great writer, is not enough by itself: St. Francis of Assisi and St. Teresa of Calcutta are among the best-loved saints, but neither is a Doctor of the Church.",
      "How the list grew: in 1298 Pope Boniface VIII honored the four great teachers of the Western Church, Sts. Ambrose, Augustine, Jerome and Gregory the Great. In the 1560s Pope Pius V added St. Thomas Aquinas and four great teachers of the East: Sts. Athanasius, Basil, Gregory of Nazianzus and John Chrysostom. Others have been added ever since.",
      "Women Doctors: in 1970 Pope Paul VI proclaimed the first women Doctors, St. Teresa of Ávila and St. Catherine of Siena. St. John Paul II proclaimed St. Thérèse of Lisieux in 1997, and Benedict XVI proclaimed St. Hildegard of Bingen in 2012. Thérèse, who died at 24, had no formal theological training; John Paul II wrote that she was taught by Christ, whom she called “the Doctor of Doctors” (Divini Amoris Scientia 7).",
      "The newest Doctors: St. John of Ávila and St. Hildegard of Bingen (2012), St. Gregory of Narek (2015), St. Irenaeus of Lyon (2022), and St. John Henry Newman, proclaimed by Pope Leo XIV on All Saints' Day 2025.",
      "Not only scholars: the Doctors include bishops and monks, a Dominican laywoman who learned to write only as an adult (Catherine), and a young Carmelite nun who wrote down her memories because her superiors asked her to (Thérèse). Their teaching lasts because it comes from prayer and from love of Christ.",
      "Doctors and Fathers: the Fathers of the Church are the great Christian writers of the early centuries; some of them, such as Augustine and Athanasius, are also Doctors. A Doctor can come from any century. See “Who are the Church Fathers?”",
    ],
    teaching: {
      scripture: [
        { passage: "Daniel 12:3", url: bible("daniel/12") },
        { passage: "Matthew 5:19", url: bible("matthew/5") },
      ],
      documents: ["divini-amoris-scientia", "homily-leo-xiv-newman-doctor"],
    },
    resources: ["ce-doctors-of-the-church", "video-barron-doctors-of-the-church"],
    related: ["augustine-of-hippo", "thomas-aquinas", "catherine-of-siena", "teresa-of-avila", "therese-of-lisieux", "who-are-the-church-fathers", "what-is-a-saint"],
  },
  {
    slug: "praying-to-saints",
    core: 2,
    title: "Praying to the Saints",
    question: "Why do Catholics pray to saints?",
    alsoKnownAs: ["Intercession of the saints", "Patron saints", "Invocation of saints"],
    category: "mary-and-the-saints",
    keywords: ["pray to saints", "intercession of saints", "patron saint", "saint for", "St. Anthony", "can saints hear us", "communion of saints", "asking saints to pray", "novena"],
    summary:
      "When Catholics “pray to” a saint, they are asking that saint to pray for them, just as they would ask a friend on earth. The saints are alive with God and united with us in the one Body of Christ, so their love and prayer for the Church continue. Catholics also give thanks for the saints and try to imitate them. Prayer of adoration is given to God alone.",
    explanation: [
      "Asking for prayer: the saints in heaven “do not cease to intercede with the Father for us” through Christ, the one mediator (CCC 956). Catholics “can and should ask them to intercede for us and for the whole world” (CCC 2683).",
      "Why the saints can pray for us: those who die in Christ are alive in him (Luke 20:38), and our communion with them is strengthened, not broken, by death (CCC 955). In Revelation, the prayers of God's holy ones rise before his throne (Revelation 5:8; 8:3–4).",
      "Imitation and friendship: we honor the saints “not merely by the title of example” but because communion with them joins us more closely to Christ (CCC 957). Many Catholics choose patron saints whose lives connect with their own.",
      "What it is not: asking a saint's prayer is not worship, not a way around God, and not a claim that saints act by their own power. The Council of Trent taught that the saints “offer up their own prayers to God for men” and that it is good to ask their help in obtaining benefits from God “through His Son, Jesus Christ” (Session 25).",
      "Why not go straight to God? Catholics do, constantly. The question, and the objections many Protestants raise, are treated in “Why not just pray directly to God?”",
      "More from Scripture and the early Church: in Revelation, an angel offers incense before God's throne, and its smoke rises to God together with the prayers of the saints (Revelation 8:4). Second Maccabees tells of a dream, “a kind of waking vision,” in which Judas Maccabeus saw the dead high priest Onias praying for the whole Jewish community, and the prophet Jeremiah, long dead, presented as one who prays earnestly for the people and for the holy city (2 Maccabees 15:11–14); Protestants do not accept this book as Scripture, but it shows that some Jews before Christ believed the righteous dead pray for the living. Around 350, Cyril of Jerusalem taught the newly baptized that the Church commemorates “Patriarchs, Prophets, Apostles, Martyrs, that at their prayers and intercessions God would receive our petition” (Mystagogical Lecture 5.9).",
      // NE3 Batch 7: added paragraphs (the paragraphs above are kept word for word; docs/evidence/ne3-batch-7.md).
      "Asking each other to pray: Paul urges that prayers and intercessions be made for everyone, and in the same passage says there is one mediator between God and humanity, Christ Jesus (1 Timothy 2:1–5). Christians praying for one another does not compete with Christ's mediation; it shares in it. James adds that the fervent prayer of a righteous person is powerful (James 5:16). Catholics hold that those who have died in Christ remain members of the one Body, so this mutual prayer continues (CCC 954–956).",
      "A cloud of witnesses: Hebrews pictures believers surrounded by a great cloud of witnesses, the faithful of earlier ages (Hebrews 12:1), and says that Christians have come to the heavenly Jerusalem, to the assembly of the firstborn and the spirits of the righteous made perfect (Hebrews 12:22–24). The letter does not say that these witnesses pray for us; Catholics read it as one of the passages showing the Church on earth joined with the Church in heaven. Elsewhere Scripture shows heaven concerned with earth: an angel pleads for Jerusalem (Zechariah 1:12), and the martyrs beneath the heavenly altar cry out to God to act (Revelation 6:9–10), passages the Dicastery for the Doctrine of the Faith cites for the possibility that those in heaven intercede for us (Mater Populi Fidelis 40).",
      "What the Church does not claim: the saints, Mary included, are not all-knowing or present everywhere; only God is. The Church teaches that the saints intercede for us, but it has not defined how they know our prayers. Theologians have offered explanations, for example that the saints know in God what God wills them to know; such explanations are theology, not doctrine. Nor does asking their prayers imply that Jesus is reluctant or distant: Scripture invites us to approach the throne of grace with confidence (Hebrews 4:16), and asking others to pray is one of the ways Christians love one another in him.",
      "Three steps, not one: the Catholic case has three steps, and each needs its own support. First, the saints are alive in Christ: God is the God of the living, for all live to him (Luke 20:38), and Paul longs to depart and be with Christ (Philippians 1:23). Second, the saints in heaven pray for the Church: the martyrs beneath the heavenly altar plead with God about what is still happening on earth (Revelation 6:9–11), the prayers of the holy ones rise before God (Revelation 5:8; 8:3–4), and Second Maccabees shows the righteous dead praying for God's people (2 Maccabees 15:12–14), a book Protestants do not receive as Scripture but which shows what some Jews believed before Christ. Third, Christians may ask them to pray. Scripture gives no example of this third step, so it does not follow automatically from the first two. Catholics argue it from the communion of the one Body (CCC 954–956), from the practice of asking fellow members of that Body to pray (1 Timothy 2:1; James 5:16), and from the Church's early practice. A Christian who grants that the saints pray for us, as the Lutheran confessions do, can still hold that we should not address them; that is where the real disagreement lies.",
      "What the saints know: Scripture says little about what the departed know of earth. The martyrs of Revelation know that their blood is not yet avenged (Revelation 6:10); in Jesus' parable of the rich man, Abraham knows of Moses and the prophets (Luke 16:29), though a parable is not a description of the afterlife. St. Augustine was cautious: he held that the dead do not by themselves know what is happening here while it happens, but may learn some things from those who die after them, from the angels, or by the Spirit of God revealing them (On the Care to Be Had for the Dead 18) [cite:augustine-care-for-the-dead]. St. Thomas Aquinas held that the blessed see in God whatever their happiness requires, and so know the prayers addressed to them (Summa Theologiae, Supplement, q. 72, a. 1, compiled after his death from his earlier writings) [cite:aquinas-summa-supplement-q72]. Knowing what God gives them to know is not omniscience, which belongs to God alone. These are theological explanations, not defined doctrine: the Church teaches that the saints intercede, not how they know (CCC 956, 2683).",
      "Honor, intercession and invocation in history: early evidence shows different practices, which should not be run together. The Martyrdom of Polycarp, written by the church of Smyrna after his death in the mid-second century, distinguishes the worship given to Christ from the love given to the martyrs “as disciples and followers of the Lord” (17), and tells how the church gathered his bones and planned to celebrate the anniversary of his martyrdom (18) [cite:martyrdom-of-polycarp]: this is honor and remembrance. Belief that the saints' prayers help the Church appears in the liturgy Cyril of Jerusalem described around 350, which commemorates the saints so that “at their prayers and intercessions God would receive our petition” (Mystagogical Lecture 5.9). Invocations of the saints themselves appear at the Memoria Apostolorum beneath the church of San Sebastiano on the Appian Way in Rome, a site honoring Peter and Paul that archaeologists date to the third century: graffiti left there by visitors invoke the two apostles, and a fourth-century epitaph found nearby entrusts the dead person to them as martyrs (The Cult of Saints in Late Antiquity database, University of Oxford, E05109) [cite:oxford-cult-of-saints-e05109]. Individual graffiti are harder to date than the site, and only those addressed to the apostles are evidence of invocation; others there may record visits and remembrance. About 406 Jerome defended the practice against Vigilantius: if apostles and martyrs could pray for others while still in the body, “how much more must they do so when once they have won their crowns” (Against Vigilantius 6) [cite:jerome-against-vigilantius]. The prayer Sub tuum praesidium, addressed to the Mother of God, may belong to this period, but its date is disputed (see “Why is Mary called the Mother of God?”). Patronages, pilgrimages and novenas developed later.",
      "The strongest historical objection: Protestant historians point out that no surviving Christian writing of the first two centuries asks a departed saint for prayer, and that invocation grew with the cult of the martyrs from the third century; the Augsburg Confession argued that Scripture sets before us Christ alone as mediator and does not teach calling on the saints (Article XXI) [cite:st-augsburg-21]. Catholics grant the silence of the earliest texts, which are few and seldom describe private prayer. They answer that the belief behind the practice, the living communion of the Church in Christ, is apostolic, and that the practice was received in East and West by the fourth century, as Cyril and Jerome show. Silence cannot prove that the practice was absent, and its early appearance cannot by itself prove that it was apostolic; Catholics hold it on the authority of the Church that received it.",
      "Not necromancy: Scripture forbids divination, sorcery and consulting the dead (Deuteronomy 18:10–12), and it condemns Saul for seeking out a medium at Endor instead of the Lord (1 Samuel 28; 1 Chronicles 10:13). What it forbids is an attempt to summon the dead, to obtain hidden knowledge or power, or to go around God. Asking a saint's prayer does none of these: it summons no one, seeks no information and uses no medium or technique; it is made within prayer to God, asks members of Christ's Body to pray with us, and leaves the answer to him. The Church warns against occult practices for the same reasons Scripture does (CCC 2116–2117; see “Why does the Church warn against occult practices?”). At the Transfiguration Moses and Elijah speak with Jesus (Matthew 17:3), a sign that those who died in God's friendship are alive to him, though not an example of believers addressing them.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "954–959", url: ccc("__P2B") },
        { paragraphs: "2683", url: ccc("__P9H") },
      ],
      scripture: [
        { passage: "Luke 20:37–38", url: bible("luke/20"), note: "God is the God of the living, not of the dead, “for to him all are alive”: those who die in God's friendship live in him." },
        { passage: "Revelation 5:8", url: bible("revelation/5"), note: "The elders before the Lamb hold bowls of incense, the prayers of the holy ones. Revelation is symbolic, but it pictures heaven taking up the prayers of the Church." },
        { passage: "James 5:16", url: bible("james/5"), note: "The fervent prayer of a righteous person is powerful: Christians are urged to pray for one another." },
        { passage: "Revelation 8:3–4", url: bible("revelation/8"), note: "An angel offers incense with the prayers of all the holy ones, and the smoke rises before God." },
        { passage: "2 Maccabees 15:12–16", url: bible("2maccabees/15"), note: "In a vision, the dead high priest Onias and the prophet Jeremiah pray for the people. Protestants do not accept the book as Scripture." },
        { passage: "1 Timothy 2:1–6", url: bible("1timothy/2"), note: "Paul asks for prayers and intercessions for everyone, then confesses the one mediator, Christ Jesus: intercession for one another and Christ's unique mediation stand together." },
        { passage: "Hebrews 12:1", url: bible("hebrews/12"), note: "A great cloud of witnesses, the faithful of earlier ages, surrounds the Church as it runs its race." },
        { passage: "Hebrews 12:22–24", url: bible("hebrews/12"), note: "Christians have come to the heavenly Jerusalem, to angels in festal gathering and the spirits of the righteous made perfect, and to Jesus, the mediator of the new covenant." },
        { passage: "Hebrews 4:14–16", url: bible("hebrews/4"), note: "Because Jesus our high priest sympathizes with our weakness, we may approach the throne of grace with confidence." },
      ],
      documents: ["lumen-gentium", "trent-session-25"],
    },
    resources: ["oxford-cult-of-saints-e05109", "professio-fidei", "st-ce-canonization", "martyrdom-of-polycarp", "jerome-against-vigilantius", "augustine-care-for-the-dead", "aquinas-summa-supplement-q72", "st-augsburg-21", "ca-praying-to-the-saints", "spc-one-mediator", "cyril-catechetical-lecture-23", "video-ascension-why-pray-to-saints", "video-schmitz-worship-saints", "video-ascension-novena", "st-mater-populi-fidelis", "vid-the-intercession-of-the-saints"],
    related: ["occult-practices", "praying-directly-to-god", "what-is-a-saint", "why-honor-mary", "canonization"],
    debate: {
      catholicPosition: {
        summary:
          "Catholics ask the saints to pray for them, as they ask fellow Christians on earth, because the saints are alive in Christ and united with the Church in the communion of saints. This is not worship, which belongs to God alone: the saints intercede with the Father through Christ, the one mediator (CCC 956, 2683).",
        authority: "doctrine",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "Protestant confessions reject the invocation of saints. Luther's Smalcald Articles call it an abuse that “destroys the knowledge of Christ,” saying it has no command or example in Scripture, while granting that the saints, “perhaps also in heaven,” pray for us (Part II, Article II). Objections about Christ's sole mediation and about contacting the dead are treated in “Why not just pray directly to God?”; this section takes up other questions about the practice.",
          variations:
            "The Lutheran Apology also criticized legends and “invented” miracle stories attached to devotions (Article XXI). Reformed confessions direct all religious worship to God alone (Westminster 21.2).",
          arguments: [
            {
              id: "saints-cannot-hear",
              claim: "The saints cannot hear millions of prayers at once unless they are all-knowing like God.",
              response:
                "Catholics do not claim that the saints are all-knowing or hear by their own power; whatever they know of our needs they know in God. Those in glory “contemplate God, praise him and constantly care for those whom they have left on earth” (CCC 2683), and in Revelation the prayers of God's holy ones are presented before his throne (Revelation 5:8).",
              authority: "apologetic-argument",
              reply: { objection: "“Knowing in God” is speculation invented to save the practice. Scripture never says that the departed hear us.", response: "Catholics agree that Scripture does not explain how the saints know our prayers, and the Church has not defined it. What it teaches is that the saints intercede (CCC 956) and that God, not the saints' own power, makes this possible. Whether they know by seeing in God, as Aquinas thought, or by God's making things known, as Augustine allowed, the request depends on God, and knowing what God gives them to know is not omniscience." },
              standing: "Scripture shows those in heaven aware of the prayers of God's people and of events on earth (Revelation 5:8; 6:10) without explaining how. Explanations are theology, not doctrine. Protestants who reject invocation usually rest their case on Scripture's silence about addressing the saints more than on this question.",
              ask: ["How can saints hear our prayers"],
            },
            {
              id: "patron-saints-and-favors",
              claim: "Patron saints, novenas, and requests for favors turn the saints into little gods.",
              response:
                "Catholics agree that worship belongs to God alone. The Council of Trent taught that the saints “offer up their own prayers to God for men” and that their help is sought “for obtaining benefits from God, through His Son, Jesus Christ our Lord, who is our alone Redeemer and Saviour” (Session 25). Devotions that obscured this would be abuses, which Trent itself told bishops to correct.",
              authority: "doctrine",
              standing: "Catholics, the Orthodox and Protestants agree that worship belongs to God alone. The disagreement concerns whether customs of patronage, which Catholics understand as asking friends in Christ to pray, encourage misplaced trust; Catholic teaching sides with the critics against superstition, not against the practice.",
            },
            {
              id: "how-know-who-is-in-heaven",
              claim: "How can the Church know who is in heaven?",
              response:
                "Canonization is the Church's solemn recognition that a person “practiced heroic virtue and lived in fidelity to God's grace” (CCC 828). Asking the prayers of the saints is older than formal canonization: St. Augustine explains that the Church remembers the martyrs at the altar not to pray for them, “but rather that they should do so for us.”",
              authority: "apologetic-argument",
              standing: "Three levels should be distinguished. In its practice the Church presents a canonization as a definitive judgment that the person is with God and may be venerated by the whole Church. The Congregation for the Doctrine of the Faith's 1998 commentary on the Profession of Faith lists canonizations among truths to be held definitively as “dogmatic facts,” connected with revelation but not themselves declared divinely revealed [cite:professio-fidei]. That canonizations are infallible has long been the majority view of theologians, though St. Thomas Aquinas called it a matter of pious belief (Catholic Encyclopedia, “Beatification and Canonization”) [cite:st-ce-canonization]; the Church has not solemnly defined it. Asking the prayers of those not canonized is also permitted privately. Protestants who do not accept the Church's authority here do not accept canonization.",
            },
            {
              id: "invocation-came-later",
              claim: "Asking saints to pray for us was unknown to the apostles and developed later.",
              response:
                "No New Testament text shows a believer asking a departed saint to pray, and no writing of the first two centuries does either; Catholics grant this. But the belief behind the practice is apostolic: the dead in Christ are alive to God (Luke 20:38), and the heavenly worship includes the prayers of the saints (Revelation 5:8; 8:3–4). Graffiti invoking Peter and Paul appear at their third-century memorial on the Appian Way in Rome, though individual graffiti are difficult to date precisely; the liturgy Cyril of Jerusalem described around 350 commemorated the saints so that God would receive our petition at their prayers, and Jerome defended invocation against Vigilantius (Against Vigilantius 6).",
              authority: "apologetic-argument",
              reply: { objection: "A practice first attested centuries after the apostles cannot be shown to come from them.", response: "Catholics agree that the earliest evidence alone cannot prove apostolic origin. They hold the practice not because the earliest documents show it, but because it expresses the communion of saints taught in Scripture and was received across the Church, East and West, which they believe the Holy Spirit guides (John 16:13). The Oriental Orthodox and Orthodox Churches, separated from Rome since the fifth and eleventh centuries, share it." },
              standing: "The historical facts are agreed: honor for the martyrs from the second century, belief in their intercession and, probably, direct invocation from the third, and wide practice by the fourth. Whether this development is legitimate depends on one's view of Tradition, which is where Catholics and Protestants differ.",
              ask: ["Praying to saints is not early", "Did the early Church pray to saints"],
            },
          ],
          sources: ["smalcald-articles-ii", "apology-augsburg-confession", "westminster-confession"],
        },
      ],
      fathers: [
        {
          name: "St. Augustine of Hippo",
          work: "Tractates on the Gospel of John, Tractate 84 (c. 416)",
          note: "The martyrs are remembered at the Lord's table not so that we pray for them, “but rather that they should do so for us.”",
          url: "https://www.newadvent.org/fathers/1701084.htm",
        },
      ],
    },
  },
  {
    slug: "statues-and-images",
    title: "Statues and Images",
    question: "Do Catholics worship statues?",
    alsoKnownAs: ["Icons", "Veneration of images", "Graven images"],
    category: "mary-and-the-saints",
    keywords: ["worship statues", "graven images", "idolatry", "icons", "statues in church", "crucifix", "Exodus 20", "second commandment", "kissing a statue", "Nicaea II", "iconoclasm", "relics", "bones of saints"],
    summary:
      "No. Catholics use statues, paintings, and icons the way families use photographs: to remember and honor the people they represent. The honor shown to an image passes to the person it portrays, and worship is given to God alone. The Church teaches that because God became visible in Jesus Christ, he can be depicted.",
    explanation: [
      "The commandment: God forbade Israel to make images of him, the invisible God who had shown no form (CCC 2129). Yet God himself commanded some images: the cherubim on the ark of the covenant and the bronze serpent (Exodus 25:18–20; Numbers 21:8–9; CCC 2130).",
      "The Incarnation changes things: in Jesus the invisible God became visible. On this basis the Second Council of Nicaea (787) defended the veneration of icons of Christ, Mary, the angels, and the saints against those who wanted them destroyed (CCC 2131).",
      "Veneration, not worship: “the honor rendered to an image passes to its prototype,” and the honor paid to sacred images is “a respectful veneration, not the adoration due to God alone” (CCC 2132). Trent taught the same: no divinity or power is believed to be in images; the honor shown them is referred to those they represent (Session 25).",
      "In practice: kneeling before a crucifix or kissing an icon is like kissing a photograph of someone you love; the gesture is directed to the person, not the material object.",
      "Other views: Reformed Protestants, Muslims, and Jews understand the commandment against images in their own ways. Their views and the Catholic responses are set out below.",
      "Pointing to God, not replacing him: Jesus compares his crucifixion to the bronze serpent God commanded Moses to make: as Moses lifted up the serpent in the wilderness, so the Son of Man must be lifted up (John 3:14; Numbers 21:8–9). Scripture also shows the danger the commandment guards against: when the Israelites began offering incense to it, King Hezekiah smashed the bronze serpent (2 Kings 18:4). The difference lies in whether an image is worshiped or used to point to God.",
      "What the Second Council of Nicaea defined: in 787 the council decreed that images of Christ, of the Mother of God, of the angels and of the saints may be set up in churches, in homes and by the roads, because the more often they are seen, the more people are drawn to remember and long for those they represent. It called the honor shown them “respectful veneration” and added: “Certainly this is not the full adoration [latria] in accordance with our faith, which is properly paid only to the divine nature.” The honor paid to an image “traverses it, reaching the model” [cite:nicaea-ii-decrees]. The council distinguished what Christians do before an image from what they give to God, and placed the meaning of the act in the person it honors.",
      "Relics in Scripture and the early Church: Scripture shows God working through physical things connected with his servants: a dead man touched Elisha's bones and came to life (2 Kings 13:20–21), and handkerchiefs and aprons that had touched Paul were carried to the sick, who were healed (Acts 19:11–12). Scripture attributes such miracles to God, who worked them through Paul (Acts 19:11). The earliest Christian evidence of honoring relics is the Martyrdom of Polycarp, from the mid-second century: the church of Smyrna gathered his bones, “more precious than the most exquisite jewels,” and laid them in a fitting place (18) [cite:martyrdom-of-polycarp]. The Second Council of Nicaea later required relics in the consecration of churches (canon 7).",
      "Not magic: the Church teaches that no divinity or power is in images or relics themselves. The Council of Trent ordered that “in the invocation of saints, the veneration of relics, and the sacred use of images, every superstition shall be removed, all filthy lucre be abolished” (Session 25) [cite:trent-session-25]. The Church has had to face real abuses: the Catholic Encyclopedia's article on relics records that Augustine denounced impostors selling spurious relics and that frauds recur in medieval sources, and it notes that some early writers, among them Cyril of Jerusalem, spoke as if a power resided in the saints' bodies, while Catholic teaching gives no ground for belief in a magical power in the relic itself [cite:ce-relics]. Treating an object as a charm that works by itself is superstition, which the Church condemns (CCC 2111); church law forbids selling sacred relics (Code of Canon Law, canon 1190).",
      "Icons in the Eastern Churches: for the Orthodox, icons are bound up with faith in the Incarnation: because the Word became flesh, he can be depicted, and to refuse images of Christ was judged to deny the reality of his humanity. St. John of Damascus defended icons on this ground about 730. After a local council in Constantinople restored the icons, a procession with them was held on the first Sunday of Great Lent, 11 March 843; the Orthodox have kept that day ever since as the Triumph of Orthodoxy, the Sunday of Orthodoxy (The Orthodox Faith, vol. III, Orthodox Church in America) [cite:oca-end-of-iconoclasm]. Older works, such as the Catholic Encyclopedia, date these events to 842. Catholic and Orthodox teaching on images is the same in substance, resting on the Second Council of Nicaea; their artistic traditions differ, the East keeping to icons and the West also using statues.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2129–2132", url: ccc("__P7F") },
      ],
      scripture: [
        { passage: "Exodus 20:2–6", url: bible("exodus/20") },
        { passage: "Exodus 25:18–22", url: bible("exodus/25") },
        { passage: "Numbers 21:8–9", url: bible("numbers/21") },
        { passage: "Colossians 1:15", url: bible("colossians/1") },
        { passage: "John 3:14–15", url: bible("john/3") },
        { passage: "2 Kings 18:4", url: bible("2kings/18") },
      ],
      documents: ["nicaea-ii", "trent-session-25"],
    },
    resources: ["oca-end-of-iconoclasm", "nicaea-ii-decrees", "martyrdom-of-polycarp", "trent-session-25", "ce-relics", "ca-worship-statues", "ca-saint-worship", "video-heschmeyer-kneeling-statues", "video-schmitz-worship-saints"],
    related: ["why-honor-mary", "what-is-a-saint", "incarnation", "praying-to-saints", "inside-a-catholic-church"],
    debate: {
      catholicPosition: {
        summary:
          "Worship belongs to God alone. Christians may make and venerate images of Christ, Mary, the angels, and the saints because the Son of God became visible in the Incarnation. The honor paid to an image passes to the person it represents and is a respectful veneration, not adoration (Second Council of Nicaea, 787; CCC 2131–2132).",
        authority: "dogma",
      },
      perspectives: [
        {
          tradition: "protestantism",
          position:
            "The Reformed tradition holds that the second commandment forbids any image of God and any use of images in worship. The Heidelberg Catechism teaches that “God can not and may not be visibly portrayed in any way,” and that images should not be permitted in churches, because God wants his people “instructed by the living preaching of his Word” (Questions 97–98).",
          variations:
            "The Westminster Larger Catechism likewise forbids “the making any representation of God, of all or of any of the three persons” (Question 109). The Heidelberg Catechism allows that creatures may be portrayed, but not worshiped or used to serve God (Question 97). Protestant churches differ in their practice.",
          arguments: [
            {
              id: "second-commandment",
              claim: "The second commandment forbids making images (Exodus 20:4–5).",
              response:
                "God forbade Israel to make any image of him (CCC 2129), yet he himself commanded images for his sanctuary, such as the cherubim of the ark, and the bronze serpent (Exodus 25:18–22; Numbers 21:8–9; CCC 2130). The commandment forbids idols, not every image.",
              authority: "doctrine",
              reply: { objection: "The cherubim were never venerated. When Israel burned incense to the bronze serpent, Hezekiah destroyed it (2 Kings 18:4). Bowing to statues and lighting candles before them is the very thing that happened then.", response: "The Hezekiah episode shows the line Catholics also draw: once an image is treated as divine, it has become an idol and must go. Bowing in Scripture can be a sign of honor given to people as well as worship given to God (Genesis 23:7; 1 Kings 2:19), and the Church teaches that the honor shown to an image passes to the person it represents, words the Second Council of Nicaea took from St. Basil (On the Holy Spirit 18.45; CCC 2132). The Church also tells bishops to correct practices that blur the line (Council of Trent, Session 25)." },
              standing: "Christians differ widely here. Lutherans keep crucifixes and images; the Reformed Heidelberg Catechism forbids images of God and their use in worship (Questions 97–98); Orthodox and Catholics venerate images. The question is whether outward acts such as bowing and candles can be distinguished from worship. Catholics and Orthodox say the Church's teaching and the worshipper's intention fix their meaning; critics point to popular practice, where the line can blur.",
              verses: ["Exodus 20:4–5","Deuteronomy 5:8"],
              ask: ["Catholics worship statues","Graven images","Catholics worship idols"],
            },
            {
              id: "god-cannot-be-portrayed",
              claim: "God cannot be portrayed, so an image of Christ either divides his natures or tries to depict his divinity.",
              response:
                "In Christ the invisible God became visible: Paul calls him the image of the invisible God (Colossians 1:15). An icon portrays the incarnate Son as he was seen, which is the basis on which the Second Council of Nicaea defended icons (CCC 2131). St. John of Damascus wrote: “I do not worship matter, I worship the God of matter, who became matter for my sake.”",
              authority: "doctrine",
              reply: { objection: "An image of Jesus can show only his humanity. Venerating it either separates his humanity from his divinity or venerates a creature.", response: "This was the iconoclasts' argument, and the Church's answer was that an image represents a person, not a nature. An icon shows the one Son of God as he became visible in the flesh, without claiming to portray the divine nature. Christ was seen, heard and touched (1 John 1:1); what could be seen can be shown, and the honor given to the image passes to him (Second Council of Nicaea)." },
              standing: "Catholics, the Orthodox and Lutherans accept images of Christ. Reformed confessions forbid images of any person of the Trinity, Christ included (Westminster Larger Catechism 109), because his divinity cannot be portrayed. The question turns on whether an image of the incarnate Son is an image of God.",
            },
            {
              id: "relics-superstition",
              claim: "Venerating relics is superstition: bones and cloths have no power.",
              response:
                "Catholics agree that relics have no power of their own. Scripture records God working through Elisha's bones and through cloths that had touched Paul (2 Kings 13:20–21; Acts 19:11–12), and the church of Smyrna honored Polycarp's bones in the second century (Martyrdom of Polycarp 18). The Church venerates relics as the remains of those in whom the Holy Spirit dwelt (1 Corinthians 6:19) and who will rise again, and it condemns superstition (Council of Trent, Session 25; CCC 2111).",
              authority: "doctrine",
              reply: { objection: "History is full of fake relics and of trade in them. The practice invites fraud and magical thinking.", response: "That is true, and the Church has said so repeatedly: Augustine denounced sellers of spurious relics, Trent ordered every superstition and all profit removed (Session 25), and church law forbids selling sacred relics (Code of Canon Law, canon 1190). Abuse calls for correction; it does not show that honoring the bodies of the saints is wrong, any more than Israel's misuse of the bronze serpent made its making wrong (2 Kings 18:4)." },
              standing: "Catholics and the Orthodox venerate relics; most Protestants do not, regarding the practice as without warrant and prone to abuse. Catholics are not required to believe that any particular relic is authentic, which is a historical question.",
              verses: ["2 Kings 13:20–21", "Acts 19:11–12"],
              ask: ["Are relics superstitious", "Why do Catholics venerate relics"],
            },
          ],
          sources: ["heidelberg-catechism", "westminster-larger-catechism"],
        },
        {
          tradition: "islam",
          position:
            "Islam calls people to worship the one God alone and condemns associating anything with him. The Qur'an recalls Abraham's challenge to his father and his people: “What are these statues to which you are so devoted?” (21:52). A hadith in Sahih al-Bukhari reports the Prophet saying that angels “do not enter a house wherein there is a dog or a picture of a living creature” (3225).",
          arguments: [
            {
              id: "bowing-is-shirk",
              claim: "Bowing before statues and images is a form of associating creatures with God.",
              response:
                "Catholics agree that giving worship to any creature would be idolatry. The honor shown to images is “not the adoration due to God alone” (CCC 2132), and the Church teaches that no divinity or power is believed to be in images (Council of Trent, Session 25). The deeper difference is the Incarnation: Catholics believe God became man in Jesus and so can be depicted, which Muslims do not accept (see “Is Jesus truly God?”).",
              authority: "doctrine",
              standing: "Muslims and Catholics agree that worship belongs to God alone. They differ on whether honoring an image of Christ or the saints is worship, a question bound up with faith in the Incarnation.",
            },
          ],
          sources: ["quran-21-52", "bukhari-3225"],
        },
        {
          tradition: "judaism",
          position:
            "Jewish tradition holds that God has no body or form and forbids worshiping any image (Exodus 20:3–5). Maimonides ruled that even decorative images of gold and silver may not be made, “lest others err and view them as deities,” and forbade decorative sculptures of the human form, while permitting engraved or painted portraits (Mishneh Torah, Foreign Worship and Customs of the Nations 3:10).",
          variations:
            "Jewish thought also distinguishes holy objects from idols. Reflecting on the golden calf, Rabbi Elliot Kukla writes that the problem with idols is that “instead of serving as symbols of holiness, they replace holiness.”",
          arguments: [
            {
              id: "images-forbidden-to-israel",
              claim: "God forbade Israel to make images, and Christian images break that commandment.",
              response:
                "Catholics affirm that God, who revealed himself to Israel without any visible form, forbade every representation of himself (CCC 2129), a commandment the Church received from Israel. They also note that God commanded images for the sanctuary, such as the cherubim of the ark (Exodus 25:18–22; CCC 2130). Catholics believe that by becoming incarnate the Son of God introduced a new “economy” of images (CCC 2131), a conviction rooted in faith in Jesus that Jews do not share.",
              authority: "doctrine",
              standing: "Jews and Catholics agree that God may not be worshiped through any image. They differ on whether the Incarnation makes it fitting to depict Christ, a difference that follows from faith in Jesus rather than from the commandment alone.",
              verses: ["Exodus 20:4–5"],
            },
          ],
          sources: ["sefaria-mt-images", "mjl-idolatry", "chabad-thirteen-principles"],
        },
      ],
      fathers: [
        {
          name: "St. John of Damascus",
          work: "Apologia Against Those Who Decry Holy Images (c. 730)",
          note: "Defends icons from the Incarnation: “I do not worship matter, I worship the God of matter, who became matter for my sake.”",
          url: "https://sourcebooks.fordham.edu/basis/johndamascus-images.asp",
        },
        {
          name: "St. Basil the Great",
          work: "On the Holy Spirit, Chapter 18, section 45 (about 375)",
          note: "Explains why worship of the Son does not make two gods: “the honour paid to the image passes on to the prototype.” The Second Council of Nicaea (787) applied his words to holy images (CCC 2132).",
          url: "https://www.newadvent.org/fathers/3203.htm",
          limits: "Basil is speaking of the Son as the image of the Father, not of pictures; the application to icons was made by later writers and by the council.",
        },
      ],
    },
  },
];
