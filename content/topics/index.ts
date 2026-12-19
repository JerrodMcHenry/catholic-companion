// All topics, one file per subject, gathered into the shared registry.

import { apologeticsTopics } from "./apologetics";
import { becomingCatholic } from "./becoming-catholic";
import { bibleTopics } from "./bible";
import { catholicLife } from "./catholic-life";
import { churchYear } from "./church-year";
import { church } from "./church";
import { creationTopics } from "./creation";
import { faithAndLife } from "./faith-and-life";
import { faithAndReason } from "./faith-and-reason";
import { foundations } from "./foundations";
import { god } from "./god";
import { historyTopics } from "./history";
import { jesus } from "./jesus";
import { maryAndSaints } from "./mary-and-saints";
import { saintProfiles } from "./saints";
import { mass } from "./mass";
import { massMoments } from "./mass-moments";
import { massOrder, massParts } from "./mass-parts";
import { morality } from "./morality";
import { prayerTopics } from "./prayer";
import { sacraments } from "./sacraments";
import { salvation } from "./salvation";
import { spiritualWarfare } from "./spiritual-warfare";

export const topics = [
  ...foundations,
  ...god,
  ...creationTopics,
  ...jesus,
  ...salvation,
  ...church,
  ...maryAndSaints,
  ...saintProfiles,
  ...bibleTopics,
  ...sacraments,
  ...mass,
  ...massParts.map((t) => ({ ...t, atMass: massMoments[t.slug] })), // Each part at a glance, for /mass (mass-moments.ts).
  ...becomingCatholic,
  ...catholicLife,
  ...prayerTopics,
  ...churchYear,
  ...morality,
  ...faithAndLife,
  ...spiritualWarfare,
  ...faithAndReason,
  ...historyTopics,
  ...apologeticsTopics,
];

export { massOrder };

// On Common Questions: the comparisons with other Christians come first, then the other religions.
export const comparisonTopics = ["catholic-and-protestant-differences", "catholic-and-orthodox-differences", "catholics-and-muslims", "do-all-religions-lead-to-god"];

// Listed first on Common Questions, in this order.
export const commonQuestions = [
  "are-catholics-christians", "why-honor-mary", "praying-to-saints", "statues-and-images", "what-is-the-pope",
  "what-is-sacred-tradition", "catholic-bible-books", "why-confess-to-a-priest", "infant-baptism", "real-presence",
  "faith-and-works", "purgatory", "problem-of-evil",
];

// "Common arguments and Catholic responses" on the Common Questions page: objections people
// often meet, each answered in an existing topic. Also indexed for search. `objection` (2026-12-15): the id of the
// objection on that topic page that answers it, so the link opens that objection itself.
export type CommonArgument = { claim: string; slug: string; objection?: string };
export const objectionHref = (a: CommonArgument) => `/topic/${a.slug}${a.objection ? `#objection-${a.objection}` : ""}`;
export const commonArguments: { group: string; items: CommonArgument[] }[] = [
  {
    group: "Scripture and authority",
    items: [
      { claim: "Catholics follow man-made traditions instead of the Bible.", slug: "what-is-sacred-tradition" },
      { claim: "Scripture alone is the authority for Christians.", slug: "sola-scriptura", objection: "scripture-equips" },
      { claim: "Catholics added books to the Bible.", slug: "catholic-bible-books", objection: "added-at-trent" },
      { claim: "The Bible is full of errors and contradictions.", slug: "inerrancy" },
      { claim: "The books of the Bible were chosen at the Council of Nicaea.", slug: "what-is-the-bible" },
      { claim: "The Jews never accepted the extra books in Catholic Bibles.", slug: "catholic-bible-books", objection: "jewish-canon" },
      { claim: "The Bible is a fallible collection of infallible books.", slug: "catholic-bible-books", objection: "fallible-collection" },
      { claim: "The Bible has been changed so much that we can't know what it said.", slug: "inerrancy", objection: "manuscripts-changed" },
      { claim: "Archaeology has disproved the Bible.", slug: "inerrancy", objection: "archaeology-disproves" },
      { claim: "God commanded genocide in the Old Testament.", slug: "inerrancy", objection: "conquest-genocide" },
      { claim: "The Bible endorses slavery.", slug: "inerrancy", objection: "bible-endorses-slavery" },
      { claim: "The God of the Old Testament is cruel; Jesus is not.", slug: "inerrancy", objection: "ot-god-different" },
      { claim: "Noah's Flood is a myth borrowed from Babylon.", slug: "inerrancy", objection: "flood-myth" },
      { claim: "Genetics has disproved Adam and Eve.", slug: "creation-and-evolution", objection: "first-couple" },
      { claim: "The Catholic Church changed the Ten Commandments.", slug: "ten-commandments" },
      { claim: "The papacy has no biblical basis, and Peter was not the first pope.", slug: "peter-the-rock" },
      { claim: "No human being can be infallible.", slug: "papal-infallibility" },
      { claim: "Peter was prominent, but he was not a pope.", slug: "peter-the-rock", objection: "prominent-not-pope" },
      { claim: "Peter's confession, not Peter, is the rock.", slug: "peter-the-rock", objection: "petros-and-petra" },
      { claim: "All the apostles received the same authority.", slug: "peter-the-rock", objection: "binding-given-to-all" },
      { claim: "Isaiah 22 does not establish papal succession.", slug: "peter-the-rock", objection: "isaiah-22-no-succession" },
      { claim: "Peter's commission was personal and not handed on.", slug: "peter-the-rock", objection: "personal-commission" },
      { claim: "Peter being in Rome doesn't prove universal jurisdiction.", slug: "peter-the-rock", objection: "rome-not-jurisdiction" },
      { claim: "The early Church saw Rome only as first among equals.", slug: "peter-the-rock", objection: "first-millennium" },
      { claim: "Ecumenical councils had authority over popes.", slug: "peter-the-rock", objection: "councils-over-popes" },
      { claim: "Papal infallibility was invented in 1870.", slug: "papal-infallibility", objection: "invented-in-1870" },
      { claim: "Pope Honorius disproves papal infallibility.", slug: "papal-infallibility", objection: "honorius" },
      { claim: "The Western Schism shows the papacy can't secure unity.", slug: "papal-infallibility", objection: "western-schism" },
      { claim: "The Galileo affair shows Rome can err.", slug: "papal-infallibility", objection: "galileo-papal" },
      { claim: "Jesus never meant to found an institutional Church.", slug: "did-jesus-found-a-church", objection: "no-institution" },
      { claim: "Church authority ended with the apostles.", slug: "did-jesus-found-a-church", objection: "authority-ended-with-apostles" },
      { claim: "Church authority is only ministerial and declarative.", slug: "did-jesus-found-a-church", objection: "declarative-authority" },
      { claim: "Having authority doesn't make the Church infallible.", slug: "did-jesus-found-a-church", objection: "authority-not-infallibility" },
      { claim: "Jesus answered Satan with Scripture alone.", slug: "sola-scriptura", objection: "it-is-written" },
      { claim: "Paul said not to go beyond what is written.", slug: "sola-scriptura", objection: "beyond-what-is-written" },
      { claim: "Revelation forbids adding anything to the Bible.", slug: "sola-scriptura", objection: "nothing-added" },
      { claim: "John's Gospel says Scripture is enough to believe.", slug: "sola-scriptura", objection: "written-that-you-may-believe" },
      { claim: "Paul's oral traditions were all written down later.", slug: "what-is-sacred-tradition", objection: "oral-later-written" },
      { claim: "Oral tradition can't be verified.", slug: "what-is-sacred-tradition", objection: "unverifiable-tradition" },
      { claim: "The Catholic argument for Church authority is circular.", slug: "what-is-the-magisterium", objection: "circularity" },
      { claim: "Fallible people still have to choose an infallible Church.", slug: "what-is-the-magisterium", objection: "fallible-choose-infallible" },
      { claim: "Catholics need an interpreter for their interpreter.", slug: "what-is-the-magisterium", objection: "interpreter-of-interpreter" },
      { claim: "Corrupt popes and bishops disprove the Church's authority.", slug: "what-is-the-magisterium", objection: "leaders-failures" },
      { claim: "The Orthodox model fits the early Church better.", slug: "what-is-the-magisterium", objection: "conciliar-model" },
      { claim: "Development of doctrine can justify any innovation.", slug: "what-is-dogma", objection: "development-justifies-anything" },
      { claim: "Doctrines defined in 1854 and 1950 are too late to be apostolic.", slug: "what-is-dogma", objection: "why-so-late" },
      { claim: "The Catholic Church has contradicted its own teaching.", slug: "what-is-dogma", objection: "church-contradicted-itself" },
    ],
  },
  {
    group: "Mary and the saints",
    items: [
      { claim: "Catholics worship Mary.", slug: "why-honor-mary", objection: "worship-mary" },
      { claim: "Catholics worship the saints, and praying to them is unbiblical.", slug: "praying-to-saints" },
      { claim: "Jesus is the only mediator, so asking saints to pray for us is wrong.", slug: "praying-directly-to-god", objection: "one-mediator-saints" },
      { claim: "Catholics worship statues and idols.", slug: "statues-and-images", objection: "second-commandment" },
      { claim: "Mary had other children.", slug: "perpetual-virginity", objection: "brothers-of-jesus" },
      { claim: "The Immaculate Conception is unbiblical.", slug: "immaculate-conception" },
      { claim: "The Assumption of Mary is not in the Bible.", slug: "assumption", objection: "not-in-the-bible" },
      { claim: "God has no mother; Mary is only the mother of Jesus' human nature.", slug: "mother-of-god", objection: "god-has-no-mother" },
      { claim: "Mary called God her Savior, so she must have been a sinner.", slug: "immaculate-conception", objection: "mary-needed-a-savior" },
      { claim: "Calling Mary Queen of Heaven revives the idolatry Jeremiah condemned.", slug: "why-honor-mary", objection: "queen-of-heaven-jeremiah" },
      { claim: "Marian devotion grew out of pagan goddess cults.", slug: "why-honor-mary", objection: "pagan-goddess" },
      { claim: "The saints cannot hear our prayers.", slug: "praying-to-saints", objection: "saints-cannot-hear" },
      { claim: "Praying to saints is forbidden contact with the dead.", slug: "praying-directly-to-god", objection: "contacting-the-dead" },
      { claim: "The early Church did not ask the saints for prayer.", slug: "praying-to-saints", objection: "invocation-came-later" },
      { claim: "Venerating relics is superstition.", slug: "statues-and-images", objection: "relics-superstition" },
    ],
  },
  {
    group: "Salvation and forgiveness",
    items: [
      { claim: "Catholics aren't Christians.", slug: "are-catholics-christians" },
      { claim: "Catholics try to earn salvation by works; we are saved by faith alone.", slug: "faith-and-works", objection: "faith-alone" },
      { claim: "Once saved, always saved.", slug: "how-are-we-saved" },
      { claim: "James means works only show that faith is real.", slug: "faith-and-works", objection: "james-vindication" },
      { claim: "True believers can never lose their salvation.", slug: "faith-and-works", objection: "eternal-security" },
      { claim: "Justification is a legal declaration, not an inner renewal.", slug: "faith-and-works", objection: "legal-declaration" },
      { claim: "Catholic teaching on grace is semi-Pelagian.", slug: "what-is-grace", objection: "semi-pelagian" },
      { claim: "God's grace is irresistible, so election does not depend on our response.", slug: "what-is-grace", objection: "drawn-by-the-father" },
      { claim: "Only God can forgive sins, not priests.", slug: "why-confess-to-a-priest", objection: "only-god-forgives" },
      { claim: "Confession to a priest was invented in the Middle Ages.", slug: "why-confess-to-a-priest", objection: "invented-in-1215" },
      { claim: "Christ is the one mediator, so Christians should not confess to a priest.", slug: "why-confess-to-a-priest", objection: "one-mediator" },
      { claim: "James tells Christians to confess to one another, not to a priest.", slug: "why-confess-to-a-priest", objection: "confess-to-one-another" },
      { claim: "Doing penance adds human works to Christ's finished work.", slug: "why-confess-to-a-priest", objection: "adds-works" },
      { claim: "Purgatory is unbiblical.", slug: "purgatory", objection: "not-in-scripture" },
      { claim: "Indulgences let Catholics buy forgiveness.", slug: "purgatory", objection: "buying-forgiveness" },
      { claim: "A treasury of merit means Christ's work needs topping up.", slug: "purgatory", objection: "indulgences-diminish-christ" },
      { claim: "Purgatory is a medieval invention.", slug: "purgatory", objection: "purgatory-medieval" },
      { claim: "Purgatory denies that Christ's sacrifice is enough.", slug: "purgatory", objection: "denies-christs-sacrifice" },
      { claim: "God makes believers perfect at death, so there is no purgatory.", slug: "purgatory", objection: "perfected-at-death" },
      { claim: "The Catholic Church teaches that all non-Catholics go to hell.", slug: "salvation-of-non-christians" },
    ],
  },
  {
    group: "The Mass, sacraments, and practices",
    items: [
      { claim: "The Eucharist is only a symbol.", slug: "real-presence", objection: "figurative-speech" },
      { claim: "The first Christians did not believe the Eucharist was Christ's body and blood.", slug: "fathers-on-the-eucharist" },
      { claim: "Jesus said the flesh profits nothing, so the Eucharist is spiritual eating.", slug: "real-presence", objection: "flesh-profits-nothing" },
      { claim: "John 6 is about believing, not the Lord's Supper.", slug: "real-presence", objection: "before-the-supper" },
      { claim: "Christ's risen body cannot be on many altars at once.", slug: "real-presence", objection: "body-in-heaven" },
      { claim: "Transubstantiation depends on Aristotle's philosophy.", slug: "real-presence", objection: "medieval-philosophy" },
      { claim: "Augustine taught that the Eucharist is only a figure.", slug: "real-presence", objection: "augustine-figurative" },
      { claim: "The Mass sacrifices Jesus again and again.", slug: "mass-as-sacrifice", objection: "christ-dies-again" },
      { claim: "Jesus is our only priest, so Christians need no other priests.", slug: "mass-as-sacrifice", objection: "one-high-priest" },
      { claim: "Sacraments are rituals that work by themselves, which amounts to salvation by works.", slug: "what-is-a-sacrament" },
      { claim: "Infant Baptism is unbiblical.", slug: "infant-baptism", objection: "believe-first" },
      { claim: "Baptism is only a symbol, and only immersion counts.", slug: "baptism" },
      { claim: "Baptism is an outward sign; it does not save.", slug: "baptism", objection: "only-a-symbol" },
      { claim: "Requiring Baptism for salvation adds a work to faith.", slug: "baptism", objection: "baptism-is-a-work" },
      { claim: "The thief on the cross was saved without Baptism.", slug: "baptism", objection: "thief-without-baptism" },
      { claim: "Born of water in John 3:5 means natural birth, not Baptism.", slug: "baptism", objection: "water-means-birth" },
      { claim: "Babies cannot believe, so Baptism means nothing for them.", slug: "infant-baptism", objection: "symbol-of-faith" },
      { claim: "Repeated prayers like the Rosary go against Jesus' teaching.", slug: "the-rosary" },
      { claim: "Jesus forbade calling priests ‘Father.’", slug: "apostolic-succession", objection: "call-no-man-father" },
      { claim: "The Catholic Church has too many rules.", slug: "after-becoming-catholic" },
    ],
  },
  {
    group: "Church history and credibility",
    items: [
      { claim: "The Catholic Church departed from original Christianity.", slug: "early-church" },
      { claim: "Constantine founded the Catholic Church, and it adopted pagan practices.", slug: "early-church" },
      { claim: "The Council of Nicaea invented the divinity of Jesus.", slug: "council-of-nicaea" },
      { claim: "The Church has changed its doctrines over time.", slug: "what-is-dogma" },
      { claim: "How can I trust a Church whose leaders covered up abuse?", slug: "abuse-crisis" },
      { claim: "A personal relationship with Jesus makes the Church unnecessary.", slug: "what-is-the-church" },
      { claim: "Why believe the Catholic Church is the Church Jesus founded?", slug: "did-jesus-found-a-church" },
      { claim: "Why become Catholic rather than Eastern Orthodox?", slug: "catholic-and-orthodox-differences" },
    ],
  },
  {
    group: "Questions about God and Christianity",
    items: [
      { claim: "There is no evidence that God exists.", slug: "does-god-exist" },
      { claim: "Jesus never claimed to be God.", slug: "divinity-of-jesus", objection: "never-said-i-am-god" },
      { claim: "The Trinity is a man-made doctrine.", slug: "trinity-in-scripture" },
      { claim: "The Gospels contradict each other and were written too late to be trusted.", slug: "understanding-the-four-gospels", objection: "gospels-contradict" },
      { claim: "Science contradicts Christianity.", slug: "faith-and-science" },
      { claim: "A loving God would not allow suffering.", slug: "problem-of-evil", objection: "logical-problem" },
      { claim: "All religions lead to God.", slug: "do-all-religions-lead-to-god" },
      { claim: "Catholic moral teaching is out of step with modern society.", slug: "how-catholics-decide-right-and-wrong", objection: "arbitrary-rules" },
      { claim: "The Qur'an says Jesus was not crucified.", slug: "was-jesus-crucified", objection: "only-made-to-appear" },
      { claim: "God has no son; the Trinity compromises God's oneness.", slug: "divinity-of-jesus", objection: "god-has-no-son" },
      { claim: "Isaiah 53 is about Israel, not Jesus.", slug: "why-did-jesus-die", objection: "isaiah-53-is-israel" },
      { claim: "John 1:1 should say the Word was a god.", slug: "trinity-in-scripture", objection: "john-1-1-a-god" },
      { claim: "The Father, Son and Holy Ghost are three separate beings.", slug: "trinity-in-scripture", objection: "three-separate-beings" },
    ],
  },
  {
    group: "Life, sexuality and moral questions",
    items: [
      { claim: "An embryo is not yet a person, and abortion is a woman's choice.", slug: "abortion" },
      { claim: "Euthanasia is a compassionate choice that respects autonomy.", slug: "human-life-dignity" },
      { claim: "Contraception is no different from natural family planning.", slug: "sexuality", objection: "totality-of-marriage" },
    ],
  },
];
