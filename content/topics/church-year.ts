// Live the Faith › The Church Year: seasons, Holy Week, and holy days.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

export const churchYear: Topic[] = [
  {
    slug: "liturgical-year",
    title: "The Liturgical Year",
    question: "What is the liturgical year?",
    alsoKnownAs: ["Church calendar", "Church year"],
    category: "church-year",
    keywords: ["liturgical year", "Church calendar", "Church year", "liturgical seasons", "Advent", "Christmas season", "Lent", "Easter season", "Ordinary Time", "Easter Triduum", "feast days", "solemnities"],
    summary:
      "The liturgical year is the Church's calendar, in which she celebrates the whole mystery of Christ, from his coming to his Resurrection and return, over the course of a year. Its seasons are Advent, Christmas, Lent, the Easter Triduum, Easter, and Ordinary Time. Easter is its high point, and every Sunday is a weekly celebration of the Resurrection.",
    explanation: [
      "Christ through the year: the Church “celebrate[s] the saving work of her divine Spouse in a sacred commemoration on certain days throughout the course of the year,” keeping the Resurrection each Sunday and once a year at Easter (CCC 1163, quoting Vatican II). Throughout the year she “unfolds the whole mystery of Christ” (CCC 1194).",
      "Easter at the center: the Easter Triduum of Christ's passion and resurrection is the high point of the whole liturgical year (Universal Norms on the Liturgical Year 18). Easter is “the ‘Feast of feasts’” (CCC 1169).",
      "The seasons: Advent prepares for Christmas; the Christmas season celebrates Christ's birth and early manifestations; Lent prepares for Easter; the Easter Triduum runs from Holy Thursday evening to Easter Sunday evening; the fifty days of Easter are kept “as one feast day” until Pentecost; and Ordinary Time is given to the mystery of Christ in all its aspects (Universal Norms 19, 22, 27, 32, 39, 43).",
      "Sunday: the Church celebrates the Paschal mystery “every seventh day,” on the Lord's Day (CCC 1166).",
      "Mary and the saints: through the year the Church honors Mary “with a special love” and keeps the memorials of the saints (CCC 1172–1173).",
      "Universal and local: the General Roman Calendar is used throughout the Roman Rite, while particular calendars add celebrations for a country, diocese, or religious family (Universal Norms 48).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1163–1173", url: ccc("__P39") },
        { paragraphs: "1194", url: ccc("__P3B") },
      ],
      scripture: [
        { passage: "Psalm 118:24", url: bible("psalms/118") },
        { passage: "Hebrews 13:8", url: bible("hebrews/13") },
        { passage: "Luke 4:16–21", url: bible("luke/4") },
      ],
      documents: ["universal-norms-liturgical-year", "sacrosanctum-concilium"],
    },
    resources: ["usccb-liturgical-year", "video-cc-liturgical-year", "video-marian-liturgical-calendar", "video-cc-feast-days"],
    related: ["advent", "lent", "holy-week", "holy-days-of-obligation", "how-the-mass-changes-through-the-year"],
  },
  {
    slug: "advent",
    title: "Advent",
    question: "What is Advent?",
    alsoKnownAs: ["Season of Advent"],
    category: "church-year",
    keywords: ["Advent", "what is Advent", "Advent wreath", "four Sundays before Christmas", "Gaudete Sunday", "O Antiphons", "second coming", "preparing for Christmas", "purple", "posadas"],
    summary:
      "Advent is the season of about four weeks that begins the Church's year and prepares for Christmas. It looks in two directions: back to Christ's first coming at Bethlehem and forward to his return at the end of time. The Church calls it a time of “devout and joyful expectation,” with an element of penance, and many families keep customs such as the Advent wreath.",
    explanation: [
      "Two comings: Advent has two sides. It prepares for Christmas, when we remember Christ's first coming, and that memory turns our minds and hearts to await his Second Coming at the end of time. It is therefore a season of devout and joyful expectation (Universal Norms on the Liturgical Year 39).",
      "When: Advent begins with the Sunday falling on or closest to November 30 and ends before Christmas; the days from December 17 to 24 prepare more directly for the Lord's birth (Universal Norms 40–41).",
      "Israel's hope renewed: “by sharing in the long preparation for the Saviour's first coming, the faithful renew their ardent desire for his second coming” (CCC 524). The Advent readings call us to be alert and ready (Luke 21:34–36).",
      "In church: the priest wears violet, and rose may be worn on the Third Sunday (Gaudete Sunday). The U.S. bishops note that Advent “includes an element of penance” in preparing our hearts for the joy of Christmas. The “O” Antiphons are sung from December 17 to 23.",
      "Customs, not requirements: the Advent wreath, whose four candles mark the Sundays until Christmas, is a widespread home custom, especially in German-speaking countries and North America (Directory on Popular Piety 98). Other places keep customs such as the posadas (Directory 99). The Immaculate Conception (December 8) falls during Advent and is a holy day of obligation in the United States.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "524", url: ccc("__P1L") },
        { paragraphs: "1095", url: ccc("__P2X") },
      ],
      scripture: [
        { passage: "Isaiah 40:1–5", url: bible("isaiah/40") },
        { passage: "Mark 13:33–37", url: bible("mark/13") },
        { passage: "Luke 21:34–36", url: bible("luke/21") },
        { passage: "Romans 13:11–12", url: bible("romans/13") },
      ],
      documents: ["universal-norms-liturgical-year", "directory-popular-piety"],
    },
    resources: ["usccb-advent", "video-ascension-meaning-advent", "video-barron-dimensions-advent"],
    related: ["liturgical-year", "incarnation", "immaculate-conception", "holy-days-of-obligation", "how-the-mass-changes-through-the-year"],
  },
  {
    slug: "lent",
    title: "Lent",
    question: "What is Lent?",
    alsoKnownAs: ["Lenten season", "Forty days"],
    category: "church-year",
    keywords: ["Lent", "what is Lent", "forty days", "prayer fasting almsgiving", "giving something up for Lent", "Lenten practices", "penance", "conversion", "catechumens", "Stations of the Cross"],
    summary:
      "Lent is the forty-day season of prayer, fasting, and almsgiving that prepares for Easter. It begins on Ash Wednesday and ends before the evening Mass of the Lord's Supper on Holy Thursday. Lent recalls Jesus' forty days in the desert and calls every Christian to conversion of heart, while the catechumens make their final preparation for Baptism.",
    explanation: [
      "A season of preparation: “Lent is a 40 day season of prayer, fasting, and almsgiving that begins on Ash Wednesday and ends at sundown on Holy Thursday” (USCCB). Liturgically, it runs from Ash Wednesday up to, but not including, the Mass of the Lord's Supper (Universal Norms on the Liturgical Year 28).",
      "With Jesus in the desert: “By the solemn forty days of Lent the Church unites herself each year to the mystery of Jesus in the desert” (CCC 540; Matthew 4:1–11).",
      "For catechumens and the baptized: Lent prepares catechumens through the stages of Christian initiation, and the faithful through reminders of their own Baptism and through penance (Universal Norms 27). See “What are the stages of OCIA?”",
      "Prayer, fasting, almsgiving: Scripture and the Fathers stress these three forms of penance, “which express conversion in relation to oneself, to God, and to others” (CCC 1434; Matthew 6:1–18). But Jesus' call “does not aim first at outward works … but at the conversion of the heart” (CCC 1430).",
      "What is required: in the United States, Ash Wednesday and Good Friday are days of fasting and abstinence, and the Fridays of Lent are days of abstinence; see “What are the rules for fasting and abstinence?” Giving something up, the Stations of the Cross, and other Lenten devotions are voluntary practices, not universal requirements.",
      "In church: the Alleluia is not sung from the beginning of Lent until the Easter Vigil (Universal Norms 28).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "540", url: ccc("__P1L") },
        { paragraphs: "1430", url: ccc("__P4A") },
        { paragraphs: "1434–1438", url: ccc("__P4B") },
      ],
      scripture: [
        { passage: "Matthew 4:1–11", url: bible("matthew/4") },
        { passage: "Matthew 6:1–6, 16–18", url: bible("matthew/6") },
        { passage: "Joel 2:12–13", url: bible("joel/2") },
      ],
      documents: ["universal-norms-liturgical-year"],
    },
    resources: ["usccb-lent", "usccb-fast-abstinence", "video-cc-lent"],
    related: ["ash-wednesday", "fasting-and-abstinence", "repentance-and-conversion", "holy-week", "how-to-go-to-confession", "how-the-mass-changes-through-the-year"],
  },
  {
    slug: "ash-wednesday",
    title: "Ash Wednesday",
    question: "Why do Catholics receive ashes?",
    alsoKnownAs: ["Ashes", "Day of Ashes"],
    category: "church-year",
    keywords: ["Ash Wednesday", "ashes", "why ashes on forehead", "remember that you are dust", "repent and believe in the Gospel", "beginning of Lent", "is Ash Wednesday a holy day of obligation", "palms burned", "fasting Ash Wednesday"],
    summary:
      "Ash Wednesday is the first day of Lent. Catholics receive ashes on their foreheads as a sign of repentance and a reminder that we are mortal and need God's mercy. The minister says, “Remember that you are dust, and to dust you shall return,” or “Repent and believe in the Gospel.” It is a day of fasting and abstinence, but not a holy day of obligation.",
    explanation: [
      "The beginning of Lent: on Ash Wednesday, a day of fasting throughout the Church, ashes are distributed (Universal Norms on the Liturgical Year 29).",
      "What the ashes mean: they come from an ancient rite of public penance and stand for our frailty and mortality, and our need to be redeemed by God's mercy (Directory on Popular Piety 125). In the Old Testament, wearing ashes was a sign of repentance and humility before God (USCCB).",
      "The words: the minister says one of two phrases: “Remember that you are dust, and to dust you shall return” (compare Genesis 3:19) or “Repent and believe in the Gospel” (compare Mark 1:15). The ashes are usually made by burning the palms of the previous year's Palm Sunday (USCCB).",
      "Inside, not only outside: the day's Gospel warns against performing religious practices to be seen (Matthew 6:1–6, 16–18); the ashes point to the inner penance to which all the baptized are called during Lent (Directory on Popular Piety 125).",
      "What is required: Ash Wednesday is not a holy day of obligation, but it is a day of fasting and abstinence for Catholics of the Latin Church within the age limits (canon 1251); see “What are the rules for fasting and abstinence?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1430–1431", url: ccc("__P4A") },
        { paragraphs: "1438", url: ccc("__P4B") },
      ],
      scripture: [
        { passage: "Genesis 3:19", url: bible("genesis/3") },
        { passage: "Joel 2:12–18", url: bible("joel/2") },
        { passage: "Matthew 6:1–6, 16–18", url: bible("matthew/6") },
        { passage: "Mark 1:15", url: bible("mark/1") },
      ],
      documents: ["directory-popular-piety", "universal-norms-liturgical-year"],
    },
    resources: ["usccb-why-ashes", "usccb-fast-abstinence", "video-cc-ash-wednesday", "video-wichita-ashes"],
    related: ["lent", "fasting-and-abstinence", "holy-days-of-obligation", "how-to-go-to-confession"],
  },
  {
    slug: "holy-week",
    title: "Holy Week",
    question: "What is Holy Week?",
    alsoKnownAs: ["Paschal Triduum", "Easter Triduum"],
    category: "church-year",
    keywords: ["Holy Week", "Palm Sunday", "Holy Thursday", "Maundy Thursday", "Good Friday", "Holy Saturday", "Easter Triduum", "Paschal Triduum", "Chrism Mass", "Mass of the Lord's Supper", "Stations of the Cross"],
    summary:
      "Holy Week is the week before Easter, when the Church remembers Jesus' entry into Jerusalem, his Last Supper, his suffering and death, and his rest in the tomb. It begins on Palm Sunday. Its last three days, the Easter Triduum, run from the evening Mass of the Lord's Supper on Holy Thursday to Easter Sunday evening and are the high point of the whole Church year.",
    explanation: [
      "Palm Sunday: Holy Week begins on Passion (Palm) Sunday, which unites the foretelling of Christ's royal triumph with the proclamation of his passion (Paschale Solemnitatis 28; Mark 11:1–10).",
      "The Chrism Mass: on Holy Thursday morning (or another day near it), the bishop with his priests blesses the holy oils and consecrates the chrism used in the sacraments (Universal Norms on the Liturgical Year 31).",
      "The Triduum: the Easter Triduum begins with the evening Mass of the Lord's Supper, reaches its high point at the Easter Vigil, and ends with Evening Prayer on Easter Sunday (Universal Norms 19).",
      "Holy Thursday: the evening Mass recalls Christ's gift of the Eucharist and of the priesthood, and his command to love one another (Paschale Solemnitatis 45; John 13:1–15).",
      "Good Friday: the Church does not celebrate Mass; the Celebration of the Lord's Passion consists of the Liturgy of the Word, the adoration of the cross, and Holy Communion (Paschale Solemnitatis 59, 64). It is a day of fasting and abstinence (Paschale Solemnitatis 60), and the fast is recommended on Holy Saturday as well (Paschale Solemnitatis 39).",
      "Devotions: processions, the Stations of the Cross, and other customs vary by place; the Church asks that they be harmonized with the liturgy, which comes first (Directory on Popular Piety 138). Holy Thursday and Good Friday are not holy days of obligation.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1168–1169", url: ccc("__P39") },
      ],
      scripture: [
        { passage: "Mark 11:1–10", url: bible("mark/11") },
        { passage: "John 13:1–15", url: bible("john/13") },
        { passage: "John 18:1–19:42", url: bible("john/18") },
        { passage: "1 Corinthians 11:23–26", url: bible("1corinthians/11") },
      ],
      documents: ["paschale-solemnitatis", "universal-norms-liturgical-year"],
    },
    resources: ["video-cc-holy-week", "video-wichita-triduum", "video-formed-holy-week", "video-cc-good-friday"],
    related: ["easter-vigil", "why-did-jesus-die", "resurrection", "what-is-the-eucharist"],
  },
  {
    slug: "easter-vigil",
    title: "The Easter Vigil",
    question: "What happens at the Easter Vigil?",
    alsoKnownAs: ["Paschal Vigil", "Holy Saturday night"],
    category: "church-year",
    keywords: ["Easter Vigil", "Holy Saturday", "Exsultet", "Easter candle", "paschal candle", "service of light", "baptisms at Easter", "OCIA Easter Vigil", "renewal of baptismal promises", "mother of all vigils"],
    summary:
      "The Easter Vigil is the Church's great celebration of the Resurrection, held after nightfall on Holy Saturday. It has four parts: the Service of Light with the Easter candle and the Easter Proclamation, a long Liturgy of the Word, the baptismal liturgy, in which adults are often baptized, confirmed, and receive their First Communion, and the Liturgy of the Eucharist. The Church calls it “the mother of all vigils.”",
    explanation: [
      "At night: the Vigil ranks as “the mother of all vigils” (Universal Norms on the Liturgical Year 21). The whole Vigil is celebrated at night: it should begin after nightfall and end before dawn on Sunday (Paschale Solemnitatis 78).",
      "Four parts: the Service of Light and the Easter Proclamation (the Exsultet); the Liturgy of the Word, recalling “the wonderful works which the Lord God wrought for his people”; the baptismal liturgy; and the Liturgy of the Eucharist (Paschale Solemnitatis 81).",
      "The readings: the Vigil provides seven Old Testament readings and two from the New Testament; where pastoral conditions require, the number may be reduced, but the reading from Exodus 14 is always kept (Paschale Solemnitatis 85).",
      "Baptism: in the Vigil the Church celebrates the sacraments of Christian initiation (Paschale Solemnitatis 77). Adults receive Baptism, Confirmation, and the Eucharist in one celebration (CCC 1233), and the whole assembly renews its baptismal promises holding lighted candles (Paschale Solemnitatis 89).",
      "Practical note: the Vigil is usually longer than a Sunday Mass. As a Mass of Easter, it satisfies the obligation to attend Mass on Easter Sunday (canon 1248 §1).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1168–1169", url: ccc("__P39") },
        { paragraphs: "1233, 1243–1244", url: ccc("__P3J") },
      ],
      scripture: [
        { passage: "Genesis 1:1–2:2", url: bible("genesis/1") },
        { passage: "Exodus 14:15–15:1", url: bible("exodus/14") },
        { passage: "Romans 6:3–11", url: bible("romans/6") },
        { passage: "Matthew 28:1–10", url: bible("matthew/28") },
      ],
      documents: ["paschale-solemnitatis", "universal-norms-liturgical-year"],
    },
    resources: ["usccb-ocia", "video-usccb-easter-vigil", "video-springfield-easter-vigil", "vid-dominicans-easter-vigil-guide"],
    related: ["holy-week", "how-to-become-catholic", "after-becoming-catholic", "resurrection"],
  },
  // DL9: four foundational celebrations identified as gaps in DL8. Concise, from the Universal Norms on the Liturgical
  // Year and the Catechism (wording checked on catholicculture.org and vatican.va, 2026-11-30); no new resources.
  {
    slug: "christmas",
    title: "Christmas",
    question: "What do Catholics celebrate at Christmas?",
    alsoKnownAs: ["The Nativity of the Lord", "Christmas Time", "Christmas season"],
    category: "church-year",
    keywords: ["Christmas", "Nativity", "birth of Jesus", "Christmas Time", "Christmas season", "twelve days of Christmas", "octave of Christmas", "Midnight Mass", "Christmas Masses", "when does Christmas end", "Holy Family"],
    summary:
      "At Christmas the Church celebrates the birth of Jesus, the eternal Son of God made man. For the Church, Christmas is not only one day but a season: Christmas Time runs from Christmas Eve to the Baptism of the Lord, with an octave of eight days and celebrations of the Holy Family, Mary the Mother of God and the Epiphany.",
    explanation: [
      "Why it matters: after Easter, the Church holds nothing more sacred than the memorial of Christ's birth and his first manifestations (Universal Norms on the Liturgical Year 32). God became man so that we might share his life (CCC 526).",
      "Born in poverty: “Jesus was born in a humble stable, into a poor family,” and simple shepherds were the first witnesses (CCC 525; Luke 2:1–20).",
      "The season: Christmas Time runs from Evening Prayer on Christmas Eve to the Sunday after the Epiphany, the Baptism of the Lord (Universal Norms 33, 38). Its first eight days form the octave, which ends on January 1, the Solemnity of Mary, the Mother of God (Universal Norms 35).",
      "At Mass: Christmas has its own Vigil Mass and, by ancient Roman tradition, Masses at night, at dawn and during the day, each with its own readings (Universal Norms 34). Christmas is a holy day of obligation.",
      "Not only the civil holiday: when shops and schools move on, the Church keeps celebrating, so it is good to keep the crib and the season's joy until the Baptism of the Lord.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "525–526", url: ccc("__P1L") },
        { paragraphs: "456–460", url: ccc("__P1J") },
      ],
      scripture: [
        { passage: "Luke 2:1–20", url: bible("luke/2") },
        { passage: "John 1:1–18", url: bible("john/1") },
        { passage: "Isaiah 9:1–6", url: bible("isaiah/9") },
      ],
      documents: ["universal-norms-liturgical-year", "directory-popular-piety"],
    },
    resources: ["video-barron-christmas-god-became-a-baby", "video-ascension-real-meaning-christmas"],
    related: ["incarnation", "advent", "epiphany", "mother-of-god", "holy-days-of-obligation"],
  },
  {
    slug: "epiphany",
    title: "The Epiphany",
    question: "What is the Epiphany?",
    alsoKnownAs: ["Epiphany of the Lord", "Three Kings Day", "Little Christmas"],
    category: "church-year",
    keywords: ["Epiphany", "Three Kings", "Magi", "wise men", "Three Kings Day", "star of Bethlehem", "gold frankincense and myrrh", "Epiphany blessing", "chalking the door", "January 6"],
    summary:
      "The Epiphany celebrates Christ revealed to the nations, represented by the Magi who came from the East to worship him. It is one of the great celebrations of Christmas Time. In the United States it is kept on the Sunday between January 2 and 8.",
    explanation: [
      "Its meaning: “The Epiphany is the manifestation of Jesus as Messiah of Israel, Son of God and Saviour of the world” (CCC 528). In the Magi, the nations come to worship the Savior (Matthew 2:1–12; Isaiah 60:1–6).",
      "When: the Epiphany is celebrated on January 6, or, where it is not a holy day of obligation, on the Sunday between January 2 and 8 (Universal Norms on the Liturgical Year 7, 37). In the United States it is kept on that Sunday.",
      "Three revelations: the Church's tradition links the Epiphany with the Magi, Jesus' baptism in the Jordan and the wedding at Cana, each a showing of who Jesus is (CCC 528). The Baptism of the Lord follows soon after and ends Christmas Time.",
      "Customs: many families bless their homes at the Epiphany, and in many cultures this is a day of gifts and celebration. These are customs, not obligations.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "528, 535–537", url: ccc("__P1L") },
      ],
      scripture: [
        { passage: "Matthew 2:1–12", url: bible("matthew/2") },
        { passage: "Isaiah 60:1–6", url: bible("isaiah/60") },
        { passage: "Ephesians 3:2–6", url: bible("ephesians/3") },
      ],
      documents: ["universal-norms-liturgical-year"],
    },
    resources: ["video-barron-epiphany-attentive"],
    related: ["christmas", "incarnation", "baptism", "liturgical-year"],
  },
  {
    slug: "ascension",
    core: 4,
    title: "The Ascension",
    question: "What is the Ascension of the Lord?",
    alsoKnownAs: ["Ascension of the Lord", "Ascension Thursday", "Ascension Day"],
    category: "church-year",
    keywords: [
      "Ascension", "Ascension Thursday", "Ascension Sunday", "Jesus ascended into heaven", "forty days after Easter", "right hand of the Father", "is Ascension a holy day of obligation",
      "where did Jesus go", "seated at the right hand", "Psalm 110", "Melchizedek", "Christ intercedes for us", "Christ the King", "second coming", "will Jesus come again",
    ],
    summary:
      "The Ascension celebrates Jesus, risen from the dead, returning to the Father, where he is seated at his right hand and intercedes for us. It is kept forty days after Easter, on a Thursday, or on the following Sunday where the bishops have moved it. In most dioceses of the United States it is celebrated on the Seventh Sunday of Easter.",
    explanation: [
      "Its meaning: after appearing to his disciples for forty days, the risen Jesus “was taken up into heaven, and sat down at the right hand of God” (Mark 16:19, quoted in CCC 659; Acts 1:6–11). His humanity enters the glory of God, and he goes before us (CCC 661–664).",
      "Not an absence: Christ remains with his Church and sends the Holy Spirit (John 16:7). He “entered … into heaven itself, now to appear in the presence of God on our behalf” (Hebrews 9:24; CCC 662).",
      "When: “On the fortieth day after Easter the Ascension is celebrated,” except where it has been moved to the Seventh Sunday of Easter (Universal Norms on the Liturgical Year 25, 7). In the United States it is kept on Thursday in the provinces of Boston, Hartford, New York, Omaha and Philadelphia, and on Sunday everywhere else; ask your parish.",
      "Preparing for Pentecost: the days after the Ascension until the Saturday before Pentecost prepare for the coming of the Holy Spirit (Universal Norms 26), which is the origin of the Pentecost novena.",
      "What happened: Luke tells the story twice. At the end of his Gospel, Jesus leads the disciples out toward Bethany, blesses them, parts from them and is taken up to heaven, and they return to Jerusalem full of joy (Luke 24:50–53). At the start of Acts, after appearing to them over forty days, he is lifted up and a cloud takes him from their sight, and two men in white tell them that he will come back in the same way (Acts 1:3, 9–11). The New American Bible's notes observe that the Gospel seems to place the Ascension on Easter evening while Acts speaks of forty days, a sacred number, and suggest that Luke presents across time what is one mystery: resurrection, glorification, ascension and the sending of the Spirit. Other New Testament writers speak of Christ's exaltation without describing a scene (Ephesians 1:20–23; Hebrews 9:24).",
      "Up and the right hand: the Ascension is not a journey through space to a place above the clouds. In Scripture a cloud often signals God's presence (Exodus 40:34; Luke 9:34–35), and “heaven” names God's own life and glory. St. Augustine warned against imagining the Father with a human shape: the right hand “indicates not a posture of the members, but a judicial power,” and he thought it over-curious to ask where and in what manner the Lord's body is in heaven (On Faith and the Creed 6.13, 7.14). St. Thomas Aquinas explained the right hand as the Father's bliss, in which the Son abides, and his kingly power, which the Son shares (Summa Theologiae III, q. 58, a. 1). The Catechism, quoting St. John Damascene, speaks of the glory and honor of the divinity (CCC 663).",
      "Psalm 110 in its setting: the New Testament quotes this psalm more than once. Read first in its own context, it is a royal psalm: a court singer reports God's word to the king of Israel, “my lord,” inviting him to sit at God's right hand until his enemies are under his feet, and declaring him a priest forever in the manner of Melchizedek (Psalm 110:1, 4). The New American Bible's notes explain the footstool image from the ancient custom of victorious kings. Jesus read the psalm as David speaking of someone greater than himself (Mark 12:35–37), and at Pentecost Peter proclaimed that Jesus, not David, had gone up and been exalted to the right hand of God (Acts 2:32–36).",
      "Daniel 7 in its setting: in Daniel's vision, beasts stand for the empires that crushed God's people. Then one like a son of man comes with the clouds of heaven to the Ancient of Days and receives a kingdom that will never be destroyed, a kingdom that is also given to the holy people of the Most High (Daniel 7:13–14, 18, 27). In the vision the figure comes to God, not down to earth. Jesus took up this image at his trial (Mark 14:62), and Christians read the Ascension as his entry into that everlasting reign, which he shares with his people.",
      "Our humanity with God: the Son who came from the Father returns to him, and he does not leave behind the human nature he took on. A man, risen in his real body, is now with the Father. The Catechism teaches that the Ascension marks the definitive entrance of Jesus' humanity into God's heavenly domain, from which he will come again (CCC 665), and that Christ, the head of the Church, goes ahead of us into the Father's kingdom so that we, the members of his Body, may live in the hope of being with him for ever (CCC 666). Pope St. Leo the Great told his people that what had been visible of the Redeemer “was changed into a sacramental presence” (Sermon 74.2): Christ is not farther away but present in a new way, in the sacraments and in his Church.",
      "Priest and intercessor: Psalm 110 calls the king a priest forever, and the Letter to the Hebrews applies this to Christ. He entered not a sanctuary made by human hands but heaven itself, to appear before God on our behalf (Hebrews 9:24), and because he lives forever he is always able to save those who come to God through him, since he lives to make intercession for them (Hebrews 7:24–25). The Catechism says that he “intercedes constantly for us” (CCC 667). St. Thomas Aquinas names three ways the Ascension serves our salvation: Christ prepares the way for us, intercedes for us, and sends gifts from on high (Summa Theologiae III, q. 57, a. 6).",
      "King, and present in his Church: God raised Christ and seated him at his right hand, far above every power, and gave him as head over all things to the Church, which is his body (Ephesians 1:20–23). Ephesians also quotes a psalm about God's victorious ascent: where Psalm 68 speaks of God receiving tribute (Psalm 68:19), Ephesians speaks of the ascended Christ giving gifts to his people (Ephesians 4:8–10). The Catechism teaches that Christ already reigns through the Church and that “Christ dwells on earth in his Church” (CCC 668–669). The Ascension did not end his presence; it changed its form.",
      "The Spirit and Pentecost: Jesus told his disciples that it was better for them that he go, because otherwise the Advocate would not come (John 16:7). At Pentecost Peter proclaimed that Jesus, exalted at the right hand of God, had received the promised Holy Spirit from the Father and poured him out (Acts 2:33). Leo the Great spoke of a faith “increased by the Lord's Ascension and established by the gift of the Holy Ghost” (Sermon 74.3). See “What is Pentecost?”",
      "He will come again: the messengers at the Ascension promised that Jesus would return as he had gone (Acts 1:11). Hebrews says that Christ, offered once to take away sins, will appear a second time, not to deal with sin but to bring salvation to those who eagerly await him (Hebrews 9:28), and Jesus promised to prepare a place for his disciples and come back to take them to himself (John 14:2–3). The Church professes in the Creed that he will come again in glory to judge the living and the dead. See “What is heaven?”",
      "Living the Ascension: the messengers asked the disciples why they stood looking up at the sky (Acts 1:11); they went back to Jerusalem to pray together and to wait for the Spirit who would make them witnesses (Acts 1:8, 12–14). The Ascension turns Christians toward heaven without turning them away from the world. At every Mass the priest invites the people to lift up their hearts, and Christians pray to the Father through Christ, who intercedes for them, confident that where he has gone, they hope to follow.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "659–664", url: ccc("__P1T") },
        { paragraphs: "665–667", url: ccc("__P1U") },
        { paragraphs: "668–670", url: ccc("__P1V") },
        { paragraphs: "731–732", url: ccc("__P24") },
      ],
      scripture: [
        {
          passage: "Acts 1:1–11",
          url: bible("acts/1"),
          note: "Luke's second account: forty days of appearances and teaching, the promise of the Spirit, and Jesus lifted up and hidden by a cloud. The New American Bible's notes say the passage stresses that his return in glory is as certain as his Ascension, and that the forty days express the sacredness of this time.",
        },
        {
          passage: "Luke 24:46–53",
          url: bible("luke/24"),
          note: "The Gospel ends with Jesus blessing his disciples, being taken up, and the disciples praising God in the Temple. The New American Bible's notes observe that Luke here closely links the Ascension with Easter, and that his Gospel ends, as it began, in the Temple.",
        },
        {
          passage: "Ephesians 1:17–23",
          url: bible("ephesians/1"),
          note: "Paul prays that believers may know the power God worked in raising Christ and seating him at his right hand, far above every power, and making him head over all things for the Church, which is his body. The Ascension is about Christ's reign and his bond with the Church.",
        },
        {
          passage: "Psalm 110:1–4",
          url: bible("psalms/110"),
          note: "A royal psalm in which the court singer addresses the king as “my lord,” and God invites the king to sit at his right hand and declares him a priest forever like Melchizedek. The New American Bible's notes add that Jesus read it as David's words about the Messiah, someone greater than David.",
        },
        {
          passage: "Daniel 7:13–14",
          url: bible("daniel/7"),
          note: "One like a son of man comes with the clouds of heaven to the Ancient of Days and receives an everlasting kingdom. In the vision he goes to God, not down to earth, and the kingdom is shared with God's holy people (Daniel 7:18, 27).",
        },
        {
          passage: "Hebrews 9:24–28",
          url: bible("hebrews/9"),
          note: "Christ entered heaven itself, not a sanctuary made by hands, to appear before God for us. Offered once for sins, he will appear a second time to bring salvation to those who wait for him. The Ascension and the Second Coming belong together.",
        },
        {
          passage: "Acts 2:32–36",
          url: bible("acts/2"),
          note: "Peter's Pentecost sermon links the Resurrection, the exaltation to God's right hand and the gift of the Spirit, and quotes Psalm 110: David did not go up to heaven, but Jesus, whom God made Lord and Messiah, has.",
        },
        {
          passage: "Ephesians 4:7–10",
          url: bible("ephesians/4"),
          note: "Ephesians adapts Psalm 68, where God ascends in victory and receives tribute, to speak of Christ ascending and giving gifts to his people. The New American Bible's notes add that the captives may be the hostile powers mentioned elsewhere in the letter.",
        },
        { passage: "Psalm 68:19", url: bible("psalms/68") },
        { passage: "Hebrews 7:24–25", url: bible("hebrews/7") },
        { passage: "John 16:7", url: bible("john/16") },
        { passage: "John 14:2–3", url: bible("john/14") },
        { passage: "Mark 12:35–37", url: bible("mark/12") },
      ],
      documents: ["universal-norms-liturgical-year"],
    },
    resources: ["leo-sermon-74-ascension", "augustine-faith-and-creed", "aquinas-summa-iii-q57", "aquinas-summa-iii-q58", "video-barron-why-jesus-ascended", "video-barron-ascension-matters"],
    related: ["resurrection", "pentecost", "holy-days-of-obligation", "liturgical-year", "who-is-jesus", "who-is-the-holy-spirit", "heaven"],
  },
  {
    slug: "pentecost",
    title: "Pentecost",
    question: "What is Pentecost?",
    alsoKnownAs: ["Pentecost Sunday", "Whitsunday", "Birthday of the Church"],
    category: "church-year",
    keywords: ["Pentecost", "Pentecost Sunday", "descent of the Holy Spirit", "tongues of fire", "upper room", "birthday of the Church", "fifty days", "Whitsun", "Pentecost novena", "gifts of the Holy Spirit"],
    summary:
      "Pentecost celebrates the outpouring of the Holy Spirit on Mary and the apostles, fifty days after Easter. It completes the Easter mystery and begins the Church's mission to all nations. Pentecost Sunday is the last day of Easter Time, not a separate season.",
    explanation: [
      "Its meaning: “On the day of Pentecost when the seven weeks of Easter had come to an end, Christ's Passover is fulfilled in the outpouring of the Holy Spirit” (CCC 731; Acts 2:1–11). On that day the Holy Trinity is fully revealed (CCC 732).",
      "The end of Easter Time: the fifty days of Easter end on Pentecost Sunday (Universal Norms on the Liturgical Year 23). Pentecost has a Vigil Mass and a Mass during the Day; Ordinary Time resumes the next day.",
      "Preparing: the days between the Ascension and Pentecost are a preparation for the coming of the Spirit (Universal Norms 26). Praying a novena then is a recommended practice, not an obligation, and does not change the liturgy of the day.",
      "The Spirit today: the same Spirit is given in Baptism and Confirmation, with his gifts and fruits, so that Christians can live and share the Gospel (CCC 1830–1832; Galatians 5:22–23).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "731–732", url: ccc("__P24") },
        { paragraphs: "1830–1832", url: ccc("__P67") },
      ],
      scripture: [
        { passage: "Acts 2:1–11", url: bible("acts/2") },
        { passage: "John 20:19–23", url: bible("john/20") },
        { passage: "1 Corinthians 12:3–13", url: bible("1corinthians/12") },
      ],
      documents: ["universal-norms-liturgical-year", "directory-popular-piety"],
    },
    resources: ["video-barron-pentecost-tongues-of-fire", "video-ciy-103-pentecost"],
    related: ["who-is-the-holy-spirit", "confirmation", "ascension", "liturgical-year", "gifts-of-the-holy-spirit"],
  },
  {
    slug: "holy-days-of-obligation",
    title: "Holy Days of Obligation",
    question: "What are holy days of obligation?",
    alsoKnownAs: ["Days of obligation", "Holy days"],
    category: "church-year",
    keywords: ["holy days of obligation", "holy day", "do I have to go to Mass", "Mary Mother of God January 1", "Ascension", "Assumption", "All Saints", "Immaculate Conception", "Christmas", "Saturday or Monday rule", "vigil Mass"],
    summary:
      "Holy days of obligation are feast days, besides Sundays, on which Catholics are required to attend Mass. The universal law of the Church lists ten, but each bishops' conference may adjust the list. In the United States, Latin Catholics observe Mary, Mother of God (January 1), the Ascension, the Assumption (August 15), All Saints (November 1), the Immaculate Conception (December 8), and Christmas (December 25).",
    explanation: [
      "What the obligation means: “On Sundays and other holy days of obligation, the faithful are obliged to participate in the Mass,” and to avoid work that hinders worship and rest (canon 1247). This is one of the precepts of the Church (CCC 2042–2043).",
      "The universal list: besides Sunday, canon law lists Christmas, the Epiphany, the Ascension, the Body and Blood of Christ, Mary Mother of God, the Immaculate Conception, the Assumption, St. Joseph, Sts. Peter and Paul, and All Saints. With the Holy See's approval, a bishops' conference may suppress some or move them to a Sunday (canon 1246).",
      "In the United States: the bishops' 1991 decree sets the six days named above for the Latin Church. “Whenever January 1 … or August 15 … or November 1 … falls on a Saturday or on a Monday, the precept to attend Mass is abrogated.” Ecclesiastical provinces may transfer the Ascension from Thursday to the following Sunday, so practice varies by region (USCCB, complementary norm to canon 1246). The decree applies to the Latin Church; other countries have different lists.",
      "Vigil Masses: Mass celebrated on the feast day itself, or on the evening before, satisfies the obligation (canon 1248 §1).",
      "When you cannot go: the obligation does not bind those “excused for a serious reason (for example, illness, the care of infants) or dispensed by their own pastor” (CCC 2181). On why the Church treats Mass on these days so seriously, see “Why do Catholics go to Mass every Sunday?”",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2042–2043", url: ccc("__P75") },
        { paragraphs: "2177–2181", url: ccc("__P7O") },
      ],
      scripture: [
        { passage: "Exodus 20:8–11", url: bible("exodus/20") },
        { passage: "Hebrews 10:24–25", url: bible("hebrews/10") },
      ],
      documents: ["canon-law-sunday", "usccb-holy-days"],
    },
    resources: ["video-gopher-holy-days"],
    related: ["why-go-to-mass-on-sunday", "liturgical-year", "immaculate-conception", "mother-of-god"],
  },
];
