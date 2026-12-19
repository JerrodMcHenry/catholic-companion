// Prayer Companion (DL3): prayer texts and the collections that present them at /prayer and /prayer/<slug>.
// A dedicated model is needed because topics carry explanations, not prayer texts with their source, page and
// rights. Every reproduced text comes from a public-domain edition read on its scanned page (sources below), or is
// a short formula or Scripture phrase in common use, or is an original prayer clearly labelled as written for
// Catholic Companion. Texts whose rights could not be established are linked, never reproduced
// (docs/evidence/dl3-prayer-permissions.md). Checked by scripts/checks/prayer.mjs.
import { bible, ccc } from "./topics/refs";

export type PrayerSource = { id: string; title: string; short: string; edition: string; url: string; rights: string };
export const prayerSources: Record<string, PrayerSource> = {
  baltimore: {
    id: "baltimore",
    title: "A Catechism of Christian Doctrine (the Baltimore Catechism)",
    short: "Baltimore Catechism (1885; Benziger edition, 1921)",
    edition: "Text prepared by order of the Third Plenary Council of Baltimore (1885), as printed in Kinkead's edition No. 3, Benziger Brothers, New York, 1921",
    url: "https://archive.org/details/catechismofchris00unse",
    rights: "Public domain in the United States: published in 1885 and 1921, before 1930.",
  },
  raccolta: {
    id: "raccolta",
    title: "The Raccolta, or Collection of Indulgenced Prayers and Good Works",
    short: "The Raccolta (English edition, 1910)",
    edition: "Translated by Ambrose St John; 1910 edition, Burns & Oates (London) and Benziger Brothers (New York)",
    url: "https://archive.org/details/theraccoltaorcol00unknuoft",
    rights: "Public domain in the United States: published in 1910. The indulgences it lists have since been revised and are not repeated here.",
  },
  blessed: {
    id: "blessed",
    title: "Blessed Be God: A Complete Catholic Prayer Book",
    short: "Blessed Be God (Kenedy, 1925)",
    edition: "Compiled by Charles J. Callan and John A. McHugh; P. J. Kenedy & Sons, New York, 1925 (copyright 1925)",
    url: "https://archive.org/details/blessedbegodcomp00call",
    rights: "Public domain in the United States: published in 1925; its copyright term ended on 1 January 2021.",
  },
  common: {
    id: "common",
    title: "A short formula in common use",
    short: "A short formula in common use",
    edition: "Words too brief to carry copyright, shared by many Christian traditions; Scripture references are given",
    url: "",
    rights: "Short phrases are not protected by copyright (U.S. Copyright Office, Circular 33).",
  },
  original: {
    id: "original",
    title: "Written for Catholic Companion",
    short: "Written for Catholic Companion",
    edition: "An original prayer in plain words. It is not a traditional or official text of the Church and is not attributed to any saint or Church authority.",
    url: "",
    rights: "Original text.",
  },
};

export type Prayer = {
  id: string;
  title: string;
  /** Lines or short paragraphs, exactly as in the source (V. and R. mark versicle and response). */
  text: string[];
  source: keyof typeof prayerSources;
  page?: string;
  /** When or why it is prayed, in a sentence. */
  when?: string;
  /** Variants and wording notes. */
  note?: string;
  scripture?: { passage: string; url: string }[];
};

const P = (p: Prayer) => p;
const ORIGINAL_NOTE = "Written for Catholic Companion as a simple starting point. Use your own words as well; God hears every honest prayer.";

export const prayers: Record<string, Prayer> = Object.fromEntries([
  P({ id: "sign-of-the-cross", title: "The Sign of the Cross", source: "common", text: ["In the name of the Father, and of the Son, and of the Holy Spirit. Amen."], when: "At the start and end of prayer, tracing a cross from forehead to chest and shoulder to shoulder.", scripture: [{ passage: "Matthew 28:19", url: bible("matthew/28") }] }),
  P({ id: "our-father", title: "The Our Father (the Lord's Prayer)", source: "baltimore", page: "p. 5", text: ["Our Father, who art in heaven, hallowed be Thy name; Thy kingdom come; Thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen."], when: "The prayer Jesus himself taught; at any time, and at every Mass.", scripture: [{ passage: "Matthew 6:9–13", url: bible("matthew/6") }, { passage: "Luke 11:1–4", url: bible("luke/11") }] }),
  P({ id: "hail-mary", title: "The Hail Mary", source: "baltimore", page: "p. 5", text: ["Hail Mary, full of grace! the Lord is with thee: blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen."], note: "Today most people say “among women.”", scripture: [{ passage: "Luke 1:28", url: bible("luke/1") }, { passage: "Luke 1:42", url: bible("luke/1") }] }),
  P({ id: "glory-be", title: "The Glory Be", source: "baltimore", page: "Question 205", text: ["Glory be to the Father, and to the Son, and to the Holy Ghost. As it was in the beginning, is now, and ever shall be, world without end. Amen."], note: "Today most people say “Holy Spirit” for “Holy Ghost”; both mean the same." }),
  P({ id: "apostles-creed", title: "The Apostles' Creed (traditional English form)", source: "baltimore", page: "p. 5", text: ["I believe in God, the Father Almighty, Creator of heaven and earth; and in Jesus Christ, His only Son, our Lord; who was conceived by the Holy Ghost, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried. He descended into hell; the third day He arose again from the dead; He ascended into heaven, sitteth at the right hand of God, the Father Almighty; from thence He shall come to judge the living and the dead. I believe in the Holy Ghost, the Holy Catholic Church, the communion of Saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen."], note: "At Mass in the United States the Creed follows the wording of the Roman Missal (2011), which is linked below; this older form is public domain." }),
  P({ id: "act-of-faith", title: "An Act of Faith", source: "baltimore", page: "p. 6", text: ["O my God! I firmly believe that Thou art one God in three Divine persons, Father, Son, and Holy Ghost; I believe that Thy Divine Son became man, and died for our sins, and that He will come to judge the living and the dead. I believe these and all the truths which the Holy Catholic Church teaches, because Thou hast revealed them, who canst neither deceive nor be deceived."], note: "A few letters lost at the edge of the scanned page are restored (three, that, these, nor)." }),
  P({ id: "act-of-hope", title: "An Act of Hope", source: "baltimore", page: "p. 6", text: ["O my God! relying on Thy infinite goodness and promises I hope to obtain pardon of my sins, the help of Thy grace, and life everlasting, through the merits of Jesus Christ, my Lord and Redeemer."] }),
  P({ id: "act-of-love", title: "An Act of Love (Charity)", source: "baltimore", page: "p. 6", text: ["O my God! I love Thee above all things, with my whole heart and soul, because Thou art all-good and worthy of all love. I love my neighbor as myself for the love of Thee. I forgive all who have injured me, and ask pardon of all whom I have injured."] }),
  P({ id: "act-of-contrition", title: "An Act of Contrition", source: "baltimore", page: "p. 6", text: ["O my God! I am heartily sorry for having offended Thee, and I detest all my sins, because I dread the loss of heaven and the pains of hell; but most of all because they offend Thee, my God, who art all-good and deserving of all my love. I firmly resolve, with the help of Thy grace, to confess my sins, to do penance, and to amend my life."], when: "In Confession, at night, and whenever we are sorry for sin.", note: "Several approved forms exist, including those in the Rite of Penance; any sincere act of sorrow will do in Confession, and the priest will help you." }),
  P({ id: "grace-before-meals", title: "Grace before Meals", source: "baltimore", page: "p. 6", text: ["Bless us, O Lord! and these Thy gifts, which we are about to receive from Thy bounty, through Christ our Lord. Amen."] }),
  P({ id: "grace-after-meals", title: "Grace after Meals", source: "baltimore", page: "p. 6", text: ["We give Thee thanks for all Thy benefits, O Almighty God, who livest and reignest for ever; and may the souls of the faithful departed, through the mercy of God, rest in peace. Amen."] }),
  P({ id: "angelus", title: "The Angelus", source: "baltimore", page: "p. 14", when: "Traditionally in the morning, at noon and in the evening; in Easter Time the Regina Caeli is said instead.", text: ["V. The Angel of the Lord declared unto Mary.", "R. And she conceived of the Holy Ghost. Hail Mary…", "V. Behold the handmaid of the Lord.", "R. Be it done unto me according to Thy word. Hail Mary…", "V. And the Word was made flesh.", "R. And dwelt among us. Hail Mary…", "V. Pray for us, O Holy Mother of God!", "R. That we may be made worthy of the promises of Christ.", "Let us pray: Pour forth, we beseech Thee, O Lord, Thy grace into our hearts, that we to whom the Incarnation of Christ Thy Son was made known by the message of an angel, may, by His Passion and cross, be brought to the glory of His resurrection, through the same Christ our Lord. Amen."], scripture: [{ passage: "Luke 1:26–38", url: bible("luke/1") }, { passage: "John 1:14", url: bible("john/1") }] }),
  P({ id: "regina-caeli", title: "The Regina Caeli (Queen of Heaven)", source: "raccolta", page: "pp. 152–153", when: "In Easter Time, in place of the Angelus.", text: ["Queen of Heaven, rejoice. Alleluia.", "For He whom thou wast made worthy to bear. Alleluia.", "Hath risen, as He said. Alleluia.", "Pray for us to God. Alleluia.", "V. Rejoice and be glad, O Virgin Mary. Alleluia.", "R. For the Lord hath risen indeed. Alleluia.", "Let us pray. O God, who through the resurrection of thy Son our Lord Jesus Christ hast vouchsafed to give joy to the whole world; grant us, we beseech Thee, that, through the intercession of the Virgin Mary his Mother, we may obtain the joys of eternal life. Through the same Christ our Lord. Amen."] }),
  P({ id: "hail-holy-queen", title: "Hail, Holy Queen (Salve Regina)", source: "raccolta", page: "p. 154", when: "At the end of the Rosary and at night.", text: ["Hail, Holy Queen, Mother of Mercy, hail our Life, our Sweetness, and our Hope! To thee do we cry, poor banished children of Eve; to thee do we send up our sighs, mourning and weeping in this vale of tears. Turn, then, most gracious Advocate, thine eyes of mercy towards us; and after this our exile, show unto us the blessed Fruit of thy womb, Jesus, O clement, O loving, O sweet Virgin Mary."] }),
  P({ id: "sub-tuum", title: "We Fly to Thy Patronage (Sub Tuum Praesidium)", source: "raccolta", page: "pp. 154–155", when: "One of the oldest known prayers to Mary.", text: ["We fly to thy patronage, O Holy Mother of God; despise not thou our petitions in our necessities, but deliver us always from all dangers, O glorious and blessed Virgin."] }),
  P({ id: "memorare", title: "The Memorare", source: "raccolta", page: "pp. 175–176", text: ["Remember, O most gracious Virgin Mary, that never was it known that any one who fled to thy protection, implored thy help, or sought thy intercession, was left unaided. Inspired with this confidence, I fly unto thee, O Virgin of virgins, my mother; to thee I come, before thee I stand, sinful and sorrowful; O Mother of the Word Incarnate, despise not my petitions; but in thy clemency hear and answer me. Amen."] }),
  P({ id: "magnificat", title: "The Magnificat (the Song of Mary)", source: "raccolta", page: "pp. 210–211", when: "Mary's own prayer of praise; the Church sings it every evening at Evening Prayer.", text: ["My soul doth magnify the Lord.", "And my spirit hath rejoiced in God my Saviour.", "For He hath regarded the humility of his handmaid: for behold from henceforth all generations shall call me blessed.", "For He that is mighty hath done great things unto me: and holy is his name.", "And his mercy is from generation to generation: unto them that fear Him.", "He hath shewed strength with his arm: He hath scattered the proud in the imagination of their heart.", "He hath put down the mighty from their seat: and hath exalted the humble.", "He hath filled the hungry with good things: and the rich He hath sent empty away.", "He hath upholden his servant Israel: being mindful of his mercy.", "As He spake unto our fathers: to Abraham and his seed for ever.", "Glory be to the Father…"], scripture: [{ passage: "Luke 1:46–55", url: bible("luke/1") }] }),
  P({ id: "angel-of-god", title: "Prayer to Your Guardian Angel", source: "raccolta", page: "p. 267", text: ["Angel of God, my guardian dear,", "To whom his love commits me here,", "Ever this day be at my side,", "To light and guard, to rule and guide. Amen."], note: "The Raccolta also gives an older prose form: “O Angel of God, whom God hath appointed to be my guardian, enlighten and protect, direct and govern me. Amen.”", scripture: [{ passage: "Matthew 18:10", url: bible("matthew/18") }] }),
  P({ id: "come-holy-spirit", title: "Come, Holy Spirit", source: "raccolta", page: "pp. 31–32", when: "Before prayer, study, work or a decision.", text: ["Come, O Holy Ghost, fill the hearts of thy faithful, and kindle in them the fire of thy love.", "V. Send forth thy Spirit, and they shall be created.", "R. And Thou shalt renew the face of the earth.", "Let us pray. O God, who didst instruct the hearts of the faithful by the light of the Holy Spirit, grant us in the same Spirit to be truly wise and ever to rejoice in His consolation, through Jesus Christ our Lord. Amen."], note: "The invocation (p. 31) and the versicle with its prayer (p. 32) are printed separately in the Raccolta; they are commonly prayed together.", scripture: [{ passage: "Psalm 104:30", url: bible("psalms/104") }] }),
  P({ id: "st-michael-antiphon", title: "To St Michael the Archangel (short antiphon)", source: "raccolta", page: "p. 266", text: ["St Michael Archangel, defend us in the day of battle, that we may not be lost in the dreadful judgment."], note: "A short traditional antiphon, older than Pope Leo XIII's prayer above.", scripture: [{ passage: "Revelation 12:7–9", url: bible("revelation/12") }] }),
  P({ id: "anima-christi", title: "Soul of Christ (Anima Christi)", source: "raccolta", page: "pp. 79–80", when: "A traditional prayer of thanksgiving after Holy Communion.", text: ["Soul of Christ, be my sanctification.", "Body of Christ, be my salvation.", "Blood of Christ, fill all my veins.", "Water of Christ's side, wash out my stains.", "Passion of Christ, my comfort be.", "O good Jesu, listen to me.", "In thy wounds I fain would hide,", "Ne'er to be parted from thy side.", "Guard me, should the foe assail me.", "Call me when my life shall fail me.", "Bid me come to Thee above,", "With thy Saints to sing thy love,", "World without end. Amen."] }),
  P({ id: "spiritual-communion", title: "An Act of Spiritual Communion (St Alphonsus Liguori)", source: "raccolta", page: "p. 84", when: "When you cannot receive Holy Communion: at Mass, at home, or before the Blessed Sacrament.", text: ["My Jesus, I believe that Thou art in the Blessed Sacrament. I love Thee above everything, and I long for Thee in my soul. Since I cannot now receive Thee sacramentally, come at least spiritually into my heart. As though Thou wert already come, I embrace Thee and unite myself entirely to Thee; allow me not to be separated from Thee. Jesus, my good, my sweet love, wound, inflame this heart of mine, so that it may be always and all on fire for Thee."] }),
  // Short prayers from Scripture and Tradition: brief phrases in common use, with their references.
  P({ id: "morning-offering", title: "The Morning Offering (Apostleship of Prayer, traditional form)", source: "blessed", page: "p. 2", when: "At the start of the day, offering everything in it to God.", text: ["O Jesus, through the Immaculate Heart of Mary, I offer Thee my prayers, works and sufferings of this day for all the intentions of Thy Sacred Heart, in union with the Holy Sacrifice of the Mass throughout the world, in reparation for my sins, for the intentions of all our Associates and in particular for the intention of the Apostleship of Prayer."], note: "This is the offering as printed in 1925. The Apostleship of Prayer is now the Pope's Worldwide Prayer Network, which uses an updated wording with the Pope's monthly intention (linked below)." }),
  P({ id: "st-michael", title: "Prayer to St Michael the Archangel (Pope Leo XIII)", source: "blessed", page: "p. 97", when: "For God's protection against evil; prayed after Low Mass from the time of Leo XIII.", text: ["St. Michael the Archangel, defend us in battle; be our protection against the malice and snares of the devil. We humbly beseech Thee, O God, to command him; and do Thou, O prince of the heavenly host, by the divine power thrust into hell Satan and the other evil spirits who roam through the world seeking the destruction of souls. Amen."], note: "In 2018 Pope Francis asked the faithful to pray it, with the Rosary (Holy See Press Office, linked below). Today's familiar wording differs slightly. It is a prayer for anyone; it is not an exorcism.", scripture: [{ passage: "Revelation 12:7–9", url: bible("revelation/12") }, { passage: "Jude 9", url: bible("jude/1") }] }),
  P({ id: "eternal-rest", title: "Eternal Rest (for the faithful departed)", source: "blessed", page: "pp. 16–17", when: "For those who have died, at night, at a grave, or when you remember someone.", text: ["Eternal Rest grant unto them, O Lord.", "And let perpetual light shine upon them.", "May they rest in peace."], note: "For one person, say “him” or “her.” Many add “Amen.”" }),
  P({ id: "night-visit", title: "Visit, We Beseech Thee (a traditional night prayer)", source: "blessed", page: "p. 17", when: "At night, for God's protection on the home.", text: ["Visit, we beseech Thee, O Lord, this habitation, and drive far from it all snares of the enemy. Let Thy holy angels dwell herein, to preserve us in peace; and may Thy blessing be always upon us, through our Lord, Jesus Christ.", "Save us, O Lord, when we are awake, and keep us while we sleep, that we may watch with Christ, and rest in peace. Amen."] }),
  P({ id: "night-retiring", title: "On Going to Rest", source: "blessed", page: "p. 18", when: "The prayer book's prayer “after retiring.”", text: ["Into Thy hands, O Lord, I commend my spirit. Lord Jesus, receive my soul. In the name of our Lord Jesus Christ crucified, I lay me down to rest. May He bless, govern and protect me; and, after this short pilgrimage, bring to me everlasting happiness. Amen."], scripture: [{ passage: "Luke 23:46", url: bible("luke/23") }, { passage: "Psalm 31:6", url: bible("psalms/31") }] }),
  P({ id: "short-prayers", title: "Short prayers for any moment", source: "common", text: ["Lord Jesus Christ, Son of God, have mercy on me, a sinner.", "My Lord and my God!", "Lord, I believe; help my unbelief.", "Jesus, Mary and Joseph, pray for us.", "Come, Holy Spirit.", "Into your hands, Lord, I commend my spirit."], note: "The first is the ancient Jesus Prayer (the Catechism gives it as “Lord Jesus Christ, Son of God, have mercy on us sinners,” CCC 2667).", scripture: [{ passage: "Luke 18:13", url: bible("luke/18") }, { passage: "John 20:28", url: bible("john/20") }, { passage: "Mark 9:24", url: bible("mark/9") }, { passage: "Luke 23:46", url: bible("luke/23") }] }),
  // Original prayers: labelled on the page, never attributed.
  P({ id: "orig-morning", title: "A simple morning offering (written for Catholic Companion)", source: "original", note: ORIGINAL_NOTE, text: ["Lord God, thank you for this new day. I offer you everything it holds: my work and my rest, my joys and my worries, and every person I will meet. Guide me by your Holy Spirit, help me to love as Jesus loves, and keep me close to you today. Amen."] }),
  P({ id: "orig-work", title: "Before work or study", source: "original", note: ORIGINAL_NOTE, text: ["Lord, I begin this work with you. Give me a clear mind, patience with others and with myself, and honesty in all I do. Let my work serve the people it touches, and let me give you thanks for it. Amen."] }),
  P({ id: "orig-decision", title: "Before an important decision", source: "original", note: ORIGINAL_NOTE, text: ["Holy Spirit, I do not see the whole road. Give me light to see what is good, freedom to choose it, and peace in trusting you with what I cannot know. Send me good counsel, and help me to listen. Amen."] }),
  P({ id: "orig-family", title: "For family and loved ones", source: "original", note: ORIGINAL_NOTE, text: ["Loving Father, I place in your hands the people I love: (name them). Keep them safe, draw them close to you, and help me to love them with patience and kindness. Where there is hurt between us, bring healing and peace. Amen."] }),
  P({ id: "orig-evening", title: "Evening thanksgiving", source: "original", note: ORIGINAL_NOTE, text: ["Thank you, Lord, for the gifts of this day: for the people I met, for what went well, and for your presence even in what was hard. Forgive me where I failed to love, and help me begin again tomorrow. Amen."] }),
  P({ id: "orig-worries", title: "Entrusting worries to God", source: "original", note: ORIGINAL_NOTE, text: ["Lord Jesus, you invited all who are weary to come to you. I bring you the worries I am carrying tonight: (name them). I cannot solve them all; I place them in your hands. Give me rest, and the help I need tomorrow. Amen."], scripture: [{ passage: "Matthew 11:28–30", url: bible("matthew/11") }, { passage: "1 Peter 5:7", url: bible("1peter/5") }] }),
  P({ id: "orig-night", title: "Before sleep", source: "original", note: ORIGINAL_NOTE, text: ["Watch over me this night, Lord, and over all I love. Guard us from harm, grant rest to the weary and comfort to the suffering, and give eternal rest to those who have died. Into your hands I commend my spirit. Amen."], scripture: [{ passage: "Psalm 4:9", url: bible("psalms/4") }, { passage: "Psalm 31:6", url: bible("psalms/31") }] }),
  P({ id: "orig-before-mass", title: "Before Mass", source: "original", note: ORIGINAL_NOTE, text: ["Lord Jesus, I come to meet you in your word and in your Sacrifice. Quiet my mind, open my heart to what you want to tell me, and unite my life with your offering to the Father. Amen."] }),
  P({ id: "orig-grief", title: "In grief", source: "original", note: ORIGINAL_NOTE, text: ["Lord, you wept at the grave of your friend. You know this loss and this pain. Hold me when I cannot pray, comfort all who mourn with me, and grant (name) eternal rest in your peace. Amen."], scripture: [{ passage: "John 11:33–36", url: bible("john/11") }, { passage: "Psalm 34:19", url: bible("psalms/34") }] }),
  P({ id: "orig-anxiety", title: "When anxious or afraid", source: "original", note: ORIGINAL_NOTE, text: ["Jesus, you are with me. In this fear I place myself in your hands. Steady my breathing and my thoughts, give me the help I need today, including the help of other people, and let your peace guard my heart. Amen."], scripture: [{ passage: "Philippians 4:6–7", url: bible("philippians/4") }, { passage: "Psalm 23", url: bible("psalms/23") }] }),
  P({ id: "orig-hardship", title: "In financial hardship or unemployment", source: "original", note: ORIGINAL_NOTE, text: ["Father, you know what I need. In this time of worry about money and work, give me courage for each day, wisdom in my choices, and the humility to ask for and accept help. Provide for my family, and keep my heart free from despair. Amen."], scripture: [{ passage: "Matthew 6:25–34", url: bible("matthew/6") }] }),
  P({ id: "orig-illness", title: "In illness", source: "original", note: ORIGINAL_NOTE, text: ["Lord Jesus, you touched and healed the sick. Be with me (or name) in this illness. Give strength and patience, skill and compassion to those who care for us, and the peace of knowing we are never alone. Your will be done. Amen."], scripture: [{ passage: "James 5:14–15", url: bible("james/5") }, { passage: "Mark 1:40–41", url: bible("mark/1") }] }),
  P({ id: "orig-loneliness", title: "In loneliness", source: "original", note: ORIGINAL_NOTE, text: ["Lord, you see me even when no one else does. Be my companion in this loneliness, and lead me to people who will welcome me and whom I can welcome in turn. Amen."], scripture: [{ passage: "Psalm 139:1–12", url: bible("psalms/139") }] }),
  P({ id: "orig-forgiveness", title: "For the grace to forgive", source: "original", note: ORIGINAL_NOTE, text: ["Lord, you forgave from the Cross. I cannot yet forgive (name) on my own; give me the grace to want to. Heal what was wounded, keep me safe, and teach me to pray for those who hurt me. Amen."], scripture: [{ passage: "Luke 23:34", url: bible("luke/23") }, { passage: "Matthew 6:12–15", url: bible("matthew/6") }] }),
  P({ id: "orig-return", title: "Returning to God", source: "original", note: ORIGINAL_NOTE, text: ["Father, I have been far from you, and I want to come home. Thank you for never stopping your search for me. Give me courage to take the next step, and lead me to your mercy. Amen."], scripture: [{ passage: "Luke 15:11–24", url: bible("luke/15") }] }),
  P({ id: "orig-others", title: "For other people", source: "original", note: ORIGINAL_NOTE, text: ["Lord, I bring before you (name) and what they are facing. You love them more than I do. Give them what they need most, and show me if there is something I can do to help. Amen."], scripture: [{ passage: "1 Timothy 2:1", url: bible("1timothy/2") }] }),
  P({ id: "orig-temptation", title: "In temptation", source: "original", note: ORIGINAL_NOTE, text: ["Jesus, you were tempted and did not give in. Stay with me now. Give me the strength to turn away, and show me the way out you have promised. Amen."], scripture: [{ passage: "1 Corinthians 10:13", url: bible("1corinthians/10") }, { passage: "Hebrews 4:15–16", url: bible("hebrews/4") }] }),
  P({ id: "orig-discernment", title: "For guidance", source: "original", note: ORIGINAL_NOTE, text: ["Lord, show me your way. Help me to listen in prayer, to seek wise counsel, and to choose what will help me love you and others more. Give me peace in following you one step at a time. Amen."], scripture: [{ passage: "Psalm 25:4–5", url: bible("psalms/25") }, { passage: "Proverbs 3:5–6", url: bible("proverbs/3") }] }),
  P({ id: "orig-gratitude", title: "In gratitude", source: "original", note: ORIGINAL_NOTE, text: ["Lord, every good gift comes from you. Thank you for (name them). Help me never to take them for granted, and to share what I have received. Amen."], scripture: [{ passage: "James 1:17", url: bible("james/1") }, { passage: "Psalm 103:1–5", url: bible("psalms/103") }] }),
  P({ id: "orig-parent", title: "For my children and family", source: "original", note: ORIGINAL_NOTE, text: ["Father, you entrusted these children to me. Give me patience, wisdom and joy in raising them, protect them in body and soul, and draw them to know your love. Where I fall short, fill what is lacking. Amen."], scripture: [{ passage: "Deuteronomy 6:4–7", url: bible("deuteronomy/6") }] }),
].map((p) => [p.id, p]));

// ---- Collections ------------------------------------------------------------------------------------------
export type Link = { href: string; label: string; note?: string };
export type Block =
  | { kind: "text"; paragraphs: string[] }
  | { kind: "prayers"; ids: string[] }
  | { kind: "steps"; steps: string[] }
  | { kind: "topics"; slugs: string[] }
  | { kind: "resources"; ids: string[] }
  | { kind: "external"; links: Link[] }
  | { kind: "mysteries" }
  | { kind: "stations" }
  | { kind: "today"; show: "angelus" }
  /** F3C: today's suggested mysteries with their Scripture and guided recording (the Rosary page). */
  | { kind: "rosary-today" }
  // NE2: the pray-along recordings, at the start of praying the Rosary (rosaryPrayAlong).
  | { kind: "rosary-pray-along" }
  /** F3C: the Rosary step by step; each step's prayers open in place (a prayer's text is shown once, then linked). */
  // decades: the step that prays the five decades; the guided Rosary shows them one after another with their mysteries
  // and their prayers (NE2, components/prayer-today.tsx).
  | { kind: "rosary-steps"; steps: { text: string; prayers?: string[]; decades?: true }[] };
export type Section = { id: string; title: string; blocks: Block[] };
export type PrayerCollection = {
  slug: string;
  title: string;
  /** One line for cards and search. */
  short: string;
  keywords: string[];
  intro: string[];
  sections: Section[];
  catechism?: { paragraphs: string; url: string }[];
  scripture?: { passage: string; url: string }[];
  /** Pastoral or safety framing shown at the top. */
  notice?: "seasons" | "protection";
  /** NE2: list every prayer on the page at its top, as links to the texts (Essential Prayers). */
  directory?: true;
};

const T = (...paragraphs: string[]): Block => ({ kind: "text", paragraphs });

export const prayerCollections: PrayerCollection[] = [
  {
    slug: "learning-to-pray",
    title: "Learning to Pray",
    short: "What prayer is, how to begin, and what to do when it is hard.",
    keywords: ["how to pray", "learn to pray", "never prayed before", "beginner prayer", "what is prayer", "meditation", "contemplative prayer", "vocal prayer", "distraction in prayer", "dryness in prayer", "mental prayer", "talking to God"],
    intro: [
      "Prayer is a living relationship with God. The Catechism calls it “the raising of one's mind and heart to God” (CCC 2559) and teaches that God takes the first step, calling each person tirelessly to meet him (CCC 2591). You do not need special words or experience to begin.",
      "Nothing here is a routine you must complete. Choose one simple way to pray, keep it for a while, and let it grow.",
    ],
    sections: [
      { id: "begin", title: "How to begin", blocks: [
        { kind: "steps", steps: [
          "Choose a time and place: a few quiet minutes in the morning, on a walk, or before sleep.",
          "Remember that God is with you. Begin with the Sign of the Cross, or simply say his name.",
          "Speak honestly in your own words: thank him, tell him what you need, ask for help, say sorry.",
          "Listen. Read a few lines of a Gospel slowly and notice what stays with you.",
          "Close with a prayer you know, such as the Our Father, and go on with your day.",
        ] },
        { kind: "topics", slugs: ["how-to-pray", "what-is-prayer", "praying-directly-to-god"] },
      ] },
      // NE2 (owner-approved): three prayers to pray now, the existing texts with their sources.
      { id: "first-prayers", title: "Pray now: three prayers to begin with", blocks: [{ kind: "prayers", ids: ["our-father", "hail-mary", "glory-be"] }] },
      // Pray (2026-12-18): practical guidance for beginners, from CCC 2560, 2565, 2630 and 2700–2704 (verified against
      // the Vatican's English text, 2026-12-18).
      { id: "words", title: "Your own words and the Church's prayers", blocks: [
        T(
          "Prayer is a relationship, not a performance. The Catechism calls it “the living relationship of the children of God with their Father” (CCC 2565), and teaches that God is the one who first seeks us: “God thirsts that we may thirst for him” (CCC 2560). There is no level of feeling or fluency to reach first; God asks for your heart.",
          "Pray in your own words as you would speak to someone who loves you: simply and honestly. Tell God what happened today, what you are grateful for, what you fear, what you need and what you are sorry for. Short, plain sentences are enough.",
          "The Church's traditional prayers, such as the Our Father, the Hail Mary and the Glory Be, are a gift for every day, and especially for days when your own words run out. Jesus himself gave us the Our Father. Praying them slowly, attending to what the words mean, is real prayer (CCC 2700–2704), and most Catholics pray in both ways.",
          "When you do not know what to say, you can still pray. Sit quietly in God's presence, say the name of Jesus, pray the Our Father slowly, or simply tell him that you do not know what to say. St Paul teaches that the Holy Spirit helps us in our weakness when we do not know how to pray as we ought (Romans 8:26; CCC 2630).",
        ),
      ] },
      { id: "forms", title: "Three ways of praying", blocks: [
        T(
          "Vocal prayer uses words, our own or the Church's, said aloud or silently. Jesus himself taught a vocal prayer, the Our Father (CCC 2700–2704).",
          "Meditation is a quest: we think and imagine our way into a passage of Scripture, an image or a mystery of Christ's life, so that it shapes our hearts and choices. The Rosary and lectio divina are forms of it (CCC 2705–2708).",
          "Contemplative prayer is a simple, loving attention to God: “I look at him and he looks at me,” as a peasant once told St John Vianney (quoted in CCC 2715). It is a gift we receive in quiet and humility (CCC 2709–2719).",
        ),
      ] },
      // Pray (2026-12-18): the forms of prayer, CCC 2626–2643 (verified against the Vatican's English text, 2026-12-18).
      { id: "five-forms", title: "Five forms of prayer", blocks: [
        T(
          "Vocal prayer, meditation and contemplation are ways of praying. The Catechism also describes what prayer says to God, in five forms found throughout Scripture (CCC 2626–2643). They are not a checklist; they are the ways a heart speaks to God.",
          "Blessing and adoration. We bless God because he has first blessed us: blessing is the heart's response to his gifts (CCC 2626–2627). Adoration is the first attitude of a creature before the Creator, “respectful silence in the presence of the ‘ever greater’ God” (CCC 2628, citing St Augustine).",
          "Petition. Asking God for what we need is the most spontaneous prayer, and it expresses that we depend on him (CCC 2629). It begins by asking forgiveness, like the tax collector in the parable (CCC 2631), it seeks first the Kingdom (CCC 2632), and “every need can become the object of petition” (CCC 2633).",
          "Intercession. Praying for others is a petition that leads us to pray as Jesus did, who intercedes for us with the Father. Christian intercession knows no boundaries and reaches even those who do us harm (CCC 2634–2636).",
          "Thanksgiving. Every event and need can become an offering of thanks (CCC 2638), and thanksgiving marks the Church's prayer above all in the Eucharist (CCC 2637).",
          "Praise. Praise is the form of prayer that “recognizes most immediately that God is God”: it gives him glory simply because he is, beyond all that he does (CCC 2639).",
          "Many people remember these with a simple pattern: adoration, contrition (asking forgiveness, the first step of petition), thanksgiving and supplication. “The Eucharist contains and expresses all forms of prayer” (CCC 2643).",
        ),
      ] },
      // Pray (2026-12-18): a sustainable routine and beginning again, from CCC 2697–2698, 2710 and 2728.
      { id: "rhythm", title: "A daily rhythm you can keep", blocks: [
        T(
          "The Church does not ask beginners for long hours. It offers rhythms that nourish continual prayer: morning and evening prayer, grace at meals, Sunday Mass and the seasons of the Church's year (CCC 2698). As the Catechism puts it, “we cannot pray ‘at all times’ if we do not pray at specific times” (CCC 2697).",
          "Start small and keep it: a moment on waking to offer the day to God, grace before meals, and a few minutes at night to thank him and ask his forgiveness. Link prayer to something you already do each day, and choose a time and place you can keep. We make time for the Lord rather than waiting until we have it (CCC 2710).",
          "If you have stopped praying, for a week or for years, begin again today with one short prayer. God has not stopped calling you, and wanting to return is already his grace at work. Discouragement in prayer is common; the remedy the Catechism names is humility, trust and perseverance (CCC 2728).",
        ),
        { kind: "external", links: [
          { href: "/prayer/morning", label: "Morning with God", note: "A morning offering and prayers to begin the day." },
          { href: "/prayer/evening", label: "Evening with God", note: "Thanksgiving, a short look back with God, and prayer before sleep." },
        ] },
      ] },
      { id: "difficulties", title: "Distraction, dryness and perseverance", blocks: [
        T(
          "Everyone is distracted in prayer. The Catechism's advice is to turn back to God each time, without chasing the distraction (CCC 2729). Dryness, when prayer feels empty, is part of the life of prayer too, and faith holds on to God even then (CCC 2731).",
          "Perseverance is not perfection. If you miss a day, begin again; God has not stopped loving you. We are told to “pray constantly” (1 Thessalonians 5:17), which the Church understands as a heart turned toward God, not a list of tasks (CCC 2742–2745).",
        ),
        { kind: "resources", ids: ["video-schmitz-distracted-prayer", "video-schmitz-dryness-prayer", "schmitz-prayer-feels-like-work"] },
        { kind: "topics", slugs: ["unanswered-prayer", "daily-spiritual-life"] },
      ] },
      { id: "church", title: "Personal prayer, the liturgy and the sacraments", blocks: [
        T("Personal prayer and the Church's liturgy belong together. The Eucharist is “the source and summit of the Christian life” (CCC 1324), and personal prayer helps us take the liturgy to heart, during and after its celebration (CCC 2655). Devotions are encouraged, but they never replace the liturgy (Directory on Popular Piety 11–13)."),
        { kind: "topics", slugs: ["what-happens-at-mass", "how-to-go-to-confession"] },
      ] },
      { id: "watch", title: "Watch and read", blocks: [
        { kind: "resources", ids: ["video-schmitz-prayer-beginners", "video-barron-on-prayer", "video-schmitz-praying-busy", "st-ccc-guides-for-prayer", "teresa-way-of-perfection"] },
      ] },
    ],
    catechism: [
      { paragraphs: "2559–2565", url: ccc("__P8Z") },
      { paragraphs: "2626–2643", url: ccc("__P96") },
      { paragraphs: "2697–2699", url: ccc("__P9J") },
      { paragraphs: "2700–2704", url: ccc("__P9K") },
      { paragraphs: "2705–2708", url: ccc("__P9L") },
      { paragraphs: "2709–2719", url: ccc("__P9M") },
      { paragraphs: "2725–2728", url: ccc("__P9P") },
      { paragraphs: "2729–2733", url: ccc("__P9Q") },
      { paragraphs: "2742–2745", url: ccc("__P9S") },
    ],
    scripture: [{ passage: "Matthew 6:5–13", url: bible("matthew/6") }, { passage: "Luke 11:1–13", url: bible("luke/11") }, { passage: "1 Thessalonians 5:16–18", url: bible("1thessalonians/5") }],
  },
  {
    slug: "morning",
    title: "Morning with God",
    short: "A morning offering and prayers to begin the day with God.",
    keywords: ["morning prayer", "morning offering", "Apostleship of Prayer offering", "prayer in the morning", "start the day with prayer", "daily offering", "prayer for the day ahead", "prayer for guidance", "prayer for family"],
    intro: [
      "The Church encourages “morning and evening prayer” as rhythms that nourish continual prayer (CCC 2698). Here are simple ways to give the day to God. These are personal prayers; the Church's official Morning Prayer is part of the Liturgy of the Hours (see below).",
    ],
    sections: [
      { id: "offering", title: "Offer the day to God", blocks: [
        { kind: "prayers", ids: ["sign-of-the-cross", "morning-offering", "orig-morning"] },
        { kind: "external", links: [{ href: "https://popesprayerusa.net/daily-offering/", label: "The Daily Offering today", note: "The current wording of the Pope's Worldwide Prayer Network (formerly the Apostleship of Prayer), with the Pope's intention for the month." }] },
      ] },
      { id: "faith-hope-love", title: "Faith, hope and love", blocks: [
        T("Many Catholics begin the day with the traditional acts of faith, hope and love."),
        { kind: "prayers", ids: ["act-of-faith", "act-of-hope", "act-of-love"] },
      ] },
      { id: "guidance", title: "For guidance and for those you love", blocks: [
        { kind: "prayers", ids: ["come-holy-spirit", "orig-family", "angel-of-god"] },
      ] },
      { id: "scripture", title: "Begin with God's word", blocks: [
        T("Read the day's Gospel, or a psalm such as Psalm 5, Psalm 63 or Psalm 143, slowly, and talk to God about it."),
        { kind: "external", links: [{ href: "/today", label: "Today's Mass readings", note: "References and links on the Daily Catholic Companion." }] },
      ] },
      { id: "hours", title: "The Church's Morning Prayer", blocks: [
        T("Morning Prayer (Lauds) is one of the principal hours of the Liturgy of the Hours, the public prayer of the Church; laypeople are warmly invited to pray it."),
        { kind: "external", links: [{ href: "/prayer/liturgy-of-the-hours", label: "The Liturgy of the Hours" }] },
      ] },
    ],
    catechism: [{ paragraphs: "2697–2699", url: ccc("__P9J") }],
    scripture: [{ passage: "Psalm 5:2–4", url: bible("psalms/5") }, { passage: "Psalm 143:8", url: bible("psalms/143") }, { passage: "Lamentations 3:22–23", url: bible("lamentations/3") }],
  },
  {
    slug: "through-the-day",
    title: "Prayer Through the Day",
    short: "The Angelus, grace at meals, and short prayers for work, decisions and ordinary moments.",
    keywords: ["Angelus", "Regina Caeli", "Regina Coeli", "Queen of Heaven", "grace before meals", "grace after meals", "meal prayer", "prayer before work", "prayer for work", "prayer before study", "prayer before a decision", "short prayers", "ejaculations", "Jesus prayer", "pray throughout the day"],
    intro: [
      "Prayer can accompany the whole day: a pause at noon, a blessing at meals, a few words before work or a hard conversation. St Paul urges us to “pray constantly” (1 Thessalonians 5:17).",
    ],
    sections: [
      { id: "angelus", title: "The Angelus and the Regina Caeli", blocks: [
        { kind: "today", show: "angelus" },
        T("The Angelus remembers the Incarnation, when the Word became flesh. It is traditionally prayed in the morning, at noon and in the evening. In Easter Time, from Easter Sunday to Pentecost, the joyful Regina Caeli takes its place. These are devotions, recommended and never required."),
        { kind: "prayers", ids: ["angelus", "regina-caeli"] },
        { kind: "resources", ids: ["video-ascension-angelus"] },
      ] },
      { id: "meals", title: "At meals", blocks: [{ kind: "prayers", ids: ["grace-before-meals", "grace-after-meals"] }] },
      { id: "work", title: "Before work, study and decisions", blocks: [{ kind: "prayers", ids: ["orig-work", "come-holy-spirit", "orig-decision"] }] },
      { id: "short", title: "Short prayers for ordinary moments", blocks: [
        T("A few words, said in the car, at the sink or between tasks, keep the heart turned toward God (CCC 2667–2668)."),
        { kind: "prayers", ids: ["short-prayers"] },
      ] },
    ],
    catechism: [{ paragraphs: "2697–2699", url: ccc("__P9J") }, { paragraphs: "2667–2668", url: ccc("__P9F") }],
  },
  {
    slug: "evening",
    title: "Evening with God",
    short: "Thanksgiving, entrusting worries to God, and prayer before sleep.",
    keywords: ["evening prayer", "night prayer", "bedtime prayer", "Eternal Rest", "prayer for the dead", "prayer for the departed", "Visit we beseech thee", "prayer before sleep", "prayer at night", "evening thanksgiving", "prayer for worries", "end of day prayer", "Compline"],
    intro: [
      "Ending the day with God means giving thanks, letting go of what we cannot carry, and resting in his mercy. These are personal prayers; the Church's official Evening Prayer and Night Prayer belong to the Liturgy of the Hours (see below).",
    ],
    sections: [
      { id: "thanks", title: "Give thanks", blocks: [{ kind: "prayers", ids: ["orig-evening"] }, { kind: "topics", slugs: ["thanking-god-for-blessings"] }] },
      { id: "worries", title: "Entrust your worries to God", blocks: [{ kind: "prayers", ids: ["orig-worries", "orig-family"] }] },
      { id: "reflect", title: "Look back with God", blocks: [
        T(
          "Take a moment with God over the day: where did you notice his gifts? Where would you like his help tomorrow? Thank him, ask his forgiveness for any failure to love, and leave the rest in his hands.",
          "Keep it short and gentle. If looking back makes you anxious or scrupulous, simply thank God and rest; a confessor can suggest a simpler way.",
        ),
        { kind: "prayers", ids: ["act-of-contrition"] },
        { kind: "external", links: [{ href: "/examination-of-conscience", label: "Examination of Conscience", note: "A simple daily Examen, how to prepare for Confession, and trusted examinations." }] },
        { kind: "topics", slugs: ["daily-spiritual-life"] },
      ] },
      { id: "sleep", title: "Before sleep", blocks: [{ kind: "prayers", ids: ["night-visit", "night-retiring", "orig-night", "angel-of-god", "hail-holy-queen"] }] },
      { id: "departed", title: "For those who have died", blocks: [{ kind: "prayers", ids: ["eternal-rest"] }] },
      { id: "hours", title: "The Church's Evening and Night Prayer", blocks: [
        T("Evening Prayer (Vespers), with Mary's Magnificat, and Night Prayer (Compline) are hours of the Liturgy of the Hours, prayed by the Church throughout the world."),
        { kind: "external", links: [{ href: "/prayer/liturgy-of-the-hours", label: "The Liturgy of the Hours" }] },
      ] },
    ],
    catechism: [{ paragraphs: "2697–2699", url: ccc("__P9J") }],
    scripture: [{ passage: "Psalm 4:9", url: bible("psalms/4") }, { passage: "Psalm 91", url: bible("psalms/91") }, { passage: "Psalm 134", url: bible("psalms/134") }],
  },
  {
    slug: "essential-prayers",
    title: "Essential Catholic Prayers",
    short: "The prayers Catholics know by heart, with their sources.",
    directory: true,
    keywords: ["Catholic prayers", "basic prayers", "common prayers", "Our Father", "Hail Mary", "Glory Be", "Apostles' Creed", "Nicene Creed", "Act of Faith", "Act of Hope", "Act of Charity", "Act of Love", "Act of Contrition", "Memorare", "Hail Holy Queen", "Come Holy Spirit", "St Michael prayer", "Guardian Angel prayer", "prayers to memorize"],
    intro: [
      "These prayers are a shared language of faith, used at Mass, in the Rosary and in daily life. The texts here come from public-domain editions, whose older wording (“Thee,” “Holy Ghost”) differs slightly from forms many use today; the Vatican's Compendium of the Catechism gives the common prayers in current English (linked below).",
    ],
    sections: [
      { id: "core", title: "The core prayers", blocks: [{ kind: "prayers", ids: ["sign-of-the-cross", "our-father", "hail-mary", "glory-be"] }] },
      { id: "creeds", title: "The Creeds", blocks: [
        { kind: "prayers", ids: ["apostles-creed"] },
        { kind: "external", links: [
          { href: "https://www.usccb.org/prayers/apostles-creed", label: "The Apostles' Creed (USCCB)", note: "The current text used in the United States." },
          { href: "https://www.usccb.org/prayers/nicene-creed", label: "The Nicene Creed (USCCB)", note: "The Creed said at Sunday Mass; its English is the Roman Missal translation, linked rather than reproduced." },
        ] },
        { kind: "topics", slugs: ["mass-creed"] },
      ] },
      { id: "acts", title: "Acts of faith, hope, love and contrition", blocks: [{ kind: "prayers", ids: ["act-of-faith", "act-of-hope", "act-of-love", "act-of-contrition"] }] },
      { id: "mary-angels", title: "To Mary, the Holy Spirit and the angels", blocks: [{ kind: "prayers", ids: ["memorare", "hail-holy-queen", "come-holy-spirit", "angel-of-god", "st-michael", "st-michael-antiphon"] }, { kind: "resources", ids: ["holy-see-st-michael-2018"] }] },
      { id: "departed", title: "For the faithful departed", blocks: [{ kind: "prayers", ids: ["eternal-rest"] }] },
      { id: "meals", title: "At meals", blocks: [{ kind: "prayers", ids: ["grace-before-meals", "grace-after-meals"] }] },
      { id: "official", title: "Official texts", blocks: [
        { kind: "external", links: [{ href: "https://www.vatican.va/archive/compendium_ccc/documents/archive_2005_compendium-ccc_en.html#APPENDIX", label: "Compendium of the Catechism, Appendix: Common Prayers", note: "The Holy See's English and Latin texts of the common prayers." }] },
        { kind: "topics", slugs: ["basic-catholic-prayers", "our-father", "hail-mary", "sign-of-the-cross"] },
      ] },
    ],
    catechism: [{ paragraphs: "2700–2704", url: ccc("__P9K") }, { paragraphs: "2759–2760", url: ccc("__P9V") }],
  },
  {
    slug: "rosary",
    title: "The Holy Rosary",
    short: "How to pray the Rosary, its prayers, and the twenty mysteries with their Scripture.",
    keywords: ["Rosary", "how to pray the Rosary", "Rosary mysteries", "mysteries of the Rosary", "Joyful Mysteries", "Sorrowful Mysteries", "Glorious Mysteries", "Luminous Mysteries", "Mysteries of Light", "rosary beads", "decade", "which mysteries today", "Rosary days of the week"],
    intro: [
      "The Rosary is a Gospel prayer: while praying the Our Father, ten Hail Marys and the Glory Be for each of five decades, we meditate on the mysteries of Christ's life with Mary. St John Paul II called it a “compendium of the Gospel” that leads us to contemplate the face of Christ (Rosarium Virginis Mariae 1, 19). It is recommended, not required (Directory on Popular Piety 12).",
    ],
    sections: [
      // F3C: praying first (today's mysteries, then the steps), all four sets next, learning last.
      { id: "today", title: "The Holy Rosary", blocks: [{ kind: "rosary-today" }] },
      { id: "how", title: "How to pray the Rosary", blocks: [
        { kind: "rosary-pray-along" },
        T("A rosary has a crucifix, then one large bead, three small beads and a centerpiece; from there a loop of five decades, each a large bead followed by ten small beads. The beads only keep count, so your mind can rest on the mystery. Without beads, count on your fingers."),
        { kind: "rosary-steps", steps: [
          { text: "Holding the crucifix, make the Sign of the Cross and pray the Apostles' Creed.", prayers: ["sign-of-the-cross", "apostles-creed"] },
          { text: "On the first large bead, pray the Our Father.", prayers: ["our-father"] },
          { text: "On each of the next three small beads, pray a Hail Mary.", prayers: ["hail-mary"] },
          { text: "Pray the Glory Be.", prayers: ["glory-be"] },
          { text: "Then pray five decades, one for each mystery. For each decade: announce the mystery (you may read its Scripture); on the large bead pray the Our Father; on the ten small beads pray ten Hail Marys while thinking about the mystery; then pray the Glory Be. Many add the short prayer associated with Fatima. One decade is one Our Father, ten Hail Marys and one Glory Be.", prayers: ["our-father", "hail-mary", "glory-be"], decades: true },
          { text: "After the fifth decade, pray the Hail, Holy Queen and end with the Sign of the Cross.", prayers: ["hail-holy-queen", "sign-of-the-cross"] },
        ] },
        T("The prayer associated with Fatima and the customary closing prayers vary in wording; the U.S. bishops' guide below gives the forms used in the United States."),
      ] },
      { id: "mysteries", title: "All four sets of mysteries", blocks: [T("Any set may be prayed on any day. Open a set to see its five mysteries and their Scripture."), { kind: "mysteries" }] },
      { id: "understanding", title: "Understanding the Rosary", blocks: [
        { kind: "resources", ids: ["usccb-rosary", "rosarium-virginis-mariae", "ca-how-to-pray-the-rosary", "video-barron-how-to-pray-rosary"] },
        { kind: "topics", slugs: ["the-rosary", "hail-mary", "why-honor-mary"] },
        // NE3 Batch 7 amendment: the history and meaning stay on the teaching page, one clear link away from the praying.
        { kind: "external", links: [{ href: "/topic/the-rosary#history-at-a-glance", label: "The history and meaning of the Rosary", note: "How the Rosary grew over the centuries, why each part is there, and answers to common questions." }] },
      ] },
    ],
    catechism: [{ paragraphs: "971", url: ccc("__P2C") }, { paragraphs: "2676–2678", url: ccc("__P9F") }, { paragraphs: "2708", url: ccc("__P9L") }],
  },
  {
    slug: "divine-mercy",
    title: "The Divine Mercy Chaplet",
    short: "The devotion to the Divine Mercy, St Faustina, and how the Chaplet is prayed.",
    keywords: ["Divine Mercy", "Divine Mercy Chaplet", "Chaplet of Divine Mercy", "St Faustina", "Saint Faustina Kowalska", "Divine Mercy Sunday", "Jesus I trust in you", "3 o'clock prayer", "hour of mercy"],
    intro: [
      "The Divine Mercy devotion centers on the merciful love of Christ poured out in his Passion. It grew from the experiences of St Faustina Kowalska (1905–1938), a Polish sister whom St John Paul II canonized in 2000, when he also named the Second Sunday of Easter “Divine Mercy Sunday.”",
      "Her experiences are a private revelation that the Church has judged worthy of belief. Private revelations add nothing to the Gospel; they can help us live it more fully in a certain time (CCC 67). No devotion guarantees particular outcomes; it is a way of trusting in God's mercy.",
    ],
    sections: [
      { id: "how", title: "How the Chaplet is prayed", blocks: [
        T("The Chaplet is prayed on ordinary rosary beads and takes a few minutes."),
        // NE2 (owner-approved): the complete prayers and the pray-along recording first, for someone who wants to pray now.
        T("The exact words come from St Faustina's Diary, whose English translation is protected by copyright, so they are not reproduced here. The Marian Fathers, who hold those rights, give the full text and guidance at the link below."),
        { kind: "external", links: [
          { href: "https://www.thedivinemercy.org/message/devotions/chaplet", label: "How to pray the Chaplet (Marian Fathers of the Immaculate Conception)", note: "The full prayers, from the official promoters of the devotion." },
          { href: "https://www.vatican.va/content/john-paul-ii/en/homilies/2000/documents/hf_jp-ii_hom_20000430_faustina.html", label: "Homily at the canonization of St Faustina (John Paul II, 2000)", note: "Where the Pope declared the Second Sunday of Easter Divine Mercy Sunday." },
        ] },
        { kind: "resources", ids: ["video-ascension-pray-divine-mercy"] },
        { kind: "steps", steps: [
          "Begin with the Sign of the Cross, an Our Father, a Hail Mary and the Apostles' Creed.",
          "On each large bead, a prayer offers to the Father the Body and Blood, Soul and Divinity of Jesus, in atonement for our sins and those of the whole world.",
          "On each of the ten small beads, a short prayer asks the Father's mercy on us and on the whole world, for the sake of Jesus' sorrowful Passion.",
          "After five decades, an ancient threefold prayer calling God holy, mighty and immortal asks his mercy, and the Sign of the Cross ends the Chaplet.",
        ] },
      ] },
      { id: "passion", title: "Mercy and the Passion", blocks: [
        T("The Chaplet is a meditation on the Cross, where Christ gave himself up for our sins and from which he rose to make us right with God (Romans 4:25). It joins our prayer to his offering, and many pray it at three in the afternoon, the hour of his death. The Divine Mercy novena is part of the novenas collection planned for a later stage."),
      ] },
    ],
    catechism: [{ paragraphs: "67", url: ccc("__PH") }],
    scripture: [{ passage: "Luke 15", url: bible("luke/15") }, { passage: "Ephesians 2:4–5", url: bible("ephesians/2") }, { passage: "Romans 4:25", url: bible("romans/4") }],
  },
  {
    slug: "marian",
    title: "Praying with Mary",
    short: "Traditional prayers to the Mother of God, and why Catholics ask her prayers.",
    keywords: ["Marian prayers", "prayers to Mary", "Hail Mary", "Memorare", "Hail Holy Queen", "Salve Regina", "Angelus", "Regina Caeli", "Magnificat", "Sub Tuum Praesidium", "We fly to thy patronage", "Marian devotion", "do Catholics worship Mary"],
    intro: [
      "Catholics honor Mary as the Mother of God and ask her prayers, as we might ask any fellow Christian to pray for us. This is veneration, not worship: worship belongs to God alone, and Marian devotion “differs essentially from the adoration which is given to the incarnate Word and equally to the Father and the Holy Spirit” (CCC 971). Every Marian prayer leads to Jesus.",
    ],
    sections: [
      { id: "prayers", title: "Traditional prayers", blocks: [{ kind: "prayers", ids: ["hail-mary", "memorare", "hail-holy-queen", "sub-tuum", "magnificat"] }] },
      { id: "angelus", title: "The Angelus and the Regina Caeli", blocks: [{ kind: "today", show: "angelus" }, { kind: "prayers", ids: ["angelus", "regina-caeli"] }] },
      { id: "learn", title: "Learn more", blocks: [{ kind: "topics", slugs: ["who-is-mary", "why-honor-mary", "mother-of-god", "praying-to-saints"] }, { kind: "external", links: [{ href: "/prayer/rosary", label: "The Holy Rosary" }] }] },
    ],
    catechism: [{ paragraphs: "971", url: ccc("__P2C") }, { paragraphs: "2673–2675", url: ccc("__P9F") }, { paragraphs: "2676–2678", url: ccc("__P9F") }],
  },
  {
    slug: "scripture",
    title: "Praying with Scripture",
    short: "Lectio divina, the Psalms, and meditation on the Gospels.",
    keywords: ["Lectio Divina", "praying with Scripture", "pray the Bible", "Bible prayer", "praying the Psalms", "Psalms", "Gospel meditation", "meditate on Scripture", "Scripture prayer"],
    intro: [
      "“Prayer should accompany the reading of Sacred Scripture, so that a dialogue takes place between God and man” (Dei Verbum 25, quoted in CCC 2653). The Church especially recommends lectio divina, a slow, prayerful reading of God's word.",
    ],
    sections: [
      { id: "lectio", title: "Lectio divina, step by step", blocks: [
        { kind: "steps", steps: [
          "Read (lectio): choose a short passage, such as the day's Gospel, and read it slowly, perhaps twice.",
          "Meditate (meditatio): notice a word or phrase that stays with you, and ask what God is saying to you through it.",
          "Pray (oratio): answer God in your own words: thanks, sorrow, a request, praise.",
          "Contemplate (contemplatio): rest quietly with God, without many words.",
          "Act (actio): carry one small resolution into your day.",
        ] },
        T("These steps follow Pope Benedict XVI's description in Verbum Domini 87."),
        { kind: "resources", ids: ["guide-usccb-lectio-divina", "video-ascension-lectio-divina", "video-schmitz-pray-bible", "verbum-domini"] },
      ] },
      { id: "psalms", title: "Praying the Psalms", blocks: [
        T("The Psalms are the prayer book of Israel and of Jesus, and the heart of the Church's daily prayer. They give words to every season of life: praise (Psalm 103), trust (Psalm 23), sorrow for sin (Psalm 51), longing (Psalm 63), fear (Psalm 91) and being known by God (Psalm 139). Read one slowly and make it your own."),
      ] },
      { id: "gospels", title: "Meditating on the Gospels", blocks: [
        T("Read a scene from the Gospels and imagine yourself there: what do you see and hear? What does Jesus say to you? Speak to him about it. The Catechism notes that meditation engages “thought, imagination, emotion, and desire” (CCC 2708)."),
        { kind: "topics", slugs: ["how-to-read-the-bible", "where-to-start-reading-the-bible"] },
        { kind: "external", links: [{ href: "/bible-study", label: "Liturgical Bible Study", note: "Each Sunday's readings, with commentary, questions and prayer." }] },
      ] },
    ],
    catechism: [{ paragraphs: "2652–2660", url: ccc("__P9D") }, { paragraphs: "2705–2708", url: ccc("__P9L") }],
    scripture: [{ passage: "Psalm 1:1–2", url: bible("psalms/1") }, { passage: "Psalm 119:105", url: bible("psalms/119") }, { passage: "Luke 24:13–35", url: bible("luke/24") }],
  },
  {
    slug: "eucharist",
    title: "The Eucharist and the Sacraments",
    short: "Prayer before the Blessed Sacrament, spiritual communion, and thanksgiving after Communion.",
    keywords: ["Eucharistic Adoration", "adoration", "prayer before the Blessed Sacrament", "spiritual communion", "act of spiritual communion", "thanksgiving after Communion", "Anima Christi", "Soul of Christ", "prayer before Mass", "preparation for Mass", "Holy Hour"],
    intro: [
      "The Eucharist is “the source and summit of the Christian life” (CCC 1324). Personal prayer prepares us for Mass, helps us give thanks after Communion, and draws us to Christ present in the Blessed Sacrament. No devotion replaces the Mass, Confession or the sacraments.",
    ],
    sections: [
      { id: "before", title: "Preparing for Mass", blocks: [{ kind: "prayers", ids: ["orig-before-mass"] }, { kind: "resources", ids: ["video-ascension-before-mass"] }, { kind: "topics", slugs: ["what-happens-at-mass"] }, { kind: "external", links: [{ href: "/mass#prepare", label: "Prepare for Mass", note: "On The Holy Mass: a prayer before Mass, this Sunday's readings, and Confession." }] }] },
      { id: "after", title: "Thanksgiving after Communion", blocks: [{ kind: "prayers", ids: ["anima-christi"] }, { kind: "topics", slugs: ["mass-thanksgiving-after-communion"] }, { kind: "resources", ids: ["ec-personal-thanksgiving"] }] },
      { id: "spiritual", title: "Spiritual communion", blocks: [
        T("When you cannot receive Holy Communion, for example when you are not yet Catholic, are not prepared to receive, or are unable to be at Mass, you can unite yourself to Christ by desire. St John Paul II recommended this practice (Ecclesia de Eucharistia 34). A spiritual communion is not sacramental reception, and it does not replace the Sunday obligation for those able to attend Mass or the sacrament of Penance."),
        { kind: "prayers", ids: ["spiritual-communion"] },
        { kind: "topics", slugs: ["who-can-receive-communion", "how-to-receive-communion"] },
      ] },
      { id: "adoration", title: "Before the Blessed Sacrament", blocks: [
        T("In Eucharistic adoration we pray before Christ truly present in the Blessed Sacrament (CCC 1378–1380). You can simply sit in silence, read a Gospel, pray the Rosary, or speak to him in your own words."),
        { kind: "resources", ids: ["video-johnson-adoration"] },
        { kind: "topics", slugs: ["eucharistic-adoration", "what-is-the-eucharist"] },
      ] },
    ],
    catechism: [{ paragraphs: "1378–1381", url: ccc("__P41") }, { paragraphs: "1418", url: ccc("__P44") }],
  },
  {
    slug: "stations-of-the-cross",
    title: "The Stations of the Cross",
    short: "Walking with Jesus to Calvary: the fourteen stations with their Scripture.",
    keywords: ["Stations of the Cross", "Way of the Cross", "Via Crucis", "fourteen stations", "Lent devotion", "Good Friday devotion", "Scriptural Way of the Cross"],
    intro: [
      "In the Stations of the Cross we follow Jesus on his way to Calvary, stopping at fourteen moments to pray. The Directory on Popular Piety describes it as a synthesis of devotions that grew from pilgrimages to the holy places in Jerusalem; its fourteen-station form has been used since the middle of the seventeenth century and was widely promoted by St Leonard of Port Maurice (Directory on Popular Piety 131–132). It is prayed especially in Lent and on Fridays, alone or with others.",
    ],
    sections: [
      { id: "how", title: "How to pray it", blocks: [{ kind: "steps", steps: [
        "Begin with a short prayer, asking to walk with Jesus.",
        "At each station, name it, read its Scripture where there is one, and pause to think and pray in your own words. Many say an Our Father, a Hail Mary and a Glory Be.",
        "In a church, people walk from station to station; at home you can pray them from a list.",
        "End at the tomb, in hope of the Resurrection.",
      ] }] },
      { id: "stations", title: "The fourteen stations", blocks: [
        T("Some stations are described in the Gospels; others (the three falls, Jesus meeting his mother on the way, and Veronica) come from Christian tradition and are marked as such. In 1991 St John Paul II introduced a Scriptural Way of the Cross, in which every station comes from the Gospels."),
        { kind: "stations" },
      ] },
      { id: "complete", title: "Complete prayer guides", blocks: [
        { kind: "external", links: [{ href: "https://www.usccb.org/prayers/scriptural-stations-cross", label: "Scriptural Stations of the Cross (USCCB)", note: "The stations introduced by St John Paul II, with readings and prayers." }] },
        { kind: "resources", ids: ["directory-popular-piety"] },
        { kind: "topics", slugs: ["lent", "holy-week"] },
      ] },
    ],
    scripture: [{ passage: "Luke 23:26–49", url: bible("luke/23") }, { passage: "John 19:16–42", url: bible("john/19") }],
  },
  {
    slug: "liturgy-of-the-hours",
    title: "The Liturgy of the Hours",
    short: "The daily prayer of the Church: Morning, Evening and Night Prayer, and how to join it.",
    keywords: ["Liturgy of the Hours", "Divine Office", "breviary", "Morning Prayer", "Lauds", "Evening Prayer", "Vespers", "Night Prayer", "Compline", "Office of Readings", "Daytime Prayer", "pray the hours"],
    intro: [
      "The Liturgy of the Hours, also called the Divine Office, is the public prayer of the Church, which sanctifies the whole day with psalms, Scripture readings and prayers (CCC 1174–1178). Priests and religious pray it daily, and the Church invites laypeople to join in, especially in Morning and Evening Prayer (Sacrosanctum Concilium 100; CCC 1175).",
    ],
    sections: [
      { id: "hours", title: "The principal hours", blocks: [{ kind: "steps", steps: [
        "Office of Readings: longer readings from Scripture and the Church's writers, at any time of day.",
        "Morning Prayer (Lauds): praise at the start of the day, with the Canticle of Zechariah.",
        "Daytime Prayer: a short hour at mid-morning, midday or mid-afternoon.",
        "Evening Prayer (Vespers): thanksgiving at day's end, with Mary's Magnificat.",
        "Night Prayer (Compline): before sleep, entrusting the night to God.",
      ] }] },
      { id: "join", title: "How to begin", blocks: [
        T("Start with one hour, such as Night Prayer, which is short and changes little from week to week. The official texts are protected and are not reproduced here; the sites below provide them with permission."),
        { kind: "external", links: [
          { href: "https://www.usccb.org/prayer-and-worship/liturgy-of-the-hours", label: "The Liturgy of the Hours (USCCB)", note: "What it is and how it is prayed." },
          { href: "https://divineoffice.org/", label: "DivineOffice.org", note: "The day's hours in the approved U.S. translation, with audio; it carries ICEL's copyright notice." },
        ] },
        { kind: "resources", ids: ["sacrosanctum-concilium"] },
      ] },
      { id: "personal", title: "Personal prayer and the Hours", blocks: [T("Morning and evening prayers in your own words are good and encouraged, but they are not the Liturgy of the Hours. The Hours are a liturgy, the prayer of the whole Church; personal prayer is our own conversation with God.")] },
    ],
    catechism: [{ paragraphs: "1174–1178", url: ccc("__P39") }],
    scripture: [{ passage: "Psalm 119:164", url: bible("psalms/119") }, { passage: "Psalm 141:2", url: bible("psalms/141") }],
  },
  {
    slug: "seasons-of-life",
    title: "Prayer in Every Season of Life",
    short: "Prayers and guidance for grief, anxiety, hardship, illness, family, forgiveness and more.",
    keywords: ["prayer for anxiety", "prayer for fear", "prayer for grief", "prayer for healing", "prayer for the sick", "prayer for financial hardship", "prayer for money problems", "prayer for a job", "prayer for work", "prayer for unemployment", "prayer for family", "prayer for marriage", "prayer for my children", "prayer for loneliness", "prayer for forgiveness", "prayer for guidance", "prayer for discernment", "prayer in temptation", "prayer to return to God", "prayer for others", "intercession", "prayer of gratitude"],
    notice: "seasons",
    intro: [
      "Whatever you are carrying, you can bring it to God. These are simple prayers in plain words, with Scripture and links to fuller guidance. Prayer is real help, and it goes together with the help of other people: it never replaces medical care, mental-health care, emergency services or protection from harm.",
    ],
    sections: [
      { id: "grief", title: "Grief and loss", blocks: [{ kind: "prayers", ids: ["orig-grief", "eternal-rest"] }, { kind: "topics", slugs: ["coping-with-grief", "catholic-funerals-and-grief"] }] },
      { id: "anxiety", title: "Fear and anxiety", blocks: [{ kind: "prayers", ids: ["orig-anxiety"] }, { kind: "topics", slugs: ["trusting-god-when-anxious"] }] },
      { id: "hardship", title: "Financial hardship and work", blocks: [{ kind: "prayers", ids: ["orig-hardship", "orig-work"] }, { kind: "topics", slugs: ["money-worries-and-job-loss"] }] },
      { id: "illness", title: "Illness and healing", blocks: [
        { kind: "prayers", ids: ["orig-illness"] },
        T("The Church's sacrament for the seriously ill is the Anointing of the Sick; ask a priest. Pray for healing and trust God, and keep following medical advice."),
        { kind: "topics", slugs: ["anointing-of-the-sick"] },
      ] },
      { id: "family", title: "Marriage, family and parenting", blocks: [{ kind: "prayers", ids: ["orig-family", "orig-parent"] }, { kind: "topics", slugs: ["marriage-sacrament", "raising-children-in-faith"] }] },
      { id: "loneliness", title: "Loneliness", blocks: [{ kind: "prayers", ids: ["orig-loneliness"] }, { kind: "topics", slugs: ["coping-with-loneliness"] }] },
      { id: "forgiveness", title: "Forgiveness and mercy", blocks: [{ kind: "prayers", ids: ["orig-forgiveness", "act-of-contrition"] }, { kind: "topics", slugs: ["forgiving-someone-who-hurt-you", "how-to-go-to-confession"] }] },
      { id: "gratitude", title: "Gratitude and blessings", blocks: [{ kind: "prayers", ids: ["orig-gratitude"] }, { kind: "topics", slugs: ["thanking-god-for-blessings"] }] },
      { id: "guidance", title: "Guidance and discernment", blocks: [{ kind: "prayers", ids: ["orig-discernment", "come-holy-spirit"] }, { kind: "topics", slugs: ["discovering-your-vocation", "discernment"] }] },
      { id: "temptation", title: "Temptation", blocks: [{ kind: "prayers", ids: ["orig-temptation"] }, { kind: "topics", slugs: ["temptation"] }] },
      { id: "return", title: "Returning to God", blocks: [{ kind: "prayers", ids: ["orig-return"] }, { kind: "topics", slugs: ["returning-to-the-church", "does-god-still-love-me"] }] },
      { id: "others", title: "Praying for others", blocks: [
        T("Interceding for others is a way of loving them; the Church prays for everyone, including those who oppose us (CCC 2634–2636)."),
        { kind: "prayers", ids: ["orig-others"] },
      ] },
    ],
    catechism: [{ paragraphs: "2634–2636", url: ccc("__P98") }, { paragraphs: "2637–2638", url: ccc("__P99") }],
  },
  {
    slug: "spiritual-protection",
    title: "Spiritual Protection",
    short: "Simple prayers for God's protection, within the Church's guidance on spiritual warfare.",
    keywords: ["prayer for protection", "St Michael prayer", "Saint Michael", "spiritual protection", "protection from evil", "guardian angel prayer", "spiritual warfare prayer"],
    notice: "protection",
    intro: [
      "Christ has conquered evil, and the ordinary means of protection are the ones every Christian has: prayer, the sacraments, Scripture and a life of charity (CCC 2850–2854). The prayers below are for anyone; they ask God's help and the angels' intercession, and they are not exorcisms.",
    ],
    sections: [
      { id: "prayers", title: "Prayers for protection", blocks: [{ kind: "prayers", ids: ["sign-of-the-cross", "our-father", "st-michael", "st-michael-antiphon", "angel-of-god", "night-visit"] }, { kind: "resources", ids: ["holy-see-st-michael-2018"] }] },
      { id: "guidance", title: "The Church's guidance", blocks: [
        T(
          "Exorcism and deliverance prayers are reserved to priests authorized by their bishop; lay Catholics do not use them, address demons, or try to “bind” or command spirits.",
          "Anxiety, depression, illness or ordinary hardship are not signs of demonic activity. If you are struggling, talk to a doctor or counselor and to a priest; if you are in danger, call 911 or 988.",
        ),
        { kind: "topics", slugs: ["spiritual-warfare", "angels", "sacramentals", "exorcism-and-deliverance", "occult-practices"] },
      ] },
    ],
    scripture: [{ passage: "Ephesians 6:10–18", url: bible("ephesians/6") }, { passage: "Psalm 91", url: bible("psalms/91") }, { passage: "James 4:7–8", url: bible("james/4") }],
  },
];

export const getPrayerCollection = (slug: string) => prayerCollections.find((c) => c.slug === slug);

/** NE2: the Rosary's pray-along recording beside the guided decades (moved up from "Understanding the Rosary"). */
export const rosaryPrayAlong = ["video-ascension-pray-rosary"];

const prayerIdsIn = (c: PrayerCollection) =>
  c.sections.flatMap((s) => s.blocks.flatMap((b) => (b.kind === "prayers" ? b.ids : b.kind === "rosary-steps" ? b.steps.flatMap((x) => x.prayers ?? []) : [])));
/** NE2: the page where a prayer's text lives for direct links and search: Essential Catholic Prayers when it is there,
 *  otherwise the first collection that shows it. Lands on the text (#prayer-<id>). */
export function prayerHref(id: string): string {
  const home = getPrayerCollection("essential-prayers")!;
  const c = prayerIdsIn(home).includes(id) ? home : prayerCollections.find((x) => prayerIdsIn(x).includes(id));
  if (!c) throw new Error(`Content error: prayer ${id} is in no collection`);
  return `/prayer/${c.slug}#prayer-${id}`;
}
/** A prayer's name as a short link label: "The Our Father (the Lord's Prayer)" → "Our Father". */
export const prayerLabel = (id: string) => prayers[id].title.replace(/\s*\(.*\)$/, "").replace(/^The /, "");

/** NE2: what a collection is for, shown on its cards so praying and learning are told apart. "Prayers": texts to pray
 *  on the page. "Guided prayer": a way of praying whose words are linked or are your own. "Begin here": learning to pray. */
export const collectionLabel: Record<string, "Prayers" | "Guided prayer" | "Begin here"> = Object.fromEntries(
  prayerCollections.map((c) => [c.slug, c.slug === "learning-to-pray" ? "Begin here" : prayerIdsIn(c).length ? "Prayers" : "Guided prayer"]),
);

// ---- The Rosary's mysteries (Rosarium Virginis Mariae 19–21, 38; Scripture references) ------------------
/** F3C: the source-verified guided recordings for each set, to watch and to listen (registry ids; content not yet
 *  reviewed). The video is on Bishop Barron's YouTube channel; the audio is the same series on Word on Fire's podcast. */
export const rosaryRecordings: Record<string, { watch: string; listen: string }> = Object.fromEntries(
  ["Joyful", "Luminous", "Sorrowful", "Glorious"].map((s) => [s, { watch: `video-barron-rosary-${s.toLowerCase()}`, listen: `podcast-barron-rosary-${s.toLowerCase()}` }]),
);

export const mysteries = [
  { set: "Joyful", days: "Monday and Saturday", items: [["The Annunciation", "Luke 1:26–38", "luke/1"], ["The Visitation", "Luke 1:39–56", "luke/1"], ["The Nativity", "Luke 2:1–20", "luke/2"], ["The Presentation in the Temple", "Luke 2:22–38", "luke/2"], ["The Finding in the Temple", "Luke 2:41–52", "luke/2"]] },
  { set: "Luminous", days: "Thursday", items: [["The Baptism of Jesus", "Matthew 3:13–17", "matthew/3"], ["The Wedding at Cana", "John 2:1–12", "john/2"], ["The Proclamation of the Kingdom", "Mark 1:14–15", "mark/1"], ["The Transfiguration", "Luke 9:28–36", "luke/9"], ["The Institution of the Eucharist", "Luke 22:14–20", "luke/22"]] },
  { set: "Sorrowful", days: "Tuesday and Friday", items: [["The Agony in the Garden", "Luke 22:39–46", "luke/22"], ["The Scourging at the Pillar", "John 19:1", "john/19"], ["The Crowning with Thorns", "Matthew 27:27–31", "matthew/27"], ["The Carrying of the Cross", "Luke 23:26–32", "luke/23"], ["The Crucifixion", "Luke 23:33–46", "luke/23"]] },
  { set: "Glorious", days: "Wednesday and Sunday", items: [["The Resurrection", "Matthew 28:1–10", "matthew/28"], ["The Ascension", "Acts 1:6–11", "acts/1"], ["The Descent of the Holy Spirit", "Acts 2:1–13", "acts/2"], ["The Assumption of Mary", "Church teaching (CCC 966)", ""], ["The Coronation of Mary", "Church teaching (CCC 966); compare Revelation 12:1", "revelation/12"]] },
] as const;

// ---- The fourteen traditional stations -------------------------------------------------------------------
export const stations: { title: string; scripture?: [string, string]; tradition?: true }[] = [
  { title: "Jesus is condemned to death", scripture: ["Luke 23:13–25", "luke/23"] },
  { title: "Jesus takes up his Cross", scripture: ["John 19:16–17", "john/19"] },
  { title: "Jesus falls the first time", tradition: true },
  { title: "Jesus meets his mother", tradition: true },
  { title: "Simon of Cyrene helps Jesus carry the Cross", scripture: ["Luke 23:26", "luke/23"] },
  { title: "Veronica wipes the face of Jesus", tradition: true },
  { title: "Jesus falls the second time", tradition: true },
  { title: "Jesus meets the women of Jerusalem", scripture: ["Luke 23:27–31", "luke/23"] },
  { title: "Jesus falls the third time", tradition: true },
  { title: "Jesus is stripped of his garments", scripture: ["John 19:23–24", "john/19"] },
  { title: "Jesus is nailed to the Cross", scripture: ["Luke 23:33–34", "luke/23"] },
  { title: "Jesus dies on the Cross", scripture: ["John 19:28–30", "john/19"] },
  { title: "Jesus is taken down from the Cross", scripture: ["John 19:38", "john/19"] },
  { title: "Jesus is laid in the tomb", scripture: ["Luke 23:50–56", "luke/23"] },
];
