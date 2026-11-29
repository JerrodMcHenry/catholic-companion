import type { StudiesSubject } from "../studies";

// Subject 15: Apologetics and the Evangelization of Culture (batch E6). Presents arguments at their strongest and
// objections at full strength, in their own authors' words where possible, without triumphalism. Builds on Subject 3
// ("The Five Ways", "The Ontological Argument", "The Problem of Evil", "Miracles and the Laws of Nature", "Faith,
// Evidence and Reasonable Belief"), Subject 5 ("The Quest for the Historical Jesus") and Subject 9 ("The Resurrection
// of Jesus Christ"); Judaism, Islam and dialogue are treated in Subject 14.
export const apologeticsEvangelization: Pick<StudiesSubject, "overview" | "prerequisites" | "modules"> = {
  overview:
    "How Christians have given reasons for their hope, and how the Church understands the proclamation of the Gospel to persons and cultures. The subject covers the history of apologetics from the New Testament to the twentieth century; the arguments for God and the challenge of atheism; the main contemporary questions, from evil and the historical Jesus to the Church's authority, secularism, religious pluralism and feminist theology; and the theology of evangelization and of culture.",
  prerequisites:
    "Subject 3's lessons on philosophy of religion; Subject 5's lessons on the Gospels. Subject 14 for Judaism, Islam and interreligious dialogue.",
  modules: [
    {
      id: "history-of-apologetics",
      title: "The History of Apologetics",
      level: "intermediate",
      description: "From Paul at the Areopagus and the second-century apologists to Pascal, Newman and Chesterton.",
      lessons: [
        {
          slug: "what-is-apologetics",
          title: "What Apologetics Is: From the Areopagus to Aquinas",
          level: "intermediate",
          intro:
            "The First Letter of Peter asks Christians always to be ready to give an explanation to anyone who asks for a reason for their hope, and to do it with gentleness and reverence (3:15–16). The Greek word for that explanation, apologia, means a reasoned defence, not an apology. Acts shows Paul at the Areopagus in Athens beginning from an altar 'To an Unknown God' and from Greek poets (17:16–34). In the second century, Justin Martyr addressed his First Apology to the emperor, defending Christians against charges of atheism and immorality, and argued with a Jewish teacher in the Dialogue with Trypho. In the thirteenth century Aquinas wrote the Summa contra Gentiles for those who do not accept Scripture, arguing from reason where Scripture could not be shared.",
          why: "Knowing what apologetics is for, and what it is not for, keeps it honest: it gives reasons and answers objections, but it does not replace faith, and it is never a weapon.",
          outcomes: [
            "The biblical basis and meaning of apologetics",
            "The forms of early apologetics: to rulers, to philosophers, and to Jewish interlocutors",
            "How medieval apologetics distinguished arguments from reason and from authority",
          ],
          terms: [
            { term: "Apologia", meaning: "A reasoned defence or explanation (1 Peter 3:15)." },
            { term: "Fundamental theology", meaning: "The part of theology that studies revelation, faith and their credibility; the modern academic successor of apologetics." },
          ],
          teaching:
            "The Church teaches that faith is reasonable and that its credibility is supported by external signs, above all miracles and prophecies (First Vatican Council, Dei Filius, chapter 3). It also teaches that faith is a free gift of grace, not the conclusion of an argument (Catechism 153–160). The 1907 Catholic Encyclopedia article reflects the apologetics of its period; later Catholic writing, including Fides et Ratio, gives more place to dialogue.",
          resources: [
            { id: "st-bible-1peter-3", role: "start", section: "Verses 15–16: a reason for your hope", reviewed: "sections" },
            { id: "st-bible-acts-17", role: "core", section: "Verses 16–34", reviewed: "sections" },
            { id: "justin-first-apology", role: "primary" },
            { id: "justin-dialogue-trypho-100", role: "primary" },
            { id: "st-aquinas-contra-gentiles", role: "primary", section: "Book I, chapters 1–2" },
            { id: "vatican-i-dei-filius", role: "further", section: "Chapter 3 (miracles and prophecies as signs)", reviewed: "sections" },
            { id: "st-ce-apologetics", role: "further" },
          ],
          related: ["faith-and-science", "what-is-faith"],
        },
        {
          slug: "modern-apologetics",
          title: "Modern Apologetics: Pascal, Newman and Chesterton",
          level: "intermediate",
          intro:
            "Blaise Pascal (1623–1662), mathematician and physicist, left notes for an apology for Christianity, published after his death as the Pensées. He begins not from proofs but from the human condition, greatness and wretchedness together; he proposes the wager, that a reasonable person who cannot settle the question by argument should stake their life on God (fragment 233); and he says that the heart has its reasons which reason does not know (277). John Henry Newman, in the Grammar of Assent, defended the reasonableness of a faith reached by converging probabilities. G. K. Chesterton's Orthodoxy (1908), written while he was still an Anglican, argued that the madman is not one who has lost his reason but one who has lost everything except his reason (chapter 2), and that Christian orthodoxy alone made sense of the world.",
          why: "These three writers showed different ways to commend the faith after the Enlightenment, through the human condition, through the logic of real belief, and through paradox and imagination.",
          outcomes: [
            "Pascal's wager, what it claims and the main objections to it",
            "The 'reasons of the heart' and Newman's illative sense",
            "Chesterton's argument from sanity and wonder",
          ],
          teaching:
            "None of these authors' arguments is Church teaching. The wager is widely criticized, for example on the grounds that it applies equally to many religions or that belief cannot be chosen; defenders reply that Pascal meant it for one already persuaded that the options are live. Pascal's associations with Jansenism are a separate question from the Pensées' apologetic method. Chesterton became a Catholic in 1922.",
          resources: [
            { id: "st-pascal-pensees", role: "start", section: "Fragments 233 (the wager) and 277", reviewed: "sections" },
            { id: "st-chesterton-orthodoxy", role: "core", section: "Chapter 2, The Maniac", reviewed: "sections" },
            { id: "st-newman-grammar-10", role: "primary", why: "Newman's own argument for Christianity from natural religion." },
            { id: "kreeft-can-you-prove-god", role: "further", why: "A contemporary Catholic apologist on what proof can and cannot do." },
          ],
          related: ["does-god-exist", "what-is-faith"],
        },
      ],
    },
    {
      id: "classical-arguments",
      title: "Classical Arguments and the Challenge of Atheism",
      level: "intermediate",
      description: "The cumulative case for God, and atheism and agnosticism in their own strongest forms.",
      lessons: [
        {
          slug: "cumulative-case-for-god",
          title: "Ways of Coming to Know God: A Cumulative Case",
          level: "intermediate",
          intro:
            "The Catechism speaks not of proofs 'in the sense of proofs in the natural sciences' but of 'converging and convincing arguments' that start from the world and from the human person (31). Subject 3 studied the cosmological arguments, including the Five Ways, and the ontological argument. This lesson adds the others and asks how they fit together. Moral arguments reason from the reality of moral obligation or moral knowledge to a source in God. Arguments from religious experience ask whether the experience of God can justify belief, as perception justifies belief in the world. Natural theology in the broad sense, as surveyed by the Anglican scientist and theologian Alister McGrath, considers whether nature itself points beyond itself. Philosophers such as Richard Swinburne combine such arguments into a cumulative case, in which no single argument settles the question but together they make theism more probable.",
          why: "Few people come to believe through a single syllogism. A cumulative case is closer to how reasoning about God actually works, and it is easier to assess fairly.",
          outcomes: [
            "What the Catechism means by 'ways of coming to know God'",
            "The moral argument and the argument from religious experience, with the main objections",
            "What a cumulative case is, and its strengths and weaknesses",
          ],
          teaching:
            "Defined teaching: God can be known with certainty from created things by the natural light of reason (First Vatican Council, Dei Filius; Catechism 36). This says that God can be known, not that any particular argument succeeds. The arguments themselves are philosophy; Catholic philosophers disagree about which are sound. The Catechism adds that reason has difficulties in this knowledge, which is why revelation is morally necessary (37–38).",
          resources: [
            { id: "st-ccc-ways-to-god", role: "start", section: "Paragraphs 31–35", reviewed: "sections" },
            { id: "st-ccc-knowledge-of-god", role: "core", section: "Paragraphs 36–38", reviewed: "sections" },
            { id: "st-sep-moral-arguments", role: "primary" },
            { id: "st-sep-religious-experience", role: "primary" },
            { id: "st-saet-natural-theology", role: "further" },
            { id: "st-ccc-speaking-of-god", role: "further", section: "Paragraphs 39 and 43", reviewed: "sections" },
            { id: "st-ti-prove-god", role: "further" },
            { id: "bk-swinburne-existence-god", role: "book" },
            { id: "bk-feser-five-proofs", role: "book" },
          ],
          related: ["does-god-exist", "who-is-god"],
        },
        {
          slug: "atheism-agnosticism-epistemology",
          title: "Atheism, Agnosticism and Reasonable Belief",
          level: "intermediate",
          intro:
            "Atheism denies that God exists; agnosticism holds that we cannot know, or do not know, whether God exists. Their strongest arguments include the problem of evil, the 'hiddenness' of God, the success of naturalistic explanation, and the claim that the burden of proof lies on the believer. The Second Vatican Council treated atheism seriously: Gaudium et Spes says that believers themselves may bear some responsibility for it, by neglecting their faith or by misrepresenting God, and that the root of human dignity is the call to communion with God (19–21). Underneath many disputes is a question of epistemology: what it is reasonable to believe without proof, a question Subject 3's 'Faith, Evidence and Reasonable Belief' examines.",
          why: "Atheism is the most common alternative to faith in many societies. Meeting it at full strength, in its own authors, is a requirement of honesty and of charity.",
          outcomes: [
            "The definitions and main forms of atheism and agnosticism",
            "The principal atheist arguments, as their defenders state them",
            "How Gaudium et Spes analyzes atheism and responds to it",
          ],
          pastoralNote: "Studying the arguments against God can stir doubts. Doubt that leads to honest questions is not a sin, and Newman distinguished difficulties from doubt. If questions of faith are causing you distress, it can help to talk with a priest, a trusted friend who prays, or a teacher you respect, rather than carry them alone.",
          teaching:
            "Church teaching: the Church cannot cease repudiating atheism, but it seeks to understand its causes and calls believers and unbelievers to work together for the world (Gaudium et Spes 21). Those who without fault do not know God, but seek to live rightly, are not excluded from salvation (Lumen Gentium 16). Whether belief in God needs arguments at all, and whether it can be 'properly basic', is a philosophical question debated by Catholic and Protestant philosophers.",
          resources: [
            { id: "gaudium-et-spes", role: "start", section: "Paragraphs 19–21", reviewed: "sections" },
            { id: "sep-atheism-agnosticism", role: "core", why: "The case for atheism and agnosticism, assessed by a specialist." },
            { id: "st-ccc-desire-for-god", role: "primary", section: "Paragraphs 27–30" },
            { id: "st-newman-apologia-5", role: "further", section: "“Ten thousand difficulties do not make one doubt”", reviewed: "sections" },
            { id: "bk-mackie-miracle-theism", role: "book" },
          ],
          related: ["does-god-exist", "what-is-faith"],
        },
      ],
    },
    {
      id: "contemporary-challenges",
      title: "Responding to Contemporary Challenges",
      level: "advanced",
      description: "Evil and suffering; the historical case for Jesus and its limits; the Church's authority; secularism and relativism; religious pluralism; and feminist theology.",
      lessons: [
        {
          slug: "evil-suffering-hope",
          title: "Evil, Suffering and Christian Hope",
          level: "intermediate",
          intro:
            "Subject 3's 'The Problem of Evil' studies the philosophical arguments: the logical problem, answered by Alvin Plantinga's free-will defence, and the evidential problem, which remains widely debated. This lesson turns to the Christian response. John Paul II's Salvifici Doloris (1984) does not explain suffering away; it reads it in the light of the Cross, where Christ shares and transforms it, and calls the Church to the Good Samaritan's practical love. Benedict XVI's Spe Salvi (2007) says that we must do all we can to reduce suffering but cannot abolish it, and that the hope of judgment, of God's justice, answers the protest against innocent suffering in history. Aquinas held that God permits evil only because he can bring good out of it.",
          why: "For most people the problem of evil is not an argument but an experience. A response that is philosophically sound but pastorally deaf fails both tests.",
          outcomes: [
            "The difference between the philosophical problem and the Christian response",
            "The main teaching of Salvifici Doloris and of Spe Salvi on suffering and hope",
            "Why theodicy must be accompanied by compassion and action",
          ],
          pastoralNote: "If you are reading this lesson while suffering or grieving, you do not need to resolve these questions first. Scripture gives room for lament, as in the Psalms and Job, and the Church accompanies those who suffer. Talking with a priest, a chaplain or someone you trust can help; if you are in crisis, please contact local emergency services or a crisis line.",
          teaching:
            "Church teaching: God is in no way the cause of moral evil, but permits it out of respect for freedom and draws good from it (Catechism 311–312). No quick answer suffices; only the whole of the Christian faith answers the question (Catechism 309). Philosophical theodicies, such as the free-will and soul-making defences, are theological and philosophical proposals, not doctrine.",
          resources: [
            { id: "salvifici-doloris", role: "start", section: "Paragraphs 26 and 31", reviewed: "sections" },
            { id: "spe-salvi", role: "core", section: "Paragraphs 36–37 and 42", reviewed: "sections" },
            { id: "st-summa-i-q49", role: "primary" },
            { id: "st-ti-problem-evil", role: "further" },
            { id: "bk-plantinga-god-freedom-evil", role: "book" },
          ],
          related: ["problem-of-evil", "coping-with-grief"],
        },
        {
          slug: "historical-case-and-its-limits",
          title: "Jesus, the Resurrection and the Reliability of Scripture",
          level: "advanced",
          intro:
            "Christian apologetics has always pointed to history: that Jesus lived, taught, was crucified under Pontius Pilate, and that his followers proclaimed him risen. Non-Christian sources such as Tacitus (around 116) confirm the crucifixion under Pilate. Paul, writing in the mid-50s, hands on an early tradition of appearances of the risen Christ (1 Corinthians 15:3–8). Scholars such as N. T. Wright argue that the empty tomb and the appearances are the best explanation of the rise of Easter faith; others, such as Dale Allison, weigh the same evidence more cautiously; sceptical scholars, following Hume, hold that no historical evidence could establish a miracle. On the reliability of Scripture, the Church teaches that the Gospels faithfully hand on what Jesus did and taught, while recognizing that the evangelists selected, synthesized and explained in the light of Easter faith (Dei Verbum 19).",
          why: "The historical claims are central to Christianity, which stands or falls with the Resurrection (1 Corinthians 15:14). Knowing what history can and cannot establish prevents both overclaiming and needless retreat.",
          outcomes: [
            "What historians across positions agree about Jesus",
            "The main historical arguments for the Resurrection, and the main objections",
            "What Dei Verbum teaches about the historicity of the Gospels",
            "Why history can support faith but cannot replace it",
          ],
          teaching:
            "Church teaching: the Resurrection is a real event with historically verifiable manifestations, but it also transcends history; no one saw the Resurrection itself (Catechism 639, 643, 647). The Gospels are historical, and their writers are also authors who arranged their material (Dei Verbum 19). How far historical method can confirm the Resurrection is debated by Christian scholars. Hume's argument is a philosophical one, studied in Subject 3's 'Miracles and the Laws of Nature'.",
          resources: [
            { id: "st-ccc-resurrection-christ", role: "start", section: "Paragraphs 639 and 643", reviewed: "sections" },
            { id: "dei-verbum", role: "core", section: "Paragraph 19", reviewed: "sections" },
            { id: "st-bible-1corinthians-15", role: "primary", section: "Verses 3–8 and 14" },
            { id: "tacitus-annals-15", role: "primary", section: "Chapter 44" },
            { id: "hume-of-miracles", role: "primary", why: "The classic sceptical argument, in Hume's own words." },
            { id: "st-ti-historical-jesus", role: "further" },
            { id: "st-yale-nt-13", role: "further", why: "A secular historical-critical lecture on the historical Jesus." },
            { id: "st-iep-resurrection", role: "further" },
            { id: "bk-wright-resurrection", role: "book" },
            { id: "bk-allison-resurrection", role: "book" },
          ],
          related: ["did-jesus-exist", "resurrection"],
        },
        {
          slug: "the-case-for-the-church",
          title: "The Case for the Church: Authority and Its Limits",
          level: "advanced",
          intro:
            "Many who accept Christ do not accept the Catholic Church's claims. The Catholic case usually runs in steps: Christ founded a visible Church on the apostles with Peter at their head; the apostles handed on their office to bishops; and the Church needs a living teaching authority to preserve and interpret revelation. Irenaeus of Lyons, around 180, appealed against the Gnostics to the succession of bishops in the apostolic Churches, especially Rome, 'on account of its preeminent authority'. The First Vatican Council (1870) defined that the Pope teaches infallibly when he speaks ex cathedra, defining a doctrine of faith or morals to be held by the whole Church. Orthodox and Protestant Christians answer these claims from Scripture and history; the Orthodox accept the apostolic succession of bishops but not the papal definitions, and most Protestants hold Scripture to be the only infallible rule.",
          why: "The question of authority underlies most disagreements between Christians. A sound argument must also be clear about what the Church does not claim.",
          outcomes: [
            "The steps of the Catholic argument for the Church's authority",
            "Irenaeus's argument from apostolic succession",
            "What infallibility is and what it is not",
            "The main Orthodox and Protestant replies",
          ],
          teaching:
            "Defined teaching: the Pope teaches infallibly when he speaks ex cathedra (Pastor Aeternus, chapter 4), and the college of bishops teaches infallibly with him (Lumen Gentium 25; Catechism 889–891). Infallibility does not mean that the Pope is sinless, that every papal statement is infallible, or that the Church may invent new revelation. Many Church teachings require religious submission of mind without being infallibly defined (Lumen Gentium 25); see Subject 1's 'Dogma, Doctrine and Theological Opinion'.",
          resources: [
            { id: "st-ccc-magisterium-888", role: "start", section: "Paragraphs 889–891", reviewed: "sections" },
            { id: "irenaeus-against-heresies-3-3", role: "core", section: "Paragraphs 1–3", reviewed: "sections" },
            { id: "vatican-i-pastor-aeternus", role: "primary", section: "Chapter 4", reviewed: "sections" },
            { id: "lumen-gentium", role: "primary", section: "Paragraph 25" },
            { id: "westminster-confession", role: "further", section: "Chapter 1 (Scripture as the supreme judge)", why: "The Reformed position on authority, in its own words." },
            { id: "oca-qa-pope-unity", role: "further", why: "An Orthodox answer on the papacy." },
            { id: "video-staples-apostolic-succession", role: "further" },
          ],
          related: ["did-jesus-found-a-church", "papal-infallibility"],
        },
        {
          slug: "secularism-relativism-freedom",
          title: "Secularism, Relativism and Religious Freedom",
          level: "advanced",
          intro:
            "Charles Taylor's A Secular Age (2007) argues that Western secularity is not simply the subtraction of religion, but a new situation in which belief in God is one option among others and no longer the default. Relativism, the view that there is no truth binding on all, is often defended as the precondition of tolerance. In his homily before the 2005 conclave, Cardinal Ratzinger warned of 'a dictatorship of relativism that does not recognize anything as definitive'. Catholic teaching answers that tolerance is better grounded in the dignity of the person: the Second Vatican Council's Dignitatis Humanae (1965) taught that everyone has a right to religious freedom, immunity from coercion in religious matters, grounded in human dignity (2), while every person has a duty to seek the truth. Benedict XVI argued that faith and reason must correct each other in public life.",
          why: "Secularism and relativism form the cultural setting for faith in much of the world. Distinguishing a healthy secular state from secularism as an ideology is essential for public argument.",
          outcomes: [
            "Taylor's account of the secular age",
            "The case for and against relativism",
            "Dignitatis Humanae on religious freedom, and its relation to earlier teaching",
            "Benedict XVI on reason and religion in the public square",
          ],
          teaching:
            "Council teaching: the right to religious freedom is based on the dignity of the person, known by reason and revelation (Dignitatis Humanae 2; Catechism 2104–2109); it is a civil right of immunity from coercion, not a claim that all religions are equally true. The Church accepts the legitimate autonomy of the state and of earthly affairs (Gaudium et Spes 36, 76). How Dignitatis Humanae relates to nineteenth-century papal teaching is debated by theologians. Particular laws and policies on religion in public life are prudential matters.",
          resources: [
            { id: "st-dignitatis-humanae", role: "start", section: "Paragraph 2", reviewed: "sections" },
            { id: "st-ccc-religious-freedom", role: "core", section: "Paragraphs 2104–2106", reviewed: "sections" },
            { id: "ratzinger-homily-2005", role: "primary", section: "“A dictatorship of relativism”", reviewed: "sections" },
            { id: "st-cdf-evangelization-2007", role: "primary", section: "Paragraph 10 (relativism and pluralism)", reviewed: "sections" },
            { id: "st-b16-westminster-2010", role: "further", reviewed: "sections" },
            { id: "bk-taylor-secular-age", role: "book" },
          ],
          related: ["what-is-truth", "conscience"],
        },
        {
          slug: "religious-pluralism",
          title: "Religious Pluralism: Can All Religions Be True?",
          level: "advanced",
          intro:
            "Philosophers sort responses to religious diversity into three families. Exclusivists hold that only one religion is true and saves. Inclusivists hold that one religion is true but that its saving grace reaches members of other religions. Pluralists, most influentially John Hick, hold that the great religions are equally valid responses to one ultimate reality, which none describes literally. Pluralism appeals to many as the humble view; critics reply that it reinterprets every religion in a way its own believers reject, and that it is itself a contested claim to truth. The Catholic position is usually classified as inclusivist: Christ is the one Savior of all, and his grace is offered to those outside the visible Church. The Church's relations with Judaism, Islam and other religions are studied in Subject 14.",
          why: "'All religions are paths to the same God' is one of the most common objections Catholics meet. Answering it requires both philosophical clarity and real knowledge of other religions.",
          outcomes: [
            "Exclusivism, inclusivism and pluralism, and the arguments for each",
            "Hick's pluralism and the main criticisms",
            "The Catholic position on Christ, the Church and the religions",
          ],
          teaching:
            "Church teaching: Jesus Christ is the unique and universal mediator of salvation (Dominus Iesus 1–15; CDF notification on Dupuis, 2001); the Church considers whatever is good and true in other religions a preparation for the Gospel (Lumen Gentium 16); and those who through no fault of their own do not know Christ can be saved (Catechism 847–848). The CDF has rejected pluralism 'in principle' (de iure) as distinct from the fact of religious diversity (de facto) (Dominus Iesus 4; Doctrinal Note on Evangelization 10). The classification of the Catholic view as 'inclusivist' is a philosophers' label, not the Church's own.",
          resources: [
            { id: "st-sep-religious-pluralism", role: "start", section: "Exclusivism, inclusivism and pluralism; Hick", reviewed: "sections" },
            { id: "dominus-iesus", role: "core", section: "Paragraphs 4 and 22" },
            { id: "st-ccc-marks", role: "primary", section: "Paragraphs 846–848", reviewed: "sections" },
            { id: "st-cdf-dupuis", role: "primary", section: "Paragraph 1", reviewed: "sections" },
            { id: "st-itc-world-religions", role: "further" },
          ],
          related: ["do-all-religions-lead-to-god", "salvation-of-non-christians"],
        },
        {
          slug: "feminist-theology",
          title: "Feminist Theology and Catholic Teaching",
          level: "advanced",
          intro:
            "Feminist theology asks how Christian faith and theology have been shaped by the experience of men, and what changes when women's experience is taken seriously. It has a long prehistory, in women theologians and mystics and in nineteenth-century projects such as Elizabeth Cady Stanton's The Woman's Bible (1895–1898). As an academic field it grew from the 1960s. It is diverse. Reformist theologians, many of them Catholic, such as Rosemary Radford Ruether, Elisabeth Schüssler Fiorenza and Elizabeth Johnson, worked within Christianity, retrieving women in Scripture and history and questioning male language for God. Post-Christian feminists, such as Mary Daly after Beyond God the Father (1973), concluded that Christianity could not be reformed. Womanist and mujerista theologians, such as Delores Williams and Ada María Isasi-Díaz, wrote from the experience of Black and Latina women. Alongside these, John Paul II called for a 'new feminism' (Evangelium Vitae 99) that affirms the equal dignity and distinct 'genius' of women, a line developed by thinkers such as Prudence Allen.",
          why: "Feminist theology is a major field of modern theology, and it raises real questions about women's dignity and the Church's history. Catholics need to know it accurately, including what the Church has learned from it and where Church teaching differs.",
          outcomes: [
            "The historical development and the main approaches of feminist theology",
            "Its contributions, which the Church has in part acknowledged",
            "The principal criticisms, including the CDF's 2004 letter and the U.S. bishops' 2011 statement",
            "How to distinguish scholarship from advocacy in this field, as in any other",
          ],
          terms: [
            { term: "Hermeneutics of suspicion", meaning: "Reading texts to uncover the interests and power relations behind them; much used in feminist biblical interpretation." },
            { term: "New feminism", meaning: "John Paul II's term for a feminism that rejects imitating 'models of male domination' and affirms the genius of women (Evangelium Vitae 99)." },
          ],
          teaching:
            "Church teaching: man and woman are created in perfect equality as persons and in their difference as man and woman (Catechism 369); women's dignity is equal and their vocation irreplaceable (Mulieris Dignitatem). John Paul II expressed regret for failures of the Church's members toward women (Letter to Women, 1995). The CDF's 2004 letter criticized approaches that set women against men or treat sexual difference as merely cultural. Priestly ordination is reserved to men, a teaching to be definitively held (Ordinatio Sacerdotalis 4). The USCCB doctrinal committee's 2011 statement judged that Elizabeth Johnson's Quest for the Living God contained 'misrepresentations, ambiguities, and errors'; it evaluated that book, not the whole field or every work of its author. Distinguish historical and textual scholarship, which can be assessed on its evidence, from advocacy for particular changes in Church teaching or practice, which is a different kind of claim.",
          resources: [
            { id: "st-ccc-man", role: "start", section: "Paragraph 369", reviewed: "sections" },
            { id: "st-mulieris-dignitatem", role: "core", section: "Paragraphs 10 and 29", reviewed: "sections" },
            { id: "st-letter-to-women", role: "primary", reviewed: "sections" },
            { id: "evangelium-vitae", role: "primary", section: "Paragraph 99", reviewed: "sections" },
            { id: "st-cdf-collaboration-2004", role: "primary", section: "Paragraph 2", reviewed: "sections" },
            { id: "st-sep-feminist-religion", role: "primary", why: "A survey of feminist theology and philosophy of religion by scholars in the field.", reviewed: "sections" },
            { id: "st-usccb-quest-living-god", role: "further", section: "Conclusion", reviewed: "sections" },
            { id: "ordinatio-sacerdotalis", role: "further", section: "Paragraph 4" },
            { id: "bk-johnson-she-who-is", role: "book" },
            { id: "bk-allen-concept-woman", role: "book" },
          ],
          related: ["human-life-dignity", "sexuality"],
        },
      ],
    },
    {
      id: "evangelization-and-culture",
      title: "Evangelization and Culture",
      level: "intermediate",
      description: "The theology of evangelization from Ad Gentes to Evangelii Gaudium, and the evangelization of cultures.",
      lessons: [
        {
          slug: "theology-of-evangelization",
          title: "Evangelization: From Ad Gentes to Evangelii Gaudium",
          level: "intermediate",
          intro:
            "The Second Vatican Council taught that the Church is missionary by its very nature, because it comes from the mission of the Son and the Spirit (Ad Gentes 2). Paul VI's Evangelii Nuntiandi (1975) said that the Church exists to evangelize (14), that the first means of evangelization is the witness of a Christian life (41), and that the Gospel must reach not only individuals but cultures, 'right to their very roots' (20). John Paul II's Redemptoris Missio (1990) defended the permanent validity of mission against the view that dialogue makes it unnecessary, and insisted that proclamation respects freedom (39). Pope Francis's Evangelii Gaudium (2013) called the whole Church to a 'missionary conversion' and, quoting Benedict XVI, said that the Church grows not by proselytism but 'by attraction' (14). In 2026 the Dicastery for the Doctrine of the Faith's Venite ad me considered how the faith can be handed on in an 'epochal change', including the digital world.",
          why: "Evangelization is the Church's central task. Its theology explains why mission and respect for freedom and for other religions belong together.",
          outcomes: [
            "Why the Church is missionary by nature",
            "Witness, proclamation and the evangelization of culture in Evangelii Nuntiandi",
            "Mission, freedom and dialogue in Redemptoris Missio and the CDF's 2007 note",
            "The vision of Evangelii Gaudium",
          ],
          terms: [
            { term: "New evangelization", meaning: "The re-proposal of the Gospel to peoples and individuals who were once Christian but have lost a living sense of the faith." },
            { term: "Proselytism", meaning: "In current Church usage, winning converts by improper means, such as pressure, deception or inducement; distinct from evangelization." },
          ],
          teaching:
            "Council and papal teaching: the Church is missionary by nature (Ad Gentes 2; Catechism 849–856); evangelization never coerces, because the act of faith must be free (Dignitatis Humanae; Redemptoris Missio 39). The CDF's 2007 note rejects the view that inviting conversion offends freedom. Interreligious dialogue is part of the Church's evangelizing mission and does not replace proclamation (Redemptoris Missio 55; Dialogue and Proclamation 77).",
          resources: [
            { id: "st-evangelii-nuntiandi", role: "start", section: "Paragraphs 14, 20 and 41", reviewed: "sections" },
            { id: "st-ad-gentes", role: "core", section: "Paragraphs 2 and 7", reviewed: "sections" },
            { id: "st-redemptoris-missio", role: "primary", section: "Paragraphs 39 and 55", reviewed: "sections" },
            { id: "st-evangelii-gaudium", role: "primary", section: "Paragraphs 14–15", reviewed: "sections" },
            { id: "st-cdf-evangelization-2007", role: "further" },
            { id: "st-ddf-venite-ad-me-2026", role: "further", why: "The Holy See's most recent document on the transmission of the faith (2026)." },
          ],
          related: ["what-is-the-church", "how-to-become-catholic"],
        },
        {
          slug: "faith-and-culture",
          title: "Faith and Culture: Inculturation",
          level: "intermediate",
          intro:
            "Gaudium et Spes describes culture as the cultivation of the goods of nature through which human beings come to a full humanity (53), and observes that God revealed himself according to the culture of each age (58). It admits that harmonizing culture with Christian teaching is sometimes difficult, and that the difficulty can stimulate deeper understanding (62). Inculturation, in John Paul II's account, is the incarnation of the Gospel in a culture that also brings that culture into the Church, a slow process that must be compatible with the Gospel and with communion with the universal Church (Redemptoris Missio 52–54). Fides et Ratio adds that cultures are not closed: the Gospel meets each one, as Christianity once met Greek philosophy (71). Pope Francis describes the People of God as incarnate in the cultures of the earth (Evangelii Gaudium 115).",
          why: "The Gospel is always received in some culture. How it can transform cultures without either destroying them or being absorbed by them is one of the oldest questions in mission.",
          outcomes: [
            "What the Church means by culture",
            "Inculturation: its principles and its limits",
            "Historical examples of the encounter between the Gospel and cultures",
          ],
          teaching:
            "Church teaching: the Gospel can enter every culture and is bound exclusively to none (Gaudium et Spes 58; Redemptoris Missio 52–54). Inculturation must respect the unity of faith; liturgical adaptation is governed by liturgical law. Particular historical judgments, such as assessments of the Chinese Rites controversy or of colonial-era missions, belong to history and are debated.",
          resources: [
            { id: "gaudium-et-spes", role: "start", section: "Paragraphs 53, 58 and 62", reviewed: "sections" },
            { id: "st-redemptoris-missio", role: "core", section: "Paragraph 52", reviewed: "sections" },
            { id: "fides-et-ratio", role: "primary", section: "Paragraph 71", reviewed: "sections" },
            { id: "st-evangelii-gaudium", role: "primary", section: "Paragraph 115", reviewed: "sections" },
            { id: "st-b16-bernardins-2008", role: "further", why: "Benedict XVI on how monastic culture formed Europe." },
          ],
          related: ["what-does-catholic-mean", "what-is-the-church"],
        },
      ],
    },
  ],
};
