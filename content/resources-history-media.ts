// NE4D–NE4E: videos, articles and courses from the presenters the owner named (Bishop Barron, Fr. Mike Schmitz,
// Aquinas 101, Brant Pitre, Scott Hahn, Trent Horn, Jimmy Akin, Joe Heschmeyer) and Steve Weidenkopf, found on
// 2026-12-14, leaving out every recording in docs/evidence/held-recordings.json. Title, channel or author and year
// were confirmed from the publisher (YouTube oEmbed or the watch page; the catholic.com page). "verified" is a link
// check, not a content review; videos are "supplementary" until someone watches them.
import type { Resource } from "./types";

export const historyMedia: Resource[] = [
  {"id": "crs-epic-journey-through-church-history", "type": "course", "title": "Epic: A Journey Through Church History", "source": "Dr. Steve Weidenkopf, Ascension", "access": "purchase", "url": "https://ascensionpress.com/collections/epic-a-journey-through-church-history", "verified": "2026-12-14"},
  {"id": "vid-the-earliest-moments-of-the-church", "type": "video", "title": "The Earliest Moments of the Church - Bishop Barron's Sunday Sermon", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2024, "url": "https://www.youtube.com/watch?v=GfuPBlTqYiQ", "verified": "2026-12-14"},
  {"id": "vid-kosher-foods-and-the-council-of-jerusalem", "type": "video", "title": "Kosher Foods and the Council of Jerusalem (Acts 15) / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2019, "url": "https://www.youtube.com/watch?v=s-FuWveRWO4", "verified": "2026-12-14"},
  {"id": "vid-when-is-the-church-s-birthday", "type": "video", "title": "When is the Church’s Birthday", "source": "Catholic Answers, YouTube", "review": "supplementary", "presenter": "Steve Weidenkopf", "year": 2026, "url": "https://www.youtube.com/watch?v=iQQPx3-W_wQ", "verified": "2026-12-14"},
  {"id": "art-what-happened-on-pentecost", "type": "article", "title": "What Happened on Pentecost?", "source": "Jimmy Akin, Catholic Answers Magazine", "year": 2026, "url": "https://www.catholic.com/magazine/online-edition/what-happened-on-pentecost", "verified": "2026-12-14"},
  {"id": "art-what-acts-leaves-out", "type": "article", "title": "What Acts Leaves Out", "source": "Jimmy Akin, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/what-acts-leaves-out", "verified": "2026-12-14"},
  {"id": "crs-epic-the-early-church", "type": "course", "title": "Epic: The Early Church (10 sessions)", "source": "Dr. Steve Weidenkopf, Ascension", "access": "purchase", "url": "https://ascensionpress.com/pages/program/epic-the-early-church", "verified": "2026-12-14"},
  {"id": "vid-more-church-fathers-you-should-know-part", "type": "video", "title": "More Church Fathers You Should Know (Part 2 of 3)", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2020, "url": "https://www.youtube.com/watch?v=I_tRPF-8qhY", "verified": "2026-12-14"},
  {"id": "vid-the-genius-of-st-irenaeus", "type": "video", "title": "The Genius of St. Irenaeus", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2021, "url": "https://www.youtube.com/watch?v=db_30gftdOo", "verified": "2026-12-14"},
  {"id": "vid-the-great-army-of-the-martyrs", "type": "video", "title": "The Great Army of the Martyrs - Bishop Barron's Sunday Sermon", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2022, "url": "https://www.youtube.com/watch?v=OX2Bc2A4lVs", "verified": "2026-12-14"},
  {"id": "vid-very-first-fathers", "type": "video", "title": "Very First Fathers", "source": "Jimmy Akin, YouTube", "review": "supplementary", "presenter": "Jimmy Akin", "year": 2024, "url": "https://www.youtube.com/watch?v=Ie7Xz--CBLA", "verified": "2026-12-14"},
  {"id": "vid-chrysostom-jerome-augustine-and-gregory-the-great", "type": "video", "title": "Chrysostom, Jerome, Augustine, and Gregory the Great (Part 3 of 3)", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2020, "url": "https://www.youtube.com/watch?v=61X8HsrIUw8", "verified": "2026-12-14"},
  {"id": "vid-arianism-then-and-now", "type": "video", "title": "Arianism, Then and Now", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2020, "url": "https://www.youtube.com/watch?v=oH6_ZPiay9g", "verified": "2026-12-14"},
  {"id": "vid-the-evangelical-power-of-the-nicene-creed", "type": "video", "title": "The Evangelical Power of the Nicene Creed", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2025, "url": "https://www.youtube.com/watch?v=ASMsyJSG2U4", "verified": "2026-12-14"},
  {"id": "art-the-lost-sermons-of-a-church-father", "type": "article", "title": "The Lost Sermons of a Church Father", "source": "Jimmy Akin, Catholic Answers Magazine", "year": 2026, "url": "https://www.catholic.com/magazine/online-edition/the-lost-sermons-of-a-church-father", "verified": "2026-12-14"},
  {"id": "art-pelagianism-old-heresy-still-attractive", "type": "article", "title": "Pelagianism: Old Heresy, Still Attractive", "source": "Joe Heschmeyer, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/pelagianism-old-heresy-still-attractive", "verified": "2026-12-14"},
  {"id": "art-did-the-church-destroy-civilization", "type": "article", "title": "Did the Church Destroy Civilization?", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2018, "url": "https://www.catholic.com/magazine/online-edition/did-the-church-destroy-civilization", "verified": "2026-12-14"},
  {"id": "vid-the-cave-dwelling-kid-who-changed-the", "type": "video", "title": "The Cave-Dwelling Kid Who Changed the World", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2017, "url": "https://www.youtube.com/watch?v=CTuNsMTM_vw", "verified": "2026-12-14"},
  {"id": "vid-catholicism-the-pivotal-players-monte-cassino", "type": "video", "title": "CATHOLICISM: The Pivotal Players - Monte Cassino", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2014, "url": "https://www.youtube.com/watch?v=K0gY5zqsrko", "verified": "2026-12-14"},
  {"id": "art-boniface-and-the-christmas-tree", "type": "article", "title": "Boniface and the Christmas Tree", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/st-boniface-and-the-christmas-tree", "verified": "2026-12-14"},
  {"id": "art-the-saintly-queen-who-changed-history", "type": "article", "title": "The Saintly Queen Who Changed History", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2020, "url": "https://www.catholic.com/magazine/online-edition/the-saintly-queen-who-changed-history", "verified": "2026-12-14"},
  {"id": "art-when-the-pope-looked-like-a-king", "type": "article", "title": "When the Pope Looked Like a King", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2022, "url": "https://www.catholic.com/magazine/online-edition/when-the-pope-looked-like-a-king", "verified": "2026-12-14"},
  {"id": "art-the-last-papal-martyr", "type": "article", "title": "The Last Papal Martyr", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2018, "url": "https://www.catholic.com/magazine/online-edition/the-last-papal-martyr", "verified": "2026-12-14"},
  {"id": "vid-how-propaganda-poisoned-the-crusades", "type": "video", "title": "How Propaganda Poisoned the Crusades", "source": "Catholic Answers Live, YouTube", "review": "supplementary", "presenter": "Christopher Check", "year": 2023, "url": "https://www.youtube.com/watch?v=sKyJeLeun1Q", "verified": "2026-12-14"},
  {"id": "art-the-council-of-clermont-beginning-of-the", "type": "article", "title": "The Council of Clermont: Beginning of the Crusades", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2019, "url": "https://www.catholic.com/magazine/online-edition/the-council-of-clermont-beginning-of-the-crusades", "verified": "2026-12-14"},
  {"id": "art-the-saint-who-reformed-priestly-purity", "type": "article", "title": "The Saint Who Reformed Priestly Purity", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2018, "url": "https://www.catholic.com/magazine/online-edition/the-saint-who-reformed-priestly-purity", "verified": "2026-12-14"},
  {"id": "art-the-game-of-thrones-history-of-the", "type": "article", "title": "The \"Game of Thrones\" History of the Papacy", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2022, "url": "https://www.catholic.com/magazine/online-edition/the-game-of-thrones-history-of-the-papacy", "verified": "2026-12-14"},
  {"id": "vid-the-tomb-of-st-francis-pivotal-players", "type": "video", "title": "The Tomb of St. Francis (Pivotal Players)", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2015, "url": "https://www.youtube.com/watch?v=7TdH9-lkKqI", "verified": "2026-12-14"},
  {"id": "vid-the-franciscan-intellectual-tradition", "type": "video", "title": "The Franciscan Intellectual Tradition", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2023, "url": "https://www.youtube.com/watch?v=BwceA_qDyBw", "verified": "2026-12-14"},
  {"id": "vid-journeying-with-thomas-aquinas", "type": "video", "title": "Journeying with Thomas Aquinas", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2024, "url": "https://www.youtube.com/watch?v=lHmd81n6ZpM", "verified": "2026-12-14"},
  {"id": "vid-catholicism-the-pivotal-players-avignon", "type": "video", "title": "CATHOLICISM: The Pivotal Players - Avignon", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2014, "url": "https://www.youtube.com/watch?v=BcJhlIflCTI", "verified": "2026-12-14"},
  {"id": "art-how-st-catherine-ended-the-avignon-papacy", "type": "article", "title": "How St. Catherine Ended the Avignon Papacy", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2026, "url": "https://www.catholic.com/magazine/online-edition/how-st-catherine-brought-the-pope-back-to-rome", "verified": "2026-12-14"},
  {"id": "art-lessons-from-the-black-death", "type": "article", "title": "Lessons From the Black Death", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2020, "url": "https://www.catholic.com/magazine/online-edition/lessons-from-the-black-death", "verified": "2026-12-14"},
  {"id": "vid-michelangelo-and-the-way-of-beauty-pivotal", "type": "video", "title": "Michelangelo and the Way of Beauty  (Pivotal Players)", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2015, "url": "https://www.youtube.com/watch?v=dYqOf7zJHnk", "verified": "2026-12-14"},
  {"id": "vid-how-michelangelo-s-david-points-to-christ", "type": "video", "title": "How Michelangelo's \"David\" Points to Christ (Pivotal Players)", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2015, "url": "https://www.youtube.com/watch?v=36wZixzLln8", "verified": "2026-12-14"},
  {"id": "art-the-fall-of-constantinople", "type": "article", "title": "The Fall of Constantinople", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2020, "url": "https://www.catholic.com/magazine/online-edition/the-fall-of-constantinople", "verified": "2026-12-14"},
  {"id": "art-columbus-separating-myth-from-fact", "type": "article", "title": "Columbus: Separating Myth from Fact", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2021, "url": "https://www.catholic.com/magazine/online-edition/columbus-the-real-story", "verified": "2026-12-14"},
  {"id": "art-the-protestants-who-came-before-the-protestants", "type": "article", "title": "The Protestants Who Came Before the Protestants", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2022, "url": "https://www.catholic.com/magazine/online-edition/the-protestants-who-came-before-the-protestants", "verified": "2026-12-14"},
  {"id": "art-excommunicating-the-queen", "type": "article", "title": "Excommunicating the Queen", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2020, "url": "https://www.catholic.com/magazine/online-edition/excommunicating-the-queen", "verified": "2026-12-14"},
  {"id": "vid-the-dark-night-of-the-soul", "type": "video", "title": "The Dark Night of the Soul", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2021, "url": "https://www.youtube.com/watch?v=lMA43kVVldc", "verified": "2026-12-14"},
  {"id": "vid-st-teresa-of-vila-s-guide-to", "type": "video", "title": "St. Teresa of Ávila's Guide to Growth", "source": "Ascension Presents, YouTube", "review": "supplementary", "presenter": "Fr. Mark-Mary Ames, CFR", "year": 2023, "url": "https://www.youtube.com/watch?v=aJJE1VuC8K8", "verified": "2026-12-14"},
  {"id": "vid-the-galileo-affair-with-chris-check", "type": "video", "title": "The Galileo Affair (with Chris Check)", "source": "The Counsel of Trent, YouTube", "review": "supplementary", "presenter": "Trent Horn", "year": 2023, "url": "https://www.youtube.com/watch?v=cjLUoIhEoLQ", "verified": "2026-12-14"},
  {"id": "art-the-history-of-the-council-of-trent", "type": "article", "title": "The History of the Council of Trent", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2019, "url": "https://www.catholic.com/magazine/online-edition/the-history-of-the-council-of-trent", "verified": "2026-12-14"},
  {"id": "art-the-sacred-ground-of-the-north-american", "type": "article", "title": "The Sacred Ground of the North American Martyrs", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2019, "url": "https://www.catholic.com/magazine/online-edition/the-sacred-ground-of-the-north-american-martyrs", "verified": "2026-12-14"},
  {"id": "art-the-catholic-great-awakening", "type": "article", "title": "The Catholic 'Great Awakening'", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2023, "url": "https://www.catholic.com/magazine/online-edition/the-catholic-great-awakening", "verified": "2026-12-14"},
  {"id": "vid-what-was-the-enlightenment", "type": "video", "title": "What Was the Enlightenment?", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2019, "url": "https://www.youtube.com/watch?v=A_aiAAzRRc4", "verified": "2026-12-14"},
  {"id": "vid-st-john-henry-newman-meeting-the-challenges", "type": "video", "title": "St. John Henry Newman: Meeting the Challenges of Modernity", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2019, "url": "https://www.youtube.com/watch?v=xSJviI29C2w", "verified": "2026-12-14"},
  {"id": "vid-bishop-barron-s-lecture-from-oxford-university", "type": "video", "title": "Bishop Barron’s Lecture from Oxford University: “Newman and the New Evangelization”", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2019, "url": "https://www.youtube.com/watch?v=cP_eL7FiIXk", "verified": "2026-12-14"},
  {"id": "vid-bishop-barron-on-st-therese-of-lisieux", "type": "video", "title": "Bishop Barron on St. Therese of Lisieux", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2009, "url": "https://www.youtube.com/watch?v=PQ2txab0Jhs", "verified": "2026-12-14"},
  {"id": "art-the-day-the-jesuits-were-suppressed", "type": "article", "title": "The Day the Jesuits Were Suppressed", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2019, "url": "https://www.catholic.com/magazine/online-edition/this-day-in-church-history-the-suppression-of-the-jesuits-july-21-1773", "verified": "2026-12-14"},
  {"id": "art-kill-the-jesuits-kill-the-church", "type": "article", "title": "Kill the Jesuits, Kill the Church", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/kill-the-jesuits-kill-the-church", "verified": "2026-12-14"},
  {"id": "vid-bishop-barron-on-vatican-ii-the-greatest", "type": "video", "title": "Bishop Barron on Vatican II, the Greatest Meeting Ever", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2012, "url": "https://www.youtube.com/watch?v=qn0stwVEVVM", "verified": "2026-12-14"},
  {"id": "vid-what-was-the-actual-purpose-of-vatican", "type": "video", "title": "What Was the Actual Purpose of Vatican II? — Bishop Barron on Vatican II", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2020, "url": "https://www.youtube.com/watch?v=1rIuHQ_fhQk", "verified": "2026-12-14"},
  {"id": "vid-was-vatican-ii-a-failure", "type": "video", "title": "Was Vatican II a Failure?", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2023, "url": "https://www.youtube.com/watch?v=VUPABjbgWtg", "verified": "2026-12-14"},
  {"id": "vid-bishop-barron-on-bishop-fulton-sheen", "type": "video", "title": "Bishop Barron on Bishop Fulton Sheen", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2026, "url": "https://www.youtube.com/watch?v=hO64rqxpxqU", "verified": "2026-12-14"},
  {"id": "art-bl-miguel-pro-anti-fascist-martyr", "type": "article", "title": "Bl. Miguel Pro: Anti-Fascist Martyr", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2017, "url": "https://www.catholic.com/magazine/online-edition/bl-miguel-pro-anti-fascist-martyr", "verified": "2026-12-14"},
  {"id": "art-fr-ignatius-maternowski-d-day-chaplain", "type": "article", "title": "Fr. Ignatius Maternowski: D-Day Chaplain", "source": "Steve Weidenkopf, Catholic Answers Magazine", "year": 2019, "url": "https://www.catholic.com/magazine/online-edition/father-ignatius-maternowski-d-day-chaplain", "verified": "2026-12-14"},
  {"id": "vid-what-can-we-expect-from-leo-xiv", "type": "video", "title": "What Can We Expect from Leo XIV’s Papacy?", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2025, "url": "https://www.youtube.com/watch?v=Cy-aaNBUfY8", "verified": "2026-12-14"},
  {"id": "vid-the-legacy-of-pope-francis", "type": "video", "title": "The Legacy of Pope Francis", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2025, "url": "https://www.youtube.com/watch?v=wWrE-u75Kq0", "verified": "2026-12-14"},
  {"id": "vid-5-enduring-lessons-from-pope-benedict-xvi", "type": "video", "title": "5 Enduring Lessons from Pope Benedict XVI", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2022, "url": "https://www.youtube.com/watch?v=ohZc_hI8gAk", "verified": "2026-12-14"},
  {"id": "vid-how-to-elect-a-pope-papal-conclave", "type": "video", "title": "How to Elect a Pope (Papal Conclave Explained)", "source": "Ascension Presents, YouTube", "review": "supplementary", "presenter": "Fr. Mike Schmitz, Jeff Cavins, Fr. Josh Johnson, Katie Prejean McGrady", "year": 2025, "url": "https://www.youtube.com/watch?v=1CxP49wtt0M", "verified": "2026-12-14"},
  {"id": "vid-bishop-barron-on-the-rise-of-the", "type": "video", "title": "Bishop Barron on the Rise of the “Nones”", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2017, "url": "https://www.youtube.com/watch?v=pG2mtELrxkg", "verified": "2026-12-14"},
  {"id": "art-what-went-down-with-the-sspx", "type": "article", "title": "What Went Down with the SSPX", "source": "Jimmy Akin, Catholic Answers Magazine", "year": 2026, "url": "https://www.catholic.com/magazine/online-edition/what-went-down-with-the-sspx", "verified": "2026-12-14"},
  {"id": "vid-how-the-cross-of-jesus-is-present", "type": "video", "title": "How the Cross of Jesus is Present at the Mass (Aquinas 101)", "source": "The Thomistic Institute, YouTube", "review": "supplementary", "presenter": "Dominican friars of the Thomistic Institute (Aquinas 101)", "year": 2024, "url": "https://www.youtube.com/watch?v=IKYlGGSQVnE", "verified": "2026-12-14"},
  {"id": "vid-the-earliest-writings-on-the-eucharist", "type": "video", "title": "The Earliest Writings on the Eucharist", "source": "Jimmy Akin, YouTube", "review": "supplementary", "presenter": "Jimmy Akin", "year": 2023, "url": "https://www.youtube.com/watch?v=3kPrqs0ubkg", "verified": "2026-12-14"},
  {"id": "vid-the-bible-on-the-eucharist-strange-sacrificial", "type": "video", "title": "The Bible on the Eucharist: Strange, Sacrificial, Serious, Sacramental, and Shocking", "source": "Shameless Popery, YouTube", "review": "supplementary", "presenter": "Joe Heschmeyer", "year": 2023, "url": "https://www.youtube.com/watch?v=SjxJ1opS1YA", "verified": "2026-12-14"},
  {"id": "art-is-the-eucharist-a-symbol-or-is", "type": "article", "title": "Is the Eucharist a Symbol, or Is It Real?", "source": "Tim Staples, Catholic Answers Magazine", "year": 2023, "url": "https://www.catholic.com/magazine/online-edition/is-the-eucharist-a-symbol-or-is-it-real", "verified": "2026-12-14"},
  {"id": "art-what-if-protestants-are-right-about-the", "type": "article", "title": "What If Protestants Are Right About the Eucharist?", "source": "Joe Heschmeyer, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/what-if-protestants-are-right-about-the-eucharist", "verified": "2026-12-14"},
  {"id": "art-why-a-sacrifice", "type": "article", "title": "Why a Sacrifice?", "source": "Tim Staples, Catholic Answers Magazine", "year": 2022, "url": "https://www.catholic.com/magazine/print-edition/why-a-sacrifice", "verified": "2026-12-14"},
  {"id": "vid-why-catholics-have-a-pope", "type": "video", "title": "Why Catholics Have a Pope", "source": "Ascension Presents, YouTube", "review": "supplementary", "year": 2019, "url": "https://www.youtube.com/watch?v=p4N0hSMCAIU", "verified": "2026-12-14"},
  {"id": "vid-day-123-the-pope", "type": "video", "title": "Day 123: The Pope — The Catechism in a Year (with Fr. Mike Schmitz)", "source": "The Catechism in a Year (with Fr. Mike Schmitz), YouTube", "review": "supplementary", "presenter": "Fr. Mike Schmitz", "year": 2023, "url": "https://www.youtube.com/watch?v=6vMPBW8SN78", "verified": "2026-12-14"},
  {"id": "vid-why-do-catholics-have-a-pope-origins", "type": "video", "title": "Why Do Catholics Have a Pope? Origins of the Papacy (Aquinas 101)", "source": "The Thomistic Institute, YouTube", "review": "supplementary", "presenter": "Dominican friars of the Thomistic Institute (Aquinas 101)", "year": 2026, "url": "https://www.youtube.com/watch?v=BOjG80AM0NQ", "verified": "2026-12-14"},
  {"id": "vid-a-dominican-priest-explains-apostolic-succession", "type": "video", "title": "A Dominican Priest Explains Apostolic Succession (Aquinas 101)", "source": "The Thomistic Institute, YouTube", "review": "supplementary", "presenter": "Dominican friars of the Thomistic Institute (Aquinas 101)", "year": 2026, "url": "https://www.youtube.com/watch?v=JOuMrzy-SoY", "verified": "2026-12-14"},
  {"id": "vid-did-the-early-church-have-popes-with", "type": "video", "title": "Did the early Church have popes? (with Suan Sonna)", "source": "The Counsel of Trent, YouTube", "review": "supplementary", "presenter": "Trent Horn", "year": 2022, "url": "https://www.youtube.com/watch?v=6ky_tZ5qLq0", "verified": "2026-12-14"},
  {"id": "vid-does-the-catholic-church-have-unbroken-apostolic", "type": "video", "title": "Does the Catholic Church Have Unbroken Apostolic Succession?", "source": "Catholic Answers Live, YouTube", "review": "supplementary", "presenter": "Jimmy Akin", "year": 2024, "url": "https://www.youtube.com/watch?v=La-EmKSKSPk", "verified": "2026-12-14"},
  {"id": "vid-mary-the-ark-of-the-new-covenant", "type": "video", "title": "Mary, the Ark of the New Covenant / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2019, "url": "https://www.youtube.com/watch?v=jmNWqLSJcJI", "verified": "2026-12-14"},
  {"id": "vid-the-assumption-of-mary-is-it-biblical", "type": "video", "title": "The Assumption of Mary: Is It Biblical? / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2021, "url": "https://www.youtube.com/watch?v=4vOPWJBjAPg", "verified": "2026-12-14"},
  {"id": "vid-answering-your-questions-about-mary-and-her", "type": "video", "title": "Answering Your Questions About Mary and Her Immaculate Conception", "source": "Ascension Presents, YouTube", "review": "supplementary", "year": 2020, "url": "https://www.youtube.com/watch?v=DeGozn62hrU", "verified": "2026-12-14"},
  {"id": "vid-why-catholics-make-such-a-big-deal", "type": "video", "title": "Why Catholics Make Such a Big Deal about Mary", "source": "Shameless Popery, YouTube", "review": "supplementary", "presenter": "Joe Heschmeyer", "year": 2024, "url": "https://www.youtube.com/watch?v=NWyzrSeClr0", "verified": "2026-12-14"},
  {"id": "vid-the-greatest-woman-ever", "type": "video", "title": "The Greatest Woman Ever", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2018, "url": "https://www.youtube.com/watch?v=yED_mBd0gZA", "verified": "2026-12-14"},
  {"id": "art-how-can-mary-be-god-s-mother", "type": "article", "title": "How Can Mary Be God’s Mother?", "source": "Tim Staples, Catholic Answers Magazine", "year": 2025, "url": "https://www.catholic.com/magazine/print-edition/how-can-mary-be-gods-mother", "verified": "2026-12-14"},
  {"id": "vid-day-10-the-apostolic-tradition", "type": "video", "title": "Day 10: The Apostolic Tradition — The Catechism in a Year (with Fr. Mike Schmitz)", "source": "The Catechism in a Year (with Fr. Mike Schmitz), YouTube", "review": "supplementary", "presenter": "Fr. Mike Schmitz", "year": 2023, "url": "https://www.youtube.com/watch?v=zkg_64i4uVY", "verified": "2026-12-14"},
  {"id": "vid-saint-paul-and-tradition", "type": "video", "title": "Saint Paul and Tradition / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2023, "url": "https://www.youtube.com/watch?v=397_qsa6U5s", "verified": "2026-12-14"},
  {"id": "art-the-shifting-definition-of-sola-scriptura", "type": "article", "title": "The Shifting Definition of Sola Scriptura", "source": "Jimmy Akin, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/print-edition/the-shifting-definition-of-sola-scriptura", "verified": "2026-12-14"},
  {"id": "art-the-bible-against-tradition", "type": "article", "title": "The Bible Against Tradition?", "source": "Joe Heschmeyer, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/the-bible-and-other-traditions", "verified": "2026-12-14"},
  {"id": "art-what-good-is-sacred-tradition", "type": "article", "title": "What Good Is Sacred Tradition?", "source": "Karlo Broussard, Catholic Answers Magazine", "year": 2026, "url": "https://www.catholic.com/magazine/online-edition/what-good-is-sacred-tradition", "verified": "2026-12-14"},
  {"id": "art-justification-declaration-or-inner-transformation", "type": "article", "title": "Justification: Declaration or Inner Transformation?", "source": "Karlo Broussard, Catholic Answers Magazine", "year": 2026, "url": "https://www.catholic.com/magazine/blog/justification-declaration-or-inner-transformation", "verified": "2026-12-14"},
  {"id": "art-protestants-and-the-paid-in-full-myth", "type": "article", "title": "Protestants and the 'Paid in Full' Myth", "source": "Trent Horn, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/protestants-and-the-paid-in-full-myth", "verified": "2026-12-14"},
  {"id": "art-eternal-security-and-a-helpless-god", "type": "article", "title": "Eternal Security and a Helpless God", "source": "Karlo Broussard, Catholic Answers Magazine", "year": 2025, "url": "https://www.catholic.com/magazine/online-edition/eternal-security-and-a-helpless-god", "verified": "2026-12-14"},
  {"id": "vid-is-infant-baptism-biblical-circumcision-and-the", "type": "video", "title": "Is Infant Baptism Biblical? Circumcision and the New Covenant / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2022, "url": "https://www.youtube.com/watch?v=u0yWBNkRats", "verified": "2026-12-14"},
  {"id": "vid-confession-did-jesus-really-institute-it", "type": "video", "title": "Confession: Did Jesus Really Institute It? / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2020, "url": "https://www.youtube.com/watch?v=hAI_RLmpGe4", "verified": "2026-12-14"},
  {"id": "vid-holy-orders", "type": "video", "title": "Holy Orders (Aquinas 101)", "source": "The Thomistic Institute, YouTube", "review": "supplementary", "presenter": "Dominican friars of the Thomistic Institute (Aquinas 101)", "year": 2020, "url": "https://www.youtube.com/watch?v=kuNiwOv_lro", "verified": "2026-12-14"},
  {"id": "vid-3-reasons-to-confess-your-sins-to", "type": "video", "title": "3 Reasons to Confess Your Sins to a Priest", "source": "The Counsel of Trent, YouTube", "review": "supplementary", "presenter": "Trent Horn", "year": 2024, "url": "https://www.youtube.com/watch?v=NSzl2wSh9OY", "verified": "2026-12-14"},
  {"id": "vid-what-does-baptism-do", "type": "video", "title": "What Does Baptism Do?", "source": "St. Paul Center, YouTube", "review": "supplementary", "presenter": "Dr. Scott Hahn and Dr. John Bergsma", "year": 2023, "url": "https://www.youtube.com/watch?v=qAEi2nxJIaA", "verified": "2026-12-14"},
  {"id": "vid-the-sacrament-of-reconciliation", "type": "video", "title": "The Sacrament of Reconciliation", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2020, "url": "https://www.youtube.com/watch?v=pmDkBFlDDes", "verified": "2026-12-14"},
  {"id": "vid-jesus-christ-true-god-and-true-man", "type": "video", "title": "Jesus Christ: True God and True Man (Aquinas 101)", "source": "The Thomistic Institute, YouTube", "review": "supplementary", "presenter": "Dominican friars of the Thomistic Institute (Aquinas 101)", "year": 2020, "url": "https://www.youtube.com/watch?v=xphsJLRF9v8", "verified": "2026-12-14"},
  {"id": "vid-day-32-the-most-holy-trinity", "type": "video", "title": "Day 32: The Most Holy Trinity — The Catechism in a Year (with Fr. Mike Schmitz)", "source": "The Catechism in a Year (with Fr. Mike Schmitz), YouTube", "review": "supplementary", "presenter": "Fr. Mike Schmitz", "year": 2023, "url": "https://www.youtube.com/watch?v=dd0QXMRz0yE", "verified": "2026-12-14"},
  {"id": "vid-the-holy-trinity-explained", "type": "video", "title": "The Holy Trinity Explained / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2020, "url": "https://www.youtube.com/watch?v=XjuFeDa69YQ", "verified": "2026-12-14"},
  {"id": "vid-my-four-favorite-ways-to-prove-jesus", "type": "video", "title": "My Four Favorite Ways to Prove Jesus is God", "source": "The Counsel of Trent, YouTube", "review": "supplementary", "presenter": "Trent Horn", "year": 2026, "url": "https://www.youtube.com/watch?v=SOnsirxcRC0", "verified": "2026-12-14"},
  {"id": "art-but-jesus-never-said-he-was-god", "type": "article", "title": "'But Jesus Never Said He Was God'", "source": "Joe Heschmeyer, Catholic Answers Magazine", "year": 2025, "url": "https://www.catholic.com/magazine/online-edition/but-jesus-never-said-he-was-god", "verified": "2026-12-14"},
  {"id": "art-how-doubting-thomas-proves-jesus-is-god", "type": "article", "title": "How “Doubting Thomas” Proves Jesus Is God", "source": "Trent Horn, Catholic Answers Magazine", "year": 2026, "url": "https://www.catholic.com/magazine/blog/how-doubting-thomas-proves-jesus-is-god", "verified": "2026-12-14"},
  {"id": "vid-day-130-the-communion-of-saints", "type": "video", "title": "Day 130: The Communion of Saints — The Catechism in a Year (with Fr. Mike Schmitz)", "source": "The Catechism in a Year (with Fr. Mike Schmitz), YouTube", "review": "supplementary", "presenter": "Fr. Mike Schmitz", "year": 2023, "url": "https://www.youtube.com/watch?v=WApD9oWKkHc", "verified": "2026-12-14"},
  {"id": "vid-the-intercession-of-the-saints", "type": "video", "title": "The Intercession of the Saints / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2022, "url": "https://www.youtube.com/watch?v=uDY1h_RBNp0", "verified": "2026-12-14"},
  {"id": "vid-why-we-pray-for-all-souls-bishop", "type": "video", "title": "Why We Pray for All Souls - Bishop Barron’s Sunday Sermon", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2025, "url": "https://www.youtube.com/watch?v=48Nw7SPt2pY", "verified": "2026-12-14"},
  {"id": "vid-why-origen-believed-in-intercessory-prayer-to", "type": "video", "title": "Why Origen Believed in Intercessory Prayer to the Saints", "source": "Shameless Popery, YouTube", "review": "supplementary", "presenter": "Joe Heschmeyer", "year": 2023, "url": "https://www.youtube.com/watch?v=hyHP4zpAxdU", "verified": "2026-12-14"},
  {"id": "vid-what-is-purgatory-really-like", "type": "video", "title": "What is Purgatory REALLY Like?", "source": "The Counsel of Trent, YouTube", "review": "supplementary", "presenter": "Trent Horn", "year": 2025, "url": "https://www.youtube.com/watch?v=DFUOesAuCvs", "verified": "2026-12-14"},
  {"id": "art-what-is-the-deal-with-indulgences", "type": "article", "title": "What Is the Deal with Indulgences?", "source": "Joe Heschmeyer, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/online-edition/walking-the-fine-line-on-indulgences", "verified": "2026-12-14"},
  {"id": "vid-what-is-eucharistic-adoration", "type": "video", "title": "What is Eucharistic Adoration?", "source": "Bishop Robert Barron, YouTube", "review": "supplementary", "presenter": "Bishop Robert Barron", "year": 2024, "url": "https://www.youtube.com/watch?v=ehgVdgOZoLs", "verified": "2026-12-14"},
  {"id": "vid-what-really-happens-in-eucharistic-adoration", "type": "video", "title": "What Really Happens in Eucharistic Adoration", "source": "Ascension Presents, YouTube", "review": "supplementary", "presenter": "Fr. Mike Schmitz", "year": 2023, "url": "https://www.youtube.com/watch?v=Y6hXG43Fflw", "verified": "2026-12-14"},
  {"id": "vid-dogma-doctrine-and-meat-on-fridays", "type": "video", "title": "Dogma, Doctrine, and Meat on Fridays", "source": "Ascension Presents, YouTube", "review": "supplementary", "presenter": "Fr. Mike Schmitz", "year": 2016, "url": "https://www.youtube.com/watch?v=fFSkmtki37U", "verified": "2026-12-14"},
  {"id": "vid-why-do-catholics-keep-relics-ready-reasons", "type": "video", "title": "Why Do Catholics Keep Relics? / Ready Reasons / Joe Heschmeyer", "source": "Catholic Answers Live, YouTube", "review": "supplementary", "presenter": "Joe Heschmeyer", "year": 2021, "url": "https://www.youtube.com/watch?v=HmRtaNezebg", "verified": "2026-12-14"},
  {"id": "vid-are-relics-biblical-the-sanctity-of-the", "type": "video", "title": "Are Relics Biblical? The Sanctity of the Saints / Dr. Brant Pitre", "source": "Catholic Productions, YouTube", "review": "supplementary", "presenter": "Dr. Brant Pitre", "year": 2019, "url": "https://www.youtube.com/watch?v=hMKhHfuwrrE", "verified": "2026-12-14"},
  {"id": "art-what-you-need-to-know-about-lent", "type": "article", "title": "What You Need to Know About Lent", "source": "Jimmy Akin, Catholic Answers Magazine", "year": 2024, "url": "https://www.catholic.com/magazine/print-edition/lent-is-old-english-for-spring", "verified": "2026-12-14"},
];

/** The media shown on each period, belief and overview page (at most six, the named presenters first). */
export const historyMediaFor: Record<string, string[]> = {
  "overview": [
    "crs-epic-journey-through-church-history"
  ],
  "apostolic-church": [
    "vid-the-earliest-moments-of-the-church",
    "vid-kosher-foods-and-the-council-of-jerusalem",
    "vid-when-is-the-church-s-birthday",
    "art-what-happened-on-pentecost",
    "art-what-acts-leaves-out",
    "crs-epic-the-early-church"
  ],
  "martyrs-and-apologists": [
    "vid-more-church-fathers-you-should-know-part",
    "vid-the-genius-of-st-irenaeus",
    "vid-the-great-army-of-the-martyrs",
    "vid-very-first-fathers"
  ],
  "fathers-and-councils": [
    "vid-chrysostom-jerome-augustine-and-gregory-the-great",
    "vid-arianism-then-and-now",
    "vid-the-evangelical-power-of-the-nicene-creed",
    "art-the-lost-sermons-of-a-church-father",
    "art-pelagianism-old-heresy-still-attractive",
    "art-did-the-church-destroy-civilization"
  ],
  "east-and-west": [
    "vid-the-cave-dwelling-kid-who-changed-the",
    "vid-catholicism-the-pivotal-players-monte-cassino",
    "art-boniface-and-the-christmas-tree",
    "art-the-saintly-queen-who-changed-history",
    "art-when-the-pope-looked-like-a-king",
    "art-the-last-papal-martyr"
  ],
  "christendom-and-schism": [
    "art-the-council-of-clermont-beginning-of-the",
    "art-the-saint-who-reformed-priestly-purity",
    "art-the-game-of-thrones-history-of-the",
    "vid-how-propaganda-poisoned-the-crusades"
  ],
  "friars-universities-crisis": [
    "vid-the-tomb-of-st-francis-pivotal-players",
    "vid-the-franciscan-intellectual-tradition",
    "vid-journeying-with-thomas-aquinas",
    "vid-catholicism-the-pivotal-players-avignon",
    "art-how-st-catherine-ended-the-avignon-papacy",
    "art-lessons-from-the-black-death"
  ],
  "renaissance-and-reform": [
    "vid-michelangelo-and-the-way-of-beauty-pivotal",
    "vid-how-michelangelo-s-david-points-to-christ",
    "art-the-fall-of-constantinople",
    "art-columbus-separating-myth-from-fact"
  ],
  "protestant-reformation": [
    "art-the-protestants-who-came-before-the-protestants",
    "art-excommunicating-the-queen"
  ],
  "catholic-reformation": [
    "vid-the-dark-night-of-the-soul",
    "vid-the-galileo-affair-with-chris-check",
    "art-the-history-of-the-council-of-trent",
    "art-the-sacred-ground-of-the-north-american",
    "art-the-catholic-great-awakening",
    "vid-st-teresa-of-vila-s-guide-to"
  ],
  "revolution-and-renewal": [
    "vid-what-was-the-enlightenment",
    "vid-st-john-henry-newman-meeting-the-challenges",
    "vid-bishop-barron-s-lecture-from-oxford-university",
    "vid-bishop-barron-on-st-therese-of-lisieux",
    "art-the-day-the-jesuits-were-suppressed",
    "art-kill-the-jesuits-kill-the-church"
  ],
  "wars-and-vatican-ii": [
    "vid-bishop-barron-on-vatican-ii-the-greatest",
    "vid-what-was-the-actual-purpose-of-vatican",
    "vid-was-vatican-ii-a-failure",
    "vid-bishop-barron-on-bishop-fulton-sheen",
    "art-bl-miguel-pro-anti-fascist-martyr",
    "art-fr-ignatius-maternowski-d-day-chaplain"
  ],
  "the-church-today": [
    "vid-what-can-we-expect-from-leo-xiv",
    "vid-the-legacy-of-pope-francis",
    "vid-5-enduring-lessons-from-pope-benedict-xvi",
    "vid-how-to-elect-a-pope-papal-conclave",
    "vid-bishop-barron-on-the-rise-of-the",
    "art-what-went-down-with-the-sspx"
  ],
  "eucharist-and-mass": [
    "vid-how-the-cross-of-jesus-is-present",
    "vid-the-earliest-writings-on-the-eucharist",
    "vid-the-bible-on-the-eucharist-strange-sacrificial",
    "art-what-if-protestants-are-right-about-the",
    "art-is-the-eucharist-a-symbol-or-is",
    "art-why-a-sacrifice"
  ],
  "papacy-and-succession": [
    "vid-day-123-the-pope",
    "vid-why-do-catholics-have-a-pope-origins",
    "vid-a-dominican-priest-explains-apostolic-succession",
    "vid-did-the-early-church-have-popes-with",
    "vid-does-the-catholic-church-have-unbroken-apostolic",
    "vid-why-catholics-have-a-pope"
  ],
  "mary": [
    "vid-mary-the-ark-of-the-new-covenant",
    "vid-the-assumption-of-mary-is-it-biblical",
    "vid-why-catholics-make-such-a-big-deal",
    "vid-the-greatest-woman-ever",
    "vid-answering-your-questions-about-mary-and-her",
    "art-how-can-mary-be-god-s-mother"
  ],
  "scripture-and-tradition": [
    "vid-day-10-the-apostolic-tradition",
    "vid-saint-paul-and-tradition",
    "art-the-shifting-definition-of-sola-scriptura",
    "art-the-bible-against-tradition",
    "art-what-good-is-sacred-tradition"
  ],
  "salvation-and-grace": [
    "art-protestants-and-the-paid-in-full-myth",
    "art-justification-declaration-or-inner-transformation",
    "art-eternal-security-and-a-helpless-god"
  ],
  "sacraments": [
    "vid-is-infant-baptism-biblical-circumcision-and-the",
    "vid-confession-did-jesus-really-institute-it",
    "vid-holy-orders",
    "vid-3-reasons-to-confess-your-sins-to",
    "vid-what-does-baptism-do",
    "vid-the-sacrament-of-reconciliation"
  ],
  "trinity-and-christ": [
    "vid-jesus-christ-true-god-and-true-man",
    "vid-day-32-the-most-holy-trinity",
    "vid-the-holy-trinity-explained",
    "vid-my-four-favorite-ways-to-prove-jesus",
    "art-but-jesus-never-said-he-was-god",
    "art-how-doubting-thomas-proves-jesus-is-god"
  ],
  "saints-and-purgatory": [
    "vid-day-130-the-communion-of-saints",
    "vid-the-intercession-of-the-saints",
    "vid-why-we-pray-for-all-souls-bishop",
    "vid-why-origen-believed-in-intercessory-prayer-to",
    "vid-what-is-purgatory-really-like",
    "art-what-is-the-deal-with-indulgences"
  ],
  "devotions-and-practices": [
    "vid-what-is-eucharistic-adoration",
    "vid-what-really-happens-in-eucharistic-adoration",
    "vid-dogma-doctrine-and-meat-on-fridays",
    "vid-why-do-catholics-keep-relics-ready-reasons",
    "vid-are-relics-biblical-the-sanctity-of-the",
    "art-what-you-need-to-know-about-lent"
  ]
};
