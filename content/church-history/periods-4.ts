import type { PeriodText, NewResource } from "./types";

export const periods: PeriodText[] = [
  // ───────────────────────────────────────────── 10
  {
    slug: "revolution-and-renewal",
    short:
      "From the Enlightenment and the French Revolution to Vatican I and Rerum Novarum, a Church that lost power and privilege found new strength in mission, holiness and teaching.",
    intro: [
      "Between 1700 and 1903 the Catholic Church lost most of the political world it had lived in since the Middle Ages. Enlightenment critics attacked its authority, Catholic monarchs dissolved the Jesuits, the French Revolution confiscated Church property and killed priests and religious, and in 1870 the popes lost the last of the Papal States. Many observers at the time expected Catholicism to fade with the old order.",
      "It did not. The same two centuries saw an explosion of new religious congregations, a missionary movement that carried the Church to every continent, a deepening devotion to Mary, the First Vatican Council, the conversion of John Henry Newman and the beginning of modern Catholic social teaching. The period also has hard chapters that need telling plainly: violence against the Church in France, Catholic involvement in slavery, and the Mortara case. This page follows on from [the Catholic Reformation and the worldwide Church](/learn/church-history/catholic-reformation).",
    ],
    sections: [
      {
        id: "enlightenment",
        title: "The Enlightenment and the suppression of the Jesuits",
        kind: "history",
        paragraphs: [
          "The Enlightenment was an eighteenth-century movement of writers and scientists who wanted to rebuild knowledge and society on reason, experience and individual liberty. Some, such as Voltaire, were openly hostile to the Church; others were believers, and there was also a Catholic Enlightenment: scholars, bishops and Pope Benedict XIV (pope 1740–1758), himself a learned canonist, who welcomed historical criticism and scientific study while defending revealed faith.",
          "The more immediate pressure came from Catholic rulers. Kings and their ministers wanted national churches under royal control, a program known as Gallicanism in France and, in the Habsburg lands, as Josephinism after Emperor Joseph II, who in the 1780s closed hundreds of contemplative monasteries he judged useless. The Society of Jesus, with its schools, its missions and its special vow of obedience to the pope, stood in the way. Portugal expelled the Jesuits in 1759, France suppressed them in 1764 and Spain expelled them in 1767.",
          "Under heavy pressure from these courts, Pope Clement XIV dissolved the whole Society in 1773 by the brief Dominus ac Redemptor. Some 20,000 or more Jesuits, by the usual estimates, were dispersed, and their missions from Paraguay to India were disrupted. The Society survived only in Prussia and in the Russian Empire, where the Orthodox empress Catherine II refused to publish the papal brief. Pius VII restored the Jesuits throughout the world in 1814.",
        ],
      },
      {
        id: "french-revolution",
        title: "The French Revolution and Napoleon",
        kind: "difficult",
        paragraphs: [
          "The Revolution that began in 1789 did not start as an attack on religion; many parish priests sided with it at first. But in 1789 the National Assembly took Church lands to pay the state's debts, and in 1790 it passed the Civil Constitution of the Clergy, which redrew dioceses, had bishops and parish priests elected by citizens, and cut the bishops' ties to Rome. Clergy were required to swear an oath to it. By the estimates of historians such as Timothy Tackett, roughly half of the parish clergy took the oath and half refused, and Pope Pius VI condemned the Civil Constitution in 1791. France was split between a constitutional and a refractory (non-juring) Church.",
          "The violence that followed was real and should not be minimized. In the September massacres of 1792, Paris crowds killed somewhere between about 1,100 and 1,400 prisoners, among them many priests; 191 of the clergy killed were beatified as martyrs in 1926. In 1793–1794 a campaign of dechristianization closed churches, replaced Christian worship with civic cults such as the Cult of Reason, and sent priests and religious to the guillotine, among them the sixteen Carmelite nuns of Compiègne, executed in July 1794. In the Vendée, in western France, a Catholic and royalist uprising in 1793 was crushed with mass killings of civilians. Historians' estimates of the dead there run into the low hundreds of thousands, and both the totals and the question of whether the word genocide applies remain debated.",
          "Fairness also requires saying what the Revolution did for others: it gave French Protestants and, in 1791, French Jews full civil rights for the first time, a cause championed by the priest Henri Grégoire. The Revolution's armies took Pius VI prisoner in 1798, and he died in captivity at Valence in 1799.",
          "Napoleon Bonaparte, seeking stability, made a Concordat with Pope Pius VII in 1801: Catholicism was recognized as the religion of most of the French, worship was restored, and the pope accepted the loss of Church lands and asked all the bishops of France to resign so the map could be redrawn. Napoleon then added the Organic Articles of 1802 on his own authority to keep the Church under state control. Pius VII attended Napoleon's coronation in 1804, but when he refused to join Napoleon's blockade of Britain, the emperor annexed Rome; the pope was arrested in 1809 and held for nearly five years. He returned to Rome in 1814.",
        ],
      },
      {
        id: "mission-and-congregations",
        title: "Missions and new religious congregations",
        kind: "history",
        paragraphs: [
          "After the Revolution, Catholic life recovered with surprising energy. Hundreds of new religious congregations were founded in the nineteenth century, a great many of them by women, for teaching, nursing, care of orphans and the poor, and foreign missions. In the United States, Elizabeth Ann Seton founded the Sisters of Charity in 1809; in Paris, the student Frédéric Ozanam and his friends began the Society of St. Vincent de Paul in 1833 to visit the poor in their homes; in Turin, John Bosco founded the Salesians for neglected boys. In Lyon, Pauline Jaricot helped start the Society for the Propagation of the Faith in 1822.",
          "Missionaries went to Africa, Asia, Oceania and the Americas in greater numbers than ever before. Their work often moved alongside European colonial expansion, and missionaries sometimes shared the prejudices of their age. Yet the faith also put down deep local roots, often through local catechists and at the price of martyrdom. Thousands of Korean Catholics died in persecutions between 1839 and 1866, many of them lay people, and the young Christians of Buganda, today's Uganda, were killed in 1885–1887 for refusing to give up their faith. The Church honors them as the [Korean Martyrs](/topic/korean-martyrs) and the Uganda Martyrs.",
          "Holiness in this century often looked small and hidden. Damien de Veuster, a Belgian priest, served the leprosy settlement on Molokai, Hawaii, and died of the disease in 1889. Thérèse of Lisieux, a young Carmelite, died in 1897, and her account of her “little way” of trust became one of the most read spiritual books of the next century.",
        ],
      },
      {
        id: "slavery",
        title: "Slavery, abolition and Catholic slaveholding",
        kind: "difficult",
        paragraphs: [
          "The Atlantic slave trade carried millions of Africans to the Americas, much of it to Catholic colonies such as Brazil and the Spanish and French Caribbean. Earlier popes had condemned the enslavement of the Indigenous peoples of the Americas, but Catholic institutions and Catholic people held enslaved Africans and their descendants for centuries. That included religious orders. In 1838 the Jesuits of the Maryland province sold 272 enslaved men, women and children, the number named in the sale agreement, to planters in Louisiana, in part to relieve the debts of Georgetown College; the Georgetown Slavery Archive now publishes the records, and descendants' research continues.",
          "In 1839 Pope Gregory XVI issued In Supremo Apostolatus, which condemned the slave trade and forbade any cleric or lay person to “defend as permissible this traffic in Blacks” (In Supremo Apostolatus, 1839). It was a real step, but its limits mattered. The letter addressed the trade rather than slaveholding as such, and some American Catholics, notably Bishop John England of Charleston, argued publicly that it left domestic slavery untouched. Historians such as John T. Noonan have also pointed out that Roman theologians still held in the 1860s that slavery under certain conditions was not in itself against natural law.",
          "Abolition came to Catholic countries gradually; Brazil, the last country in the Americas to end slavery, did so in 1888, and Pope Leo XIII wrote to the Brazilian bishops that year in support of emancipation. Catholics such as Cardinal Charles Lavigerie campaigned against the slave trade in Africa. One former slave became a saint: Josephine Bakhita, kidnapped as a child in Sudan, was declared free by an Italian court in 1889 and became a Canossian sister. Today the Church teaches without qualification that enslaving human beings, buying and selling them “like merchandise,” is a sin against their dignity (CCC 2414), and the Second Vatican Council listed slavery among the infamies that poison human civilization (Gaudium et Spes 27). The distance between that teaching and the conduct of many Catholics in the past is part of what John Paul II asked forgiveness for in 2000.",
        ],
      },
      {
        id: "pius-ix",
        title: "Pius IX, Mary and the modern world",
        kind: "history",
        paragraphs: [
          "Pius IX (pope 1846–1878) had the longest pontificate in history after Peter's, as traditionally counted. Hailed at first as a liberal reformer, he was driven from Rome by revolution in 1848 and returned in 1850 under French protection, convinced that the liberal movements of his day were hostile to the Church. On December 8, 1854, after consulting the bishops of the world, he defined the dogma of the [Immaculate Conception](/topic/immaculate-conception) in Ineffabilis Deus: that Mary was preserved from original sin from the first moment of her conception by the merits of Christ (CCC 491). The belief had a long history, and a long debate, behind it.",
          "Four years later, in 1858, a fourteen-year-old girl named Bernadette Soubirous reported eighteen appearances of a lady at a grotto near Lourdes, in the Pyrenees, who at last called herself “the Immaculate Conception.” The bishop of Tarbes judged the apparitions worthy of belief in 1862, and Lourdes became one of the world's great places of pilgrimage and of care for the sick. Approved apparitions like this one are private revelation: Catholics are free to accept them, and they add nothing to the faith revealed in Christ but help believers live it more fully in a given time (CCC 67).",
          "In 1864 Pius IX issued the encyclical Quanta Cura with an attached Syllabus of Errors, a list of eighty propositions condemned in earlier documents. The last reads: “The Roman Pontiff can, and ought to, reconcile himself, and come to terms with progress, liberalism and modern civilization” (Syllabus of Errors 80). Read in context, it targeted the anticlerical liberalism of its day, which was confiscating Church property and closing religious houses. But it was widely read, then and since, as a rejection of the modern world, and it set the Church at odds with religious liberty as liberals understood it.",
          "Meanwhile the movement to unite Italy absorbed most of the Papal States by 1860. When French troops withdrew to fight the Franco-Prussian War, Italian forces entered Rome on September 20, 1870. Pius IX refused to accept the loss and called himself a prisoner in the Vatican, a standoff that lasted until 1929. Many historians, and later popes such as Paul VI, have judged that losing the state left the papacy freer for its spiritual mission.",
        ],
      },
      {
        id: "mortara",
        title: "The Mortara case",
        kind: "difficult",
        paragraphs: [
          "In June 1858, in Bologna, then part of the Papal States, police of the papal government took six-year-old Edgardo Mortara from his Jewish family. A Catholic servant said she had secretly baptized him years earlier when he was seriously ill as an infant, and under the law of the Papal States a baptized child could not be raised by Jewish parents. Despite his parents' pleas and protests across Europe and America, Pius IX refused to return him. Edgardo was raised in Rome, later became a priest, and died in 1940.",
          "The case was not an isolated accident: it grew out of a system in which the Jews of the Papal States lived under legal restrictions, and those of Rome were confined to a ghetto until the papal government fell in 1870. Today the Church teaches that no one may be forced to embrace the faith against his will and that parents have the right to raise their children in their own religion (Dignitatis Humanae 2, 5). The Mortara case is remembered by Jews as a symbol of oppression, and many Catholics now regard it as a grave injustice to a child and his family. It was raised again in protest when Pius IX was beatified in 2000.",
        ],
      },
      {
        id: "newman-and-oxford",
        title: "The Oxford Movement and Newman's conversion",
        kind: "traditions",
        paragraphs: [
          "In England in 1833 a group of Anglican clergy at Oxford began the Oxford Movement. Through their Tracts for the Times they called the Church of England back to the Church Fathers, the sacraments and apostolic succession, which they believed it had kept. Most of its leaders, such as John Keble and Edward Pusey, remained Anglicans, and their work renewed worship, religious life and sacramental practice in the Church of England and the wider Anglican Communion. Anglo-Catholics regard their Church as a true part of the Catholic Church.",
          "One leader, [John Henry Newman](/topic/john-henry-newman), followed another path. Studying the fourth- and fifth-century controversies, he became convinced that the Church of Rome stood where the Fathers had stood. He was received into the Catholic Church on October 9, 1845. That same year he published An Essay on the Development of Christian Doctrine, which argued that a great idea grows as it is lived and thought through, and offered marks by which a true development can be told from a corruption, among them that it keeps its original type, holds to its principles and follows logically from what went before. He later became a cardinal (1879), was canonized in 2019 and was declared a Doctor of the Church by Pope Leo XIV in 2025.",
          "Newman's idea became central to how Catholics explain their history: Revelation is complete in Christ, but the Church comes to grasp its full meaning gradually over the centuries (CCC 66, 94). Other Christians read the same history differently. Many Protestants answer that doctrines such as the Immaculate Conception are additions to the Gospel rather than its unfolding, and Orthodox Christians, who also prize the Fathers and apostolic succession, generally see the Church's faith as preserved rather than developed and regard modern Roman definitions as innovations.",
        ],
      },
      {
        id: "vatican-i",
        title: "The First Vatican Council",
        kind: "continuity",
        paragraphs: [
          "Pius IX opened the First Vatican Council on December 8, 1869, the first general council since Trent three centuries earlier. Its constitution Dei Filius taught that God can be known with certainty by the light of reason and that faith and reason cannot truly contradict each other. Its second constitution, Pastor Aeternus, approved on July 18, 1870, taught that Christ gave Peter a primacy of jurisdiction over the whole Church, that this primacy continues in the bishop of Rome, and that when the pope speaks ex cathedra, solemnly defining for the universal Church a teaching on faith or morals, he is protected by the infallibility Christ gave his Church (see [papal infallibility](/topic/papal-infallibility)).",
          "The council argued its case as continuity, not novelty. Pastor Aeternus appeals to Scripture (Matthew 16, Luke 22, John 21), to the councils of Ephesus, Constantinople IV, Lyon II and Florence, and to the long practice of appeals to Rome, standing in the line of evidence that runs back to Clement of Rome writing to Corinth about 96 and to Irenaeus's list of Roman bishops about 180. Catholics read these as witnesses to a Petrine ministry that grew in its exercise but not in its essence. A sizable minority of bishops, many of them learned in Church history, thought a definition inopportune or doubted the historical case; about sixty of them left Rome rather than vote no, and the final vote was 533 to 2. In the end the bishops of the minority accepted the definition, some of them only after delay.",
          "Not everyone did. The German historian Ignaz von Döllinger refused and was excommunicated in 1871, and groups in Germany, Switzerland and Austria formed the Old Catholic Churches, which in 1889 joined the older Church of Utrecht in the Union of Utrecht and later entered communion with the Anglicans. The Orthodox, who had already rejected Pius IX's invitation to union in the Encyclical of the Eastern Patriarchs of 1848, saw the definition as confirming their objections to Roman claims. In Britain, Newman's Letter to the Duke of Norfolk (1875), answering William Gladstone's charge that the decrees made Catholics disloyal citizens, explained how narrowly the definition is drawn. The war cut the council short in 1870, and its unfinished teaching on the bishops waited for Vatican II.",
        ],
      },
      {
        id: "leo-xiii",
        title: "Leo XIII and Rerum Novarum",
        kind: "history",
        paragraphs: [
          "Leo XIII (pope 1878–1903) set a different tone. Without giving up Rome's claims, he worked to reach agreement with governments and helped end Bismarck's Kulturkampf, the campaign of the 1870s in which Prussia had expelled religious orders and jailed or exiled bishops and priests. He encouraged the study of Thomas Aquinas (Aeterni Patris, 1879), opened the Vatican Archives to scholars in 1881, and urged serious biblical study (Providentissimus Deus, 1893).",
          "His most lasting legacy is Rerum Novarum (1891), on the condition of workers in the new industrial economy. Leo rejected socialism's abolition of private property, but he also rejected the idea that labor is a commodity like any other. He taught that workers have a right to a wage on which a worker who lives frugally can support himself, to rest and to safe conditions, that they may form associations, and that the state has a duty to protect the weak. The Catechism dates the Church's social doctrine to this meeting of the Gospel with industrial society (CCC 2421), and every later pope has built on Rerum Novarum. The story continues in [the world wars and the Second Vatican Council](/learn/church-history/wars-and-vatican-ii).",
        ],
      },
    ],
    figures: [
      { name: "Pius VII", dates: "1742–1823; pope 1800–1823", why: "Made the Concordat of 1801 with Napoleon, endured nearly five years of captivity, and restored the Jesuits in 1814." },
      { name: "Elizabeth Ann Seton", dates: "1774–1821", why: "A widowed convert who founded the Sisters of Charity in 1809 and laid foundations for Catholic schools in the United States.", topic: "elizabeth-ann-seton" },
      { name: "Frédéric Ozanam", dates: "1813–1853", why: "A young scholar who co-founded the Society of St. Vincent de Paul in 1833 to serve the poor person to person.", topic: "frederic-ozanam" },
      { name: "Pius IX", dates: "1792–1878; pope 1846–1878", why: "Defined the Immaculate Conception, issued the Syllabus of Errors, convened Vatican I and lost the Papal States; his record includes the Mortara case." },
      { name: "John Henry Newman", dates: "1801–1890", why: "Oxford Movement leader whose 1845 conversion and Essay on Development shaped how Catholics understand the growth of doctrine.", topic: "john-henry-newman" },
      { name: "Bernadette Soubirous", dates: "1844–1879", why: "The young woman of Lourdes whose reported visions of 1858 the Church approved in 1862.", topic: "bernadette-soubirous" },
      { name: "The Uganda Martyrs", dates: "died 1885–1887", why: "Young Catholic and Anglican Christians of Buganda killed for their faith; the Catholic martyrs were canonized in 1964.", topic: "uganda-martyrs" },
      { name: "Josephine Bakhita", dates: "about 1869–1947", why: "Enslaved as a child in Sudan, declared free in Italy in 1889, she became a Canossian sister and a saint.", topic: "josephine-bakhita" },
      { name: "Leo XIII", dates: "1810–1903; pope 1878–1903", why: "Wrote Rerum Novarum (1891), the founding document of modern Catholic social teaching, and revived Thomistic study." },
    ],
    sources: [
      { title: "In Supremo Apostolatus", author: "Pope Gregory XVI", date: "1839", why: "The papal condemnation of the slave trade, important both for what it forbade and for what it left unsaid.", resource: "ch-in-supremo-1839" },
      { title: "An Essay on the Development of Christian Doctrine", author: "John Henry Newman", date: "1845", why: "Newman's argument for how doctrine can grow without corruption, written on the eve of his conversion.", resource: "newman-essay-development" },
      { title: "Encyclical of the Eastern Patriarchs", author: "Orthodox Patriarchs of Constantinople, Alexandria, Antioch and Jerusalem", date: "1848", why: "The Orthodox reply to Pius IX's invitation to union, setting out their objections to Roman claims in their own words.", resource: "encyclical-eastern-patriarchs" },
      { title: "Ineffabilis Deus", author: "Pope Pius IX", date: "1854", why: "The definition of the Immaculate Conception, with its account of the belief's history.", resource: "ineffabilis-deus" },
      { title: "The Syllabus of Errors", author: "Pope Pius IX", date: "1864", why: "The list of eighty condemned propositions that defined the Church's conflict with nineteenth-century liberalism.", resource: "ch-syllabus-of-errors-1864" },
      { title: "Pastor Aeternus", author: "First Vatican Council", date: "1870", why: "The constitution defining papal primacy and infallibility, with the evidence it cites from Scripture and the councils.", resource: "vatican-i-pastor-aeternus" },
      { title: "Letter to the Duke of Norfolk, section 9", author: "John Henry Newman", date: "1875", why: "Newman's careful explanation of what Vatican I did and did not define.", resource: "st-newman-norfolk-9" },
      { title: "Rerum Novarum", author: "Pope Leo XIII", date: "1891", why: "The encyclical on capital and labor that began modern Catholic social teaching.", resource: "rerum-novarum" },
    ],
    topics: ["papal-infallibility", "immaculate-conception", "john-henry-newman", "bernadette-soubirous", "josephine-bakhita", "frederic-ozanam", "what-is-catholic-social-teaching"],
    studies: [
      "/learn/studies/church-history-councils/vatican-i",
      "/learn/studies/reading-the-masters/newman-development-essay",
      "/learn/studies/moral-theology-social-teaching/development-of-cst",
      "/learn/studies/church-mary-saints/private-revelation",
    ],
    resources: ["st-ce-vatican-council", "bk-ker-newman", "st-ti-newman-development", "st-ti-benson-immaculate", "compendium-social-doctrine", "video-bith-church-history"],
  },

  // ───────────────────────────────────────────── 11
  {
    slug: "wars-and-vatican-ii",
    short:
      "Two world wars, totalitarian regimes, the Holocaust and Communist persecution tested the Church; then the Second Vatican Council set out to renew it for the modern world.",
    intro: [
      "The years from 1903 to 1965 were among the most violent in human history. The Catholic Church lived through two world wars, the rise of Fascism, Nazism and Communism, the murder of six million Jews in the Holocaust, and the persecution of Christians from Mexico and Spain to Eastern Europe and China. Popes protested, negotiated and sometimes stayed silent; Catholics were among the rescuers and the martyrs, and also among the bystanders and perpetrators.",
      "The same decades prepared and produced the Second Vatican Council (1962–1965), the largest council in the Church's history. Much of its teaching grew out of renewal movements that had been building for decades in biblical study, liturgy and the theology of the Church. This page tells both stories and the debates they still raise, including the long argument about Pope Pius XII and the argument about how to interpret the council.",
    ],
    sections: [
      {
        id: "modernism",
        title: "Pius X and the Modernist crisis",
        kind: "history",
        paragraphs: [
          "Pius X (pope 1903–1914), the son of a village postman, is remembered by many Catholics first for pastoral reforms: he encouraged frequent and even daily communion in 1905 and lowered the age of first communion to the age of reason in 1910. He also began the work that produced the first Code of Canon Law, published by his successor in 1917.",
          "He is equally remembered for his campaign against Modernism. The name covered a loose range of scholars, among them Alfred Loisy in France and George Tyrrell in England, who applied the new historical criticism to the Bible and to dogma, and some of whom concluded that doctrines were symbols of religious experience that could change their meaning over time. In 1907 the decree Lamentabili condemned 65 propositions, and the encyclical Pascendi described Modernism as a system that would empty doctrine of fixed truth. From 1910 clergy and teachers had to swear an anti-Modernist oath, which remained in force until 1967.",
          "Judgments on the campaign differ. Its defenders say it guarded real doctrine against a theory that made dogma merely symbolic, a concern the Church has kept. Its critics, including many Catholic historians, point to the suspicion and informers it encouraged, especially through an unofficial network that reported on suspected scholars, and to the damage done to careful biblical scholarship for a generation. Benedict XV urged Catholics in 1914 to stop labeling one another, and the network was dissolved in 1921. Later popes would recover much of what careful critical scholarship had to offer, as Pius XII did in 1943.",
        ],
      },
      {
        id: "great-war",
        title: "Benedict XV and the First World War",
        kind: "history",
        paragraphs: [
          "Benedict XV was elected in September 1914, weeks after the First World War began, with Catholics fighting on both sides. He kept the Holy See strictly neutral, which left both sides suspicious of him. In a peace note of August 1, 1917, addressed to the warring governments, he called the war a useless slaughter and proposed a settlement based on disarmament, international arbitration and the restoration of occupied territory. The governments largely ignored it.",
          "His humanitarian work had more effect: the Vatican organized exchanges of wounded prisoners, searches for missing soldiers and aid to civilians, and the pope spent much of the Holy See's money on relief. In 1919 his letter Maximum Illud told missionaries to serve the Gospel rather than their own nations and to train local clergy who would one day lead their own Churches, a decisive step away from colonial patterns. In 1917 three shepherd children at Fatima, Portugal, reported apparitions of Mary; the bishop approved them in 1930, and two of the children, [Francisco and Jacinta Marto](/topic/francisco-and-jacinta-marto), were canonized in 2017. Like Lourdes, Fatima belongs to private revelation (CCC 67).",
        ],
      },
      {
        id: "dictators",
        title: "The Church and the dictatorships",
        kind: "history",
        paragraphs: [
          "In 1929 the Holy See and Mussolini's Italy signed the Lateran Treaty, which created the tiny Vatican City State, settled the Roman Question left open since 1870 and came with a concordat governing the Church in Italy. Pius XI (pope 1922–1939) used such agreements to protect Catholic life, but he did not hesitate to protest. In 1931 the encyclical Non Abbiamo Bisogno condemned the Fascist regime's attacks on Catholic youth groups and its claim to form the young entirely for the state.",
          "In 1933 the Holy See signed a concordat with Hitler's new government. Its defenders say it gave the Church a legal basis for protest, and its critics that it lent the regime prestige at a critical moment. When the regime broke its promises, Pius XI issued Mit Brennender Sorge (1937), written in German, smuggled into Germany and read from Catholic pulpits on Palm Sunday. It condemned the idolizing of race, people or state and the persecution of the Church; in the same week, Divini Redemptoris condemned atheistic Communism. In his last months Pius XI commissioned a draft encyclical against racism and antisemitism, which was never issued.",
          "Elsewhere the Church faced open persecution. In Mexico, anticlerical laws led to the Cristero War of 1926–1929, in which priests and lay people were executed, among them the teenager [José Sánchez del Río](/topic/jose-sanchez-del-rio). In the Spanish Civil War (1936–1939), Republican-zone violence killed thousands of clergy and religious; the widely cited count of the historian Antonio Montero Moreno is 6,832. Most of the Spanish hierarchy then backed Franco's Nationalists, and many historians criticize the Church's close identification with his dictatorship after the war.",
        ],
      },
      {
        id: "holocaust",
        title: "The Church and the Holocaust",
        kind: "difficult",
        paragraphs: [
          "The Nazi murder of six million Jews was driven by a racial ideology that was also hostile to Christianity. But it took place in Christian Europe, among peoples formed by centuries of Christian teaching that had often portrayed Jews with contempt, and many baptized Christians took part in it or looked away. The Church's own 1998 reflection, We Remember, acknowledged that the spiritual resistance of many Christians was not what might have been expected of followers of Christ, and asked whether long-standing anti-Jewish prejudice made some less sensitive to the persecution. Jewish and other critics welcomed it while arguing that it drew the line between Christian anti-Judaism and Nazi antisemitism too sharply.",
          "There were also Catholics who resisted at the cost of their lives. Bernhard Lichtenberg, provost of St. Hedwig's Cathedral in Berlin, prayed publicly for the Jews after the pogrom of November 1938, was arrested in 1941 and died in 1943 on his way to Dachau; he was beatified as a martyr in 1996, and Yad Vashem has honored him as Righteous Among the Nations. When the Dutch bishops publicly protested the deportation of Jews in July 1942, the occupiers retaliated by deporting Catholics of Jewish descent, among them the Carmelite philosopher [Edith Stein](/topic/teresa-benedicta-of-the-cross), killed at Auschwitz in August 1942. Many Catholic priests, sisters and lay people hid Jews, and many appear among the Righteous Among the Nations.",
          "The Church also suffered directly, above all in Poland: more than two thousand clergy were held in the priests' barracks at Dachau, most of them Polish. At Auschwitz the Franciscan friar [Maximilian Kolbe](/topic/maximilian-kolbe) offered his life in 1941 in place of a fellow prisoner, a father of a family, and was canonized in 1982. Historians have also noted that publications of his friary in the 1930s carried antisemitic material, a reminder that heroism and the prejudices of an age could live in the same Church. Since the war the Church has condemned antisemitism without reserve (Nostra Aetate 4) and teaches that the Jewish people may never be blamed collectively for the death of Jesus (CCC 597).",
        ],
      },
      {
        id: "pius-xii-debate",
        title: "The Pius XII debate",
        kind: "difficult",
        paragraphs: [
          "Pius XII (pope 1939–1958), elected on the eve of the war, never publicly condemned the extermination of the Jews by name. His Christmas radio message of 1942 spoke of hundreds of thousands of people marked for death or gradual extinction through no fault of their own, sometimes only because of their nationality or race, but it named neither the victims nor the perpetrators. When the Germans rounded up more than a thousand Jews in Rome in October 1943, he made no public protest, though in the following months thousands of Roman Jews found refuge in convents, monasteries and Church buildings, including Vatican properties. Popular praise of him in 1945 turned to sharp criticism after Rolf Hochhuth's play The Deputy (1963).",
          "Historians are still divided. His defenders argue that he chose quiet diplomacy and practical rescue because public denunciation would have brought reprisals, as the Dutch case seemed to show, and that the Church saved many lives. His critics argue that he put the Church's institutional interests and his fear of Communism ahead of a moral witness that only he could give, and that he knew of the mass killings by 1942. Both sides have relied on the eleven volumes of wartime documents the Vatican published between 1965 and 1981.",
          "On March 2, 2020, the Vatican opened its archives for the whole pontificate of Pius XII to scholars. Researchers have since published new material, and books based on the archives have reached different conclusions: the American historian David Kertzer, for example, has argued that the documents confirm a policy shaped by caution and self-interest, while other scholars working in the same files have stressed the scale of the Vatican's aid to Jews who asked for help. The archivists themselves warned that a mature judgment would take years. Pius XII was declared Venerable in 2009; his cause for beatification remains open and remains controversial. An honest account says that the question is unsettled.",
        ],
      },
      {
        id: "communism",
        title: "Persecution under Communism",
        kind: "history",
        paragraphs: [
          "After 1945 Communist governments took power across Eastern Europe and in China, and the Churches were their chief organized opponents. In Hungary, Cardinal József Mindszenty was arrested in 1948 and sentenced to life imprisonment after a trial in 1949; freed briefly during the 1956 uprising, he spent fifteen years as a refugee in the United States embassy in Budapest. In Poland, Cardinal Stefan Wyszyński was confined from 1953 to 1956, and in Soviet Ukraine the regime forced the Ukrainian Greek Catholic Church into the Russian Orthodox Church in 1946; its bishops were arrested, and it survived underground until 1989. In China the government set up the Catholic Patriotic Association in 1957 to separate Catholics from Rome.",
          "Cardinal Aloysius Stepinac of Zagreb was tried by the Yugoslav Communist government in 1946 and sentenced to sixteen years. His record is itself contested. He welcomed the creation of the Independent State of Croatia in 1941 and was slow to break with it, but he later protested its racial laws and killings and helped some Jews and Serbs. Catholics honor him as a martyr of Communism, and John Paul II beatified him in 1998; many Serbian Orthodox Christians and some Jewish organizations see him as complicit in the Ustaše regime's crimes. A joint Catholic and Serbian Orthodox commission that studied his life from 2016 to 2017 did not reach agreement.",
        ],
      },
      {
        id: "pius-xii-teaching",
        title: "Pius XII's teaching and the movements of renewal",
        kind: "history",
        paragraphs: [
          "Pius XII's teaching prepared much of what followed. In 1943 Mystici Corporis presented the Church as the Mystical Body of Christ, and Divino Afflante Spiritu encouraged Catholic scholars to study the Bible in its original languages and to attend to its literary forms and historical setting, a major change from the defensive years after the Modernist crisis. Mediator Dei (1947) endorsed the liturgical movement's aim of active participation in the liturgy, and in the 1950s he restored the ancient Easter Vigil and reformed the rites of Holy Week.",
          "On November 1, 1950, after consulting the bishops of the world, Pius XII defined the dogma of the Assumption: that Mary, at the end of her earthly life, was taken up body and soul into heavenly glory (Munificentissimus Deus; CCC 966). Belief in her Assumption, celebrated in East and West as the Dormition since the early Middle Ages, was old; the definition was new. The Orthodox, who keep the feast of the Dormition, share the belief but do not accept a papal definition of it; most Protestants reject it for lack of evidence in Scripture.",
          "Meanwhile theologians, many of them French and German, were recovering the Fathers and the liturgy in what was called ressourcement, a return to the sources. Some of them, such as Henri de Lubac and Yves Congar, fell under suspicion in the 1950s; both later served at the Second Vatican Council and were made cardinals.",
        ],
      },
      {
        id: "vatican-ii",
        title: "The Second Vatican Council",
        kind: "continuity",
        paragraphs: [
          "John XXIII, elected in 1958 at the age of 76 and expected to be a caretaker, announced a general council in January 1959. He opened it on October 11, 1962, saying that the ancient deposit of faith is one thing and the way it is presented is another. More than two thousand bishops took part in four sessions, from every continent, with Protestant and Orthodox observers present. John XXIII died in 1963; Paul VI continued the council and closed it on December 8, 1965.",
          "The council issued sixteen documents. Its four constitutions are the heart of its teaching: Sacrosanctum Concilium (1963) on the liturgy, calling for full and active participation and allowing the vernacular; Lumen Gentium (1964) on the Church, which taught the sacramental nature of the bishops' office and their collegial authority with and under the pope, completing Vatican I, and the universal call to holiness; Dei Verbum (1965) on divine revelation, Scripture and Tradition; and Gaudium et Spes (1965) on the Church in the modern world. The Declaration on Religious Freedom, Dignitatis Humanae (1965), taught that every person has a right, grounded in human dignity, to be free from coercion in religious matters.",
          "How to interpret the council has been debated ever since. Some on both the progressive and the traditionalist side read it as a break with the Church's past, welcoming or deploring the change. In a 2005 address Benedict XVI rejected what he called a “hermeneutic of discontinuity and rupture” and proposed instead a “hermeneutic of reform,” of “renewal in the continuity of the one subject-Church” (Address to the Roman Curia, December 22, 2005). He granted that on some questions, such as religious freedom, earlier positions tied to particular situations had been corrected while the principles remained; many historians stress that the council was also an event that changed how the Church acted, and the balance between continuity and change is still argued in good faith.",
        ],
      },
      {
        id: "ecumenism-1965",
        title: "Other Christians, the Jewish people and 1965",
        kind: "traditions",
        paragraphs: [
          "With the Decree on Ecumenism, Unitatis Redintegratio (1964), the Catholic Church formally joined the work for Christian unity. It acknowledged that people on both sides were to blame for the divisions, spoke of other Christians as brothers and sisters, baptized and joined to Christ, and recognized the true sacraments and apostolic succession of the Orthodox Churches. Protestants who had long led the ecumenical movement, through bodies such as the World Council of Churches (founded 1948), saw a dramatic change; some evangelicals remained wary of what they regarded as unchanged Catholic claims.",
          "Pope Paul VI and Ecumenical Patriarch Athenagoras met in Jerusalem in January 1964, the first such meeting in more than five centuries. On December 7, 1965, the day before the council closed, a joint declaration read in Rome and in Constantinople expressed regret for the offensive words and actions of 1054 and removed the mutual excommunications of that year from the memory of the Church. It did not end the [separation of East and West](/topic/great-schism), but it opened the way to the dialogue that continues today.",
          "Nostra Aetate (1965) was the shortest document of the council and among the most consequential. It spoke with respect of Hinduism, Buddhism and Islam, and in its fourth section it recalled the Church's spiritual bond with the Jewish people, taught that the Jews may not be held collectively responsible for Christ's death or presented as rejected by God, and deplored antisemitism at any time and by anyone. Jewish scholars and leaders have called it a turning point in Jewish–Catholic relations. The next period, [the Church today](/learn/church-history/the-church-today), follows how the council was received.",
        ],
      },
    ],
    figures: [
      { name: "Pius X", dates: "1835–1914; pope 1903–1914", why: "Encouraged frequent communion and led the campaign against Modernism; canonized in 1954." },
      { name: "Benedict XV", dates: "1854–1922; pope 1914–1922", why: "The pope of the First World War, who pleaded for a negotiated peace and organized relief for prisoners and civilians." },
      { name: "Pius XI", dates: "1857–1939; pope 1922–1939", why: "Signed the Lateran Treaty and condemned Fascist, Nazi and Communist ideologies in a series of encyclicals." },
      { name: "Maximilian Kolbe", dates: "1894–1941", why: "Polish Franciscan who gave his life at Auschwitz in place of another prisoner.", topic: "maximilian-kolbe" },
      { name: "Edith Stein (Teresa Benedicta of the Cross)", dates: "1891–1942", why: "Jewish-born philosopher and Carmelite nun killed at Auschwitz after the Dutch bishops' protest.", topic: "teresa-benedicta-of-the-cross" },
      { name: "Bernhard Lichtenberg", dates: "1875–1943", why: "Berlin priest who prayed publicly for persecuted Jews and died on the way to Dachau; beatified in 1996." },
      { name: "Pius XII", dates: "1876–1958; pope 1939–1958", why: "Wartime pope whose public silence on the Holocaust is still debated; defined the Assumption and opened the way to biblical and liturgical renewal." },
      { name: "József Mindszenty", dates: "1892–1975", why: "Hungarian cardinal imprisoned by the Communist regime and a symbol of the persecuted Church in Eastern Europe." },
      { name: "John XXIII", dates: "1881–1963; pope 1958–1963", why: "Called and opened the Second Vatican Council; canonized in 2014." },
      { name: "Paul VI", dates: "1897–1978; pope 1963–1978", why: "Guided the council to its close and lifted the excommunications of 1054 with Patriarch Athenagoras; canonized in 2018." },
    ],
    sources: [
      { title: "Pascendi Dominici Gregis", author: "Pope Pius X", date: "1907", why: "The encyclical that defined and condemned Modernism, essential for understanding the crisis on its own terms.", resource: "st-pascendi" },
      { title: "Mit Brennender Sorge", author: "Pope Pius XI", date: "1937", why: "The encyclical read from German pulpits that condemned the idolizing of race and state and the persecution of the Church.", resource: "ch-mit-brennender-sorge-1937" },
      { title: "Divino Afflante Spiritu", author: "Pope Pius XII", date: "1943", why: "Opened Catholic biblical scholarship to the study of original languages, literary forms and historical context.", resource: "divino-afflante-spiritu" },
      { title: "Munificentissimus Deus", author: "Pope Pius XII", date: "1950", why: "The definition of the Assumption, with the pope's account of the belief's history.", resource: "munificentissimus-deus" },
      { title: "Lumen Gentium", author: "Second Vatican Council", date: "1964", why: "The council's constitution on the Church, central to its teaching on bishops, laity and holiness.", resource: "lumen-gentium" },
      { title: "Nostra Aetate", author: "Second Vatican Council", date: "1965", why: "The declaration that transformed the Church's relationship with the Jewish people and other religions.", resource: "nostra-aetate" },
      { title: "Dignitatis Humanae", author: "Second Vatican Council", date: "1965", why: "The declaration on religious freedom, at the center of the debate over continuity and change.", resource: "st-dignitatis-humanae" },
      { title: "Joint Catholic–Orthodox Declaration", author: "Pope Paul VI and Ecumenical Patriarch Athenagoras I", date: "1965", why: "The text that removed the excommunications of 1054 from the memory of the Church.", resource: "common-declaration-1965" },
    ],
    topics: ["maximilian-kolbe", "teresa-benedicta-of-the-cross", "jose-sanchez-del-rio", "francisco-and-jacinta-marto", "assumption", "great-schism", "catholic-and-orthodox-differences"],
    studies: [
      "/learn/studies/church-history-councils/vatican-ii",
      "/learn/studies/ecumenism-orthodoxy-religions/church-and-jewish-people",
      "/learn/studies/ecumenism-orthodoxy-religions/catholic-principles-of-ecumenism",
      "/learn/studies/church-mary-saints/immaculate-conception-and-assumption",
    ],
    resources: ["st-we-remember-1998", "bk-omalley-vatican-ii", "video-cc-vatican-ii", "st-b16-curia-2005", "st-mystici-corporis", "st-mediator-dei", "sacrosanctum-concilium", "dei-verbum"],
  },

  // ───────────────────────────────────────────── 12
  {
    slug: "the-church-today",
    short:
      "Since 1965 the Church has worked to receive Vatican II amid decline in the West, rapid growth in Africa and Asia, the abuse crisis and renewed hopes for Christian unity.",
    intro: [
      "The six decades since the Second Vatican Council have been a time of reform, argument, suffering and growth. The Church changed its liturgy, opened dialogue with other Christians and other religions, and produced a new Catechism. It also saw a sharp fall in religious practice across much of the West, a shift of its center of gravity toward Africa, Asia and Latin America, and the exposure of sexual abuse by clergy and of its concealment by Church leaders.",
      "This page describes recent history, much of which is still argued over. It tries to set out the disagreements inside the Church fairly, to keep to public facts about people who are living, and to avoid taking sides in political debates. It continues the story from [the world wars and the Second Vatican Council](/learn/church-history/wars-and-vatican-ii).",
    ],
    sections: [
      {
        id: "paul-vi",
        title: "Paul VI and the first years after the council",
        kind: "history",
        paragraphs: [
          "Paul VI (pope 1963–1978) carried out the council's reforms. The most visible was the liturgy. In 1969 he promulgated a revised Roman Missal, whose Order of Mass came into use that year and whose full Latin edition appeared in 1970; it was soon celebrated almost everywhere in the vernacular, with a wider selection of Scripture readings, new eucharistic prayers and the priest usually facing the people. For many Catholics the reform brought the Mass closer; for others it was a painful break with a rite they loved. The Catechism distinguishes an unchangeable part of the liturgy, which is divinely instituted, from parts the Church may adapt (CCC 1205).",
          "In 1968 Paul VI issued Humanae Vitae, reaffirming that artificial contraception is morally wrong, although a majority of the advisory commission he had consulted had recommended a change. Its reception was the most divided of any modern encyclical. Many theologians dissented publicly, several bishops' conferences issued pastoral statements that stressed conscience, and surveys have long shown that many Catholics in Western countries do not follow it. Others, including John Paul II in his theology of the body, defended and developed its teaching, and its supporters regard its warnings about the consequences of separating sex from procreation as prophetic.",
          "These years also saw tens of thousands of priests and religious leave their ministry, a steep fall in vocations in Europe and North America, and the beginning of a long decline in Mass attendance there. Paul VI's 1975 exhortation on evangelization, Evangelii Nuntiandi, insisted that the Church exists to evangelize, and it shaped much of what his successors would say.",
        ],
      },
      {
        id: "liturgy-debates",
        title: "Debates over the liturgy",
        kind: "history",
        paragraphs: [
          "Opposition to the liturgical reform and to parts of the council's teaching, especially on religious freedom and ecumenism, gathered around Archbishop Marcel Lefebvre, who founded the Society of St. Pius X in 1970. In 1988 he consecrated four bishops without papal permission, and Rome declared that he and they had incurred excommunication. Benedict XVI lifted the excommunications of the four surviving bishops in 2009, but the Society still has no regular canonical status in the Church.",
          "Most Catholics attached to the older Mass did not follow Lefebvre. John Paul II allowed bishops to permit it in 1984 and 1988, and in 2007 Benedict XVI's Summorum Pontificum allowed any priest of the Latin rite to celebrate with the 1962 Missal, calling it an extraordinary form of the one Roman rite; in an accompanying letter he wrote that what earlier generations held as sacred remains sacred. In 2021 Pope Francis's Traditionis Custodes reversed that policy, made the reformed liturgy the unique expression of the Roman rite and placed celebrations of the older Mass under the bishops' strict control. In his accompanying letter he said the older form was being used to reject the council and to divide the Church.",
          "Each side has serious reasons. Supporters of the older form point to its reverence, its continuity with centuries of Catholic worship and the young families it attracts, and they felt Traditionis Custodes as a harsh restriction. Supporters of the reform point to the council's clear call for liturgical renewal and to the danger of two rival rites expressing two rival views of the Church. Both appeal to the same principle: that the Church's worship must hand on the faith faithfully. For the long history of the rite, see [how the liturgy developed](/learn/studies/sacraments-liturgy-spirituality/development-of-the-liturgy).",
        ],
      },
      {
        id: "john-paul-ii",
        title: "John Paul II",
        kind: "history",
        paragraphs: [
          "Karol Wojtyła, archbishop of Kraków, was elected in October 1978 as John Paul II, the first non-Italian pope since 1523. His 1979 visit to Poland, where millions came to his Masses, is widely seen as helping to inspire the Solidarity movement of 1980, and historians generally give him a significant part, alongside many others, in the peaceful end of Communist rule in Eastern Europe in 1989. He survived an assassination attempt in 1981. He traveled to more than a hundred countries, began World Youth Day in the mid-1980s, and canonized and beatified more people than all his predecessors in recent centuries combined.",
          "His teaching was vast. In 1992 he published the [Catechism of the Catholic Church](/topic/what-is-the-catechism), the first universal catechism since the Roman Catechism of 1566, built like it on the Creed, the sacraments, the commandments and the Lord's Prayer. His 1995 encyclical Ut Unum Sint described the Church's commitment to ecumenism as irrevocable and invited other Christians into a patient dialogue about how the pope's ministry of unity might be exercised. He was the first pope known to have visited a synagogue (Rome, 1986), and he gathered religious leaders to pray for peace at Assisi the same year.",
          "On March 12, 2000, at a Lenten Mass in St. Peter's he led a Day of Pardon, confessing the sins of Christians through the centuries, including violence in the service of truth, divisions among Christians, sins against the Jewish people and against the dignity of women and of peoples: “We humbly ask forgiveness for the part which each of us has had in these evils” (Homily, Day of Pardon, 2000). The International Theological Commission's study Memory and Reconciliation explained the theology behind it. Later that month he prayed at the Western Wall in Jerusalem. He died on April 2, 2005, and was canonized in 2014.",
        ],
      },
      {
        id: "abuse-crisis",
        title: "The abuse crisis",
        kind: "difficult",
        paragraphs: [
          "The gravest chapter of this period is the sexual abuse of children and vulnerable adults by Catholic clergy, religious and Church workers, and the failure of many bishops and superiors to stop it. Cases had surfaced in several countries since the 1980s, but in January 2002 reporting by the Boston Globe showed how the Archdiocese of Boston had moved abusive priests from parish to parish. The U.S. bishops adopted the Charter for the Protection of Children and Young People that June. The John Jay College of Criminal Justice, commissioned by the bishops, reported in 2004 that 4,392 priests had faced allegations, not withdrawn or known to be false, of abusing minors between 1950 and 2002, about four percent of priests serving in those years, and that 10,667 people had made such allegations; a second study in 2011 examined causes and context.",
          "Ireland's state inquiries, including the Ferns Report (2005), the Ryan Report (2009) on residential institutions, the Murphy Report (2009) on the Archdiocese of Dublin and the Cloyne Report (2011), documented abuse and its concealment on a large scale. In August 2018 a Pennsylvania grand jury reported that more than 300 priests in six dioceses had abused more than a thousand identifiable children over about seventy years. Inquiries in Germany, France, Australia, Chile and elsewhere found similar patterns. In 2019 Theodore McCarrick, a former cardinal, was dismissed from the clerical state after being found guilty of abuse. Behind every number are people whose lives were deeply harmed, often as children, and whose accounts were for too long disbelieved.",
          "The response has been slow and uneven. Benedict XVI met survivors and in 2010 wrote to the Catholics of Ireland acknowledging grave failures; a 2022 report for the Archdiocese of Munich criticized the handling of cases under several of its archbishops, including him, and he asked forgiveness of victims. In 2019 Pope Francis summoned the heads of bishops' conferences to Rome and issued Vos Estis Lux Mundi, which requires clergy and religious to report abuse and its cover-up, including by bishops; it was made permanent in revised form in 2023. Many survivors and advocates say accountability, especially for bishops, remains incomplete, and the Church's own teaching that it is “at once holy and always in need of purification” (CCC 827) offers no excuse. For help, reporting and more, see [the Church's abuse scandals](/topic/abuse-crisis).",
        ],
      },
      {
        id: "benedict-xvi",
        title: "Benedict XVI",
        kind: "history",
        paragraphs: [
          "Joseph Ratzinger, a theologian at the council and for twenty-three years prefect of the Congregation for the Doctrine of the Faith, was elected on April 19, 2005, as Benedict XVI. His first encyclical, Deus Caritas Est (2005), was on God's love; his teaching often returned to the harmony of faith and reason, as in his 2006 lecture at Regensburg. He wrote a three-volume study of Jesus of Nazareth, permitted wider use of the older Mass, and in 2009 provided for ordinariates that allow groups of Anglicans to enter full communion while keeping parts of their heritage.",
          "On February 11, 2013, he announced in Latin that he would resign, explaining that for governing the Church “both strength of mind and body are necessary” and that his had declined (Declaratio, 2013). The see became vacant on February 28, 2013. No pope had resigned since Gregory XII in 1415, who did so to end the Western Schism. Benedict lived on as pope emeritus in the Vatican and died on December 31, 2022.",
        ],
      },
      {
        id: "francis-and-leo",
        title: "Francis and Leo XIV",
        kind: "history",
        paragraphs: [
          "Jorge Mario Bergoglio, archbishop of Buenos Aires, was elected on March 13, 2013, the first pope from the Americas and the first Jesuit pope, and took the name Francis. He stressed mercy, the poor and the peripheries. His encyclical Laudato Si' (2015) placed care for creation within Catholic social teaching, and Fratelli Tutti (2020) addressed fraternity and social friendship. He made synodality, the whole Church listening and discerning together, a central theme, culminating in the Synod of Bishops on synodality of 2021–2024 (see [collegiality and synodality](/learn/studies/church-mary-saints/collegiality-and-synodality)).",
          "Several of his decisions were debated inside the Church. Amoris Laetitia (2016), after two synods on the family, opened the possibility, in some cases and after discernment, of sacramental life for divorced and civilly remarried Catholics; supporters saw pastoral wisdom in continuity with earlier teaching, while critics, including four cardinals who submitted formal questions (dubia) in 2016, argued that it was ambiguous or in tension with earlier teaching. Traditionis Custodes and the 2023 declaration on blessings, Fiducia Supplicans, also drew strong reactions from different parts of the Church. Francis died on April 21, 2025, Easter Monday.",
          "On May 8, 2025, the cardinals elected Robert Francis Prevost, born in Chicago in 1955, a friar of the Order of St. Augustine who had served for many years as a missionary and later as bishop in Peru and, from 2023, as prefect of the Dicastery for Bishops. He took the name Leo XIV, the first pope from the United States, and said he chose it in part to recall Leo XIII and Rerum Novarum at a time of a new industrial revolution. His first major document, Dilexi Te (2025), was on love for the poor, and his first encyclical, Magnifica Humanitas (2026), addressed the human person in the age of artificial intelligence.",
        ],
      },
      {
        id: "global-church",
        title: "A world Church",
        kind: "history",
        paragraphs: [
          "The Church's numbers have shifted dramatically. In much of Europe, North America, Australia and parts of Latin America, Mass attendance, baptisms, church weddings and vocations have fallen steeply since the 1960s, and many parishes have closed or merged. In Latin America, surveys by the Pew Research Center and others have documented large movements of Catholics to evangelical and Pentecostal churches, which have grown fast by offering close-knit communities and a vivid experience of the Holy Spirit.",
          "Meanwhile the Church has grown rapidly in sub-Saharan Africa and in parts of Asia. According to the Vatican's statistical yearbook (Annuarium Statisticum Ecclesiae, figures for 2023, published in 2025), there were about 1.406 billion Catholics in the world; Africa's Catholic population grew by about 3.3 percent between 2022 and 2023, and Africa now accounts for about one-fifth of the world's Catholics, about as many as Europe. Seminaries in countries such as Nigeria and India have many candidates, and priests from Africa and Asia now serve parishes in Europe and North America.",
          "Christians in many places also face persecution or violence for their faith, and Catholic martyrs of this period include Archbishop Óscar Romero of San Salvador, killed while celebrating Mass in 1980 and canonized in 2018. New saints have also come from ordinary modern lives, such as Mother Teresa of Calcutta (canonized 2016) and the teenager Carlo Acutis (canonized 2025).",
        ],
      },
      {
        id: "christian-unity",
        title: "Seeking Christian unity",
        kind: "traditions",
        paragraphs: [
          "The dialogues begun after the council have borne real fruit. At Augsburg on October 31, 1999, the Catholic Church and the Lutheran World Federation put their names to the Joint Declaration on the Doctrine of Justification. The two churches found a basic consensus that sinners are accepted by God through grace alone, in faith in Christ, and judged that the sixteenth-century condemnations do not strike the teaching as the declaration presents it. Methodist, Reformed and Anglican bodies later affirmed it. Remaining differences, for example on the Church, ministry and the Eucharist, are acknowledged openly (see [justification and the Joint Declaration](/learn/studies/creation-grace-salvation/justification-doctrine)). In 2016 Pope Francis joined Lutheran leaders in Lund, Sweden, to begin the commemoration of the Reformation's five hundredth anniversary.",
          "With the Orthodox, an official theological dialogue began in 1980 and has produced common texts on the sacraments, on primacy and on synodality, such as the Ravenna document (2007) and the Chieti document (2016). Many Orthodox remain wary of papal claims and of the Eastern Catholic Churches, and relations with individual Orthodox Churches have had difficult periods. Agreements with the Oriental Orthodox (1973, 1984) and the Assyrian Church of the East (1994) recognized that, despite different formulas inherited from the fifth century, both sides confess the same faith in Christ. In November 2025 Pope Leo XIV and Ecumenical Patriarch Bartholomew prayed together at İznik, the ancient Nicaea, for the 1700th anniversary of the Council of Nicaea, and signed a joint declaration committing their Churches to continued dialogue toward full communion and to seeking a common date for Easter.",
        ],
      },
      {
        id: "continuity-today",
        title: "The same Church through change",
        kind: "continuity",
        paragraphs: [
          "Catholics see continuity running through all these changes. The bishop of Rome is the latest in a list of successors of Peter that the Church has kept since Irenaeus wrote his list about 180, though historians note that the earliest names on that list are thinly documented, and many think Rome was led by a group of presbyters before a single presiding bishop emerged, perhaps in the mid-second century. Bishops are still ordained by bishops; the Creed of Nicaea and Constantinople is still confessed at Sunday Mass and was prayed again by Catholics and Orthodox together at Nicaea in 2025; the Catechism of 1992 is full of quotations from the Fathers and the councils of every century. The Catholic Church reads this as one Church, the Church Christ founded on the apostles, handing on the same faith while it comes to understand it more deeply (CCC 66).",
          "The Orthodox also claim apostolic succession and the same Fathers and councils, and many read the modern papacy as a departure from the first millennium; Protestants generally locate continuity in faithfulness to the Scriptures rather than in an unbroken line of bishops, and many judge later Catholic dogmas to be additions. The Catholic Church has also learned to speak of its own failures. Memory and Reconciliation (2000) distinguished the holiness of the Church from the sins of its members, and asked Catholics to remember those sins honestly. That honesty, which this history has tried to practice, is itself part of the continuity the Church claims: a Church that has always been made up of saints and sinners, and that is called to ongoing conversion (CCC 827).",
        ],
      },
    ],
    figures: [
      { name: "Paul VI", dates: "1897–1978; pope 1963–1978", why: "Implemented the council, promulgated the revised Roman Missal and wrote Humanae Vitae; canonized in 2018." },
      { name: "Óscar Romero", dates: "1917–1980", why: "Archbishop of San Salvador who defended the poor and was killed at the altar; canonized in 2018." },
      { name: "Teresa of Calcutta", dates: "1910–1997", why: "Founder of the Missionaries of Charity, whose care for the dying poor made her one of the best-known Christians of the century.", topic: "teresa-of-calcutta" },
      { name: "John Paul II", dates: "1920–2005; pope 1978–2005", why: "Polish pope who helped shape the end of Communism, published the Catechism and led the Day of Pardon of 2000; canonized in 2014." },
      { name: "Benedict XVI", dates: "1927–2022; pope 2005–2013", why: "Theologian pope who proposed the hermeneutic of reform for reading Vatican II and resigned in 2013." },
      { name: "Bartholomew I", dates: "born 1940; Ecumenical Patriarch since 1991", why: "Orthodox leader who has worked closely with recent popes on dialogue and on care for creation." },
      { name: "Francis", dates: "1936–2025; pope 2013–2025", why: "First pope from the Americas, who emphasized mercy, the poor, care for creation and synodality." },
      { name: "Carlo Acutis", dates: "1991–2006", why: "Italian teenager devoted to the Eucharist, canonized in 2025 as one of the first saints of the digital age.", topic: "carlo-acutis" },
      { name: "Leo XIV", dates: "born 1955; pope since 2025", why: "Robert Francis Prevost, a Chicago-born Augustinian and former missionary bishop in Peru, elected on May 8, 2025." },
    ],
    sources: [
      { title: "Humanae Vitae", author: "Pope Paul VI", date: "1968", why: "The encyclical on the transmission of life whose divided reception marked the post-conciliar Church.", resource: "humanae-vitae" },
      { title: "Fidei Depositum", author: "Pope John Paul II", date: "1992", why: "The apostolic constitution that published the Catechism of the Catholic Church and explained its purpose.", resource: "fidei-depositum" },
      { title: "Ut Unum Sint", author: "Pope John Paul II", date: "1995", why: "The encyclical on ecumenism that invited other Christians to help rethink how the papal primacy is exercised.", resource: "ut-unum-sint" },
      { title: "Joint Declaration on the Doctrine of Justification", author: "Catholic Church and Lutheran World Federation", date: "1999", why: "The agreement on the central doctrinal issue of the Reformation.", resource: "joint-declaration-justification" },
      { title: "Memory and Reconciliation: The Church and the Faults of the Past", author: "International Theological Commission", date: "1999 (published 2000)", why: "The theological study behind the Day of Pardon, on how the Church can acknowledge the sins of its members.", resource: "ch-memory-and-reconciliation" },
      { title: "Homily for the Day of Pardon", author: "Pope John Paul II", date: "March 12, 2000", why: "The pope's own words as he asked forgiveness for the sins of Christians through the centuries.", resource: "ch-day-of-pardon-2000" },
      { title: "Declaratio", author: "Pope Benedict XVI", date: "February 10, 2013 (announced February 11)", why: "The brief Latin declaration in which a pope resigned for the first time in nearly six centuries.", resource: "ch-benedict-declaratio-2013" },
      { title: "Joint Declaration of Pope Leo XIV and Ecumenical Patriarch Bartholomew I", author: "Pope Leo XIV and Ecumenical Patriarch Bartholomew I", date: "November 29, 2025", why: "Signed after the Nicaea anniversary, it commits both Churches to dialogue toward full communion and a common Easter.", resource: "ch-leo-bartholomew-2025" },
    ],
    topics: ["abuse-crisis", "what-is-the-catechism", "teresa-of-calcutta", "carlo-acutis", "what-is-the-pope", "catholic-and-protestant-differences", "catholic-and-orthodox-differences", "faith-and-works"],
    studies: [
      "/learn/studies/sacraments-liturgy-spirituality/development-of-the-liturgy",
      "/learn/studies/creation-grace-salvation/justification-doctrine",
      "/learn/studies/church-mary-saints/collegiality-and-synodality",
      "/learn/studies/ecumenism-orthodoxy-religions/catholic-orthodox-dialogue",
    ],
    resources: ["laudato-si", "amoris-laetitia", "vos-estis-lux-mundi", "letter-to-the-people-of-god", "st-summorum-pontificum", "st-traditionis-custodes-letter", "st-itc-synodality", "st-bishop-of-rome-2024"],
  },
];

export const newResources: NewResource[] = [
  {
    id: "ch-in-supremo-1839",
    type: "document",
    title: "In Supremo Apostolatus (Condemning the Slave Trade)",
    source: "Pope Gregory XVI (Papal Encyclicals Online)",
    year: 1839,
    url: "https://www.papalencyclicals.net/greg16/g16sup.htm",
    note: "Condemns the slave trade and forbids clergy and laity to defend it as permissible; it addresses the trade rather than slaveholding as such.",
  },
  {
    id: "ch-syllabus-of-errors-1864",
    type: "document",
    title: "The Syllabus of Errors",
    source: "Pope Pius IX (Papal Encyclicals Online)",
    year: 1864,
    url: "https://www.papalencyclicals.net/pius09/p9syll.htm",
    note: "The list of eighty propositions condemned in earlier papal documents, issued with Quanta Cura; proposition 80 on progress, liberalism and modern civilization.",
  },
  {
    id: "ch-mit-brennender-sorge-1937",
    type: "document",
    title: "Mit Brennender Sorge (On the Church and the German Reich)",
    source: "Pope Pius XI (Vatican)",
    year: 1937,
    url: "https://www.vatican.va/content/pius-xi/en/encyclicals/documents/hf_p-xi_enc_14031937_mit-brennender-sorge.html",
    note: "Encyclical of March 14, 1937, to the bishops of Germany, condemning the idolizing of race, people and state and the persecution of the Church.",
  },
  {
    id: "ch-memory-and-reconciliation",
    type: "document",
    title: "Memory and Reconciliation: The Church and the Faults of the Past",
    source: "International Theological Commission (Vatican)",
    year: 2000,
    url: "https://www.vatican.va/roman_curia/congregations/cfaith/cti_documents/rc_con_cfaith_doc_20000307_memory-reconc-itc_en.html",
    note: "Dated December 1999 and published March 2000; the theological basis for the Jubilee 'purification of memory', with sections on Christian divisions, the use of force in the service of truth, and Christians and Jews.",
  },
  {
    id: "ch-day-of-pardon-2000",
    type: "document",
    title: "Homily for the Day of Pardon",
    source: "Pope John Paul II (Vatican)",
    year: 2000,
    url: "https://www.vatican.va/content/john-paul-ii/en/homilies/2000/documents/hf_jp-ii_hom_20000312_pardon.html",
    note: "Homily of March 12, 2000, in which the pope asked forgiveness for the sins of Christians through the centuries.",
  },
  {
    id: "ch-benedict-declaratio-2013",
    type: "document",
    title: "Declaratio (Declaration of Resignation)",
    source: "Pope Benedict XVI (Vatican)",
    year: 2013,
    url: "https://www.vatican.va/content/benedict-xvi/en/speeches/2013/february/documents/hf_ben-xvi_spe_20130211_declaratio.html",
    note: "Signed February 10 and announced February 11, 2013; the see became vacant on February 28, 2013, at 20:00.",
  },
  {
    id: "ch-leo-bartholomew-2025",
    type: "document",
    title: "Joint Declaration of the Holy Father Leo XIV and His Holiness Bartholomew I",
    source: "Pope Leo XIV and Ecumenical Patriarch Bartholomew I (Vatican)",
    year: 2025,
    url: "https://www.vatican.va/content/leo-xiv/en/travels/2025/documents/20251129-dichiarazione-congiunta.html",
    note: "Signed at the Phanar, Istanbul, on November 29, 2025, after the Nicaea 1700th-anniversary prayer; commits to dialogue toward full communion, rejection of violence in the name of religion, and a common date for Easter.",
  },
];
