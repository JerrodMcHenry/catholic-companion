// Learn › Mary, Saints & Martyrs: saint and martyr profiles (Phase 6B, Release 1; docs/saints-and-martyrs-plan.md).
// Every status, date, age and feast is verified against the Dicastery for the Causes of Saints, the Vatican, or a
// primary source; the sources and the uncertainties are listed in docs/evidence/saints.md. Quotations appear only
// when traced to a primary or official source. Young martyrs' pages follow the safeguarding rules in §7 of the plan:
// no violence described, death never romanticized, and the note for young readers shown on every one.

import type { Topic } from "../types";
import { bible, ccc } from "./refs";

const cat = "mary-and-the-saints";

// Batch B: Young Saints & Martyrs. Eight who were not martyrs, then four young martyrs.
const young: Topic[] = [
  {
    slug: "carlo-acutis",
    title: "St. Carlo Acutis",
    question: "Who was St. Carlo Acutis?",
    alsoKnownAs: ["Carlo Acutis"],
    category: cat,
    keywords: ["Carlo Acutis", "Acutis", "Carlo", "teen saint", "teenage saint", "saint who used computers", "computer saint", "computers", "internet", "technology", "website", "video games", "Eucharistic miracles", "patron of the internet", "Milan", "Assisi", "leukemia", "saint for teenagers", "high school student"],
    summary:
      "Carlo Acutis was an Italian teenager who loved Jesus in the Eucharist, his family and friends, computers, and people in need. He went to Mass every day, used his computer skills to share his faith, and died of leukemia in 2006, at 15. Pope Leo XIV canonized him in 2025.",
    explanation: [
      "Family, school and faith: Carlo was born in London on 3 May 1991 to Italian parents, Andrea Acutis and Antonia Salzano, and grew up in Milan. Pope Leo XIV said that Carlo met Jesus first in his family, then at school, and above all in the sacraments celebrated in his parish. He received his First Communion at seven, earlier than usual, with special permission, and from then on went to Mass every day when he could.",
      "Friends and computers: at 14 he started at a Jesuit high school in Milan. Friends remembered his cheerfulness, and he was always ready to help classmates and family members with computers. He worked on his parish's website and on a website for his school's volunteering, and he designed an international exhibition on Eucharistic miracles, to help people understand that Jesus is truly present in the Eucharist.",
      "Faith in action: he helped prepare younger children for Confirmation by teaching catechism in his parish, and he helped homeless people and the poor, partly with his own pocket money. On family holidays in Assisi he came to love St. Francis, and learned from him to respect creation and to care for the poorest.",
      "Prayer: the Eucharist was the center of his life. He also prayed the Rosary, went to Confession regularly, and spent time in Eucharistic adoration. Pope Leo XIV described how Carlo naturally wove prayer, sport, study and charity together in his everyday life.",
      "Illness: in October 2006 Carlo became seriously ill with an aggressive form of leukemia. According to the official account of his cause, before he went into hospital he offered his life to God for the Pope and for the Church. The nurses and doctors who cared for him were struck by his peace. He died in Monza on 12 October 2006, and is buried in Assisi.",
      "Why the Church honors him: Pope Francis declared him Venerable in 2018, recognizing that he had lived the Christian virtues to a heroic degree. He was beatified in Assisi in 2020, after the Church recognized the healing of a young boy in Brazil, and canonized together with Pier Giorgio Frassati on 7 September 2025, after the recognized healing of a young woman from Costa Rica who was studying in Florence.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1324", url: ccc("__P3X") },
        { paragraphs: "2013", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "John 6:51", url: bible("john/6") },
        { passage: "Matthew 25:35–40", url: bible("matthew/25") },
      ],
      documents: ["homily-canonization-acutis-frassati"],
    },
    resources: ["ds-carlo-acutis", "video-ascension-carlo-acutis", "video-focus-carlo-acutis", "video-ewtn-carlo-acutis-documentary"],
    related: ["pier-giorgio-frassati", "real-presence", "eucharistic-adoration", "francis-of-assisi", "chiara-badano", "what-is-a-saint"],
    profile: {
      status: "Saint",
      lived: "1991–2006",
      ageAtDeath: "15",
      region: "Italy (born in London)",
      era: "Modern",
      vocation: "High school student",
      young: true,
      feast: "October 12",
      honored: "Beatified 10 October 2020 by Pope Francis; canonized 7 September 2025 by Pope Leo XIV",
      history:
        "His life is recent and well documented by his family, teachers and friends, and by the official cause. Many sayings attributed to him online cannot be traced. In the canonization homily (7 September 2025), Pope Leo XIV recalled two of his sayings: that time spent before the Eucharist makes us saints as surely as time in the sun gives us a tan, and that his life should point not to himself but to God. The Dicastery for the Causes of Saints' biography records that he saw the Eucharist as his direct road to heaven. He is sometimes called a “patron of the internet”: that is a popular nickname, not a title the Church has given him.",
      lessons: [
        "Technology can serve love. Carlo did not have to give up computers to be holy; he used his gifts to help his friends and to share what he loved most. You can ask yourself how your phone, games and time online help you love God and other people, and when they get in the way.",
        "Holiness is lived in ordinary days. Carlo went to school, played sport, had friends and prayed. Pope Leo XIV said that he and Pier Giorgio Frassati grew in love for God and others through simple things that anyone can do: Mass when you can, prayer, Confession, and small, often hidden acts of kindness.",
        "When life is hard. Carlo's illness was not a test or a reward from God. He met it with trust in God, surrounded by his family and cared for by his doctors. If you or someone you love is seriously ill, you can bring it to God honestly, and let others care for you.",
      ],
    },
  },
  {
    slug: "dominic-savio",
    title: "St. Dominic Savio",
    question: "Who was St. Dominic Savio?",
    alsoKnownAs: ["Domenico Savio", "Dominic Savio"],
    category: cat,
    keywords: ["Dominic Savio", "Domenico Savio", "Savio", "Don Bosco", "John Bosco", "Salesians", "Oratory", "student saint", "boy saint", "teen saint", "patron of students", "Company of the Immaculate Conception", "friendship", "peacemaker", "Turin", "Piedmont"],
    summary:
      "Dominic Savio was an Italian boy who became a student of St. John Bosco in Turin. Cheerful, prayerful and a peacemaker among his friends, he gathered other boys to help one another grow closer to God. He died of illness at home in 1857, aged 14. He was not a martyr: his holiness was lived at school, among friends and in prayer.",
    explanation: [
      "A poor family: Dominic was born on 2 April 1842 in Riva, near Chieri, south of Turin, into a poor and devout family. Even as a small boy he loved to pray and to serve at Mass.",
      "Don Bosco's school: at 12 he was accepted by the priest John Bosco, later St. John Bosco, at his Oratory in Turin, a home and school for boys. There, the Church's account of his life says, he learned from his teacher that the joy of serving God and helping others love him is itself a way of sharing the Gospel. He studied hard and was known for being joyful rather than gloomy.",
      "Friendship and courage: in 1856 he gathered some of his friends into the Company of the Immaculate Conception, to help one another pray, receive the sacraments, avoid sin and look after newcomers. He stood up to boys who were behaving badly, firmly but kindly, and stepped in to calm fights.",
      "His death: Dominic's health was always fragile. In 1857 he became seriously ill, returned home to his family, and died in Mondonio on 9 March 1857, aged 14.",
      "Why the Church honors him: Don Bosco wrote his life soon after his death. Pope Pius XII beatified him in 1950 and canonized him on 12 June 1954. The Church honors him as a confessor, a saint who was not a martyr, whose holiness was lived in school, friendship and prayer.",
    ],
    teaching: {
      catechism: [{ paragraphs: "2013", url: ccc("__P71") }],
      scripture: [
        { passage: "1 Timothy 4:12", url: bible("1timothy/4") },
        { passage: "Matthew 5:9", url: bible("matthew/5") },
      ],
    },
    resources: ["ds-domenico-savio"],
    related: ["carlo-acutis", "stanislaus-kostka", "confession", "how-to-go-to-confession", "the-rosary", "what-is-a-saint"],
    profile: {
      status: "Saint",
      lived: "1842–1857",
      ageAtDeath: "14",
      region: "Italy (Piedmont)",
      era: "Modern (19th century)",
      vocation: "Student at Don Bosco's Oratory",
      young: true,
      feast: "May 6 (the Dicastery lists March 9, the day of his death, and May 6, where his memorial is kept)",
      honored: "Beatified 5 March 1950 and canonized 12 June 1954 by Pope Pius XII",
      history:
        "The main source for his life is the biography written by his teacher, St. John Bosco, in 1859, which is warm and edifying in style. His dates, his school, the Company of the Immaculate Conception and his death are well documented.",
      lessons: [
        "Holiness can be joyful. Dominic's friends remembered his cheerfulness. Being close to God does not mean being serious all the time; it means doing ordinary things, like studying and playing, with love.",
        "Friends can help each other be good. The Company of the Immaculate Conception was a group of friends who prayed together and looked out for the new boys. You can be that kind of friend: kind to someone who is left out, honest, and willing to calm an argument rather than make it worse.",
        "Courage is kind. Dominic stood up to wrong behavior firmly but without cruelty. If something at school is wrong or unsafe, telling a teacher or a parent is a brave and loving thing to do.",
      ],
    },
  },
  {
    slug: "francisco-and-jacinta-marto",
    title: "Sts. Francisco and Jacinta Marto",
    question: "Who were Sts. Francisco and Jacinta Marto?",
    alsoKnownAs: ["The children of Fátima", "Shepherd children of Fátima"],
    category: cat,
    keywords: ["Francisco Marto", "Jacinta Marto", "Francisco", "Jacinta", "Fatima", "Fátima", "children of Fatima", "Fatima children", "shepherd children", "Our Lady of Fatima", "Lucia", "Lúcia", "child saints", "1917", "Portugal", "influenza", "Marian apparition", "private revelation"],
    summary:
      "Francisco and Jacinta Marto were a brother and sister from a farming village in Portugal. With their cousin Lúcia they reported seeing an angel in 1916 and Our Lady at Fátima in 1917. Both became seriously ill in the great epidemic that followed the First World War, and died as children, Francisco at 10 and Jacinta at 9. They were canonized in 2017.",
    explanation: [
      "A simple life: the children grew up in Aljustrel, near Fátima, in a family of modest means. They never went to school and could not read or write. They learned their faith at home, from parents who went to Mass every Sunday, prayed together, and cared for the poor. From the ages of 8 and 6, Francisco and Jacinta looked after their family's sheep, with their cousin Lúcia dos Santos.",
      "Fátima: in 1916 the three children said they had seen an angel. From May to October 1917 they reported that Our Lady appeared to them on the 13th of each month, asking them to pray, especially the Rosary, for peace and for sinners. In August a local official held the children for two days, so that month's appearance came later, on the 19th. In 1930 the bishop of Leiria judged the apparitions worthy of belief.",
      "Private revelation: Fátima is a private revelation approved by the Church. Approved private revelations add nothing to the faith that Christ handed on; they can help people live it more fully, and no Catholic is required to believe in them (CCC 67).",
      "Why the Church honors them: St. John Paul II beatified them at Fátima in 2000. Pope Francis canonized them there on 13 May 2017, saying that God's presence became constant in their lives, as their constant prayers for sinners showed. The Church honors them for the holiness of their short lives, not because of the visions themselves.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "67", url: ccc("__PH") },
        { paragraphs: "2674–2678", url: ccc("__P9F") },
      ],
      scripture: [
        { passage: "Matthew 18:1–5", url: bible("matthew/18") },
        { passage: "Luke 1:46–55", url: bible("luke/1") },
      ],
      documents: ["homily-canonization-marto"],
    },
    resources: ["ds-francisco-e-jacinta-marto"],
    related: ["who-is-mary", "the-rosary", "divine-revelation", "bernadette-soubirous", "eucharistic-adoration", "coping-with-grief"],
    profile: {
      status: "Saint",
      lived: "Francisco 1908–1919; Jacinta 1910–1920",
      ageAtDeath: "10 (Francisco) and 9 (Jacinta)",
      region: "Portugal",
      era: "Modern",
      vocation: "Children; shepherds",
      young: true,
      feast: "April 4 (Francisco) and February 20 (Jacinta)",
      honored: "Beatified 13 May 2000 by St. John Paul II; canonized 13 May 2017 by Pope Francis, at Fátima",
      history:
        "Their lives, illness and deaths are well documented. What they saw and heard at Fátima is known mainly through the later memoirs of their cousin, Sister Lúcia. The apparitions are an approved private revelation: Catholics may believe in them, but are not required to.",
      lessons: [
        "Children can be very close to God. Francisco and Jacinta could not read, but they knew how to pray. You do not need to be grown up, or clever, to talk with God and to love him.",
        "Prayer can be quiet or full of care for others. Francisco loved to sit quietly near the tabernacle, to keep “the hidden Jesus” company. Jacinta was moved by the suffering of the poor and of sinners, and prayed for them, and shared her lunch with the poor.",
        "Illness and grief. Both children became very ill, as many people did in the epidemic of 1918 to 1920. Their illness was not a punishment, and children should never try to make themselves suffer. If you are ill or grieving, it is good to let doctors and the people who love you take care of you, and to tell God honestly how you feel.",
      ],
      people: [
        {
          id: "francisco",
          name: "St. Francisco Marto",
          alsoKnownAs: ["Francisco", "Francisco of Fátima", "Francis Marto"],
          facts: "Born 11 June 1908, Aljustrel; died 4 April 1919, aged 10 · Feast: April 4",
          story: [
            "Francisco was calm and peaceful. People remembered how much he loved creation and saw God's beauty in it, and how he kept the peace among his friends when they quarreled. Unlike Jacinta and Lúcia, he said that he saw the angel and the Lady but did not hear them speak.",
            "After 1917 his prayer became quiet and contemplative. Whenever he could, he went off alone to pray, or spent long hours in the parish church near the tabernacle, to keep “the hidden Jesus” company. He wanted to console God, whom he felt was saddened by the world's suffering. He once said that he felt God within him, though he did not know how.",
            "In October 1918 he fell ill during the epidemic that swept the world after the First World War. He grew steadily weaker over the winter, went to Confession on 2 April 1919, and received Communion at home the next day. He died peacefully at home, with his family around him, on 4 April 1919.",
          ],
        },
        {
          id: "jacinta",
          name: "St. Jacinta Marto",
          alsoKnownAs: ["Jacinta", "Jacinta of Fátima"],
          facts: "Born 11 March 1910, Aljustrel; died 20 February 1920, aged 9 · Feast: February 20",
          story: [
            "Jacinta was affectionate and lively, and, the Church's account admits, sometimes stubborn. She loved her cousin Lúcia deeply, and was easily moved both by the beauty of nature and by the suffering of poor and sick people. After 1917 she became generous and thoughtful of others, praying for sinners and for the Pope, and sharing her lunch with the poor.",
            "Pope Francis recalled one of her visions, recorded in Lúcia's memoirs: streets and fields full of people crying out for food, and the Pope praying for them in a church. Her compassion for people in need is at the heart of her holiness.",
            "Jacinta fell ill at the end of 1918. She spent two months in hospital near home in 1919, and in January 1920 was taken to Lisbon to be treated in the best children's hospital in the country. She had an operation there, and spent many hours in prayer before the Blessed Sacrament while she could. She died in the hospital on 20 February 1920, aged 9.",
          ],
        },
      ],
    },
  },
  {
    slug: "chiara-badano",
    title: "Bl. Chiara Badano",
    question: "Who was Bl. Chiara Badano?",
    alsoKnownAs: ["Chiara Luce Badano", "Chiara Luce", "Blessed Chiara Badano"],
    category: cat,
    keywords: ["Chiara Badano", "Chiara Luce", "Badano", "Focolare", "teen saint", "teenage girl saint", "young blessed", "cancer", "bone cancer", "illness", "sport", "tennis", "joy", "Sassello", "Italy", "1990"],
    summary:
      "Chiara Badano was an Italian teenager who loved sport, friends and the outdoors, and who belonged to the Focolare Movement from the age of nine. At 17 she was diagnosed with bone cancer. Through her illness she kept trusting God, and her joy touched everyone who visited her. She died in 1990, just before her 19th birthday, and was beatified in 2010. She is Blessed, not yet canonized.",
    explanation: [
      "An only child: Chiara was born on 29 October 1971 in Sassello, in northern Italy, after her parents had waited eleven years for a child. She grew up loving nature and games, and as a small girl she was already noticed for caring about the children who were left out.",
      "Focolare: at nine she joined the young people's branch of the Focolare Movement, founded by Chiara Lubich, and her parents joined too. From then on she tried, as she put it, to put God first and always say yes to him. She loved her studies and her friends, and she loved sport, especially tennis.",
      "Illness: at 17, during a game of tennis, she felt a sharp pain in her shoulder. Tests showed a serious bone cancer that had already spread. Over the following months she had operations and treatment in Turin, and lost the use of her legs. She kept praying, and many friends who came to comfort her found that she comforted them. Chiara Lubich gave her the name “Luce”, which means light.",
      "Her death: she died at home in the early morning of 7 October 1990, aged 18. Pope Benedict XVI recalled (Angelus, 26 September 2010) that her last words to her mother were a goodbye that asked her to be happy, because Chiara was happy.",
      "Why the Church honors her: Pope Benedict XVI recognized her heroic virtue in 2008, and she was beatified in Rome on 25 September 2010, the first member of the Focolare Movement to be beatified. She is called Blessed. She has not been canonized.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1500–1501", url: ccc("__P4K") },
        { paragraphs: "2013", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "John 15:5", url: bible("john/15") },
        { passage: "Romans 8:35–39", url: bible("romans/8") },
      ],
      documents: ["b16-angelus-chiara-badano"],
    },
    resources: ["ds-chiara-badano", "video-focolare-chiara-badano"],
    related: ["carlo-acutis", "pier-giorgio-frassati", "anointing-of-the-sick", "problem-of-evil", "canonization", "coping-with-grief"],
    profile: {
      status: "Blessed",
      lived: "1971–1990",
      ageAtDeath: "18",
      region: "Italy",
      era: "Modern",
      vocation: "High school student; member of the Focolare Movement",
      young: true,
      feast: "October 29",
      honored: "Beatified 25 September 2010 (Pope Benedict XVI); not canonized",
      history:
        "Her life is recent and well documented by her family, friends and the official cause. She is a Blessed, not a canonized saint: the Church permits her public veneration in particular places while her cause continues.",
      lessons: [
        "Faith and an ordinary teenage life go together. Chiara loved sport, her friends and the outdoors, and she also tried to put God first. Being close to God did not make her less herself.",
        "Joy is not the same as feeling fine. Chiara was seriously ill and often in pain, and she did not pretend otherwise. Her joy came from trusting that God loved her and was with her. Accepting medical care and pain relief is good and right; trust in God and good medicine belong together.",
        "You can be a light for others. Friends who came to cheer her up left encouraged. Visiting someone who is ill, or simply staying with them, is a real act of love.",
      ],
    },
  },
  {
    slug: "stanislaus-kostka",
    title: "St. Stanislaus Kostka",
    question: "Who was St. Stanislaus Kostka?",
    alsoKnownAs: ["Stanisław Kostka", "Stanislas Kostka"],
    category: cat,
    keywords: ["Stanislaus Kostka", "Stanislas Kostka", "Stanisław Kostka", "Kostka", "Jesuit", "Jesuit novice", "Poland", "Polish saint", "patron of novices", "patron of young people", "teen saint", "vocation", "discernment", "family conflict", "Rome", "Vienna"],
    summary:
      "Stanislaus Kostka was a young Polish nobleman who felt called to join the Jesuits, a new religious order, against his father's wishes. At 16 he walked hundreds of miles to follow that call, and was received as a novice in Rome. He died there a few months later, in 1568, and is a patron of young people.",
    explanation: [
      "A noble family: Stanislaus was born in 1550 near Kraków, in Poland, the son of a senator of the kingdom. At 14 he was sent with his older brother Paul to study at the Jesuit college in Vienna.",
      "Pressure at home: his brother and their companions lived in a worldly way, and, according to the accounts of his life, made things hard for Stanislaus because of his serious study and prayer. He kept praying, going to Mass, and studying hard, and he grew convinced that God was calling him to the Society of Jesus. His father would not allow it.",
      "The long walk: according to the accounts of his life, during a serious illness Stanislaus experienced a vision of Mary, who confirmed his vocation. In 1567, at 16, he left Vienna and walked for twenty days to Dillingen in Germany, where the Jesuit St. Peter Canisius received him, and then on to Rome. There St. Francis Borgia, the head of the Jesuits, accepted him as a novice.",
      "Novice: in Rome he did the humblest jobs in the house gladly, and his fellow novices remembered his joy and his love of Mary. Asked what a missionary needs, he answered, according to the Dicastery's account, with good shoes of self-denial, a wide cloak of love for God and neighbor, and a hat of patience against hardship.",
      "His death: he fell ill in the summer of 1568 and died on 15 August, the feast of the Assumption, aged 17. Pope Benedict XIII canonized him in 1726.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2232–2233", url: ccc("__P7V") },
        { paragraphs: "2013", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "1 Samuel 3:1–10", url: bible("1samuel/3") },
        { passage: "Matthew 19:29", url: bible("matthew/19") },
      ],
    },
    resources: ["ds-stanislao-kostka", "video-cisr-stanislaus-kostka"],
    related: ["discovering-your-vocation", "discernment", "dominic-savio", "therese-of-lisieux", "who-is-mary"],
    profile: {
      status: "Saint",
      lived: "1550–1568",
      ageAtDeath: "17 (some sources say 18: he died in his eighteenth year)",
      region: "Poland; Austria; Rome",
      era: "Reformation era (16th century)",
      vocation: "Student; Jesuit novice",
      young: true,
      feast: "August 15, the day of his death (the Dicastery's date); the Jesuits keep his feast on November 13",
      honored: "Beatified 1605 by Pope Paul V; canonized 31 December 1726 by Pope Benedict XIII",
      patronage: "With Sts. Aloysius Gonzaga and John Berchmans, a patron of novices and of young people",
      history:
        "His family, studies, journey to Rome and death are documented. The visions during his illness in Vienna come from the accounts of his life written after his death.",
      lessons: [
        "Following God when people do not understand. Stanislaus loved his family, and his decision hurt his father. The Church teaches that children owe their parents love and respect, and that parents should respect their children's freedom to follow God's call (CCC 2232–2233). Today a young person discerning a vocation does it with prayer, patience and the help of wise adults, not by running away.",
        "Not giving in to pressure. The people around him did not understand why he prayed so much. Most young people know what it is like to be mocked for being different. Stanislaus stayed kind, and stayed himself.",
        "Small jobs done with love. As a novice he gladly did the simplest work in the house. Holiness is often hidden in ordinary tasks.",
      ],
    },
  },
  {
    slug: "therese-of-lisieux",
    title: "St. Thérèse of Lisieux",
    question: "Who was St. Thérèse of Lisieux?",
    alsoKnownAs: ["The Little Flower", "Thérèse of the Child Jesus and the Holy Face", "Therese of Lisieux"],
    category: cat,
    keywords: ["Thérèse of Lisieux", "Therese of Lisieux", "Theresa of Lisieux", "Little Flower", "little way", "Story of a Soul", "Carmelite", "Carmel", "Doctor of the Church", "woman Doctor", "patroness of missions", "France", "Lisieux", "Louis and Zélie Martin", "trust", "spiritual childhood"],
    summary:
      "Thérèse Martin was a French girl who entered a Carmelite convent at 15 and died there of illness at 24, almost unknown. Her autobiography, Story of a Soul, taught millions her “little way”: trusting God like a child and doing small things with great love. She is one of the most loved saints of modern times and a Doctor of the Church.",
    explanation: [
      "Childhood and grief: Thérèse was born in Alençon, France, on 2 January 1873, the youngest daughter of Louis Martin and Zélie Guérin, who are now saints themselves. Her mother died when she was four, and the family moved to Lisieux. She was a sensitive child who cried easily, and the loss of her mother marked her deeply.",
      "A vocation at 15: two of her older sisters became Carmelite nuns, and Thérèse wanted to follow them, but she was too young. On a pilgrimage to Rome in 1887 she boldly asked Pope Leo XIII himself to let her enter at 15. She entered the Carmel of Lisieux on 9 April 1888.",
      "The little way: in the convent she tried to love God and her sisters in small, hidden things: a smile for a sister who annoyed her, a task done without complaint. She saw herself as too small to climb the steep stairs of great holiness, and asked Jesus to lift her like an elevator. Benedict XVI described this as her little way of trust and love.",
      "Darkness and trust: in her last eighteen months she suffered from tuberculosis, and also from a long darkness of faith in which heaven seemed closed to her. She kept choosing to trust and love. She died on 30 September 1897, aged 24. Her last words were, “My God, I love you.”",
      "Why the Church honors her: her autobiography, written because her superiors asked her to, was published after her death and spread around the world. She was canonized in 1925, named Patroness of the Missions by Pope Pius XI, though she never left her convent, and proclaimed a Doctor of the Church by St. John Paul II in 1997.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2558", url: ccc("__P8Z") },
        { paragraphs: "2013", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "Matthew 18:3–4", url: bible("matthew/18") },
        { passage: "1 Corinthians 12:31–13:13", url: bible("1corinthians/13") },
      ],
      documents: ["divini-amoris-scientia", "b16-audience-therese"],
    },
    resources: ["therese-story-of-a-soul", "ds-teresa-di-gesu-bambino-di-lisieux", "video-ascension-therese-little-way", "vid-bishop-barron-on-st-therese-of-lisieux"],
    related: ["doctors-of-the-church", "how-to-pray", "coping-with-grief", "unanswered-prayer", "teresa-of-avila", "discovering-your-vocation"],
    profile: {
      status: "Saint",
      lived: "1873–1897",
      ageAtDeath: "24 (entered Carmel at 15)",
      region: "France",
      era: "Modern (19th century)",
      vocation: "Carmelite nun",
      doctor: "1997",
      young: true,
      feast: "October 1",
      honored: "Beatified 1923 and canonized 17 May 1925 by Pope Pius XI; proclaimed a Doctor of the Church on 19 October 1997 by St. John Paul II",
      patronage: "Patroness of the Missions (Pope Pius XI)",
      history:
        "Her life is thoroughly documented in her own writings, her letters, and the testimony of her sisters. Story of a Soul was edited by her sister Pauline before publication; the original manuscripts have since been published as she wrote them.",
      lessons: [
        "Small things count. You do not have to do something famous to be holy. Thérèse's way is open to anyone: doing ordinary things, like homework, chores, or being patient with a brother or sister, with love for God.",
        "God's love does not depend on how strong you feel. Thérèse was sensitive, grieved her mother, and went through a long time when prayer felt empty. She kept trusting anyway. If prayer feels dry, or you are sad, that does not mean God has left you.",
        "Love is the center. Thérèse wrote that she found her vocation: in the heart of the Church, she would be love. Every vocation, whether as a student, a parent, a priest or a sister, is a way of loving.",
      ],
      words: [
        { text: "I am not dying; I am entering into life.", source: "Letter to Fr. Bellière, 9 June 1897 (Letters 244; French: “Je ne meurs pas, j'entre dans la vie”), our translation; cited by St. John Paul II, Divini Amoris Scientia 5" },
        { text: "My God, I love you.", source: "Her last words, recorded by her sisters (French: “Mon Dieu, je vous aime”), our translation; cited in Divini Amoris Scientia 5" },
      ],
    },
  },
  {
    slug: "pier-giorgio-frassati",
    title: "St. Pier Giorgio Frassati",
    question: "Who was St. Pier Giorgio Frassati?",
    alsoKnownAs: ["Pier Giorgio Frassati", "Man of the Beatitudes"],
    category: cat,
    keywords: ["Pier Giorgio Frassati", "Frassati", "Pier Giorgio", "Verso l'alto", "upwards", "mountains", "hiking", "climbing", "mountaineering", "university student", "engineering", "Turin", "poor", "St. Vincent de Paul", "Catholic Action", "Dominican", "friendship", "young adult saint", "polio"],
    summary:
      "Pier Giorgio Frassati was a university student from Turin who loved mountain climbing, his friends, and Jesus in the Eucharist, and who quietly spent himself serving the poor. He died of polio in 1925, at 24, probably caught while visiting the sick. Pope Leo XIV canonized him in 2025, together with Carlo Acutis.",
    explanation: [
      "A prominent family: Pier Giorgio was born in Turin on 6 April 1901. His father, an agnostic, founded the newspaper La Stampa and became an ambassador; his mother's faith was more a matter of form. His own faith grew at school and in Church groups.",
      "Faith and friendship: he joined Catholic Action, the St. Vincent de Paul Society, the Italian Catholic university students' federation and the Dominican Third Order. He went to Mass and Communion very often, prayed the Rosary, and spent time in adoration. He was also full of fun: he loved hiking and climbing with his friends, and his photographs from the Alps are famous.",
      "Serving the poor: he studied mining engineering, and is remembered as saying he chose it so that he could serve Christ among the miners. He gave his money and his time to people in need, and pulled carts of supplies through the streets of Turin, so that his friends nicknamed him the “Frassati Transport Company”. Most of this he kept hidden, even from his family.",
      "His death: in late June 1925, two exams short of his degree, he fell ill with a sudden polio, probably caught while caring for the poor. He died on 4 July 1925, aged 24. His family were astonished when crowds of poor people they had never met filled the streets for his funeral.",
      "Why the Church honors him: St. John Paul II beatified him in 1990 and called him a man of the Beatitudes. Pope Leo XIV canonized him on 7 September 2025, saying that his joy in living and in being a Christian, shown in prayer, friendship and charity, bore witness to God.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2443–2448", url: ccc("__P8F") },
        { paragraphs: "1324", url: ccc("__P3X") },
      ],
      scripture: [
        { passage: "Matthew 5:1–12", url: bible("matthew/5") },
        { passage: "Matthew 25:31–46", url: bible("matthew/25") },
      ],
      documents: ["homily-canonization-acutis-frassati"],
    },
    resources: ["ds-pier-giorgio-frassati", "video-focus-frassati", "video-ascension-frassati"],
    related: ["carlo-acutis", "what-is-catholic-social-teaching", "money-success-and-generosity", "discovering-your-vocation", "chiara-badano", "real-presence"],
    profile: {
      status: "Saint",
      lived: "1901–1925",
      ageAtDeath: "24",
      region: "Italy",
      era: "Modern",
      vocation: "University student; layman",
      young: true,
      feast: "July 4",
      honored: "Beatified 20 May 1990 by St. John Paul II; canonized 7 September 2025 by Pope Leo XIV",
      history:
        "His life is well documented through his letters, the memories of friends and family, and the official cause, which the Dicastery for the Causes of Saints summarizes. The phrase “Verso l'alto” (“Upwards”) is documented: he wrote it on a photograph of a climb shortly before his death. In the canonization homily (7 September 2025), Pope Leo XIV also recalled his remark that he saw around the poor and the sick a light that the rest of us do not have.",
      lessons: [
        "Friendship and fun belong to holiness. Pier Giorgio's friends remembered him as the life of every hike. A holy life is not a gloomy one.",
        "Love shows itself in action, often unseen. He helped the poor quietly, without seeking praise. You can look for one person this week who needs help, and help without telling anyone.",
        "Your studies and work can serve God. He chose his career to be close to people who worked hard and had little. Whatever you study or do for work can be a way of serving others.",
      ],
      words: [
        { text: "Upwards.", source: "Written on his last photograph, of a climb in the Val di Lanzo (Italian: “Verso l'alto”), our translation; recalled by Pope Leo XIV, 7 September 2025" },
      ],
    },
  },
  {
    slug: "bernadette-soubirous",
    title: "St. Bernadette Soubirous",
    question: "Who was St. Bernadette Soubirous?",
    alsoKnownAs: ["Bernadette of Lourdes", "Marie-Bernarde Soubirous"],
    category: cat,
    keywords: ["Bernadette", "Bernadette Soubirous", "Lourdes", "Our Lady of Lourdes", "Immaculate Conception", "grotto", "Massabielle", "apparition", "private revelation", "poverty", "illness", "asthma", "Sisters of Charity of Nevers", "France", "visionary"],
    summary:
      "Bernadette Soubirous was the eldest daughter of a very poor family in Lourdes, France. In 1858, at 14, she reported that a beautiful Lady appeared to her eighteen times at a grotto by the river, and that the Lady called herself “the Immaculate Conception”. Bernadette later became a religious sister, lived quietly with illness, and died at 35. She was canonized in 1933.",
    explanation: [
      "Poverty and illness: Bernadette was born in Lourdes on 7 January 1844. Her family became so poor that at one point they lived in a single room of a former jail. She suffered from asthma, had little schooling, and could barely read or write, but she loved Mary and prayed the Rosary.",
      "Lourdes: between 11 February and 16 July 1858 Bernadette, then 14, reported eighteen appearances of a Lady at the grotto of Massabielle. On 25 March the Lady named herself “the Immaculate Conception”, words Bernadette did not understand. She was questioned many times by officials who suspected her of lying, and never changed her account. In 1862 the bishop of Tarbes judged the apparitions worthy of belief.",
      "Private revelation: Lourdes is a private revelation approved by the Church. Like Fátima, it adds nothing to the faith, and no Catholic is required to believe in it (CCC 67). Pope Francis recalled Bernadette's own description: the Lady looked at her as one person looks at another, and spoke to her with great respect, without pity.",
      "A hidden life: Bernadette did not want attention. In 1866 she entered the Sisters of Charity in Nevers, where she worked in the infirmary and the sacristy while her own health failed. She lived with asthma, tuberculosis and a painful illness in her knee. She died on 16 April 1879, aged 35.",
      "Why the Church honors her: not for the visions themselves, but for her humble, faithful life. Pope Pius XI beatified her in 1925 and canonized her on 8 December 1933.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "67", url: ccc("__PH") },
        { paragraphs: "490–493", url: ccc("__P1K") },
      ],
      scripture: [
        { passage: "Luke 1:46–55", url: bible("luke/1") },
        { passage: "1 Corinthians 1:26–29", url: bible("1corinthians/1") },
      ],
    },
    resources: ["ds-bernadette-soubirous", "video-stpaul-bernadette"],
    related: ["immaculate-conception", "who-is-mary", "francisco-and-jacinta-marto", "divine-revelation", "the-rosary", "anointing-of-the-sick"],
    profile: {
      status: "Saint",
      lived: "1844–1879",
      ageAtDeath: "35 (the apparitions were when she was 14)",
      region: "France",
      era: "Modern (19th century)",
      vocation: "Visionary; religious sister (Sisters of Charity of Nevers)",
      young: true,
      feast: "April 16",
      honored: "Beatified 14 June 1925 and canonized 8 December 1933 by Pope Pius XI",
      history:
        "Her life, her questioning by officials and her years at Nevers are well documented. The apparitions are an approved private revelation: Catholics may believe in them, but are not required to. The Church has recognized some healings at Lourdes; it honors Bernadette for her holiness, not for the visions.",
      lessons: [
        "God sees the people others overlook. Bernadette was poor, often ill, and had little education. Mary chose her anyway, and treated her with great respect. However small or unimportant you feel, you matter to God.",
        "Telling the truth, even when it is hard. Bernadette was pressured again and again to change her story, and kept to the truth calmly. Honesty can take courage.",
        "A quiet life can be a holy one. She did not want fame. She spent her life caring for sick people while she was sick herself.",
      ],
    },
  },
  {
    slug: "jose-sanchez-del-rio",
    title: "St. José Sánchez del Río",
    question: "Who was St. José Sánchez del Río?",
    alsoKnownAs: ["José Luis Sánchez del Río", "Joselito", "Jose Sanchez del Rio"],
    category: cat,
    keywords: ["José Sánchez del Río", "Jose Sanchez del Rio", "Joselito", "Mexico", "Mexican saint", "Cristero", "Cristeros", "religious persecution", "young martyr", "teen martyr", "boy martyr", "religious freedom", "Sahuayo", "Michoacán", "courage", "fidelity"],
    summary:
      "José Sánchez del Río was a 14-year-old Mexican boy who was killed in 1928, during a time when the government of Mexico persecuted the Catholic Church. He would not deny his faith in Christ, and he died faithful to him. Pope Francis canonized him in 2016.",
    explanation: [
      "His time: in the 1920s, Mexico's government passed laws against the Church. Public worship was forbidden, priests were hunted, and many Catholics were imprisoned or killed. Some Catholics, called the Cristeros, took up arms against the government; others resisted peacefully. It was a painful civil conflict, and historians still discuss it.",
      "A normal boy: José was born on 28 March 1913 in Sahuayo, in the state of Michoacán. Witnesses at his cause remembered him as an ordinary, healthy, cheerful boy who went to catechism, prayed the Rosary every day with his family, and helped in parish activities even though they were forbidden.",
      "What happened: two of his older brothers joined the Cristeros, and José, at 14, went with them as a flag-bearer. The Church's account stresses that he did not take part in the fighting. When he was captured, he had just given his horse to a soldier so the man could escape. He was held for several days and pressed to deny his faith. He refused, and was killed on 10 February 1928.",
      "Why the Church honors him: the Church recognizes him as a martyr: someone killed out of hatred for the faith, who died faithful to Christ. Pope Benedict XVI beatified him in 2005, with other Mexican martyrs, and Pope Francis canonized him on 16 October 2016. The Church honors his love for Christ and his loyalty, not war or violence.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2471–2474", url: ccc("__P8J") },
        { paragraphs: "2104–2108", url: ccc("__P7D") },
      ],
      scripture: [
        { passage: "Matthew 10:32", url: bible("matthew/10") },
        { passage: "Romans 8:35–39", url: bible("romans/8") },
      ],
      documents: ["homily-canonization-2016-10-16"],
    },
    resources: ["ds-jose-sanchez-del-rio"],
    related: ["martyrdom", "pedro-calungsod", "korean-martyrs", "the-rosary", "conscience"],
    profile: {
      status: "Saint",
      lived: "1913–1928",
      ageAtDeath: "14",
      region: "Mexico",
      era: "Modern",
      vocation: "Student; lay Catholic",
      martyr: true,
      young: true,
      feast: "February 10, the day of his death (the Dicastery lists his memorial on November 20, the date of his beatification)",
      honored: "Beatified 20 November 2005 (Pope Benedict XVI); canonized 16 October 2016 by Pope Francis",
      history:
        "His dates, his capture and his death are documented in the testimony gathered for his cause. Popular retellings often describe his sufferings in detail; this page does not. The Cristero conflict was a complex civil war, and its history needs careful, fair telling.",
      lessons: [
        "Loyalty to Jesus. José loved Christ and would not deny him. Most of us will never face that choice, but we often face smaller ones: whether to be honest about what we believe, or to stand by a friend when it costs something.",
        "Kindness in the hardest moment. One of the last things he did while free was to give his horse so another man could escape. Courage and kindness go together.",
        "Martyrdom is not something to seek. The Church honors martyrs for their love, not for dying. No child should ever put themselves in danger to prove their faith. If something or someone is making you unsafe, tell a trusted adult.",
      ],
    },
  },
  {
    slug: "pedro-calungsod",
    title: "St. Pedro Calungsod",
    question: "Who was St. Pedro Calungsod?",
    alsoKnownAs: ["Peter Calungsod", "Pedro Calonsor"],
    category: cat,
    keywords: ["Pedro Calungsod", "Peter Calungsod", "Calungsod", "Philippines", "Filipino saint", "Visayas", "Cebu", "Guam", "Marianas", "Chamorro", "catechist", "lay catechist", "teen martyr", "young martyr", "missionary", "Diego Luis de San Vitores"],
    summary:
      "Pedro Calungsod was a teenage lay catechist from the Philippines who went as a missionary to the Mariana Islands with the Jesuit priest Diego Luis de San Vitores. In 1672, at about 17, he was killed with the priest because of their mission. Pope Benedict XVI canonized him in 2012.",
    explanation: [
      "A young catechist: Pedro was born around 1654 in the Visayas region of the Philippines. His love for Christ led him to train as a catechist with Jesuit missionaries: a layman who teaches the faith.",
      "Mission to the Marianas: in 1668, with other young catechists, he went with Fr. Diego Luis de San Vitores to the Mariana Islands (today including Guam) to bring the Gospel to the Chamorro people. Life was hard, and the missionaries faced growing hostility, stirred up, Pope Benedict XVI said, by envy and slander. Pedro kept teaching and serving.",
      "His death: on 2 April 1672, Pedro and Fr. Diego were attacked at Tumon, on Guam, and both were killed. Witnesses recorded that the priest gave Pedro absolution before he died. The Church honors Pedro's love and faithfulness in his life and mission; it never asks anyone, and above all a young person, to stay in danger.",
      "Why the Church honors him: St. John Paul II beatified him in 2000, and Pope Benedict XVI canonized him on 21 October 2012, praying that his example and brave witness would inspire the people of the Philippines. He is the second Filipino saint, after St. Lorenzo Ruiz.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2471–2474", url: ccc("__P8J") },
        { paragraphs: "1324", url: ccc("__P3X") },
      ],
      scripture: [
        { passage: "John 15:13", url: bible("john/15") },
        { passage: "Matthew 28:19–20", url: bible("matthew/28") },
      ],
      documents: ["homily-canonization-calungsod"],
    },
    resources: ["ds-pietro-calungsod"],
    related: ["martyrdom", "jose-sanchez-del-rio", "korean-martyrs", "paul-miki-and-companions", "what-is-the-church"],
    profile: {
      status: "Saint",
      lived: "c. 1654–1672",
      ageAtDeath: "about 17 (his birth year is not known exactly)",
      region: "Philippines; Mariana Islands (Guam)",
      era: "17th century",
      vocation: "Lay catechist and missionary",
      martyr: true,
      young: true,
      feast: "April 2",
      honored: "Beatified 5 March 2000 by St. John Paul II; canonized 21 October 2012 by Pope Benedict XVI",
      history:
        "His mission and death are known from Jesuit records and witnesses, summarized in Benedict XVI's canonization homily. His exact birthplace in the Visayas and his birth year are uncertain, so his age is approximate. This page describes the history of the mission carefully, without blaming a whole people.",
      lessons: [
        "Young people can share the faith. Pedro was a teenager and a layman, and he taught others about Jesus. You do not have to be a priest or a grown-up to help someone come to know God.",
        "Faithful friendship. Pedro served the priest he worked with loyally. Being loyal to the people we love, and not abandoning them when things are hard, is a way of loving like Christ.",
        "Courage is not the same as seeking danger. The Church honors Pedro's love and faithfulness. God never asks a child to stay in danger: if you are ever unsafe, getting away and telling a trusted adult is right.",
      ],
    },
  },
  {
    slug: "uganda-martyrs",
    title: "The Uganda Martyrs",
    question: "Who were the Uganda Martyrs?",
    alsoKnownAs: ["Sts. Charles Lwanga, Kizito and Companions", "Martyrs of Uganda", "Namugongo martyrs"],
    category: cat,
    keywords: ["Uganda Martyrs", "Ugandan martyrs", "Charles Lwanga", "Karoli Lwanga", "Kizito", "Kisito", "Namugongo", "Buganda", "Mwanga", "royal pages", "African saints", "Africa", "young martyrs", "teen martyr", "Anglican martyrs", "catechists", "June 3"],
    summary:
      "The Uganda Martyrs were young Catholic and Anglican Christians killed for their faith between 1885 and 1887 in the kingdom of Buganda, in today's Uganda. Many were pages, young men and boys serving at the royal court. Twenty-two Catholics, led by St. Charles Lwanga and including St. Kizito, perhaps 13 years old, were canonized in 1964.",
    explanation: [
      "A young Church: Catholic missionaries reached Buganda in 1879, a few years after Anglican missionaries. Many young people at the royal court were drawn to Christ and asked for baptism, and some became catechists for the others.",
      "The persecution: King Mwanga II, who came to the throne in 1884, turned against the Christians. They refused to take part in wrongdoing the king demanded, and he saw their faith as disloyalty. Between 1885 and 1887 he had many Christians killed, Catholics and Anglicans alike.",
      "Namugongo: on 3 June 1886 a large group, including St. Charles Lwanga and St. Kizito, was put to death at Namugongo, after a long march. The Church's record says they prayed to the end. One of them, St. Bruno Serunkuma, is remembered for saying that a well with many sources never runs dry: when they were gone, others would follow.",
      "Why the Church honors them: Pope Benedict XV beatified them in 1920, and Pope Paul VI canonized the 22 Catholic martyrs on 18 October 1964. The Anglican martyrs who died with them are honored by Anglicans, and Catholics honor their witness too. Every year on 3 June, huge crowds of pilgrims walk to the shrine at Namugongo.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2471–2474", url: ccc("__P8J") },
        { paragraphs: "1258", url: ccc("__P3M") },
      ],
      scripture: [
        { passage: "Daniel 3:16–18", url: bible("daniel/3") },
        { passage: "Revelation 7:9–14", url: bible("revelation/7") },
      ],
      documents: ["paul-vi-uganda-martyrs-address", "jp2-namugongo-homily"],
    },
    resources: ["ds-martiri-dell-uganda"],
    related: ["martyrdom", "korean-martyrs", "jose-sanchez-del-rio", "forgiving-someone-who-hurt-you", "baptism"],
    profile: {
      status: "Saint",
      lived: "Died 1885–1887",
      ageAtDeath: "from about 13 (St. Kizito) to about 50; most were young",
      region: "Uganda (the kingdom of Buganda)",
      era: "Modern (19th century)",
      vocation: "Royal pages, court officials and catechists; most were laymen",
      martyr: true,
      young: true,
      feast: "June 3",
      honored: "Beatified 6 June 1920 by Pope Benedict XV; canonized 18 October 1964 by Pope Paul VI",
      history:
        "The martyrdoms are well documented by missionaries and survivors and in the canonization record. Ages are approximate, and sources differ for some martyrs, including Kizito. This page describes the events without detail of violence, and describes the king's demands only in general terms, as the safeguarding rules require.",
      lessons: [
        "Protecting the younger ones. Charles Lwanga, who was in charge of the pages, looked after the boys and helped them stay safe and faithful. Caring for people younger or weaker than you is a Christian thing to do.",
        "Faith shared between friends. The pages taught one another about Jesus. Friends can help each other believe.",
        "Saying no to what is wrong, and getting help. The martyrs refused to do what was wrong, even when someone powerful demanded it. No one, however powerful, has the right to make you do something wrong or to hurt you. If someone tries, telling a trusted adult is right, and it is never your fault.",
      ],
      people: [
        {
          id: "charles-lwanga",
          name: "St. Charles Lwanga",
          alsoKnownAs: ["Karoli Lwanga", "Carl Lwanga"],
          facts: "Died 3 June 1886 at Namugongo, in his twenties · Head of the royal pages",
          story: [
            "Charles Lwanga was baptized on 15 November 1885, only months before his death. He was respected at court for his gifts, and the king put him in charge of the young pages.",
            "When the persecution began and the leading Catholic at court, St. Joseph Mukasa, was killed, Charles took on the care of the pages. He taught the younger ones the faith, encouraged them, and protected them from the king's wrongful demands. The night before they were arrested, he baptized several of the boys who had been preparing for baptism, Kizito among them.",
            "He was put to death at Namugongo on 3 June 1886. The Church honors him as the leader of the Uganda Martyrs. St. John Paul II, at Namugongo in 1993, prayed that the light of the martyrs' witness would never cease to shine in Africa.",
          ],
        },
        {
          id: "kizito",
          name: "St. Kizito",
          alsoKnownAs: ["Kisito"],
          facts: "Died 3 June 1886 at Namugongo, aged about 13 (sources differ) · Royal page",
          story: [
            "Kizito was the youngest of the Catholic martyrs canonized in 1964. The canonization record says he was in his thirteenth year when he died; other sources say he was 13 or 14. He was the son of one of the most important officials of the kingdom, and served as a page at the royal court.",
            "He had been preparing for baptism, and Charles Lwanga baptized him shortly before they were arrested. He would not give up his faith. The Church's record remembers his goodness and his courage.",
            "He died with Charles Lwanga and the others at Namugongo on 3 June 1886. His story is told here because he was faithful to Jesus, not because he was hurt: God never wants any child to stay where they are being harmed.",
          ],
        },
      ],
    },
  },
  {
    slug: "korean-martyrs",
    title: "The Korean Martyrs",
    question: "Who were the Korean Martyrs?",
    alsoKnownAs: ["Sts. Andrew Kim Taegon, Paul Chong Hasang and Companions", "Martyrs of Korea", "103 Korean Martyrs"],
    category: cat,
    keywords: ["Korean martyrs", "Korea", "Korean saints", "Andrew Kim Taegon", "Andrew Kim Tae-gon", "Andrew Kim", "Paul Chong Hasang", "Peter Yu Tae-chol", "Peter Yu", "103 martyrs", "lay Church", "laypeople", "Joseon", "Seoul", "young martyr", "family faith", "September 20", "first Korean priest"],
    summary:
      "The Korean Martyrs are 103 Catholics killed for their faith in Korea between 1839 and 1867. The Church in Korea began in an unusual way: lay people brought the faith home from China and spread it themselves, before any priest arrived. The martyrs include St. Andrew Kim Taegon, the first Korean priest, and St. Peter Yu Tae-chol, who was only 13. St. John Paul II canonized them in Seoul in 1984.",
    explanation: [
      "A Church founded by lay people: Korean scholars first learned about Christianity from books brought from China. In 1784 one of them was baptized in Beijing and brought the faith home. St. John Paul II pointed out that this first community had no parallel in the Church's history, because it was founded entirely by lay people.",
      "Persecution: under the Joseon dynasty, Christianity was banned as a threat to the social order. Waves of persecution came in 1791, 1801, 1827, 1839, 1846 and 1866, and in less than a century the Korean Church counted about ten thousand martyrs. For most of that time the Christians had very few priests, yet they kept their faith alive in their families.",
      "The 103 saints: the canonized martyrs include three bishops and seven priests who were French missionaries, the first Korean priest, and many lay men and women, married and single, rich and poor. St. John Paul II noted that they ranged in age from Peter Yu, aged thirteen, to Mark Chong, aged seventy-two.",
      "Why the Church honors them: St. John Paul II canonized the 103 Korean Martyrs in Seoul on 6 May 1984, during his visit to Korea. Their memorial is kept on 20 September. In 2014 Pope Francis beatified 124 more Korean martyrs.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2471–2474", url: ccc("__P8J") },
        { paragraphs: "2204–2206", url: ccc("__P7S") },
      ],
      scripture: [
        { passage: "Matthew 10:16–22", url: bible("matthew/10") },
        { passage: "1 Peter 2:9", url: bible("1peter/2") },
      ],
      documents: ["homily-canonization-korean-martyrs"],
    },
    resources: ["ds-andrea-kim-taegon"],
    related: ["martyrdom", "uganda-martyrs", "pedro-calungsod", "raising-children-in-faith", "what-is-the-church"],
    profile: {
      status: "Saint",
      lived: "Died 1839–1867",
      ageAtDeath: "from 13 (St. Peter Yu) to 72 among those named by St. John Paul II",
      region: "Korea",
      era: "Modern (19th century)",
      vocation: "Mostly lay people; also bishops and priests",
      martyr: true,
      young: true,
      feast: "September 20",
      honored: "Canonized 6 May 1984 by St. John Paul II, in Seoul",
      history:
        "The persecutions and the martyrs are recorded in contemporary Church documents and Korean court records, and in the canonization homily. Some dates and ages differ between sources, and this page notes where. It describes the persecutions without detail of violence, and speaks of the government of the time, never of the Korean people.",
      lessons: [
        "Lay people carry the faith. For decades Korean Catholics had almost no priests, and they kept the faith alive by teaching their children, praying together and helping one another. Every baptized person shares in the Church's mission.",
        "Faith at home. Many Korean martyrs learned their faith from their parents. Praying together as a family, however simply, matters.",
        "Holding on with love. The martyrs chose to stay faithful to Christ, often praying for those who condemned them. Their courage was about love for God, not about putting up with harm: God never wants a child to stay in danger.",
      ],
      people: [
        {
          id: "andrew-kim",
          name: "St. Andrew Kim Taegon",
          alsoKnownAs: ["Andrew Kim Tae-gon", "Andrew Kim Dae-geon", "Kim Taegon"],
          facts: "Born 1821; died 1846 near Seoul, aged 25 · First Korean-born priest",
          story: [
            "Andrew Kim Taegon was born in 1821 into a Catholic family; his father was also martyred. As a teenager he was chosen to study for the priesthood and made the long, dangerous journey to the seminary in Macau, far from home.",
            "He was ordained in Shanghai in 1845, the first Korean-born Catholic priest, and returned secretly to Korea to serve the hidden Christian communities and to find safe routes for missionaries. Within months he was arrested.",
            "He was killed near Seoul in 1846, at 25. He is named first among the 103 Korean Martyrs. In 2021, for the 200th anniversary of his birth, Pope Francis praised him as an exemplary witness of heroic faith and a tireless apostle in difficult times.",
          ],
        },
        {
          id: "peter-yu",
          name: "St. Peter Yu Tae-chol",
          alsoKnownAs: ["Peter Yu Tae-chŏl", "Peter Yu Dae-cheol", "Petrus Yu Tae-ch'ol"],
          facts: "Died 1839 in Seoul, aged 13 · The youngest of the 103 Korean Martyrs",
          story: [
            "Peter Yu Tae-chol was the son of St. Augustine Yu Chin-gil, a government interpreter who became a Catholic and helped bring missionaries into Korea, and who was also martyred. Peter shared his father's faith.",
            "During the persecution of 1839, according to the accounts of the martyrs, Peter, at 13, openly declared himself a Christian and was imprisoned. He was pressed again and again to give up his faith, and would not. He died in prison in Seoul in 1839. Sources differ on the exact date, giving 21 or 31 October.",
            "St. John Paul II named him in the canonization homily as the youngest of the 103 saints. The Church honors his faith and his love for Christ, which he had learned at home. His story is never a reason for any child to stay where they are being hurt: God wants every child to be safe.",
          ],
        },
      ],
    },
  },
];

// Batch C: Christian Martyrs, from the first century to the twentieth.
const martyrs: Topic[] = [
  {
    slug: "stephen-first-martyr",
    title: "St. Stephen",
    question: "Who was St. Stephen, the first martyr?",
    alsoKnownAs: ["St. Stephen the Protomartyr", "Stephen the Deacon"],
    category: cat,
    keywords: ["Stephen", "St. Stephen", "first martyr", "protomartyr", "first Christian martyr", "deacon", "seven deacons", "Acts 6", "Acts 7", "Saul", "forgiveness", "forgave his killers", "December 26", "Jerusalem"],
    summary:
      "Stephen was one of seven men chosen by the Church in Jerusalem to serve the poor so that the apostles could preach; tradition sees them as the first deacons. He spoke boldly about Jesus, was put to death for it, and died praying for the people who killed him. The Acts of the Apostles tells his story; he is honored as the first Christian martyr.",
    explanation: [
      "Chosen to serve: the early Church in Jerusalem was growing, and the Greek-speaking widows were being overlooked in the daily distribution of food. The apostles asked the community to choose seven men known for their wisdom and for being filled with the Holy Spirit to take care of this service, and Stephen, a man of great faith, was the first named (Acts 6:1–6). Tradition sees the seven as the first deacons, though Acts does not use that title for them.",
      "A bold witness: Stephen also worked wonders and spoke about Jesus with great wisdom. Opponents brought him before the council in Jerusalem with false accusations. In a long speech he retold the story of God's people from Abraham to Moses and the prophets, showing that it led to Jesus (Acts 7:1–53).",
      "His death: his hearers were furious, and they drove him out of the city and stoned him. A young man named Saul, later the apostle Paul, approved. Like Jesus on the cross, Stephen entrusted his spirit to the Lord, and asked God not to hold this sin against them (Acts 7:54–60).",
      "Why the Church honors him: Stephen is the protomartyr, the first to die for Christ after the Resurrection. His feast falls the day after Christmas, as Pope Benedict XVI noted. Saul's later conversion has often been seen as a fruit of Stephen's prayer.",
    ],
    teaching: {
      catechism: [{ paragraphs: "2471–2474", url: ccc("__P8J") }],
      scripture: [
        { passage: "Acts 6:1–15", url: bible("acts/6") },
        { passage: "Acts 7:54–60", url: bible("acts/7") },
        { passage: "Luke 23:34, 46", url: bible("luke/23") },
      ],
      documents: ["b16-audience-stephen"],
    },
    related: ["martyrdom", "bishops-priests-deacons", "forgiving-someone-who-hurt-you", "early-church", "polycarp-of-smyrna"],
    profile: {
      status: "Saint",
      lived: "Died about AD 34–36",
      region: "Jerusalem",
      era: "Early Church (1st century)",
      vocation: "Deacon",
      martyr: true,
      feast: "December 26",
      honored: "Honored as a saint from the earliest days of the Church, before any formal process existed",
      history:
        "His story is told in Scripture, in Acts 6–7. The exact year of his death is not known; most historians place it within a few years of the Resurrection. Calling the seven “deacons” comes from tradition, not from Acts itself.",
      lessons: [
        "Serving and witnessing go together. Stephen was chosen to make sure poor widows were fed, and he also spoke about Jesus. Practical care for people and sharing the faith are not two separate callings.",
        "Forgiveness to the end. Stephen prayed for the people who were killing him, as Jesus did. Forgiving does not mean pretending a wrong is not wrong; it means handing it over to God and not wishing evil on the other person. See “How do I forgive someone who hurt me?”",
        "God can bring good out of evil. One of the people who approved of Stephen's death became St. Paul. No one is beyond God's mercy.",
      ],
    },
  },
  {
    slug: "polycarp-of-smyrna",
    title: "St. Polycarp",
    question: "Who was St. Polycarp?",
    alsoKnownAs: ["Polycarp of Smyrna"],
    category: cat,
    keywords: ["Polycarp", "Polycarp of Smyrna", "Smyrna", "Izmir", "Turkey", "bishop", "Apostolic Fathers", "disciple of John", "Martyrdom of Polycarp", "eighty-six years", "early Church", "second century", "Ignatius of Antioch"],
    summary:
      "Polycarp was the bishop of Smyrna, in today's Turkey, in the second century, and had known people who had seen Jesus: St. Irenaeus says he was taught by apostles. When he was an old man, he was arrested and ordered to curse Christ. He answered that he had served Christ for eighty-six years and could not betray his King. The account of his death is the oldest surviving story of a Christian martyr outside the New Testament.",
    explanation: [
      "A link to the apostles: St. Irenaeus, who knew Polycarp when Irenaeus was a boy, wrote that Polycarp had been taught by apostles and had talked with many who had seen the Lord, and that the apostles appointed him bishop of Smyrna. St. Ignatius of Antioch wrote him a letter on his way to martyrdom, around 110. Polycarp's own Letter to the Philippians also survives.",
      "A faithful pastor: for decades Polycarp led his church through a time of persecution and false teaching. In his old age he travelled to Rome to talk with Pope Anicetus about the date of Easter; they did not agree, but parted in peace and charity.",
      "His death: the church of Smyrna wrote down what happened in a letter, the Martyrdom of Polycarp. When the authorities arrested him, Polycarp welcomed them and had food served to them, and asked for an hour to pray. In the stadium the governor urged him to curse Christ and go free. Polycarp refused, and gave the famous answer quoted below. He was put to death in the stadium, about the year 155.",
      "Why the Church honors him: the Christians of Smyrna gathered his remains and kept the anniversary of his death each year with joy, as the day of his birth into heaven. This is one of the earliest records of Christians honoring a martyr. The Catechism quotes his prayer of thanksgiving before he died (CCC 2474).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2473–2474", url: ccc("__P8J") },
        { paragraphs: "1173", url: ccc("__P39") },
      ],
      scripture: [
        { passage: "Revelation 2:8–11", url: bible("revelation/2") },
        { passage: "2 Timothy 4:6–8", url: bible("2timothy/4") },
      ],
    },
    resources: ["martyrdom-of-polycarp", "ignatius-to-polycarp"],
    related: ["martyrdom", "who-are-the-church-fathers", "early-church", "apostolic-succession", "stephen-first-martyr"],
    profile: {
      status: "Saint",
      lived: "c. 69–c. 155",
      region: "Smyrna (İzmir, Turkey)",
      era: "Early Church (2nd century)",
      vocation: "Bishop",
      martyr: true,
      feast: "February 23",
      honored: "Honored as a martyr by the church of Smyrna from the year of his death",
      history:
        "His death is recorded in the Martyrdom of Polycarp, a letter written by the church of Smyrna soon afterwards; Irenaeus and Eusebius add details of his life. Scholars date his death to about 155 or 156 (some argue for later). The letter also reports wonders at his death, which this page does not repeat.",
      lessons: [
        "Faithfulness over a lifetime. Polycarp's answer, “eighty-six years have I served him,” is the voice of someone who stayed faithful day after day, for a very long time. Most holiness looks like that: steady faithfulness.",
        "Courtesy even to opponents. He had food served to the men who came to arrest him. You can hold firmly to the truth and still treat people with kindness.",
        "Disagreeing in charity. Polycarp and Pope Anicetus did not agree about the date of Easter, and stayed in communion. Christians can disagree about secondary matters without breaking unity.",
      ],
      words: [
        { text: "Eighty and six years have I served Him, and He never did me any injury: how then can I blaspheme my King and my Saviour?", source: "Martyrdom of Polycarp 9 (Ante-Nicene Fathers translation, public domain)" },
      ],
    },
  },
  {
    slug: "perpetua-and-felicity",
    title: "Sts. Perpetua and Felicity",
    question: "Who were Sts. Perpetua and Felicity?",
    alsoKnownAs: ["Perpetua and Felicitas", "Martyrs of Carthage"],
    category: cat,
    keywords: ["Perpetua", "Felicity", "Felicitas", "Vibia Perpetua", "Carthage", "Tunisia", "North Africa", "African martyrs", "mothers", "young mother", "enslaved woman", "slave", "catechumens", "prison diary", "Passion of Perpetua and Felicity", "women martyrs", "203"],
    summary:
      "Perpetua, a young noblewoman and mother, and Felicity, an enslaved woman who was expecting a child, were catechumens in Carthage, in North Africa. Arrested with others in 203 for becoming Christians, they were baptized in prison and died together. Perpetua's own prison diary survives: one of the earliest writings by a Christian woman.",
    explanation: [
      "Carthage, 203: under the emperor Septimius Severus, becoming a Christian was punished in the Roman province of Africa, in today's Tunisia. A group of catechumens, people preparing for baptism, were arrested together: Perpetua, Felicity, Revocatus, Saturninus and Secundulus. Their teacher, Saturus, gave himself up to share their fate.",
      "In their own words: the Passion of Perpetua and Felicity, written soon after their deaths, includes Perpetua's diary of her days in prison and her visions, and an account by Saturus. An editor added the story of their deaths.",
      "Equal before God: Perpetua was free, educated and from a respected family; Felicity was enslaved. In the account they face everything together as sisters in Christ. Felicity gave birth in prison to a daughter, who was raised by a Christian woman. Perpetua was able to keep her baby son with her in prison for a time.",
      "Their deaths: on 7 March 203 they were put to death in the arena at Carthage, before a crowd. The account says they gave each other the kiss of peace before they died.",
      "Why the Church honors them: they were honored in Carthage from the time of their deaths. St. Augustine preached on their feast day, and their names are among the martyrs remembered in the Roman Canon, the First Eucharistic Prayer of the Mass.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2473–2474", url: ccc("__P8J") },
        { paragraphs: "1258", url: ccc("__P3M") },
      ],
      scripture: [
        { passage: "Galatians 3:27–28", url: bible("galatians/3") },
        { passage: "Matthew 10:37–39", url: bible("matthew/10") },
      ],
    },
    resources: ["passion-perpetua-felicity"],
    related: ["martyrdom", "early-church", "baptism", "catechumen-or-candidate", "mass-eucharistic-prayer", "polycarp-of-smyrna"],
    profile: {
      status: "Saint",
      lived: "Died 7 March 203",
      region: "Carthage (Tunisia)",
      era: "Early Church (3rd century)",
      vocation: "Catechumens: a young mother (Perpetua) and an enslaved woman (Felicity)",
      martyr: true,
      feast: "March 7",
      honored: "Honored in Carthage from the time of their deaths; named in the Roman Canon",
      history:
        "The Passion of Perpetua and Felicity is a contemporary source, much of it in Perpetua's own words; its core is accepted as authentic by historians. The editor's introduction and conclusion were added soon after. This page summarizes their deaths without the details the account gives.",
      lessons: [
        "Every person has the same dignity. A noblewoman and an enslaved woman stood side by side as sisters. In Christ, there is neither slave nor free (Galatians 3:28). The Church teaches that every human being has equal dignity.",
        "Faith and family love. Perpetua loved her father and her son deeply, and her father begged her to give up her faith. Her story is honest about how painful that was. Faith does not make family love unimportant; it asks us to love God first, and to love our families in him.",
        "Being who you are. Perpetua told her father that just as a jug cannot be called anything other than what it is, she could not call herself anything other than a Christian.",
      ],
      words: [
        { text: "Neither can I call myself anything else than what I am, a Christian.", source: "Perpetua to her father, in her prison diary: Passion of Perpetua and Felicity, chapter 1 (Ante-Nicene Fathers translation, public domain)" },
      ],
      people: [
        {
          id: "perpetua",
          name: "St. Perpetua",
          alsoKnownAs: ["Vibia Perpetua", "Perpetua of Carthage"],
          facts: "Died 7 March 203 at Carthage, aged about 22 · Young mother; catechumen",
          story: [
            "Vibia Perpetua was, the account says, about twenty-two, from a respected family, well educated and married, with a baby son she was still nursing. Her mother and one of her brothers were Christians; her father was not.",
            "Her father came to her again and again, begging her to give up her faith for his sake and her son's. Perpetua loved him and was grieved for him, but she would not deny Christ. She was baptized while under arrest, before being moved to prison, and was able to keep her son with her there for a time. In prison she recorded visions that strengthened her and her companions.",
            "Her diary is one of the oldest surviving writings by a Christian woman. It shows a young woman who was afraid, who missed her child, and who trusted God anyway. She died with her companions on 7 March 203.",
          ],
        },
        {
          id: "felicity",
          name: "St. Felicity",
          alsoKnownAs: ["Felicitas", "Felicitas of Carthage"],
          facts: "Died 7 March 203 at Carthage · Enslaved woman; catechumen",
          story: [
            "Felicity was an enslaved woman, and was arrested with her fellow servant Revocatus. She was eight months pregnant at the time.",
            "Roman law did not allow a pregnant woman to be executed, and Felicity was grieved at the thought of being separated from her companions. Her fellow prisoners prayed with her, and three days before the day set for their deaths she gave birth to a daughter, who was taken into the care of a Christian woman and raised as her own. The account records her saying that when the time came, another would suffer in her: Christ, for whom she was suffering.",
            "She died beside Perpetua on 7 March 203. The Church has remembered the two of them together, free woman and enslaved woman, for eighteen centuries.",
          ],
        },
      ],
    },
  },
  {
    slug: "thomas-more-and-john-fisher",
    title: "Sts. Thomas More and John Fisher",
    question: "Who were Sts. Thomas More and John Fisher?",
    alsoKnownAs: ["Martyrs of the English Reformation"],
    category: cat,
    keywords: ["Thomas More", "John Fisher", "More", "Fisher", "Henry VIII", "English Reformation", "Act of Supremacy", "conscience", "Lord Chancellor", "lawyer", "bishop of Rochester", "Tower of London", "patron of politicians", "patron of statesmen", "lawyers", "England", "Utopia", "1535"],
    summary:
      "Thomas More, a married lawyer and Lord Chancellor of England, and John Fisher, bishop of Rochester, refused to accept King Henry VIII as head of the Church in England. Both were imprisoned in the Tower of London and put to death in 1535. They were canonized together in 1935. St. John Paul II named Thomas More patron of statesmen and politicians.",
    explanation: [
      "The crisis: King Henry VIII wanted his marriage to Catherine of Aragon declared invalid so that he could marry Anne Boleyn. When the Pope would not grant it, the King broke with Rome. In 1534 Parliament declared him Supreme Head of the Church in England, and leading subjects were required to swear an oath accepting the new order.",
      "Two consciences: Thomas More and John Fisher, who had both served the King faithfully, could not in conscience accept the King as head of the Church or deny the Pope's authority. Both were imprisoned in the Tower of London in 1534, and both were put to death in the summer of 1535: Fisher on 22 June, More on 6 July.",
      "Fair to everyone: the Reformation in England was complex, and many sincere Christians, Catholic and Protestant, suffered and died for their faith in the sixteenth century, at the hands of both sides. The Church honors More and Fisher for their fidelity to conscience and to the unity of the Church, not as enemies of anyone.",
      "Why the Church honors them: Pope Leo XIII beatified them in 1886, with other English martyrs, and Pope Pius XI canonized them together in 1935, the fourth centenary of their deaths. In 2000 St. John Paul II proclaimed Thomas More patron of statesmen and politicians, as a witness that truth must come before power.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1782", url: ccc("__P5Z") },
        { paragraphs: "2242", url: ccc("__P7W") },
      ],
      scripture: [
        { passage: "Acts 5:29", url: bible("acts/5") },
        { passage: "Matthew 22:21", url: bible("matthew/22") },
      ],
      documents: ["thomas-more-patron"],
    },
    resources: ["ds-thomas-more", "ds-john-fisher"],
    related: ["conscience", "protestant-reformation", "what-is-the-pope", "marriage-sacrament", "martyrdom"],
    profile: {
      status: "Saint",
      lived: "Thomas More 1478–1535; John Fisher 1469–1535",
      region: "England",
      era: "Reformation era (16th century)",
      vocation: "A married layman, lawyer and statesman; a bishop",
      martyr: true,
      feast: "June 22",
      honored: "Beatified 1886 by Pope Leo XIII; canonized together in 1935 by Pope Pius XI",
      patronage: "Thomas More: patron of statesmen and politicians (St. John Paul II, 2000)",
      history:
        "Their lives, imprisonment, trials and deaths are well documented in their letters and contemporary records. The Dicastery's records give different days for the 1935 canonization (19 May and 22 June); this page gives the year. The English Reformation is told here with fairness to all Christians, following the comparative-material standard.",
      lessons: [
        "Conscience matters. The Church teaches that a person must never be forced to act against their conscience (CCC 1782). More and Fisher show what it looks like to form your conscience carefully and then follow it, even at great cost.",
        "Faith in public life. More was a lawyer, judge and politician, as well as a husband and father, and he brought his faith into his work. Work in law, politics or business can be a way of serving God and the common good.",
        "Calm, not bitterness. Both men stayed courteous and even humorous under pressure, and prayed for the King. Standing firm does not require hatred.",
      ],
      people: [
        {
          id: "thomas-more",
          name: "St. Thomas More",
          alsoKnownAs: ["Sir Thomas More", "Thomas Moore"],
          facts: "Born 1478, London; died 6 July 1535, London · Lawyer, Lord Chancellor; husband and father",
          story: [
            "Thomas More was born in London in 1478. He studied law, mastered Greek, and became a friend of the great scholar Erasmus. For a time he lived alongside the Carthusian monks of London, discerning a call to religious life, but he felt called to marriage. He married Jane Colt, who died young after they had four children, and then married Alice Middleton, a widow. He was an affectionate father who gave his daughters the same education as his son, unusual for the time, and his home was full of prayer, learning and laughter. He went to Mass every day.",
            "He rose in the King's service, became Speaker of the House of Commons, and in 1529 became Lord Chancellor, the first layman to hold the office. In 1532, unwilling to support the King's plan to take control of the Church in England, he resigned and lived in poverty with his family.",
            "In 1534 he refused the oath and was imprisoned in the Tower of London, where he wrote prayers and letters to his daughter Margaret. At his trial he was condemned, and he was put to death on 6 July 1535. According to a contemporary report, he said on the scaffold that he died the King's good servant, but God's first.",
          ],
        },
        {
          id: "john-fisher",
          name: "St. John Fisher",
          alsoKnownAs: ["John Fisher of Rochester", "Cardinal John Fisher"],
          facts: "Born 1469, Beverley; died 22 June 1535, London · Bishop of Rochester; cardinal",
          story: [
            "John Fisher was born in Beverley, in Yorkshire, on 19 October 1469. He went to Cambridge at 14, became a priest at 22, and was a brilliant scholar and teacher. As chaplain to Lady Margaret Beaufort, the King's grandmother, he helped her found St John's College and Christ's College in Cambridge, and he encouraged the study of the Bible in its original languages, himself beginning Greek at 48 and Hebrew at 50.",
            "In 1504 he became bishop of Rochester, one of the smallest and poorest dioceses in England. He refused offers of richer ones, calling Rochester his “poor wife”. He was known for his preaching, his care for the poor, and his simple life.",
            "He defended the validity of the King's marriage to Catherine of Aragon and refused to accept the King as head of the Church, swearing loyalty only as far as the law of Christ allowed. Almost alone among the English bishops, he would not take the oath, and he was imprisoned in the Tower in 1534. While he was in prison, Pope Paul III made him a cardinal. He was put to death on 22 June 1535.",
          ],
        },
      ],
    },
  },
  {
    slug: "paul-miki-and-companions",
    title: "St. Paul Miki and Companions",
    question: "Who were St. Paul Miki and Companions, the Martyrs of Japan?",
    alsoKnownAs: ["The 26 Martyrs of Japan", "Martyrs of Nagasaki", "Sts. Paul Miki and Companions"],
    category: cat,
    keywords: ["Paul Miki", "Martyrs of Japan", "Japanese martyrs", "26 martyrs", "twenty-six martyrs", "Nagasaki martyrs", "Nagasaki", "Japan", "Jesuit", "Franciscans", "Louis Ibaraki", "Philip of Jesus", "Hideyoshi", "1597", "Nishizaka", "Asian saints", "forgiveness"],
    summary:
      "Paul Miki was a Japanese Jesuit and a gifted preacher. In 1597, during a persecution of Christians, he and 25 companions were marched across Japan and put to death on a hill above Nagasaki. They included Japanese laymen, three boys, Jesuits, and Franciscan friars from Spain, Mexico and India. Paul Miki forgave those who killed him. They were canonized in 1862.",
    explanation: [
      "The Church in Japan: St. Francis Xavier brought the Gospel to Japan in 1549, and within a few decades there were many thousands of Japanese Christians. Paul Miki was born to a Christian family, and the Dicastery's account says he was baptized at five and educated by the Jesuits. He became a Jesuit himself and an outstanding preacher who could discuss religion with Buddhist scholars.",
      "Persecution: in 1596 the ruler Toyotomi Hideyoshi, fearing foreign influence, turned against the Christians. Twenty-six were arrested in Kyoto and Osaka: three Japanese Jesuits, including Paul Miki; six Franciscan friars; and seventeen Japanese laymen, among them catechists, a doctor, craftsmen, and three boys. They were forced to walk hundreds of miles in winter to Nagasaki.",
      "Their deaths: on 5 February 1597 they were put to death together on Nishizaka hill above Nagasaki. According to the contemporary accounts, Paul Miki preached to the crowd one last time, said he forgave those responsible, and prayed for them. Pope Francis, praying at the place in 2019, said that the shrine speaks not only of death but of the triumph of life over death.",
      "Why the Church honors them: they were beatified in 1627 and canonized by Pope Pius IX on 8 June 1862. Persecution continued in Japan for centuries, and Christians kept the faith secretly, without priests, for more than two hundred years. Their memorial is kept on 6 February (5 February in Japan).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2471–2474", url: ccc("__P8J") },
        { paragraphs: "2842–2845", url: ccc("__PAB") },
      ],
      scripture: [
        { passage: "Luke 23:34", url: bible("luke/23") },
        { passage: "Matthew 5:43–45", url: bible("matthew/5") },
      ],
      documents: ["pope-francis-nagasaki-martyrs"],
    },
    resources: ["ds-paolo-miki-pietro-battista-blasquez-e-compagni"],
    related: ["martyrdom", "korean-martyrs", "pedro-calungsod", "forgiving-someone-who-hurt-you", "what-is-the-church"],
    profile: {
      status: "Saint",
      lived: "Died 5 February 1597",
      region: "Japan",
      era: "16th century",
      vocation: "Jesuits, Franciscan friars, and lay catechists and craftsmen",
      martyr: true,
      feast: "February 6 (February 5 in Japan)",
      honored: "Beatified 1627 by Pope Urban VIII; canonized 8 June 1862 by Pope Pius IX",
      history:
        "The arrests, the march to Nagasaki and the deaths are recorded in contemporary Jesuit and Franciscan accounts. Paul Miki's birth year is uncertain (the Dicastery gives 1556; other sources about 1564), and the ages of the boys differ between sources, except that Louis Ibaraki was about 12. This page does not describe how they were killed.",
      lessons: [
        "Forgiving those who hurt us. Paul Miki's last words were words of forgiveness, like Jesus' on the cross. Forgiveness is a gift God gives us the strength to offer.",
        "A faith that lasts. After 1597, Japanese Christians kept their faith hidden for generations, passing it on in families. Faith handed on at home can outlast great hardship.",
        "Many peoples, one Church. Japanese, Spanish, Mexican and Indian Christians died together. The Church is one family across every nation.",
      ],
    },
  },
  {
    slug: "maximilian-kolbe",
    title: "St. Maximilian Kolbe",
    question: "Who was St. Maximilian Kolbe?",
    alsoKnownAs: ["Maximilian Maria Kolbe", "Rajmund Kolbe"],
    category: cat,
    keywords: ["Maximilian Kolbe", "Kolbe", "Auschwitz", "Holocaust", "World War II", "Nazi", "Franciscan", "priest", "Poland", "Polish saint", "Niepokalanów", "Militia Immaculata", "Knights of the Immaculata", "gave his life for another", "Franciszek Gajowniczek", "Japan", "Nagasaki"],
    summary:
      "Maximilian Kolbe was a Polish Franciscan priest who spread devotion to Mary through printing and radio, and worked as a missionary in Japan. Imprisoned at Auschwitz during the Second World War, he offered to die in place of a fellow prisoner, a husband and father, and was killed there on 14 August 1941. St. John Paul II canonized him as a martyr in 1982.",
    explanation: [
      "Early life: Rajmund Kolbe was born in Zduńska Wola, in Poland, on 8 January 1894. He joined the Conventual Franciscans, taking the name Maximilian Maria, studied in Rome, and was ordained a priest in 1918.",
      "Mary and the media: in 1917, still a student, he founded the Militia of the Immaculata, a movement of prayer and evangelization entrusted to Mary. Back in Poland he founded a friary near Warsaw, Niepokalanów, which grew into one of the largest religious houses in the world, publishing magazines and newspapers and later running a radio station. From 1930 to 1936 he was a missionary in Japan, where he founded a similar friary near Nagasaki.",
      "War: after Germany invaded Poland in 1939, the friary sheltered thousands of refugees, many of them Jews. Kolbe was arrested in February 1941 and sent to Auschwitz in May. Auschwitz was a camp where Nazi Germany murdered more than a million people, the great majority of them Jews.",
      "His offer: in late July 1941, after a prisoner escaped, ten men were chosen to die by starvation. One of them, Franciszek Gajowniczek, cried out for his wife and children. Kolbe stepped forward and asked to take his place. In the cell he prayed with and comforted the other men. He was killed on 14 August 1941, the eve of the Assumption. Franciszek Gajowniczek survived the war and was present at Kolbe's canonization.",
      "Why the Church honors him: St. Paul VI beatified him in 1971 as a confessor, for his heroic virtue. St. John Paul II canonized him on 10 October 1982 and declared him a martyr: he gave his life out of love, as Jesus said, laying down his life for a friend.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2473–2474", url: ccc("__P8J") },
        { paragraphs: "1822", url: ccc("__P66") },
      ],
      scripture: [
        { passage: "John 15:13", url: bible("john/15") },
        { passage: "Romans 8:35–39", url: bible("romans/8") },
      ],
      documents: ["homily-canonization-kolbe"],
    },
    resources: ["ds-massimiliano-maria-kolbe"],
    related: ["martyrdom", "who-is-mary", "human-life-dignity", "problem-of-evil", "francis-of-assisi"],
    profile: {
      status: "Saint",
      lived: "1894–1941",
      region: "Poland; Japan",
      era: "Modern (20th century)",
      vocation: "Franciscan priest and missionary",
      martyr: true,
      feast: "August 14",
      honored: "Beatified 17 October 1971 by St. Paul VI; canonized as a martyr 10 October 1982 by St. John Paul II",
      history:
        "His offer and death at Auschwitz are documented by survivors' testimony, including that of Franciszek Gajowniczek. Some historians have criticized antisemitic articles in publications from his friary in the 1930s; how far he was responsible is debated, and this page needs review by someone experienced in Catholic–Jewish relations. The Church's honoring of Kolbe never diminishes the memory of the Jewish victims of the Shoah.",
      lessons: [
        "Love that costs everything. Kolbe gave his life for a man he barely knew. Most of us are asked for smaller gifts: our time, patience, attention to someone who is suffering. Each is a way of laying down our life for others.",
        "Using the media of your time. Kolbe used printing presses and radio, the newest technology he had, to share the Gospel. Christians today are called to use theirs well and truthfully.",
        "Remembering rightly. Auschwitz is above all a place of the murder of Europe's Jews. Honoring Kolbe means remembering every victim and rejecting antisemitism and every form of hatred.",
      ],
    },
  },
];

// Batch D: Doctors of the Church and influential saints.
const doctorsAndOthers: Topic[] = [
  {
    slug: "augustine-of-hippo",
    title: "St. Augustine of Hippo",
    question: "Who was St. Augustine of Hippo?",
    alsoKnownAs: ["Augustine", "St. Augustine"],
    category: cat,
    keywords: ["Augustine", "St. Augustine", "Augustine of Hippo", "Hippo", "North Africa", "Algeria", "Confessions", "City of God", "Monica", "St. Monica", "Ambrose", "conversion", "restless heart", "take and read", "Manichees", "grace", "Church Father", "Doctor of the Church", "doubt", "searching for truth"],
    summary:
      "Augustine was a brilliant young teacher from North Africa who spent years searching for truth and happiness in philosophy, ambition and relationships before finding them in Christ. Baptized at 32, he became bishop of Hippo, in today's Algeria, and one of the most influential Christian thinkers of all time. His Confessions, the story of his conversion written as a prayer, is still read around the world.",
    explanation: [
      "A restless young man: Augustine was born on 13 November 354 in Thagaste, in Roman North Africa, to Patricius, a pagan who became a Christian late in life, and Monica, a devout Christian, now St. Monica. Benedict XVI noted that he always loved the name of Jesus, but drifted away from the faith as a young man, as many young people do today. He studied in Carthage, became a teacher of rhetoric, lived with a woman he did not marry, and had a son, Adeodatus.",
      "Searching: reading Cicero at 19 woke in him a love of wisdom. For about nine years he followed the Manichees, a sect that promised rational answers, then grew disillusioned. He moved to Rome and then Milan, where the preaching of the bishop, St. Ambrose, showed him that the Christian faith could be both intelligent and true. Monica never stopped praying for him.",
      "Conversion: in 386, in a garden in Milan, struggling with his inability to change his life, he heard a child's voice repeating “take and read”. He opened the letters of St. Paul and read a passage calling him to put on Christ (Romans 13:13–14). He was baptized by Ambrose at Easter 387, together with his son. Monica died soon afterwards, at peace.",
      "Bishop: back in Africa he was ordained a priest, much against his own plans, and became bishop of Hippo in 395. For 35 years he preached, cared for the poor, settled disputes, and wrote: about God's grace, the Trinity, the Church, and, in The City of God, the meaning of history. He died on 28 August 430, as the Vandals besieged his city.",
      "Why the Church honors him: he has been honored as a saint since his death and was among the first four Doctors of the Western Church honored by Pope Boniface VIII in 1298. The Catechism quotes him more than any other writer.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "27–30", url: ccc("__P9") },
        { paragraphs: "1718", url: ccc("__P5J") },
      ],
      scripture: [
        { passage: "Romans 13:13–14", url: bible("romans/13") },
        { passage: "Luke 15:11–32", url: bible("luke/15") },
      ],
      documents: ["b16-audience-augustine"],
    },
    resources: ["augustine-confessions", "augustine-confessions-1", "augustine-city-of-god-22", "video-bith-augustine", "video-barron-augustine-pivotal"],
    related: ["doctors-of-the-church", "who-are-the-church-fathers", "what-is-grace", "original-sin", "returning-to-the-church", "problem-of-evil"],
    profile: {
      status: "Saint",
      lived: "354–430",
      region: "North Africa (Algeria and Tunisia); Italy",
      era: "Early Church (4th–5th century)",
      vocation: "Teacher; bishop",
      doctor: "1298",
      feast: "August 28",
      honored: "Honored as a saint since his death, before formal canonization existed; one of the first four Doctors of the Western Church (Pope Boniface VIII, 1298)",
      history:
        "His life is unusually well documented: in his own Confessions, his letters and sermons, and the biography by his friend Possidius. The Confessions is a prayer and a work of reflection, written years later, not a diary.",
      lessons: [
        "It is never too late. Augustine spent years far from God, and became one of the greatest saints. If you have drifted away, or someone you love has, there is always a way back. See “How do I come back to the Church?”",
        "Questions are not the enemy of faith. Augustine wanted answers, and God met him in his searching. Honest questions, brought to God and to people who can help, can lead deeper into faith.",
        "A mother's prayer. Monica prayed for her son for years. If you are praying for someone who seems far from God, do not give up.",
      ],
      words: [
        { text: "You made us for yourself, and our heart is restless until it rests in you.", source: "Confessions I.1 (Latin: “fecisti nos ad te et inquietum est cor nostrum, donec requiescat in te”), our translation" },
      ],
    },
  },
  {
    slug: "thomas-aquinas",
    title: "St. Thomas Aquinas",
    question: "Who was St. Thomas Aquinas?",
    alsoKnownAs: ["Aquinas", "The Angelic Doctor", "Doctor Angelicus", "Thomas of Aquino"],
    category: cat,
    keywords: ["Thomas Aquinas", "Aquinas", "St. Thomas", "Angelic Doctor", "Summa Theologiae", "Summa", "Dominican", "faith and reason", "philosophy", "theology", "Aristotle", "Albert the Great", "Middle Ages", "medieval", "Doctor of the Church", "patron of Catholic schools", "students", "Corpus Christi", "Tantum Ergo"],
    summary:
      "Thomas Aquinas was an Italian Dominican friar of the thirteenth century and one of the greatest thinkers in the history of the Church. He showed that faith and reason do not contradict each other, and his Summa Theologiae is still studied today. Near the end of his life he stopped writing, saying that all he had written seemed like straw compared with what God had shown him.",
    explanation: [
      "A vocation his family opposed: Thomas was born in 1224 or 1225 in the castle of Roccasecca, near Aquino in Italy, into a noble family. He was sent to school at the abbey of Montecassino, then studied in Naples, where he met the Dominicans, a new order of preaching friars. When he joined them, his family took him home and kept him there for about a year, hoping he would change his mind. He did not.",
      "Student and teacher: in Paris and Cologne he studied under St. Albert the Great, and the two became close friends. Thomas went on to teach in Paris, Naples and Rome. He was quiet and large, and according to an old story his classmates called him “the dumb ox”, until Albert said that his bellowing would one day be heard throughout the world.",
      "Faith and reason: Thomas used the philosophy of Aristotle, newly rediscovered in Europe, to explain the faith clearly. He taught that God is the source of both reason and revelation, so they cannot truly contradict each other. His great works, the Summa contra Gentiles and the unfinished Summa Theologiae, cover God, creation, the moral life and Christ. He also wrote prayers and hymns for the feast of Corpus Christi that are still sung.",
      "The end: in December 1273, after an experience during Mass, Thomas stopped writing. Benedict XVI recalled that he told his secretary that everything he had written seemed worthless next to what he had seen. He died on 7 March 1274 at the abbey of Fossanova, on his way to the Council of Lyon.",
      "Why the Church honors him: he was canonized in 1323 by Pope John XXII and declared a Doctor of the Church by St. Pius V in 1567. The Catechism quotes him more than any writer except Augustine.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "31–35", url: ccc("__PA") },
        { paragraphs: "159", url: ccc("__PX") },
      ],
      scripture: [
        { passage: "Romans 1:20", url: bible("romans/1") },
        { passage: "1 Peter 3:15", url: bible("1peter/3") },
      ],
      documents: ["b16-audience-aquinas", "fides-et-ratio"],
    },
    resources: ["aquinas-summa-i-q2", "video-aquinas101-faith-reason", "video-aquinas101-who-is-aquinas", "vid-journeying-with-thomas-aquinas"],
    related: ["doctors-of-the-church", "does-god-exist", "faith-and-science", "what-is-faith", "eucharistic-adoration", "augustine-of-hippo"],
    profile: {
      status: "Saint",
      lived: "c. 1225–1274",
      region: "Italy; France; Germany",
      era: "Middle Ages (13th century)",
      vocation: "Dominican friar, priest and teacher",
      doctor: "1567",
      feast: "January 28",
      honored: "Canonized 18 July 1323 by Pope John XXII; declared a Doctor of the Church by St. Pius V (1567)",
      history:
        "His life is documented by early biographers and the records of his canonization. Some well-known stories, such as the nickname “dumb ox” and Christ speaking to him from a crucifix, come from these early biographers and are traditional; this page labels them so. The Catholic Encyclopedia dates his proclamation as a Doctor to 1568, with the new breviary; the papal decree was in 1567.",
      lessons: [
        "Your mind is a gift from God. Thomas used every bit of his intelligence to understand and explain the faith. Studying hard, asking hard questions and thinking clearly are ways of loving God.",
        "Humility. The greatest theologian of his age said his work was like straw next to God himself. Knowing about God is not the same as knowing God, and prayer matters more than cleverness.",
        "Friendship in learning. Thomas and his teacher Albert were lifelong friends. Good teachers and good friends help us grow.",
      ],
      words: [
        { text: "Nothing but you, Lord.", source: "His answer when, according to his early biographers, Christ asked what reward he wanted (Latin: “Non nisi te, Domine”), our translation; recounted by Benedict XVI, general audience, 2 June 2010" },
      ],
    },
  },
  {
    slug: "catherine-of-siena",
    title: "St. Catherine of Siena",
    question: "Who was St. Catherine of Siena?",
    alsoKnownAs: ["Caterina Benincasa", "Catherine Benincasa"],
    category: cat,
    keywords: ["Catherine of Siena", "Catherine", "Siena", "Italy", "Dominican", "Third Order", "laywoman", "Doctor of the Church", "woman Doctor", "Dialogue", "letters", "Pope Gregory XI", "Avignon", "peacemaker", "patroness of Europe", "patroness of Italy", "care for the sick", "Church reform"],
    summary:
      "Catherine Benincasa was a laywoman from Siena, in Italy, who joined the Dominican Third Order as a teenager, cared for the sick and poor, and became an advisor to popes and rulers. She urged Pope Gregory XI to return from Avignon to Rome, worked for peace between Italian cities, and dictated a great spiritual work, the Dialogue. She died at 33 and is one of the first two women declared Doctors of the Church.",
    explanation: [
      "A large family: Catherine was born in Siena in 1347, one of the youngest of a very large family; her father was a dyer. From childhood she loved prayer, and as a teenager she resisted her family's plans for her marriage.",
      "A Dominican laywoman: at 16, inspired by a vision of St. Dominic, she joined the Mantellate, the Dominican Third Order for laywomen. She lived at home rather than in a convent, gave herself to prayer and penance, and nursed the sick, including people with the plague.",
      "Counselor to popes: as word of her holiness spread, people of every kind came to her for guidance: nobles, politicians, artists, religious and ordinary people. In the fourteenth century the popes had lived for decades in Avignon, in France. Catherine went there in 1376 and urged Pope Gregory XI, firmly and respectfully, to return to Rome, which he did. She worked tirelessly for peace among the Italian city-states and for the reform of the Church.",
      "Her writings: she learned to read with difficulty and to write only as an adult, and dictated most of her work. Nearly 400 of her letters survive, as well as her Dialogue, a conversation with God about truth, prayer and love.",
      "Why the Church honors her: she died in Rome on 29 April 1380, aged 33. She was canonized in 1461, proclaimed a Doctor of the Church by St. Paul VI in 1970, and named co-patroness of Europe by St. John Paul II in 1999.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2013", url: ccc("__P71") },
        { paragraphs: "897–900", url: ccc("__P2A") },
      ],
      scripture: [
        { passage: "Matthew 5:9", url: bible("matthew/5") },
        { passage: "Ephesians 4:15", url: bible("ephesians/4") },
      ],
      documents: ["b16-audience-catherine", "co-patronesses-of-europe"],
    },
    resources: ["catherine-dialogue", "video-barron-catherine-pivotal"],
    related: ["doctors-of-the-church", "teresa-of-avila", "what-is-the-pope", "discovering-your-vocation", "anointing-of-the-sick"],
    profile: {
      status: "Saint",
      lived: "1347–1380",
      region: "Italy; France (Avignon)",
      era: "Middle Ages (14th century)",
      vocation: "Laywoman; Dominican tertiary",
      doctor: "1970",
      feast: "April 29",
      honored: "Canonized 1461 by Pope Pius II; proclaimed a Doctor of the Church on 4 October 1970 by St. Paul VI",
      patronage: "Co-patroness of Europe (St. John Paul II, 1999)",
      history:
        "Her life is documented by her confessor and biographer, Bl. Raymond of Capua, and by her own letters and Dialogue. The biography also describes extraordinary mystical experiences and severe fasting; this page does not present her fasting as an example to imitate.",
      lessons: [
        "Lay people can change the Church. Catherine was not a nun, a priest or a scholar. As a laywoman she spoke the truth to the most powerful people of her time. Every baptized person has a part in the Church's mission.",
        "Speaking the truth with love. She was bold with popes, but always out of love for the Church. Honest words, spoken with respect, can heal.",
        "Prayer and action. Her deep prayer led her to serve the sick and to work for peace. Prayer is meant to make us more loving, not to take us away from people.",
      ],
    },
  },
  {
    slug: "teresa-of-avila",
    title: "St. Teresa of Ávila",
    question: "Who was St. Teresa of Ávila?",
    alsoKnownAs: ["Teresa of Jesus", "Teresa de Cepeda y Ahumada", "Teresa of Avila"],
    category: cat,
    keywords: ["Teresa of Avila", "Teresa of Ávila", "Teresa of Jesus", "Avila", "Spain", "Carmelite", "Carmelite reform", "Discalced Carmelites", "prayer", "mental prayer", "Interior Castle", "Way of Perfection", "John of the Cross", "mystic", "Doctor of the Church", "woman Doctor", "friendship with God", "Let nothing disturb you"],
    summary:
      "Teresa of Ávila was a Spanish Carmelite nun of the sixteenth century who struggled for years to pray, then became one of the Church's great teachers of prayer. She reformed her order, founded seventeen convents, and wrote classics such as The Interior Castle. Lively, practical and funny, she taught that prayer is friendship with God. She was the first woman declared a Doctor of the Church.",
    explanation: [
      "Childhood: Teresa de Cepeda y Ahumada was born in Ávila, Spain, in 1515, into a large and devout family: she had three sisters and nine brothers. Her mother died when she was about twelve, and she asked Mary to be her mother.",
      "Carmel, and a long struggle: at twenty she entered the Carmelite convent of the Incarnation in Ávila. Soon afterwards she became so ill that for a time she was thought to be dead. For nearly twenty years, by her own account, she found prayer hard and was half-hearted, divided between God and the distractions of convent social life.",
      "Conversion at 39: in 1554, praying before an image of the wounded Christ, she was deeply moved and gave herself to God completely. From then on her prayer deepened, and she later described it in her books, especially her Life, The Way of Perfection and The Interior Castle.",
      "Reformer: in 1562 she founded a small, poor convent, St. Joseph's in Ávila, to live the Carmelite life more simply and prayerfully. Despite opposition, illness and constant travel, she founded seventeen convents, and with St. John of the Cross began the reform of the friars. She died at Alba de Tormes on the night of 4 October 1582.",
      "Why the Church honors her: she was canonized in 1622 by Pope Gregory XV and, on 27 September 1970, St. Paul VI proclaimed her a Doctor of the Church, the first woman to receive the title. The Catechism uses her words to describe contemplative prayer: a close sharing between friends with the One we know loves us (CCC 2709).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2709", url: ccc("__P9M") },
        { paragraphs: "2558", url: ccc("__P8Z") },
      ],
      scripture: [
        { passage: "John 15:15", url: bible("john/15") },
        { passage: "Psalm 46:11", url: bible("psalms/46") },
      ],
      documents: ["b16-audience-teresa"],
    },
    resources: ["teresa-life", "teresa-way-of-perfection", "ds-teresa-d-avila", "video-ascension-teresa-prayer", "vid-st-teresa-of-vila-s-guide-to"],
    related: ["doctors-of-the-church", "how-to-pray", "what-is-prayer", "therese-of-lisieux", "catherine-of-siena", "unanswered-prayer"],
    profile: {
      status: "Saint",
      lived: "1515–1582",
      region: "Spain",
      era: "Reformation era (16th century)",
      vocation: "Carmelite nun and reformer",
      doctor: "1970",
      feast: "October 15",
      honored: "Beatified 1614 by Pope Paul V; canonized 12 March 1622 by Pope Gregory XV; proclaimed a Doctor of the Church on 27 September 1970 by St. Paul VI",
      history:
        "Her life is documented in her own writings, her letters and the records of her foundations. Many popular quotations attributed to her online, such as “Christ has no body now on earth but yours”, are not found in her writings. She died during the night when Spain changed to the Gregorian calendar, so the next day was 15 October, her feast.",
      lessons: [
        "Prayer is friendship. Teresa taught that prayer is simply spending time with God, who loves us. You can talk to him in your own words, as with a friend.",
        "Keep going when prayer is hard. Teresa struggled for nearly twenty years. If you find prayer difficult or boring, you are in good company: keep showing up.",
        "Holiness with a sense of humor. Teresa was practical, warm and funny. A holy person is a fully alive person.",
        "God alone is enough. A short prayer found among her papers tells the soul not to be disturbed or afraid, because everything passes, God does not change, patience wins everything, and whoever has God lacks nothing (quoted by Benedict XVI, general audience, 2 February 2011).",
      ],
    },
  },
  {
    slug: "francis-of-assisi",
    title: "St. Francis of Assisi",
    question: "Who was St. Francis of Assisi?",
    alsoKnownAs: ["Francesco d'Assisi", "Il Poverello"],
    category: cat,
    keywords: ["Francis of Assisi", "St. Francis", "Francis", "Assisi", "Franciscans", "Franciscan", "Poor Clares", "Clare", "poverty", "the poor", "creation", "animals", "ecology", "patron of ecology", "Canticle of the Creatures", "nativity scene", "Greccio", "stigmata", "peace", "Sultan", "Middle Ages"],
    summary:
      "Francis of Assisi was the carefree son of a rich Italian merchant who gave up everything to follow Jesus in poverty and joy. He founded the Franciscans, loved the poor and all of God's creation, made peace where he could, and became one of the most loved saints in the world. He died in 1226 and was canonized two years later.",
    explanation: [
      "Youth: Francis was born in Assisi at the end of 1181 or the beginning of 1182, the son of a wealthy cloth merchant. He enjoyed parties and dreamed of glory as a knight. He went to war against the neighboring city of Perugia, was taken prisoner, and came home ill and changed.",
      "Conversion: praying in the run-down chapel of San Damiano, he understood Christ to be asking him to rebuild his Church. At first he repaired chapels with his own hands. When his father objected to his giving away the family's goods, Francis gave everything back, even his clothes, in front of the bishop of Assisi, and chose to live in poverty. He embraced a man with leprosy, someone he had always avoided, and later said this was when bitterness turned to sweetness for him.",
      "Brothers and sisters: other young men joined him, and in 1209 or 1210 Pope Innocent III approved their simple way of life: the beginning of the Franciscans. St. Clare of Assisi followed him, founding the Poor Clares. Francis was never ordained a priest.",
      "Peace and creation: during the Crusades, in 1219, he crossed the battle lines in Egypt to meet the Sultan, who received him kindly. In 1223 at Greccio he arranged a living nativity scene to help people see the humility of God made man. He praised God through all creation in his Canticle of the Creatures, calling the sun his brother and the moon his sister.",
      "His death: in 1224, according to his early biographers, he received the stigmata, wounds like Christ's. He died on the evening of 3 October 1226 at the Portiuncula, near Assisi, lying on the bare ground. Pope Gregory IX canonized him in 1228.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2415–2418", url: ccc("__P8B") },
        { paragraphs: "2443–2448", url: ccc("__P8F") },
      ],
      scripture: [
        { passage: "Matthew 19:21", url: bible("matthew/19") },
        { passage: "Psalm 148", url: bible("psalms/148") },
      ],
      documents: ["b16-audience-francis", "laudato-si"],
    },
    resources: ["video-barron-francis-pivotal", "vid-the-tomb-of-st-francis-pivotal-players"],
    related: ["creation", "what-is-catholic-social-teaching", "money-success-and-generosity", "carlo-acutis", "catholics-and-muslims"],
    profile: {
      status: "Saint",
      lived: "1181/1182–1226",
      region: "Italy",
      era: "Middle Ages (13th century)",
      vocation: "Founder of the Franciscans; deacon",
      feast: "October 4",
      honored: "Canonized 16 July 1228 by Pope Gregory IX. Not a Doctor of the Church",
      patronage: "Patron saint of all who study and work in ecology (Pope Francis, Laudato Si' 10)",
      history:
        "His life is well documented by early biographers, including Thomas of Celano and St. Bonaventure, and by his own writings. Some popular stories, such as the taming of the wolf of Gubbio, come from later collections such as the Little Flowers of St. Francis and are traditional. The famous “Peace Prayer” (“Lord, make me an instrument of your peace”) was not written by him: it first appeared in 1912. Nor is “Preach the Gospel at all times; when necessary, use words” found in his writings.",
      lessons: [
        "Freedom from possessions. Francis found joy in giving things up for Christ. You might ask what you could do without, and who could use it more.",
        "Care for creation. Francis saw every creature as a gift from the Creator. Caring for the natural world, and for the poor who suffer most when it is harmed, is part of the Christian life.",
        "Making peace. He met an enemy of his people with respect. You can be the one who builds bridges instead of walls.",
      ],
    },
  },
  {
    slug: "teresa-of-calcutta",
    title: "St. Teresa of Calcutta",
    question: "Who was St. Teresa of Calcutta?",
    alsoKnownAs: ["Mother Teresa", "Anjezë Gonxhe Bojaxhiu", "Agnes Gonxha Bojaxhiu"],
    category: cat,
    keywords: ["Mother Teresa", "Teresa of Calcutta", "Kolkata", "Calcutta", "India", "Missionaries of Charity", "poorest of the poor", "the dying", "service", "charity", "Nobel Peace Prize", "Albania", "Skopje", "I thirst", "spiritual darkness", "dark night", "volunteers"],
    summary:
      "Mother Teresa was a religious sister, born to an Albanian family in Skopje, who served the poorest people in Calcutta (Kolkata), India, and founded the Missionaries of Charity. She and her sisters cared for the dying, the abandoned and the sick in many countries. For decades she also lived with an inner darkness, unable to feel God's presence, and kept serving. She died in 1997 and was canonized in 2016.",
    explanation: [
      "Early life: Agnes Gonxha Bojaxhiu was born on 26 August 1910 in Skopje, now in North Macedonia, the youngest child of a devout Albanian family. At 18 she joined the Sisters of Loreto in Ireland, taking the name Teresa after St. Thérèse of Lisieux, and went to India, where she taught at a girls' school in Calcutta for almost twenty years.",
      "A call within a call: on 10 September 1946, travelling by train to her annual retreat in Darjeeling, she received what she called “the call within the call”: to serve Christ in the poorest of the poor. In 1948 she left her convent, dressed in a simple white sari with a blue border, and began working in the slums.",
      "The Missionaries of Charity: young women joined her, and on 7 October 1950 the Missionaries of Charity were established in Calcutta. In 1952 she opened a home for the dying, so that people abandoned on the streets could die with dignity, loved and cared for. Homes for children, people with leprosy and others followed, in India and around the world. In 1979 she received the Nobel Peace Prize.",
      "Darkness: letters published after her death revealed that for most of her life as a Missionary of Charity she felt deep inner darkness, unable to sense God's presence or love. The official account of her cause calls it a long, at times agonizing trial, which she accepted and through which she clung to prayer before the Blessed Sacrament.",
      "Why the Church honors her: she died on 5 September 1997. St. John Paul II beatified her in 2003, and Pope Francis canonized her on 4 September 2016, describing her as someone who gave out God's mercy generously. Since 2025 her memorial on 5 September is kept by the whole Church.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2443–2448", url: ccc("__P8F") },
        { paragraphs: "1822", url: ccc("__P66") },
      ],
      scripture: [
        { passage: "Matthew 25:35–40", url: bible("matthew/25") },
        { passage: "John 19:28", url: bible("john/19") },
      ],
      documents: ["homily-canonization-teresa-calcutta", "decree-teresa-calcutta-calendar"],
    },
    resources: ["ds-madre-teresa-di-calcutta", "video-mercy-teresa-calcutta"],
    related: ["human-life-dignity", "what-is-catholic-social-teaching", "unanswered-prayer", "does-god-still-love-me", "therese-of-lisieux", "pier-giorgio-frassati"],
    profile: {
      status: "Saint",
      lived: "1910–1997",
      region: "India (born in Skopje, North Macedonia)",
      era: "Modern (20th century)",
      vocation: "Religious sister; founder of the Missionaries of Charity",
      feast: "September 5",
      honored: "Beatified 19 October 2003 by St. John Paul II; canonized 4 September 2016 by Pope Francis; memorial added to the General Roman Calendar in 2025. Not a Doctor of the Church",
      history:
        "Her life is well documented, including in her private letters, published after her death. Some critics questioned the standard of medical care in her homes; the Church honors her love for the poorest, not every practical decision. Many sayings attributed to her online cannot be traced to her, and her words and image are protected, so this page does not quote her. In the canonization homily (4 September 2016), Pope Francis recalled her remark that even when she could not speak people's language, she could still smile at them.",
      lessons: [
        "Love the person in front of you. Mother Teresa served one person at a time. You do not have to change the world all at once: start with the person next to you who is lonely, sick or overlooked.",
        "Faith in the dark. She felt far from God for years, and kept praying and serving. Feeling nothing in prayer does not mean God is absent. See “Why doesn't God answer my prayers?”",
        "Every life has dignity. She defended the dignity of the dying, the abandoned and the unborn. Each person is loved by God.",
      ],
    },
  },
];

// DL4 (Saint of the Day, 2026-11): thirteen profiles chosen for married people, parents, workers, converts and lay
// people (docs/saint-of-the-day-plan.md). The V1 ceiling is 37 profiles. Sources and uncertainties are listed in
// docs/evidence/saints.md (DL4 section). Profiles marked there as awaiting specialist review are not featured on
// Today until that review is done (content/today.ts, todayHold).
const everydayLife: Topic[] = [
  {
    slug: "joseph-husband-of-mary",
    title: "St. Joseph",
    question: "Who was St. Joseph?",
    alsoKnownAs: ["Joseph of Nazareth", "St. Joseph the Worker", "Husband of Mary", "Foster father of Jesus"],
    category: cat,
    keywords: ["Joseph", "St. Joseph", "Saint Joseph", "Joseph of Nazareth", "Joseph the Worker", "carpenter", "foster father", "father of Jesus", "husband of Mary", "spouse of Mary", "Holy Family", "patron of the Church", "patron of workers", "fathers", "saint for fathers", "work", "Patris Corde"],
    summary:
      "Joseph of Nazareth was the husband of the Virgin Mary and the foster father of Jesus. The Gospels show him as a just man who listened to God, protected Mary and the child, and worked with his hands. He says not a word in the Gospels; he is remembered for what he did. The Church honors him as Patron of the Universal Church.",
    explanation: [
      "What the Gospels say: Joseph appears in the Gospels of Matthew and Luke. He was descended from King David and lived in Nazareth. Engaged to Mary, he learned she was with child; Matthew calls him “a righteous man” who did not want to expose her to shame, and who, after a dream in which an angel spoke to him, took Mary into his home (Matthew 1:18–25).",
      "Protector of the Holy Family: Joseph took Mary to Bethlehem, where Jesus was born. Warned again in a dream, he took the child and his mother to Egypt to escape King Herod, and later brought them back to Nazareth (Matthew 2:13–23). With Mary he presented Jesus in the Temple, and searched for him anxiously when, at twelve, he stayed behind in Jerusalem (Luke 2:22–52).",
      "A worker: the people of Nazareth called Jesus “the carpenter's son” (Matthew 13:55). The Greek word means a craftsman who worked with wood or stone. Jesus grew up in a working family and learned a trade.",
      "What is not known: the Gospels do not say when Joseph died. He is not mentioned during Jesus' public ministry, and many Christians have concluded that he died before it began. Later stories about his age and his life come from writings outside the Bible and are not history.",
      "Why the Church honors him: Bl. Pius IX proclaimed him Patron of the Catholic Church in 1870. Pope Pius XII proposed him as a model for workers and instituted the memorial of St. Joseph the Worker on May 1. St. John Paul II wrote about him in Redemptoris Custos (1989), and Pope Francis in Patris Corde (2020).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2427", url: ccc("__P8D") },
        { paragraphs: "2221–2231", url: ccc("__P7U") },
      ],
      scripture: [
        { passage: "Matthew 1:18–25", url: bible("matthew/1") },
        { passage: "Matthew 2:13–23", url: bible("matthew/2") },
        { passage: "Luke 2:41–52", url: bible("luke/2") },
      ],
      documents: ["patris-corde", "redemptoris-custos"],
    },
    resources: ["video-barron-go-to-joseph", "video-ascension-joseph-ideal-man"],
    related: ["who-is-mary", "monica", "isidore-the-farmer", "louis-and-zelie-martin", "daily-spiritual-life", "discovering-your-vocation"],
    profile: {
      status: "Saint",
      lived: "1st century; dates unknown",
      region: "Nazareth, Galilee",
      era: "New Testament",
      vocation: "Carpenter or builder; husband of Mary and foster father of Jesus",
      feast: "March 19 (solemnity); May 1 (St. Joseph the Worker)",
      honored: "Honored from the early centuries; proclaimed Patron of the Catholic Church by Bl. Pius IX in 1870",
      patronage: "Patron of the Catholic Church (Bl. Pius IX, 1870); proposed as patron of workers by Pius XII, as Pope Francis recalls in Patris Corde",
      history:
        "Everything certain about Joseph comes from the Gospels of Matthew and Luke. Later writings, such as the second-century Protoevangelium of James, add details (for example, that he was an elderly widower) that are not history and that the Church has never taught as fact.",
      lessons: [
        "Listening and acting. Joseph does not speak in the Gospels, but each time God made his will known, he got up and did it. Holiness is often quiet: doing the next right thing faithfully.",
        "Fatherhood as care. Joseph protected Mary and Jesus, worked to provide for them and taught Jesus a trade. Pope Francis describes him as a father who stayed in the background: love that serves without seeking attention.",
        "Work has dignity. Jesus grew up in a working family. Whatever your work, done with honesty and care, it can be offered to God.",
      ],
    },
  },
  {
    slug: "monica",
    title: "St. Monica",
    question: "Who was St. Monica?",
    alsoKnownAs: ["Monica of Hippo", "Monica of Tagaste", "Mother of St. Augustine"],
    category: cat,
    keywords: ["Monica", "St. Monica", "Saint Monica", "mother of Augustine", "Augustine's mother", "Tagaste", "Ostia", "Patricius", "persevering prayer", "praying for children", "praying for my son", "praying for my daughter", "children who left the Church", "saint for mothers", "patience", "tears"],
    summary:
      "Monica was a North African Christian wife and mother of the fourth century, and the mother of St. Augustine. Through years of difficulty, in her marriage and with her son's choices, she kept praying. Augustine, who became one of the Church's greatest teachers, said he owed his faith to her prayers and tears.",
    explanation: [
      "Family: Monica was born into a Christian family in Tagaste, in North Africa (today Souk Ahras, in Algeria), around 331. She married Patricius, who was not a Christian. Augustine describes his father as kind but quick-tempered, and says that his mother bore the difficulties of the marriage with patience. Patricius was baptized not long before he died, around 371.",
      "Her son: Monica had at least three children. Her eldest, Augustine, was gifted and restless. As a young man he lived with a woman he did not marry, had a son with her, and joined the Manichees, a religious movement opposed to the Church. Monica grieved, prayed and asked others to pray. Augustine records that a bishop told her that “the son of these tears” could not be lost.",
      "Milan: when Augustine went to Italy, Monica followed him. In Milan, under the preaching of St. Ambrose, Augustine turned to Christ, and he was baptized at the Easter Vigil of 387, with his son Adeodatus.",
      "Ostia: that year, as the family waited at the port of Ostia to sail home to Africa, Monica and Augustine spoke together about the life of heaven, a conversation he describes in the Confessions. Days later she fell ill. She asked to be remembered at the altar, wherever her sons might be, and died at 56.",
      "Why the Church honors her: she was honored as a saint in the early Church, through the Confessions, which have been read ever since. Her memorial is kept on August 27, the day before her son's.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2742–2745", url: ccc("__P9S") },
        { paragraphs: "1655–1658", url: ccc("__P56") },
      ],
      scripture: [
        { passage: "Luke 18:1–8", url: bible("luke/18") },
        { passage: "Luke 15:11–32", url: bible("luke/15") },
      ],
      documents: ["angelus-monica-augustine-2006"],
    },
    resources: ["augustine-confessions-9", "vid-saltlight-augustine-monica-prayer"],
    related: ["augustine-of-hippo", "unanswered-prayer", "telling-family", "catholic-funerals-and-grief", "praying-to-saints", "louis-and-zelie-martin"],
    profile: {
      status: "Saint",
      lived: "c. 331–387",
      region: "North Africa (today Algeria); died at Ostia, Italy",
      era: "Early Church",
      vocation: "Wife and mother",
      feast: "August 27",
      honored: "Honored as a saint since the early Church (before the modern process of canonization)",
      history:
        "Nearly everything known about Monica comes from her son's Confessions, written about ten years after her death, especially Book IX. It is a son's loving portrait, not a full biography. Her age at death (56) and the year (387) come from that book; her year of birth is calculated from them.",
      lessons: [
        "Keep praying. Monica prayed for her son for many years without seeing an answer. Prayer for someone you love is never wasted, even when nothing seems to change. See “Why doesn't God answer my prayers?”",
        "Patience is not the same as putting up with harm. Monica bore a difficult marriage patiently. The Church never asks anyone to stay where they or their children are in danger: if someone at home is hurting you, reaching out for help and safety is the right thing to do.",
        "Love lets go. Monica followed Augustine, but in the end it was God, not she, who changed his heart. Parents can love, pray and hope for their children while respecting that each person must answer God freely.",
      ],
      words: [
        { text: "Lay this body anywhere; do not let any care for it trouble you. This only I ask of you: that you remember me at the altar of the Lord, wherever you may be.", source: "Her words before her death, as recorded by St. Augustine, Confessions IX.11 (Latin: “ponite hoc corpus ubicumque … ut ad domini altare memineritis mei, ubiubi fueritis”), our translation" },
      ],
    },
  },
  {
    slug: "elizabeth-ann-seton",
    title: "St. Elizabeth Ann Seton",
    question: "Who was St. Elizabeth Ann Seton?",
    alsoKnownAs: ["Mother Seton", "Elizabeth Ann Bayley Seton", "Elizabeth Seton"],
    category: cat,
    keywords: ["Elizabeth Ann Seton", "Mother Seton", "Seton", "Elizabeth Seton", "first American-born saint", "American saint", "United States saint", "New York", "Emmitsburg", "Maryland", "Baltimore", "Sisters of Charity", "Catholic schools", "widow", "single mother", "convert", "Episcopalian convert", "saint for mothers"],
    summary:
      "Elizabeth Ann Seton was a New York wife and mother of five who was widowed at 29, became a Catholic, and founded the Sisters of Charity of St. Joseph in Emmitsburg, Maryland, the first community of religious sisters founded in the United States. Her sisters' free school for girls helped begin Catholic education in America. In 1975 she became the first saint born in the United States.",
    explanation: [
      "Family: Elizabeth Ann Bayley was born in New York City on 28 August 1774 and raised in the Episcopal Church. Her mother died when she was a small child. In 1794 she married William Seton, a merchant, and they had five children. She cared for the poor with other women of New York society.",
      "Loss: William's business failed and he became ill with tuberculosis. In 1803 the family sailed to Italy, hoping the climate would help him, but he died at Livorno in December 1803. Elizabeth was a widow at 29, with five children.",
      "Conversion: in Italy she stayed with the Filicchi family, friends and business partners of her husband. Their faith, and the Mass, drew her to the Catholic Church. Back in New York she was received into the Church in March 1805, at the cost of friendships and family support.",
      "A new community: in 1808 she moved to Baltimore and opened a school. In 1809, with other women, she founded the Sisters of Charity of St. Joseph in Emmitsburg, Maryland, where they opened a free school for girls, while she went on raising her own children. She died in Emmitsburg on 4 January 1821, aged 46.",
      "Why the Church honors her: St. John XXIII beatified her in 1963, and St. Paul VI canonized her on 14 September 1975.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1427–1429", url: ccc("__P49") },
        { paragraphs: "2221–2231", url: ccc("__P7U") },
      ],
      scripture: [
        { passage: "Psalm 23", url: bible("psalms/23") },
        { passage: "Matthew 19:13–15", url: bible("matthew/19") },
      ],
    },
    resources: ["vn-elizabeth-ann-seton", "vid-seton-shrine-seeker-to-saint"],
    related: ["how-to-become-catholic", "telling-family", "coping-with-grief", "real-presence", "john-henry-newman", "teresa-of-calcutta"],
    profile: {
      status: "Saint",
      lived: "1774–1821",
      region: "United States (New York and Maryland)",
      era: "Modern (early 19th century)",
      vocation: "Wife, mother and widow; founder of the Sisters of Charity of St. Joseph",
      feast: "January 4 (memorial in the United States)",
      honored: "Beatified 17 March 1963 by St. John XXIII; canonized 14 September 1975 by St. Paul VI",
      history:
        "Her life is well documented in her own letters and journals and in the records of her community. She is often called the founder of Catholic schools in America; it is fairer to say that her sisters' school at Emmitsburg was one of the first, and a model for many others.",
      lessons: [
        "God in the middle of loss. Elizabeth lost her mother as a child, then her husband, her income and later two of her daughters. Her faith did not take away the grief; it gave her a way to carry it. See “Coping with grief.”",
        "Following your conscience. Becoming Catholic cost her friends and family support. Coming into the Church can still be hard for families; she shows how to follow God with courage and charity.",
        "Mothering and serving. Elizabeth founded a religious community while raising her own children. God's call does not wait until life is tidy.",
      ],
    },
  },
  {
    slug: "louis-and-zelie-martin",
    title: "Sts. Louis and Zélie Martin",
    question: "Who were Sts. Louis and Zélie Martin?",
    alsoKnownAs: ["Parents of St. Thérèse", "Louis Martin and Zélie Guérin", "The Martin family"],
    category: cat,
    keywords: ["Louis Martin", "Zelie Martin", "Zélie Martin", "Zelie Guerin", "Zélie Guérin", "Martin family", "parents of Therese", "married saints", "married couple saints", "saint couple", "Catholic marriage", "husband and wife", "parents", "saints for parents", "watchmaker", "lacemaker", "Alençon", "Alencon", "loss of a child", "Lisieux"],
    summary:
      "Louis Martin, a watchmaker, and Zélie Guérin, a lacemaker, were a married couple in nineteenth-century France and the parents of St. Thérèse of Lisieux. They worked, raised their daughters in faith and charity, and grieved the deaths of four of their nine children. In 2015 they became the first married couple canonized together.",
    explanation: [
      "Two callings: each of them first thought of religious life, and each was turned away. They met in Alençon, in Normandy, and married on 13 July 1858.",
      "Family and work: Louis ran a watch and jewellery shop; Zélie ran a successful business making Alençon lace, and in 1870 Louis left his own trade to help her. They had nine children. Four died as babies or young children. The five daughters who survived all became religious sisters, among them the youngest, Thérèse.",
      "A Christian home: Pope Francis said at their canonization that they practised Christian service in the family, creating day by day an environment of faith and love. They prayed together, went to Mass, cared for the poor, and kept Sunday as a day of rest.",
      "Illness and death: Zélie died of cancer in 1877, at 45, when Thérèse was four. Louis moved with his daughters to Lisieux. In his last years he suffered strokes and a long illness that affected his mind, and he died in 1894.",
      "Why the Church honors them: they were beatified together in 2008 and canonized together by Pope Francis on 18 October 2015.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1655–1658", url: ccc("__P56") },
        { paragraphs: "2221–2231", url: ccc("__P7U") },
      ],
      scripture: [
        { passage: "Tobit 8:4–8", url: bible("tobit/8") },
        { passage: "Ephesians 5:21–33", url: bible("ephesians/5") },
      ],
      documents: ["homily-canonization-martins"],
    },
    resources: ["ds-louis-and-zelie-martin", "vid-ascension-louis-zelie-martin"],
    related: ["therese-of-lisieux", "marriage-sacrament", "discovering-your-vocation", "coping-with-grief", "joseph-husband-of-mary", "gianna-beretta-molla"],
    profile: {
      status: "Saint",
      lived: "Louis Martin 1823–1894; Zélie Guérin 1831–1877",
      region: "France (Normandy)",
      era: "Modern (19th century)",
      vocation: "A married couple: a watchmaker and a lacemaker, and parents",
      feast: "Not on the U.S. calendar. The Dicastery lists July 29 (Louis) and August 28 (Zélie), the days of their deaths",
      honored: "Beatified 19 October 2008 under Pope Benedict XVI; canonized together 18 October 2015 by Pope Francis",
      history:
        "Their lives are well documented by their letters, especially Zélie's, and by their daughters' memories, including Thérèse's Story of a Soul. Thérèse wrote about her parents with great love; her account is a daughter's, not a neutral biography.",
      lessons: [
        "Holiness in marriage. Louis and Zélie became saints as a married couple: in their work, their home, their love for each other and their children. Marriage itself can be a path to God.",
        "Faith through loss. They buried four children. Their letters show grief and faith together. If you have lost a child, you are not alone, and your grief is not a lack of faith.",
        "Love when illness comes. Louis's last years were marked by an illness that affected his mind. His family went on loving him. Illness, including mental illness, never takes away a person's dignity.",
      ],
      people: [
        {
          id: "louis-martin",
          name: "St. Louis Martin",
          alsoKnownAs: ["Louis Martin", "Louis-Joseph-Stanislas Martin"],
          facts: "Born 22 August 1823, Bordeaux; died 29 July 1894, near Évreux · Watchmaker; husband and father",
          story: [
            "Louis Martin was born in Bordeaux on 22 August 1823, the son of an army officer. As a young man he asked to join the canons of the Great St. Bernard Hospice in the Alps, but was not accepted. He trained as a watchmaker and opened a watch and jewellery shop in Alençon.",
            "After his marriage to Zélie in 1858 he helped her with her lace business, and in 1870 gave up his own trade to work with her. He was active in nightly Eucharistic adoration and in the Society of St. Vincent de Paul, founded by Bl. Frédéric Ozanam.",
            "After Zélie's death in 1877 he moved with his five daughters to Lisieux, where he devoted himself to raising them. He supported Thérèse's wish to enter the Carmel young, and took her to Rome to ask Pope Leo XIII. From 1887 he suffered strokes and then an illness that affected his memory and mind, and spent three years in a hospital in Caen. He died on 29 July 1894, cared for by his daughter Céline.",
          ],
        },
        {
          id: "zelie-martin",
          name: "St. Zélie Martin",
          alsoKnownAs: ["Zélie Guérin", "Zelie Guerin", "Marie-Azélie Guérin"],
          facts: "Born 23 December 1831, near Alençon; died 28 August 1877, Alençon · Lacemaker and businesswoman; wife and mother",
          story: [
            "Marie-Azélie Guérin, known as Zélie, was born on 23 December 1831 at Saint-Denis-sur-Sarthon, near Alençon. She hoped to join the Daughters of Charity of St. Vincent de Paul but was not accepted. She learned the craft of Alençon lace and ran her own small business, employing other women, and was considered an artist in her work.",
            "She married Louis Martin on 13 July 1858. She longed for a large family, and they had nine children, four of whom died young. She raised her daughters with warmth and realism, and through the Franco-Prussian War of 1870, her own frequent ill health, and the deaths of her children.",
            "In 1876 she learned that she had cancer. In June 1877 she went on pilgrimage to Lourdes with her three eldest daughters; she was not cured, but returned, her letters say, with a deeper trust in God. She died at home on 28 August 1877, aged 45, leaving five daughters, the youngest, Thérèse, only four.",
          ],
        },
      ],
    },
  },
  {
    slug: "gianna-beretta-molla",
    title: "St. Gianna Beretta Molla",
    question: "Who was St. Gianna Beretta Molla?",
    alsoKnownAs: ["Gianna Molla", "Gianna Beretta"],
    category: cat,
    keywords: ["Gianna Molla", "Gianna Beretta Molla", "Gianna", "Molla", "doctor saint", "physician", "pediatrician", "working mother", "saint for mothers", "wife and mother", "Catholic doctor", "medicine", "Magenta", "Mesero", "Milan", "Catholic Action", "skiing"],
    summary:
      "Gianna Beretta Molla was an Italian pediatrician, wife and mother, who loved her work, her family, the mountains and skiing. During her fourth pregnancy a serious illness was found; she asked her doctors to protect the life of her unborn child, and she died a week after her daughter was born, in 1962. She was canonized in 2004.",
    explanation: [
      "Family and faith: Gianna Beretta was born in Magenta, near Milan, on 4 October 1922, the tenth of thirteen children, in a devout family. As a young woman she was active in Catholic Action and in the St. Vincent de Paul Society, visiting the elderly and the poor.",
      "A doctor: she graduated in medicine and surgery from the University of Pavia in 1949, opened a clinic at Mesero in 1950, and qualified as a pediatrician in 1952. She cared especially for mothers, children, the elderly and the poor, and saw her work as a mission.",
      "Marriage: after praying about her vocation she married Pietro Molla, an engineer, on 24 September 1955. They had three children in four years. She combined motherhood and medicine, and loved skiing, climbing and music.",
      "Her last pregnancy: in September 1961, early in her fourth pregnancy, a growth (a fibroma) was found in her uterus and surgery was needed. Knowing the risks, she asked the surgeon to protect the life of the child. The pregnancy continued. Before the birth she told her family that, if a choice had to be made, the child's life should come first. Her daughter, Gianna Emanuela, was born on 21 April 1962; despite every effort to save her, Gianna died on 28 April, aged 39.",
      "Why the Church honors her: St. John Paul II beatified her in 1994 and canonized her on 16 May 2004. Her husband and children were present.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2258", url: ccc("__P7Y") },
        { paragraphs: "1822", url: ccc("__P66") },
      ],
      scripture: [
        { passage: "John 15:13", url: bible("john/15") },
        { passage: "Psalm 139:13–16", url: bible("psalms/139") },
      ],
      documents: ["homily-canonization-molla"],
    },
    resources: ["ds-gianna-beretta-molla"],
    related: ["human-life-dignity", "marriage-sacrament", "louis-and-zelie-martin", "discovering-your-vocation", "pier-giorgio-frassati"],
    profile: {
      status: "Saint",
      lived: "1922–1962",
      region: "Italy (Lombardy)",
      era: "Modern (20th century)",
      vocation: "Pediatrician; wife and mother",
      feast: "April 28 (not on the U.S. calendar)",
      honored: "Beatified 24 April 1994 and canonized 16 May 2004 by St. John Paul II",
      history:
        "Her life is recent and well documented by her husband, her letters and the official cause. Her choice was personal and generous. The Church honors her love; it does not teach that every mother facing a serious illness in pregnancy must make the same choice, and treatment needed to save a mother's life can be morally right even when it puts the child at risk. Anyone facing such a situation should be supported by good doctors and, if they wish, a priest.",
      lessons: [
        "Holiness at work and at home. Gianna was a busy doctor, a wife and a mother who also loved sport and the mountains. Holiness does not require leaving ordinary life; it is lived in it.",
        "Work as service. She treated her patients, especially poor families, as a mission. Any work can be done as care for others.",
        "Generous love. Her last choice was an act of love for her child. Most people are never asked for anything like it; everyone is asked for daily, generous love.",
      ],
    },
  },
  {
    slug: "isidore-the-farmer",
    title: "St. Isidore the Farmer",
    question: "Who was St. Isidore the Farmer?",
    alsoKnownAs: ["Isidore the Labourer", "Isidore the Laborer", "San Isidro Labrador", "Isidore of Madrid"],
    category: cat,
    keywords: ["Isidore the Farmer", "Isidore the Laborer", "Isidore the Labourer", "San Isidro", "Isidro Labrador", "farmer", "farm worker", "farmworker", "agriculture", "rural life", "saint for farmers", "saint for workers", "laborer", "Madrid", "Maria de la Cabeza", "prayer and work"],
    summary:
      "Isidore was a Spanish farm labourer of the twelfth century who worked the land near Madrid for a landowner. He was married, went to Mass before work, prayed as he worked and shared what little he had with the poor. Most stories about him are legends, but his life of prayer, work and charity made him one of the best-loved saints of rural people.",
    explanation: [
      "What is known: Isidore was born near Madrid around 1070 and worked as a hired farmhand on the estate of a landowner, traditionally named as Juan de Vargas. He was married to María, later venerated in Spain as Santa María de la Cabeza. According to tradition they had one son, who died young. Isidore died around 1130.",
      "Prayer and work: the oldest account of his life says that he went to Mass every morning before work, prayed while he ploughed, and was generous to the poor, even sharing his meals.",
      "Legends: many stories grew up around him, for example that angels ploughed his field while he prayed. They are legends, told to express a truth: that his prayer did not make him a worse worker, and that God was with him in his work.",
      "Why the Church honors him: his tomb in Madrid became a place of pilgrimage. Pope Gregory XV canonized him on 12 March 1622, together with Sts. Ignatius of Loyola, Francis Xavier, Teresa of Ávila and Philip Neri. In the United States his optional memorial is kept on May 15.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2427", url: ccc("__P8D") },
        { paragraphs: "2443–2448", url: ccc("__P8F") },
      ],
      scripture: [
        { passage: "Psalm 128", url: bible("psalms/128") },
        { passage: "Colossians 3:23–24", url: bible("colossians/3") },
      ],
    },
    resources: ["ce-isidore-the-labourer"],
    related: ["joseph-husband-of-mary", "daily-spiritual-life", "what-is-catholic-social-teaching", "martin-de-porres", "how-to-pray"],
    profile: {
      status: "Saint",
      lived: "c. 1070–1130",
      region: "Spain (near Madrid)",
      era: "Middle Ages",
      vocation: "Farm labourer; husband and father",
      feast: "May 15 (optional memorial in the United States)",
      honored: "Canonized 12 March 1622 by Pope Gregory XV",
      history:
        "Very little is documented. The oldest account of his life was written more than a century after his death, and much of it is legend. His work, his marriage, his prayer and his charity are what tradition consistently remembers; the miracle stories should be read as legends.",
      lessons: [
        "Pray in the middle of work. Isidore prayed as he worked. A short prayer at the start of the day, or while working, can turn ordinary labour into time with God.",
        "Ordinary work matters. He was not famous or educated; he worked the land for someone else. God sees and values every honest job.",
        "Share what you have. Even with little, Isidore gave to people poorer than himself.",
      ],
    },
  },
  {
    slug: "juan-diego",
    title: "St. Juan Diego",
    question: "Who was St. Juan Diego?",
    alsoKnownAs: ["Juan Diego Cuauhtlatoatzin", "Cuauhtlatoatzin"],
    category: cat,
    keywords: ["Juan Diego", "Juan Diego Cuauhtlatoatzin", "Cuauhtlatoatzin", "Our Lady of Guadalupe", "Guadalupe", "Tepeyac", "tilma", "Mexico", "Mexican saint", "Indigenous saint", "Nahua", "Aztec", "Zumárraga", "lay saint", "December 12", "Virgen de Guadalupe"],
    summary:
      "Juan Diego Cuauhtlatoatzin was an Indigenous layman of Mexico. According to the Church's tradition, in December 1531 the Virgin Mary appeared to him on the hill of Tepeyac and asked for a church to be built there: Our Lady of Guadalupe. He spent the rest of his life caring for the small shrine and its pilgrims. He was canonized in 2002, the first Indigenous saint of the Americas.",
    explanation: [
      "Life: according to the account presented for his canonization, he was born around 1474 and given the name Cuauhtlatoatzin, “the one who speaks like an eagle.” As an adult, married, he was baptized by Franciscan missionaries with his wife, María Lucía, who died in 1529.",
      "Tepeyac: in December 1531, the tradition says, Mary appeared to him on the hill of Tepeyac, near Mexico City, speaking his own language, and asked him to tell the bishop, Juan de Zumárraga, to build a church there. The bishop asked for a sign. Juan Diego gathered flowers on the hill in winter and carried them to the bishop in his cloak (tilma); when he opened it, the image of Our Lady of Guadalupe was on the cloth.",
      "Caring for the shrine: he left his home and lived in a small house beside the chapel, caring for it and welcoming pilgrims, in prayer and poverty. He died in 1548.",
      "Why the Church honors him: St. John Paul II beatified him in 1990 and canonized him in Mexico City on 31 July 2002, calling him a model of humility. The Basilica of Our Lady of Guadalupe is one of the most visited Marian shrines in the world.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "971", url: ccc("__P2C") },
        { paragraphs: "2683", url: ccc("__P9H") },
      ],
      scripture: [
        { passage: "Luke 1:46–55", url: bible("luke/1") },
        { passage: "Matthew 11:25", url: bible("matthew/11") },
      ],
      documents: ["homily-canonization-juan-diego"],
    },
    resources: ["ds-juan-diego", "video-barron-guadalupe-juan-diego", "video-ascension-guadalupe"],
    related: ["who-is-mary", "why-honor-mary", "the-rosary", "kateri-tekakwitha", "bernadette-soubirous", "francisco-and-jacinta-marto"],
    profile: {
      status: "Saint",
      lived: "c. 1474–1548",
      region: "Mexico",
      era: "16th century",
      vocation: "Indigenous layman; husband, later widower; caretaker of the shrine at Tepeyac",
      feast: "December 9",
      honored: "Beatified 6 May 1990 and canonized 31 July 2002 by St. John Paul II",
      history:
        "The main account, the Nican Mopohua, written in Nahuatl, was published in 1649, more than a century after the events. Some historians have questioned how much of the story is historical, and even whether Juan Diego existed; before his canonization the Church set up a historical commission, which concluded that he did. The apparitions at Guadalupe are an approved private revelation: they add nothing to the faith, and no Catholic is required to believe in them.",
      lessons: [
        "God chooses the humble. Juan Diego called himself small and unimportant; Mary chose him anyway, and sent him to the bishop. Your voice matters to God.",
        "Faith in your own language and culture. The tradition remembers Mary speaking to him in his own language and appearing as one of his people. The Gospel belongs to every people.",
        "Persevere when you are not believed. When the bishop asked for proof, Juan Diego went back. Faithfulness is often quiet persistence.",
      ],
    },
  },
  {
    slug: "kateri-tekakwitha",
    title: "St. Kateri Tekakwitha",
    question: "Who was St. Kateri Tekakwitha?",
    alsoKnownAs: ["Kateri Tekakwitha", "Catherine Tekakwitha", "Lily of the Mohawks"],
    category: cat,
    keywords: ["Kateri Tekakwitha", "Kateri", "Tekakwitha", "Catherine Tekakwitha", "Mohawk", "Kanien'kehá:ka", "Algonquin", "Native American saint", "Indigenous saint", "First Nations", "Haudenosaunee", "Iroquois", "Kahnawake", "Auriesville", "Fonda", "New York", "Canada", "young convert", "Lily of the Mohawks"],
    summary:
      "Kateri Tekakwitha was a young Mohawk woman who became a Christian in what is now New York State, then moved to a Christian Indigenous community near Montreal, where she lived a life of prayer, work and charity and died at 24, in 1680. In 2012 she became the first Indigenous saint from the United States and Canada.",
    explanation: [
      "Childhood: Kateri was born in 1656 at Ossernenon (near today's Auriesville, New York), the daughter of a Mohawk father and a Christian Algonquin mother. When she was about four, smallpox killed her parents and her little brother. She survived, with scars on her face and weakened eyesight, and was raised by relatives.",
      "Becoming a Christian: she met Jesuit missionaries as a girl, and as a young woman asked to be baptized. She was baptized on Easter Sunday 1676, at about 20, and given the name Kateri (Catherine). Her choice was not accepted by everyone around her, and she faced pressure, including to marry.",
      "Kahnawake: in 1677 she made the long and dangerous journey to the Christian Indigenous community of Kahnawake, near Montreal. There she received her First Communion, prayed, worked, and cared for the sick and the elderly. She chose not to marry, giving her life to God.",
      "Death: her health was always fragile. She died on 17 April 1680, aged about 24.",
      "Why the Church honors her: St. John Paul II beatified her in 1980, and Pope Benedict XVI canonized her on 21 October 2012. In the United States her memorial is kept on July 14.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1213", url: ccc("__P3G") },
        { paragraphs: "2013", url: ccc("__P71") },
      ],
      scripture: [
        { passage: "Romans 8:35–39", url: bible("romans/8") },
        { passage: "Matthew 13:44–46", url: bible("matthew/13") },
      ],
      documents: ["homily-canonization-calungsod"],
    },
    resources: ["ds-kateri-tekakwitha"],
    related: ["juan-diego", "how-to-become-catholic", "real-presence", "pedro-calungsod", "chiara-badano"],
    profile: {
      status: "Saint",
      lived: "1656–1680",
      ageAtDeath: "24",
      region: "New York and Canada (Mohawk and Algonquin)",
      era: "17th century",
      vocation: "Laywoman",
      young: true,
      feast: "July 14 in the United States (April 17 in the Roman Martyrology)",
      honored: "Beatified 22 June 1980 by St. John Paul II; canonized 21 October 2012 by Pope Benedict XVI",
      history:
        "Her life was written by two Jesuit missionaries who knew her, Claude Chauchetière and Pierre Cholenec, in the language and outlook of seventeenth-century Europeans. They describe harsh penances, which were not uncommon in that time and are not something to imitate. Her story belongs to a painful history of colonization, war and disease for Indigenous peoples, and Indigenous Catholics and communities today hold a range of views about that history. This page tells her story with respect for her people and culture.",
      lessons: [
        "Your faith is your own. Kateri chose Christ freely, as a young woman, even when people around her did not understand. Faith grows when it is truly yours.",
        "Holiness in a small life. She did ordinary work, cared for others and prayed. She was never famous in her lifetime.",
        "Living with what life has left you. Kateri lost her parents and carried the marks of illness all her life. God saw her as beautiful and beloved.",
      ],
    },
  },
  {
    slug: "martin-de-porres",
    title: "St. Martin de Porres",
    question: "Who was St. Martin de Porres?",
    alsoKnownAs: ["Martín de Porres", "Martin of Porres", "San Martín de Porres", "Martin of Charity"],
    category: cat,
    keywords: ["Martin de Porres", "Martín de Porres", "Martin of Porres", "San Martin de Porres", "Lima", "Peru", "Peruvian saint", "Dominican brother", "lay brother", "barber", "healer", "care for the sick", "the poor", "mixed race", "Afro-Peruvian", "racism", "humility", "Rose of Lima"],
    summary:
      "Martin de Porres was a Dominican brother in Lima, Peru, the son of a Spanish nobleman and a freed Black woman. Because he was of mixed race he was at first admitted only to the lowest place in the community. He spent his life caring for the sick and the poor, with medicine he had learned as a barber-surgeon, and with great humility. He died in 1639 and was canonized in 1962.",
    explanation: [
      "Childhood: Martín was born in Lima on 9 December 1579, the son of Juan de Porres, a Spanish nobleman, and Ana Velázquez, a freed Black woman. His father did not at first acknowledge him, and he grew up poor, facing the prejudice of a society that ranked people by race.",
      "A trade: as a boy he was apprenticed to a barber-surgeon, who in those days cut hair, treated wounds and gave medicines. The skills he learned became his way of caring for others.",
      "The Dominicans: he asked to join the Dominican priory of the Holy Rosary in Lima. Because of his race, he was first accepted only as a lay helper; later he was received as a brother. He worked as a barber, nurse and infirmarian, cared for the sick in the priory and the city, and gave food and help to the poor, to enslaved Africans and to anyone in need.",
      "Prayer and humility: he spent long hours in prayer, especially before the Eucharist, and treated everyone, whatever their status, with the same love. He died in Lima on 3 November 1639.",
      "Why the Church honors him: Pope Gregory XVI beatified him in 1837, and St. John XXIII canonized him on 6 May 1962.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2443–2448", url: ccc("__P8F") },
        { paragraphs: "1822", url: ccc("__P66") },
      ],
      scripture: [
        { passage: "Matthew 25:35–40", url: bible("matthew/25") },
        { passage: "Galatians 3:28", url: bible("galatians/3") },
      ],
    },
    resources: ["ds-martin-de-porres", "vid-marians-martin-de-porres"],
    related: ["human-life-dignity", "what-is-catholic-social-teaching", "anointing-of-the-sick", "teresa-of-calcutta", "isidore-the-farmer", "francis-of-assisi"],
    profile: {
      status: "Saint",
      lived: "1579–1639",
      region: "Peru (Lima)",
      era: "17th century",
      vocation: "Dominican lay brother; barber-surgeon and infirmarian",
      feast: "November 3",
      honored: "Beatified 29 October 1837 by Pope Gregory XVI; canonized 6 May 1962 by St. John XXIII",
      history:
        "His life is documented in testimonies collected for his cause soon after his death. Many miracle stories are told about him; this page keeps to his documented life. The racism he faced was real and was part of the society and the Church of his time; the Church honors his love, not the injustice he suffered.",
      lessons: [
        "Every person has the same dignity. Martin was looked down on for his race, and he looked down on no one. Prejudice is a sin against people made in God's image.",
        "Care for the body is care for Christ. He nursed the sick and fed the hungry, seeing Christ in each one (Matthew 25:40).",
        "Humble work. He did the jobs no one wanted, with joy. No work done with love is beneath anyone.",
      ],
    },
  },
  {
    slug: "josephine-bakhita",
    title: "St. Josephine Bakhita",
    question: "Who was St. Josephine Bakhita?",
    alsoKnownAs: ["Bakhita", "Giuseppina Bakhita", "Mother Moretta"],
    category: cat,
    keywords: ["Josephine Bakhita", "Bakhita", "Giuseppina Bakhita", "Sudan", "Sudanese saint", "Darfur", "African saint", "Canossian Sisters", "Schio", "Venice", "freedom", "forgiveness", "hope", "Spe Salvi", "convert", "religious sister"],
    summary:
      "Josephine Bakhita was born in Darfur, in Sudan. As a child she was kidnapped and enslaved, and suffered greatly. Brought to Italy, she came to know God, was baptized, won her freedom and became a Canossian sister, serving with gentleness for fifty years. She died in 1947 and was canonized in 2000. Pope Benedict XVI held her up as a witness of Christian hope.",
    explanation: [
      "Childhood and enslavement: she was born around 1869 in a village in Darfur. As a young child she was kidnapped by slave traders and sold several times. She suffered cruelty that marked her body and memory for life. The name Bakhita, “fortunate,” was given to her by her captors; she never remembered her own.",
      "Italy: in 1882 she was bought by the Italian consul in Khartoum, who treated her kindly, and she came to Italy, where she worked for a family as a nanny. Placed for a time with the Canossian Sisters in Venice, she learned about the God she said she had felt in her heart since childhood.",
      "Freedom and baptism: she was baptized on 9 January 1890, taking the name Josephine. When the family wanted to take her back to Africa, she asked to stay; an Italian court recognized that she was free. In 1896 she made her vows as a Canossian sister.",
      "Fifty years at Schio: in the convent at Schio, near Vicenza, she cooked, sewed, embroidered and kept the door, and was loved by the children and the town for her kindness and her smile. In old age and illness she said she wanted whatever “the Master” wanted. She died on 8 February 1947.",
      "Why the Church honors her: St. John Paul II beatified her in 1992 and canonized her on 1 October 2000. Pope Benedict XVI wrote about her in his encyclical on hope, Spe Salvi (2007).",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1822", url: ccc("__P66") },
        { paragraphs: "2258", url: ccc("__P7Y") },
      ],
      scripture: [
        { passage: "Galatians 5:1", url: bible("galatians/5") },
        { passage: "Romans 8:14–17", url: bible("romans/8") },
      ],
      documents: ["spe-salvi", "homily-canonization-bakhita"],
    },
    resources: ["ds-josephine-bakhita", "vid-rome-reports-bakhita"],
    related: ["human-life-dignity", "forgiving-someone-who-hurt-you", "how-to-become-catholic", "teresa-of-calcutta", "martin-de-porres"],
    profile: {
      status: "Saint",
      lived: "c. 1869–1947",
      region: "Sudan and Italy",
      era: "Modern (19th–20th century)",
      vocation: "Canossian religious sister",
      feast: "February 8",
      honored: "Beatified 17 May 1992 and canonized 1 October 2000 by St. John Paul II",
      history:
        "Her life is documented by her own account, dictated in 1910, and by the testimony of her sisters. Her year of birth and her age when she was taken are uncertain (sources say seven or nine). This page does not describe what was done to her; it tells the story of her freedom and her faith.",
      lessons: [
        "You are loved. Pope Benedict XVI wrote that Bakhita came to know that God knew her and loved her, and that this hope set her free. No one's past decides their worth before God.",
        "Freedom and dignity. What was done to Bakhita was a grave evil. The Church condemns every form of slavery and trafficking. If you or someone you know is being forced, controlled or exploited, reaching out for help is right and brave.",
        "Gentleness after suffering. Bakhita spent her life serving others with kindness. Healing takes time, and it is never a duty to pretend that harm did not happen.",
      ],
    },
  },
  {
    slug: "teresa-benedicta-of-the-cross",
    title: "St. Teresa Benedicta of the Cross (Edith Stein)",
    question: "Who was St. Teresa Benedicta of the Cross (Edith Stein)?",
    alsoKnownAs: ["Edith Stein", "Teresa Benedicta of the Cross", "Sister Teresa Benedicta"],
    category: cat,
    keywords: ["Edith Stein", "Stein", "Teresa Benedicta of the Cross", "Teresia Benedicta", "Carmelite", "philosopher", "phenomenology", "Husserl", "Jewish convert", "Jewish heritage", "Shoah", "Holocaust", "Echt", "Cologne", "Breslau", "Wrocław", "co-patroness of Europe", "women in the Church", "teacher", "convert"],
    summary:
      "Edith Stein was a German philosopher born into a Jewish family. After years as an atheist she became a Catholic in 1922, taught and wrote, and in 1933 entered the Carmelite convent in Cologne as Sister Teresa Benedicta of the Cross. Because she was Jewish, she was deported by the Nazis from the Netherlands with her sister Rosa and murdered at Auschwitz in August 1942. She was canonized in 1998.",
    explanation: [
      "A Jewish family: Edith Stein was born on 12 October 1891 in Breslau (today Wrocław, Poland), the youngest of eleven children of a Jewish family, on the Day of Atonement, Yom Kippur. Her father died when she was a toddler, and her mother, a devout woman, ran the family business. As a teenager Edith stopped praying and called herself an atheist.",
      "A philosopher: she studied philosophy with Edmund Husserl at Göttingen and Freiburg, completed her doctorate, and served as a volunteer nurse during the First World War. As a woman she was refused the university posts her work deserved.",
      "Conversion: through friends, and through reading the autobiography of St. Teresa of Ávila, she came to faith in Christ. She was baptized on 1 January 1922. For years she taught at a Dominican school in Speyer, lectured, translated St. Thomas Aquinas, and wrote on philosophy and on women's vocation.",
      "Carmel: in 1933, when Nazi laws barred Jews from teaching, she entered the Carmel of Cologne, taking the name Teresa Benedicta of the Cross. Her mother, who remained faithful to Judaism, was deeply grieved. After the attacks on Jews in November 1938, her community moved her to the Carmel of Echt, in the Netherlands.",
      "Her death: after the Dutch bishops publicly condemned the deportation of Jews, the Nazis arrested Catholics of Jewish origin in the Netherlands. Edith and her sister Rosa were arrested on 2 August 1942 and killed at Auschwitz, most likely on 9 August 1942. St. John Paul II said that, because she was Jewish, she was taken with her sister and many other Catholic Jews, and that whenever her memory is celebrated, the Shoah must also be remembered.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2473–2474", url: ccc("__P8J") },
        { paragraphs: "156–160", url: ccc("__PX") },
      ],
      scripture: [
        { passage: "Esther 4:12–17", url: bible("esther/4") },
        { passage: "Galatians 6:14", url: bible("galatians/6") },
      ],
      documents: ["homily-canonization-stein", "co-patronesses-of-europe"],
    },
    resources: ["ds-teresa-benedicta", "vid-thomistic-edith-stein-wisdom"],
    related: ["maximilian-kolbe", "teresa-of-avila", "thomas-aquinas", "how-to-become-catholic", "martyrdom", "john-henry-newman"],
    profile: {
      status: "Saint",
      lived: "1891–1942",
      region: "Germany and the Netherlands (born in Breslau, today Wrocław, Poland)",
      era: "Modern (20th century)",
      vocation: "Philosopher and teacher; Discalced Carmelite nun",
      martyr: true,
      feast: "August 9",
      honored: "Beatified 1 May 1987 and canonized 11 October 1998 by St. John Paul II; proclaimed co-patroness of Europe in 1999",
      patronage: "Co-patroness of Europe (St. John Paul II, 1999)",
      history:
        "Her life is documented in her own writings, letters and autobiography, and in the records of her community and her cause. Some Jewish people were concerned that her canonization could blur the fact that she was murdered as a Jew, one of millions in the Shoah. The Church honors her as a martyr and asks that her feast keep the memory of the Shoah alive; it does not claim her death, or the suffering of the Jewish people, for Christians alone.",
      lessons: [
        "The search for truth. Edith followed the truth honestly, through atheism, philosophy and conversion. Questions and doubts can be part of the road to God.",
        "Faith and family love. Her conversion grieved her Jewish mother, and she never stopped loving her and her people. Faith in Christ does not ask us to stop honoring our families.",
        "Remember. Her memory is bound to the memory of the six million Jews murdered in the Shoah. Remembering, and rejecting antisemitism in every form, is a Christian duty.",
      ],
    },
  },
  {
    slug: "john-henry-newman",
    title: "St. John Henry Newman",
    question: "Who was St. John Henry Newman?",
    alsoKnownAs: ["Cardinal Newman", "John Henry Newman", "Newman"],
    category: cat,
    keywords: ["John Henry Newman", "Cardinal Newman", "Newman", "Oxford Movement", "Anglican convert", "convert from Anglicanism", "Apologia pro Vita Sua", "Lead Kindly Light", "development of doctrine", "Oratory", "Birmingham", "Oxford", "England", "English saint", "conscience", "heart speaks to heart", "Cor ad cor loquitur", "Idea of a University", "definite service"],
    summary:
      "John Henry Newman was an English priest and scholar who became a Catholic in 1845, after years as a leading Anglican at Oxford. He founded the Oratory in Birmingham, wrote on faith, conscience, education and the development of doctrine, and was made a cardinal in 1879. He died in 1890, was canonized in 2019 and was declared a Doctor of the Church in 2025.",
    explanation: [
      "Oxford: Newman was born in London on 21 February 1801, the eldest of six children. He studied at Trinity College, Oxford, became a fellow of Oriel College, was ordained in the Church of England, and as vicar of the University Church of St. Mary's became one of the most famous preachers in England.",
      "The Oxford Movement: from 1833 he led a movement to renew the Church of England by returning to the faith of the early Church. Studying the Fathers of the Church led him, slowly and painfully, to the conviction that the Catholic Church was the Church they had known.",
      "Conversion: on 9 October 1845 he was received into the Catholic Church by Bl. Dominic Barberi. He lost many friendships and his position at Oxford. Ordained a Catholic priest in Rome, he founded the Oratory of St. Philip Neri in Birmingham, where he lived as a pastor for most of his life.",
      "Writer and teacher: he was the first rector of the Catholic University of Ireland, and wrote The Idea of a University, the Apologia pro Vita Sua, the Grammar of Assent and many sermons and prayers. Pope Leo XIII made him a cardinal in 1879; his motto was Cor ad cor loquitur, “heart speaks to heart.” He died at Edgbaston, Birmingham, on 11 August 1890.",
      "Why the Church honors him: Pope Benedict XVI beatified him in 2010, Pope Francis canonized him on 13 October 2019, and Pope Leo XIV declared him a Doctor of the Church on 1 November 2025.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "1782", url: ccc("__P5Z") },
        { paragraphs: "156–160", url: ccc("__PX") },
      ],
      scripture: [
        { passage: "John 14:6", url: bible("john/14") },
        { passage: "1 Corinthians 13:12", url: bible("1corinthians/13") },
      ],
      documents: ["homily-canonization-newman"],
    },
    resources: ["ds-john-henry-newman", "vid-st-john-henry-newman-meeting-the-challenges"],
    related: ["conscience", "how-to-become-catholic", "protestant-reformation", "catholic-and-protestant-differences", "augustine-of-hippo", "teresa-benedicta-of-the-cross"],
    profile: {
      status: "Saint",
      lived: "1801–1890",
      region: "England",
      era: "Modern (19th century)",
      vocation: "Priest of the Oratory, scholar and writer; cardinal",
      doctor: "2025",
      feast: "October 9",
      honored: "Beatified 19 September 2010 by Pope Benedict XVI; canonized 13 October 2019 by Pope Francis; declared a Doctor of the Church on 1 November 2025 by Pope Leo XIV",
      history:
        "His life is unusually well documented in his own letters, diaries and the Apologia. He is sometimes quoted as if he set conscience against the Church; his own teaching was that a well-formed conscience seeks the truth and leads to God. Many quotations attributed to him online cannot be traced; the words here are from his own published writings.",
      lessons: [
        "Follow the truth. Newman changed his mind slowly, honestly and at great cost. Seeking the truth sincerely is a way of seeking God.",
        "Each of us has a mission. Newman wrote that God has created each person for some definite service. Your life has a purpose, even when you cannot see it yet.",
        "Faith and learning. He believed faith and reason belong together, and that study, prayer and friendship all lead to God.",
      ],
      words: [
        { text: "God has created me to do Him some definite service; He has committed some work to me which He has not committed to another.", source: "Meditations and Devotions (published 1893), “Meditations on Christian Doctrine,” March 7, p. 301" },
      ],
    },
  },
  {
    slug: "frederic-ozanam",
    title: "Bl. Frédéric Ozanam",
    question: "Who was Bl. Frédéric Ozanam?",
    alsoKnownAs: ["Frederic Ozanam", "Antoine-Frédéric Ozanam", "Blessed Frederic Ozanam"],
    category: cat,
    keywords: ["Frederic Ozanam", "Frédéric Ozanam", "Ozanam", "Society of St Vincent de Paul", "St Vincent de Paul Society", "SVdP", "Conference of Charity", "visiting the poor", "lay saint", "layman", "professor", "Sorbonne", "Paris", "Lyon", "husband and father", "Catholic social teaching", "workers", "charity"],
    summary:
      "Frédéric Ozanam was a French layman, scholar and professor at the Sorbonne, a husband and father. At 20, with other students, he founded the first Conference of Charity, which grew into the Society of St. Vincent de Paul, whose members still visit the poor in their homes worldwide. He died in 1853 and was beatified in 1997.",
    explanation: [
      "Student: Antoine-Frédéric Ozanam was born in Milan on 23 April 1813 to a French family, which returned to Lyon in 1815. As a teenager he went through a period of doubt about his faith. In 1831 he went to Paris to study law and literature.",
      "Charity: challenged by other students to show what the Church was doing for the poor, on 23 April 1833 he and a small group of friends formed a “Conference of Charity” to visit poor families in their homes. It became the Society of St. Vincent de Paul, and spread rapidly.",
      "Scholar, husband and father: after working as a lawyer and teaching law in Lyon, he became a professor of foreign literature at the Sorbonne in 1840. In 1841 he married Amélie Soulacroix; their daughter Marie was born in 1845. He wrote and spoke in defence of workers, calling for fair wages and decent conditions, decades before the Church's first social encyclical.",
      "Death: his health failed in his late thirties. He died in Marseille on 8 September 1853, aged 40.",
      "Why the Church honors him: St. John Paul II beatified him in Notre-Dame Cathedral in Paris on 22 August 1997, during World Youth Day. He is a Blessed, not yet a canonized saint.",
    ],
    teaching: {
      catechism: [
        { paragraphs: "2443–2448", url: ccc("__P8F") },
        { paragraphs: "2427–2434", url: ccc("__P8D") },
      ],
      scripture: [
        { passage: "Matthew 25:35–40", url: bible("matthew/25") },
        { passage: "James 2:14–17", url: bible("james/2") },
      ],
    },
    resources: ["ds-frederic-ozanam"],
    related: ["what-is-catholic-social-teaching", "human-life-dignity", "louis-and-zelie-martin", "pier-giorgio-frassati", "martin-de-porres", "faith-and-works"],
    profile: {
      status: "Blessed",
      lived: "1813–1853",
      region: "France (born in Milan, Italy)",
      era: "Modern (19th century)",
      vocation: "Layman: professor and writer; husband and father; founder of the Society of St. Vincent de Paul",
      feast: "September 8 (not on the U.S. calendar)",
      honored: "Beatified 22 August 1997 by St. John Paul II. Not yet canonized",
      history:
        "His life is well documented in his letters and writings. He was one of several young founders of the first Conference of Charity, and its principal leader in its first years; he is often called its founder.",
      lessons: [
        "Meet the poor in person. Ozanam's Conferences visited people in their homes, as friends, not only giving money. Charity is a relationship.",
        "Faith in public. He defended the faith and the rights of workers in lecture halls and newspapers. Lay people are called to bring the Gospel into every part of society.",
        "A family as a domestic church. He was a devoted husband and father as well as a busy professor. The Church's official summary of his life says that he made his family a true domestic church.",
      ],
    },
  },
];

export const saintProfiles: Topic[] = [...young, ...martyrs, ...doctorsAndOthers, ...everydayLife];
