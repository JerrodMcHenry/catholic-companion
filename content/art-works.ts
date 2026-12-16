// Sacred art registry (2026-12-15): every work shown in the app. Each file was found on Wikimedia Commons and its
// licence read from the Commons file page (public domain or CC0, never an attribution licence) on 2026-12-15; the two
// local copies in public/art are reduced from it. Title, artist, date and collection follow the Commons record and,
// where it links one, the holding museum's page. Context and alt text are our own words. This is a record of sources,
// not a legal opinion. Checked by scripts/checks/art.mjs.
import type { Artwork } from "./art-types";

export const artworks: Artwork[] = [
  {
    id: "home-christ",
    title: "Christus Consolator (Christ the Consoler)",
    artist: "Carl Bloch",
    date: "19th century",
    collection: "Location of the original not confirmed",
    source: "https://commons.wikimedia.org/wiki/File:Christ_The_Consolator.jpg",
    licence: "Public domain",
    credit:
      "Carl Bloch, Christus Consolator (Christ the Consoler), 19th century. Location of the original not confirmed. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Christ stands with open arms among those who come to him burdened: the sick, the grieving, the poor and the captive. Bloch, a Danish painter, painted the life of Christ for churches and for the chapel of Frederiksborg Castle. The image recalls Christ's invitation to all who labour and are burdened. Commons credits this reproduction to a museum collection that we have not been able to confirm.",
    alt: "Christ in a white robe stands with his arms raised and open, surrounded by kneeling and seated people who look up to him in hope and sorrow.",
    width: 782,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "annunciation",
    title: "The Annunciation",
    artist: "Fra Angelico",
    date: "about 1425–26",
    collection: "Museo del Prado, Madrid",
    source:
      "https://commons.wikimedia.org/wiki/File:La_Anunciaci%C3%B3n_(Fra_Angelico-Prado).jpg",
    licence: "Public domain",
    credit:
      "Fra Angelico, The Annunciation, about 1425–26. Museo del Prado, Madrid. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "The angel Gabriel greets Mary in a quiet loggia while, at the left, Adam and Eve are led out of Eden: the first disobedience and the new obedience in one picture. A ray of light carries the dove of the Holy Spirit to Mary. The Dominican friar Fra Angelico painted it as an altarpiece for his own convent at Fiesole.",
    alt: "The angel Gabriel, in pink with golden wings, bows before Mary, seated in blue under a vaulted portico; at the left Adam and Eve are expelled from a garden.",
    width: 880,
    height: 704,
    focus: "65% 45%",
  },
  {
    id: "visitation",
    title: "The Visitation",
    artist: "Domenico Ghirlandaio",
    date: "1491",
    collection: "Musée du Louvre, Paris",
    source:
      "https://commons.wikimedia.org/wiki/File:La_Visitation_avec_Marie-Jacobie_et_Marie-Salom%C3%A9_-_Domenico_Ghirlandaio_-_Mus%C3%A9e_du_Louvre_Peintures_INV_297_;_MR_240.jpg",
    licence: "Public domain",
    credit:
      "Domenico Ghirlandaio, The Visitation, 1491. Musée du Louvre, Paris. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Elizabeth kneels to greet Mary, who has hurried to visit her, while two other women named in the Gospels watch. Ghirlandaio places the meeting under a Florentine arch with a city beyond it. Elizabeth’s words of blessing to Mary became part of the Hail Mary.",
    alt: "Elizabeth, in orange, kneels and clasps the hands of Mary, in blue and red, under a stone arch with a town in the distance; two women stand on either side.",
    width: 880,
    height: 904,
    focus: "50% 55%",
  },
  {
    id: "nativity",
    title: "The Adoration of the Shepherds",
    artist: "Gerard van Honthorst",
    date: "1622",
    collection: "Wallraf-Richartz-Museum, Cologne",
    source:
      "https://commons.wikimedia.org/wiki/File:Adoration_of_the_shepherds,_by_Gerard_van_Honthorst.jpg",
    licence: "Public domain",
    credit:
      "Gerard van Honthorst, The Adoration of the Shepherds, 1622. Wallraf-Richartz-Museum, Cologne. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "The light in this night scene comes from the newborn Christ himself, illuminating the faces of Mary, Joseph and the shepherds who have come from the fields. Van Honthorst, a Dutch painter who had worked in Rome, learned this candlelit style from Caravaggio's followers.",
    alt: "By night, Mary lifts a cloth from the Christ Child lying in a manger, whose light shines on the faces of Joseph and shepherds gathered around.",
    width: 880,
    height: 741,
    focus: "55% 50%",
  },
  {
    id: "presentation",
    title: "The Presentation in the Temple",
    artist: "Andrea Mantegna",
    date: "about 1454",
    collection: "Gemäldegalerie, Staatliche Museen zu Berlin",
    source:
      "https://commons.wikimedia.org/wiki/File:Andrea_Mantegna_-_The_Presentation_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Andrea Mantegna, The Presentation in the Temple, about 1454. Gemäldegalerie, Staatliche Museen zu Berlin. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Mary holds the swaddled infant Jesus out to the aged Simeon, who had waited all his life to see the Messiah; Joseph stands between them. Mantegna paints the figures as if behind a marble window frame, close and solemn.",
    alt: "Mary, in profile, holds the tightly swaddled infant Jesus toward a bearded old man, Simeon; Joseph looks on from the centre, within a painted stone frame.",
    width: 880,
    height: 695,
    focus: "50% 45%",
  },
  {
    id: "finding",
    title: "Christ among the Doctors",
    artist: "Duccio di Buoninsegna",
    date: "1308–11",
    collection: "Museo dell'Opera del Duomo, Siena",
    source:
      "https://commons.wikimedia.org/wiki/File:Duccio_di_Buoninsegna_059.jpg",
    licence: "Public domain",
    credit:
      "Duccio di Buoninsegna, Christ among the Doctors, 1308–11. Museo dell'Opera del Duomo, Siena. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "The twelve-year-old Jesus sits among the teachers of the Law in the Temple, while Mary and Joseph, who had searched for him for three days, arrive at the left. It is one of the small scenes beneath Duccio's great Maestà altarpiece for Siena Cathedral.",
    alt: "The boy Jesus sits on a raised seat under arches, among bearded teachers in robes; Mary and Joseph enter from the left.",
    width: 880,
    height: 847,
    focus: "50% 50%",
  },
  {
    id: "baptism",
    title: "The Baptism of Christ",
    artist: "Piero della Francesca",
    date: "1450s",
    collection: "National Gallery, London",
    institutionUrl:
      "https://www.nationalgallery.org.uk/paintings/piero-della-francesca-the-baptism-of-christ",
    source:
      "https://commons.wikimedia.org/wiki/File:Piero_della_Francesca_-_Battesimo_di_Cristo_(National_Gallery,_London).jpg",
    licence: "Public domain",
    credit:
      "Piero della Francesca, The Baptism of Christ, 1450s. National Gallery, London. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "John pours water over Christ in the Jordan as the dove of the Holy Spirit hovers above, while three angels stand by a walnut tree and a man undresses to be baptized next. Piero's clear light and stillness give the scene a sense of a moment outside time.",
    alt: "Christ stands in a shallow river with hands joined as John the Baptist pours water on his head; a white dove hovers above, and three angels stand beside a tree.",
    width: 724,
    height: 1040,
    focus: "50% 40%",
  },
  {
    id: "cana",
    title: "The Marriage Feast at Cana",
    artist: "Juan de Flandes",
    date: "about 1500–1504",
    collection: "The Metropolitan Museum of Art, New York",
    institutionUrl: "https://www.metmuseum.org/art/collection/search/436801",
    source:
      "https://commons.wikimedia.org/wiki/File:The_Marriage_Feast_at_Cana_MET_DT1459.jpg",
    licence: "CC0 1.0 (public domain dedication)",
    credit:
      "Juan de Flandes, The Marriage Feast at Cana, about 1500–1504. The Metropolitan Museum of Art, New York. CC0, via Wikimedia Commons.",
    kind: "painting",
    context:
      "At the wedding feast, Mary and Christ sit at the table as the stone jars of water stand in the foreground, the water about to become wine at Mary's word to the servants. It is one of a series of small panels Juan de Flandes painted for Queen Isabella of Castile.",
    alt: "A wedding table set in a columned hall, with Christ blessing and Mary beside him; large stone jars stand on the floor in front.",
    width: 796,
    height: 1040,
    focus: "50% 55%",
  },
  {
    id: "proclamation",
    title: "The Sermon on the Mount",
    artist: "Carl Bloch",
    date: "1877",
    collection: "Museum of National History, Frederiksborg Castle, Hillerød",
    institutionUrl: "https://frederiksborg.dk/en/photo-service",
    source:
      "https://commons.wikimedia.org/wiki/File:Carl_Bloch_-_The_Sermon_on_the_Mount.jpg",
    licence: "Public domain",
    credit:
      "Carl Bloch, The Sermon on the Mount, 1877. Museum of National History, Frederiksborg Castle, Hillerød. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Christ teaches the crowds from a hillside by the Sea of Galilee, his hand raised, while people of every age listen. Bloch painted it for the chapel of Frederiksborg Castle in Denmark, one of a series on the life of Christ.",
    alt: "Christ, seated on a rock with his arm raised, teaches a crowd of men, women and children gathered on the hillside below him.",
    width: 880,
    height: 960,
    focus: "60% 35%",
  },
  {
    id: "transfiguration",
    title: "The Transfiguration",
    artist: "Attributed to Theophanes the Greek or his workshop",
    date: "about 1403",
    collection: "State Tretyakov Gallery, Moscow",
    source:
      "https://commons.wikimedia.org/wiki/File:1400-10_Theophanes_the_Greek_Transfiguration_anagoria.JPG",
    licence: "Public domain",
    credit:
      "Attributed to Theophanes the Greek or his workshop, The Transfiguration, about 1403. State Tretyakov Gallery, Moscow. Public domain, via Wikimedia Commons.",
    kind: "icon",
    context:
      "On the mountain, Christ shines in white glory between Moses and Elijah, while Peter, James and John fall to the ground below, overwhelmed. Icons of this feast show the light of Christ's divinity. This one comes from Pereslavl-Zalessky in Russia.",
    alt: "An icon: Christ in white, within rays of light, stands on a mountain between Moses and Elijah; below, three apostles fall to the ground.",
    width: 755,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "institution",
    title: "The Communion of the Apostles",
    artist: "Fra Angelico and workshop",
    date: "about 1441–42",
    collection: "Museo di San Marco, Florence",
    source: "https://commons.wikimedia.org/wiki/File:Fra_Angelico_015.jpg",
    licence: "Public domain",
    credit:
      "Fra Angelico and workshop, The Communion of the Apostles, about 1441–42. Museo di San Marco, Florence. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "Christ gives Communion to the apostles, kneeling at a table in a plain room, as Mary kneels in prayer at the side. Fra Angelico and his assistants painted it on a cell wall of the Dominican convent of San Marco, for the friars' prayer. It shows the Eucharist given, rather than the supper itself.",
    alt: "A fresco: in a bare room, Christ stands holding the Host before apostles kneeling around a long table; Mary kneels at the left.",
    width: 880,
    height: 677,
    focus: "50% 55%",
  },
  {
    id: "agony",
    title: "The Agony in the Garden",
    artist: "Giovanni Bellini",
    date: "about 1458–60",
    collection: "National Gallery, London",
    institutionUrl:
      "https://www.nationalgallery.org.uk/paintings/giovanni-bellini-the-agony-in-the-garden",
    source:
      "https://commons.wikimedia.org/wiki/File:Bellini,Giovanni_-_Agony_in_the_Garden_-_National_Gallery.jpg",
    licence: "Public domain",
    credit:
      "Giovanni Bellini, The Agony in the Garden, about 1458–60. National Gallery, London. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Christ kneels in prayer on a rock as an angel appears holding a chalice, while Peter, James and John sleep below and the soldiers approach in the distance. Bellini sets the scene at dawn, in a wide, quiet landscape.",
    alt: "Christ kneels on a rocky outcrop facing a small angel in the sky; three apostles sleep in the foreground, and a winding road and town lie behind at dawn.",
    width: 880,
    height: 555,
    focus: "40% 50%",
  },
  {
    id: "scourging",
    title: "The Flagellation of Christ",
    artist: "Piero della Francesca",
    date: "about 1459–60",
    collection: "Galleria Nazionale delle Marche, Urbino",
    source:
      "https://commons.wikimedia.org/wiki/File:Piero_della_Francesca_042.jpg",
    licence: "Public domain",
    credit:
      "Piero della Francesca, The Flagellation of Christ, about 1459–60. Galleria Nazionale delle Marche, Urbino. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "In the background, under a classical loggia, Christ is bound to a column before Pilate; in the foreground, three men stand talking, apparently unaware. Scholars still debate who the three figures are. The scene of suffering is small and restrained, not dwelt upon.",
    alt: "Under a pillared portico at the left, small figures surround Christ bound to a column; three men in rich clothing stand talking in a sunny square at the right.",
    width: 880,
    height: 624,
    focus: "30% 50%",
  },
  {
    id: "crowning",
    title: "The Mocking of Christ",
    artist: "Fra Angelico",
    date: "about 1440–42",
    collection: "Museo di San Marco, Florence",
    source: "https://commons.wikimedia.org/wiki/File:Fra_Angelico_051.jpg",
    licence: "Public domain",
    credit:
      "Fra Angelico, The Mocking of Christ, about 1440–42. Museo di San Marco, Florence. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "Christ sits blindfolded and crowned with thorns, holding a reed and orb, while disembodied hands strike him and a head spits; Mary and St Dominic sit below in meditation. Painted on a friar's cell wall, it invites quiet contemplation rather than horror.",
    alt: "A fresco: Christ, blindfolded, sits on a throne in white holding a reed and orb, with floating hands around him; Mary and St Dominic sit below, reflecting.",
    width: 832,
    height: 1040,
    focus: "50% 35%",
  },
  {
    id: "carrying",
    title: "Christ Carrying the Cross",
    artist: "El Greco",
    date: "about 1577–87",
    collection: "The Metropolitan Museum of Art, New York",
    institutionUrl: "https://www.metmuseum.org/art/collection/search/459087",
    source:
      "https://commons.wikimedia.org/wiki/File:Christ_Carrying_the_Cross_MET_DT714.jpg",
    licence: "CC0 1.0 (public domain dedication)",
    credit:
      "El Greco, Christ Carrying the Cross, about 1577–87. The Metropolitan Museum of Art, New York. CC0, via Wikimedia Commons.",
    kind: "painting",
    context:
      "El Greco shows Christ alone, embracing the cross and looking upward in calm surrender. Leaving out the crowd and the road, he turns the scene into an image for prayer. He painted several versions of this subject.",
    alt: "Christ, crowned with thorns, in a red robe, holds the wooden cross over his shoulder and gazes upward against a dark sky.",
    width: 751,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "crucifixion",
    title: "Christ Crucified",
    artist: "Diego Velázquez",
    date: "about 1632",
    collection: "Museo del Prado, Madrid",
    institutionUrl:
      "https://www.museodelprado.es/coleccion/obra-de-arte/cristo-crucificado/72cbb57e-f622-4531-9b25-27ff0a9559d7",
    source: "https://commons.wikimedia.org/wiki/File:Cristo_crucificado.jpg",
    licence: "Public domain",
    credit:
      "Diego Velázquez, Christ Crucified, about 1632. Museo del Prado, Madrid. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Velázquez painted Christ alone on the cross against a dark background, at the moment after his death, his head bowed. The stillness and restraint of the image made it a classic of Spanish devotional painting.",
    alt: "Christ hangs on the cross against a dark background, his head bowed and partly covered by his hair, with a white cloth at his waist.",
    width: 697,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "resurrection",
    title: "The Resurrection of Christ",
    artist: "Giovanni Bellini",
    date: "about 1475–79",
    collection: "Gemäldegalerie, Staatliche Museen zu Berlin",
    source:
      "https://commons.wikimedia.org/wiki/File:Resurrection_of_Christ_by_Giovanni_Bellini_(Berlin).jpg",
    licence: "Public domain",
    credit:
      "Giovanni Bellini, The Resurrection of Christ, about 1475–79. Gemäldegalerie, Staatliche Museen zu Berlin. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Christ rises above the open tomb at dawn holding a banner of victory, while the guards wake and the holy women approach along the road. Bellini places the scene in a wide Venetian landscape.",
    alt: "Christ, holding a white banner, rises in the sky above a rock tomb at dawn; soldiers below react, and a landscape with a road and town stretches behind.",
    width: 880,
    height: 1023,
    focus: "50% 30%",
  },
  {
    id: "ascension",
    title: "The Ascension",
    artist: "Formerly attributed to Andrei Rublev (Moscow school)",
    date: "1408",
    collection: "State Tretyakov Gallery, Moscow",
    source:
      "https://commons.wikimedia.org/wiki/File:Ascension_from_Vasilyevskiy_chin_(15th_c.,_GTG)_2.jpg",
    licence: "Public domain",
    credit:
      "Formerly attributed to Andrei Rublev (Moscow school), The Ascension, 1408. State Tretyakov Gallery, Moscow. Public domain, via Wikimedia Commons.",
    kind: "icon",
    context:
      "Christ ascends in a circle of glory borne by angels, while Mary stands at the centre among the apostles, with two angels in white beside her. Icons of the Ascension place Mary in the middle as an image of the Church that waits for his return.",
    alt: "An icon: Christ in a circle of light is carried upward by angels; below, Mary stands between two angels in white, with the apostles on either side.",
    width: 751,
    height: 1040,
    focus: "50% 40%",
  },
  {
    id: "pentecost",
    title: "Pentecost",
    artist: "El Greco",
    date: "about 1600",
    collection: "Museo del Prado, Madrid",
    institutionUrl:
      "https://www.museodelprado.es/en/the-collection/art-work/pentecost/f83b921d-2380-4dc9-8532-b3c597dab1e8",
    source:
      "https://commons.wikimedia.org/wiki/File:Pentecost%C3%A9s_(El_Greco,_c._1600)_Prado.jpg",
    licence: "Public domain",
    credit:
      "El Greco, Pentecost, about 1600. Museo del Prado, Madrid. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "The Holy Spirit descends as a dove and tongues of fire upon Mary and the apostles gathered in prayer. El Greco's elongated figures and flickering light convey the power of the moment.",
    alt: "Mary sits in the centre with the apostles crowded around her, flames above their heads and a dove in light at the top of the picture.",
    width: 479,
    height: 1040,
    focus: "50% 35%",
  },
  {
    id: "assumption",
    title: "The Assumption of the Virgin",
    artist: "Nicolas Poussin",
    date: "about 1630–32",
    collection: "National Gallery of Art, Washington",
    institutionUrl: "https://purl.org/nga/collection/artobject/46470",
    source:
      "https://commons.wikimedia.org/wiki/File:Nicolas_Poussin,_The_Assumption_of_the_Virgin,_c._1630-1632,_NGA_46470.jpg",
    licence: "CC0 1.0 (public domain dedication)",
    credit:
      "Nicolas Poussin, The Assumption of the Virgin, about 1630–32. National Gallery of Art, Washington. CC0, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Mary is carried up into heaven by angels, arms open, above her empty tomb strewn with flowers. Poussin painted it early in his career in Rome. The Assumption was defined as dogma in 1950.",
    alt: "Mary in blue rises into a bright sky supported by small angels; below, an empty stone tomb stands between classical columns.",
    width: 760,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "coronation",
    title: "The Coronation of the Virgin",
    artist: "Diego Velázquez",
    date: "about 1635–36",
    collection: "Museo del Prado, Madrid",
    institutionUrl:
      "https://www.museodelprado.es/en/the-collection/online-gallery/on-line-gallery/obra/the-coronation-of-the-virgin/",
    source:
      "https://commons.wikimedia.org/wiki/File:Diego_Vel%C3%A1zquez_-_Coronation_of_the_Virgin_-_Prado.jpg",
    licence: "Public domain",
    credit:
      "Diego Velázquez, The Coronation of the Virgin, about 1635–36. Museo del Prado, Madrid. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "The Father and the Son together crown Mary as the dove of the Holy Spirit shines above her: the Trinity honouring the Mother of God. Velázquez painted it for the oratory of Queen Isabella in the royal palace in Madrid.",
    alt: "Mary, in red and blue, looks down humbly while God the Father and Christ hold a crown of flowers above her head; a dove shines above, and angels hold up the clouds.",
    width: 781,
    height: 1040,
    focus: "50% 40%",
  },
  {
    id: "lent",
    title: "Christ in the Wilderness",
    artist: "Ivan Kramskoi",
    date: "1872",
    collection: "State Tretyakov Gallery, Moscow",
    source:
      "https://commons.wikimedia.org/wiki/File:Ivan_Kramskoy_-_%D0%A5%D1%80%D0%B8%D1%81%D1%82%D0%BE%D1%81_%D0%B2_%D0%BF%D1%83%D1%81%D1%82%D1%8B%D0%BD%D0%B5_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Ivan Kramskoi, Christ in the Wilderness, 1872. State Tretyakov Gallery, Moscow. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Christ sits alone on a rock in a stony desert at dawn, his hands clasped, deep in thought and prayer during his forty days of fasting. Kramskoi wanted to show the inner struggle of a decision freely made.",
    alt: "Christ, in a dark robe, sits alone on a rock in a bare, stony desert at dawn, with hands clasped and eyes lowered.",
    width: 880,
    height: 771,
    focus: "50% 50%",
  },
  {
    id: "pray-hero",
    title: "The Angelus",
    artist: "Jean-François Millet",
    date: "1857–59",
    collection: "Musée d'Orsay, Paris",
    institutionUrl:
      "https://www.musee-orsay.fr/en/collections/works-in-focus/search/commentaire_id/the-angelus-3048.html",
    source:
      "https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_The_Angelus_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Jean-François Millet, The Angelus, 1857–59. Musée d'Orsay, Paris. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "At the sound of the evening bell from a distant church, a farming couple stop their work in the field to pray the Angelus. Millet remembered his grandmother doing the same. It is a picture of prayer in the middle of ordinary work.",
    alt: "At dusk, a man and a woman stand with heads bowed in prayer in a flat field, a basket of potatoes and a wheelbarrow beside them, a church steeple on the horizon.",
    width: 880,
    height: 731,
    focus: "50% 50%",
  },
  {
    id: "live-hero",
    title: "The Holy Family with a Little Bird",
    artist: "Bartolomé Esteban Murillo",
    date: "about 1650",
    collection: "Museo del Prado, Madrid",
    institutionUrl:
      "https://www.museodelprado.es/coleccion/obra-de-arte/sagrada-familia-del-pajarito/8008380e-fef5-48b4-8caf-d78b810fb62c",
    source:
      "https://commons.wikimedia.org/wiki/File:Sagrada_Familia_del_pajarito_(Murillo).jpg",
    licence: "Public domain",
    credit:
      "Bartolomé Esteban Murillo, The Holy Family with a Little Bird, about 1650. Museo del Prado, Madrid. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "In a carpenter's home, Joseph holds up a bird while the child Jesus plays with a small dog, and Mary looks up from her work. Murillo shows the Holy Family in an ordinary moment of family life.",
    alt: "Joseph, seated, holds the young Jesus, who holds a small bird out of reach of a little white dog; Mary sits at her work and watches.",
    width: 880,
    height: 660,
    focus: "55% 45%",
  },
  {
    id: "mass-hero",
    title: "The Mass of Saint Giles",
    artist: "The Master of Saint Giles",
    date: "about 1500",
    collection: "National Gallery, London",
    source:
      "https://commons.wikimedia.org/wiki/File:Meister_des_Heiligen_%C3%84gidius_002.jpg",
    licence: "Public domain",
    credit:
      "The Master of Saint Giles, The Mass of Saint Giles, about 1500. National Gallery, London. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "St Giles raises the Host at the high altar of the Abbey of Saint-Denis near Paris as a king kneels in prayer. In the legend, an angel brings word that a sin the king had been too ashamed to confess is forgiven through Giles's prayer, if he repents. The painting also records the abbey's golden altar, since destroyed.",
    alt: "A priest in a red chasuble lifts the Host before a golden altar; a king kneels at the left, and an angel descends from above.",
    width: 773,
    height: 1040,
    focus: "50% 40%",
  },
  {
    id: "warfare-hero",
    title: "The Archangel Michael",
    artist: "Guido Reni",
    date: "about 1636",
    collection: "Santa Maria della Concezione dei Cappuccini, Rome",
    source: "https://commons.wikimedia.org/wiki/File:Guido_Reni_031.jpg",
    licence: "Public domain",
    credit:
      "Guido Reni, The Archangel Michael, about 1636. Santa Maria della Concezione dei Cappuccini, Rome. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "St Michael, calm and graceful, holds a sword and a chain and sets his foot on the defeated tempter. Guido Reni shows that the victory belongs to God: the angel's peace is greater than the struggle.",
    alt: "The archangel Michael, in blue and red armour with a raised sword, stands with his foot on a fallen dark figure.",
    width: 695,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "learn-hero",
    title: "Saint Jerome in his Study",
    artist: "Antonello da Messina",
    date: "about 1475",
    collection: "National Gallery, London",
    source:
      "https://commons.wikimedia.org/wiki/File:Antonello_da_Messina_-_St_Jerome_in_his_study_-_National_Gallery_London.jpg",
    licence: "Public domain",
    credit:
      "Antonello da Messina, Saint Jerome in his Study, about 1475. National Gallery, London. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Jerome, the scholar who translated the Bible into Latin, reads at his desk inside a great open Gothic hall, surrounded by books, with his lion in the shadows and birds at the threshold. Antonello's small panel is an image of study as a form of prayer.",
    alt: "Through a stone archway, a scholar in red sits reading at a raised wooden desk with shelves of books, inside a vaulted hall; a peacock and a bird stand on the step.",
    width: 820,
    height: 1040,
    focus: "50% 50%",
  },
  {
    id: "era-beginning",
    title: "The Creation of Adam",
    artist: "Michelangelo",
    date: "about 1511",
    collection: "Sistine Chapel, Vatican City",
    source:
      "https://commons.wikimedia.org/wiki/File:Michelangelo_-_Creation_of_Adam_(cropped).jpg",
    licence: "Public domain",
    credit:
      "Michelangelo, The Creation of Adam, about 1511. Sistine Chapel, Vatican City. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "God, borne by angels, reaches out to give life to Adam, whose hand is about to receive it. Michelangelo painted it in the scenes from Genesis on the Sistine Chapel ceiling. The picture shows the dignity of the human person, made in God's image and called into friendship with him.",
    alt: "A fresco: Adam reclines on a green slope and lifts his hand toward God, who flies toward him surrounded by angels, their fingers almost touching.",
    width: 880,
    height: 399,
    focus: "50% 50%",
  },
  {
    id: "era-abraham",
    title: "Abraham on the Road to Canaan",
    artist: "Pieter Lastman",
    date: "1614",
    collection: "State Hermitage Museum, Saint Petersburg",
    source:
      "https://commons.wikimedia.org/wiki/File:Lastman,_Pieter_-_Abraham%27s_Journey_to_Canaan_-_1614.jpg",
    licence: "Public domain",
    credit:
      "Pieter Lastman, Abraham on the Road to Canaan, 1614. State Hermitage Museum, Saint Petersburg. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Abraham sets out with his family, servants and flocks for the land God promised to show him, trusting a promise he could not yet see. Lastman, Rembrandt's teacher, paints the call of Abraham as a great journey through a wooded landscape.",
    alt: "A caravan of people on horseback and on foot, with sheep and cattle, travels through a wooded landscape; an old man in a turban leads on horseback.",
    width: 880,
    height: 563,
    focus: "45% 50%",
  },
  {
    id: "era-exodus",
    title: "The Feast of the Passover",
    artist: "Dieric Bouts",
    date: "1464–67",
    collection: "Altarpiece of the Holy Sacrament, St Peter's Church, Leuven",
    source:
      "https://commons.wikimedia.org/wiki/File:Dieric_Bouts_-_The_Feast_of_the_Passover_-_WGA03013.jpg",
    licence: "Public domain",
    credit:
      "Dieric Bouts, The Feast of the Passover, 1464–67. Altarpiece of the Holy Sacrament, St Peter's Church, Leuven. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "An Israelite family eats the Passover lamb standing, staffs in hand, ready for the journey out of Egypt, as God commanded. Bouts painted it on a wing of an altarpiece of the Eucharist, as a foreshadowing of the Last Supper at its centre.",
    alt: "Men and a woman in fifteenth-century dress stand around a table with a roast lamb on a platter, holding walking staffs, in a tiled room.",
    width: 821,
    height: 1040,
    focus: "50% 55%",
  },
  {
    id: "era-sinai",
    title: "Moses with the Tablets of the Law",
    artist: "Rembrandt",
    date: "1659",
    collection: "Gemäldegalerie, Staatliche Museen zu Berlin",
    source:
      "https://commons.wikimedia.org/wiki/File:Rembrandt_-_Moses_with_the_Ten_Commandments_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Rembrandt, Moses with the Tablets of the Law, 1659. Gemäldegalerie, Staatliche Museen zu Berlin. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Moses holds the two stone tablets of the Law high above his head on Mount Sinai. Scholars disagree whether Rembrandt shows him about to break them, on seeing the golden calf, or showing them to the people. Either way, the Law is shown as God's gift and a weighty one.",
    alt: "Moses, with a grey beard and in a brown robe, raises two stone tablets inscribed in Hebrew above his head against a dark background.",
    width: 834,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "era-promised-land",
    title: "Summer (Ruth and Boaz)",
    artist: "Nicolas Poussin",
    date: "1660–64",
    collection: "Musée du Louvre, Paris",
    source:
      "https://commons.wikimedia.org/wiki/File:Nicolas_Poussin_-_L%27%C3%89t%C3%A9_ou_Ruth_et_Booz.jpg",
    licence: "Public domain",
    credit:
      "Nicolas Poussin, Summer (Ruth and Boaz), 1660–64. Musée du Louvre, Paris. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "In a wheat field near Bethlehem at harvest time, Ruth kneels before Boaz, who allows her to glean. Ruth, a foreigner who chose the God of Israel, became the great-grandmother of David and an ancestor of Christ. Poussin painted it as Summer in his series The Four Seasons.",
    alt: "A wide golden wheat field with reapers at work under a large tree; in the foreground a young woman kneels before a man in a red cloak.",
    width: 880,
    height: 638,
    focus: "50% 60%",
  },
  {
    id: "era-david",
    title: "King David Playing the Harp",
    artist: "Gerard van Honthorst",
    date: "1622",
    collection: "Centraal Museum, Utrecht",
    source:
      "https://commons.wikimedia.org/wiki/File:Gerard_van_Honthorst_-_King_David_Playing_the_Harp_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Gerard van Honthorst, King David Playing the Harp, 1622. Centraal Museum, Utrecht. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "David, crowned, plays his harp and lifts his eyes to God, singing the psalms the Church still prays. Honthorst painted him with a cherub at his shoulder, the shepherd-king as the sweet singer of Israel.",
    alt: "An older bearded King David, wearing a crown and fur cloak, plays a golden harp and gazes upward, with a small angel beside him.",
    width: 832,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "era-prophets",
    title: "The Prophet Isaiah",
    artist: "Michelangelo",
    date: "1508–12",
    collection: "Sistine Chapel, Vatican City",
    source: "https://commons.wikimedia.org/wiki/File:Jesaja_(Michelangelo).jpg",
    licence: "Public domain",
    credit:
      "Michelangelo, The Prophet Isaiah, 1508–12. Sistine Chapel, Vatican City. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "Isaiah turns from his book as if called by the child angel beside him. Isaiah foretold Emmanuel, the child born of a virgin, and the suffering servant. Michelangelo painted the prophets on the Sistine ceiling alongside the sibyls of the ancient world.",
    alt: "A fresco: the prophet Isaiah, a young man in a pink robe and green cloak, sits with a closed book and turns his head toward a small angel.",
    width: 715,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "era-exile",
    title: "The Mourning Jews in Exile",
    artist: "Eduard Bendemann",
    date: "about 1832",
    collection: "Wallraf-Richartz-Museum & Fondation Corboud, Cologne",
    source:
      "https://commons.wikimedia.org/wiki/File:Jews_Mourning_in_Exile_-_Eduard_Bendemann_-_Wallraf-Richartz-Museum_%26_Fondation_Corboud-6071_(without_frame).jpg",
    licence: "Public domain",
    credit:
      "Eduard Bendemann, The Mourning Jews in Exile, about 1832. Wallraf-Richartz-Museum & Fondation Corboud, Cologne. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Captives from Jerusalem sit in grief by the rivers of Babylon, their harp hung up and silent, as Psalm 137 describes: “Upon the rivers of Babylon, there we sat and wept: when we remembered Sion” (Psalm 137:1; Psalm 136:1 in the Douay-Rheims). Bendemann's painting made his name in Germany.",
    alt: "Under a tree by a river, an old man and several women in robes sit in sorrow, one with her head on her knees, a harp lying beside them.",
    width: 880,
    height: 572,
    focus: "50% 45%",
  },
  {
    id: "era-second-temple",
    title: "The Maccabees",
    artist: "Wojciech Korneli Stattler",
    date: "1830–42",
    collection: "National Museum in Kraków",
    source:
      "https://commons.wikimedia.org/wiki/File:Wojciech_Korneli_Stattler_-_The_Maccabees_-_MNK_II-a-562_-_National_Museum_Krak%C3%B3w.jpg",
    licence: "Public domain",
    credit:
      "Wojciech Korneli Stattler, The Maccabees, 1830–42. National Museum in Kraków. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "The mother of seven sons encourages them to remain faithful to God's law rather than obey the king who would force them to abandon it, as 2 Maccabees 7 tells. Her hope in the resurrection is one of the clearest in the Old Testament. The painting shows the moment before the trial, without violence.",
    alt: "A crowd in ancient dress: a mother in the centre embraces and encourages her young sons, while soldiers and an old man stand around them.",
    width: 880,
    height: 612,
    focus: "50% 45%",
  },
  {
    id: "era-christ",
    title: "Christ Pantocrator",
    artist: "Unknown Byzantine icon painter",
    date: "6th century",
    collection: "St Catherine's Monastery, Sinai",
    source:
      "https://commons.wikimedia.org/wiki/File:Spas_vsederzhitel_sinay.jpg",
    licence: "Public domain",
    credit:
      "Unknown Byzantine icon painter, Christ Pantocrator, 6th century. St Catherine's Monastery, Sinai. Public domain, via Wikimedia Commons.",
    kind: "icon",
    context:
      "One of the oldest surviving icons of Christ, painted in wax and preserved in the monastery at the foot of Mount Sinai. Christ holds the Gospel book and blesses. His face is often read as showing his two natures, divine and human, in one person.",
    alt: "An icon: Christ, with dark hair and beard and a golden halo, holds a jewelled Gospel book and raises his right hand in blessing.",
    width: 557,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "era-apostolic",
    title: "St Peter Healing the Sick with His Shadow",
    artist: "Masaccio",
    date: "about 1424–27",
    collection: "Brancacci Chapel, Santa Maria del Carmine, Florence",
    source:
      "https://commons.wikimedia.org/wiki/File:St._Peter_Healing_the_Sick_with_His_Shadow_11.jpg",
    licence: "Public domain",
    credit:
      "Masaccio, St Peter Healing the Sick with His Shadow, about 1424–27. Brancacci Chapel, Santa Maria del Carmine, Florence. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "Peter walks through a Florentine street, and the sick laid along his path are healed as his shadow passes over them, as Acts 5 describes. Masaccio's realistic figures were a turning point in Renaissance painting.",
    alt: "A fresco: Peter and John walk along a street while a crippled man kneels and another sits on the ground, looking up as Peter passes.",
    width: 825,
    height: 1040,
    focus: "50% 50%",
  },
  {
    id: "era-fulfillment",
    title: "The Adoration of the Mystic Lamb",
    artist: "Hubert and Jan van Eyck",
    date: "completed 1432",
    collection: "Ghent Altarpiece, St Bavo's Cathedral, Ghent",
    source: "https://commons.wikimedia.org/wiki/File:Hubert_van_Eyck_004.jpg",
    licence: "Public domain",
    credit:
      "Hubert and Jan van Eyck, The Adoration of the Mystic Lamb, completed 1432. Ghent Altarpiece, St Bavo's Cathedral, Ghent. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "On a flowering meadow, all the saints gather from every side to worship the Lamb on the altar, whose blood flows into a chalice, with the fountain of life before him. It shows the heavenly worship of Revelation 7, which the Mass already shares. This reproduction was made before the recent restoration.",
    alt: "A Lamb stands on a red altar in a green meadow surrounded by kneeling angels; groups of saints, prophets and martyrs approach from all sides, with a fountain in front.",
    width: 880,
    height: 495,
    focus: "50% 45%",
  },
  {
    id: "period-apostolic",
    title: "The Miraculous Draught of Fishes",
    artist: "Raphael",
    date: "about 1515–16",
    collection:
      "Victoria and Albert Museum, London (lent by the Royal Collection)",
    source:
      "https://commons.wikimedia.org/wiki/File:Raphael_-_The_Miraculous_Draft_of_Fishes_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Raphael, The Miraculous Draught of Fishes, about 1515–16. Victoria and Albert Museum, London (lent by the Royal Collection). Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Peter falls to his knees before Christ in a boat filled with fish, while James and John haul in the nets. Christ then calls them to be fishers of men. Raphael drew this full-size design for a tapestry for the Sistine Chapel.",
    alt: "Two small boats on a lake: in one, Christ sits while Peter kneels before him; in the other, men strain to pull up nets full of fish, with cranes on the shore.",
    width: 880,
    height: 709,
    focus: "40% 50%",
  },
  {
    id: "period-martyrs",
    title: "Woman at Prayer (the Orans of the Catacomb of Priscilla)",
    artist:
      "Unknown Roman Christian painter; plate from Joseph Wilpert's study of the catacombs",
    date: "3rd century (reproduced 1903)",
    collection: "Catacomb of Priscilla, Rome",
    source:
      "https://commons.wikimedia.org/wiki/File:Consecrated_Virgin,_praying_with_Orans_position,_wearing_dalmatic,_tunic,_and_veil,_from_the_Catacomb_of_Priscilla,_3rd_century_AD,_cropped_sharpened.jpg",
    licence: "Public domain",
    credit:
      "Unknown Roman Christian painter; plate from Joseph Wilpert's study of the catacombs, Woman at Prayer (the Orans of the Catacomb of Priscilla), 3rd century (reproduced 1903). Catacomb of Priscilla, Rome. Public domain, via Wikimedia Commons.",
    kind: "drawing",
    context:
      "An early Christian woman stands with her arms raised in prayer, in the posture called orans, painted on the wall of a burial chamber in the catacombs of Rome. This is a reproduction from a 1903 scholarly study of the catacomb paintings, not a modern photograph. It reflects the prayer of the Church in the age of persecution.",
    alt: "An early Christian painting of a veiled woman in a long patterned robe, standing with both arms raised in prayer; printed caption beneath.",
    width: 752,
    height: 1040,
    focus: "50% 35%",
  },
  {
    id: "period-councils",
    title: "The First Council of Nicaea",
    artist: "Michael Damaskinos",
    date: "1591",
    collection:
      "Museum of Christian Art, St Catherine of Sinai, Heraklion, Crete",
    source:
      "https://commons.wikimedia.org/wiki/File:First_Council_of_Nicaea_Michael_Damaskinos.png",
    licence: "Public domain",
    credit:
      "Michael Damaskinos, The First Council of Nicaea, 1591. Museum of Christian Art, St Catherine of Sinai, Heraklion, Crete. Public domain, via Wikimedia Commons.",
    kind: "icon",
    context:
      'The bishops of the Council of Nicaea (325) sit in assembly with the emperor Constantine at the centre, and Arius lies defeated below. The Cretan painter Damaskinos depicts the council that professed the Son "one in being with the Father". It is a later icon, not a record of the event.',
    alt: "An icon: rows of bishops with halos sit in a semicircle around an enthroned emperor, with an open book on a stand; a man lies at the bottom.",
    width: 815,
    height: 1040,
    focus: "50% 40%",
  },
  {
    id: "period-east-west",
    title: "Apse mosaic of Sant'Apollinare in Classe",
    artist: "Unknown mosaicists",
    date: "about 549",
    collection: "Basilica of Sant'Apollinare in Classe, Ravenna",
    source:
      "https://commons.wikimedia.org/wiki/File:Basilica_of_Sant%27Apollinare_in_Classe_-_Mosaic.jpg",
    licence: "CC0 1.0 (public domain dedication)",
    credit:
      "Unknown mosaicists, Apse mosaic of Sant'Apollinare in Classe, about 549. Basilica of Sant'Apollinare in Classe, Ravenna. Photograph by Gleb Simonov, released under CC0. CC0, via Wikimedia Commons.",
    kind: "mosaic",
    context:
      "A great jewelled cross in a starry circle stands for the Transfiguration, with Moses and Elijah on either side and three lambs for the apostles; below, St Apollinaris, the first bishop of Ravenna, prays among his flock. Ravenna was the Western capital of the Byzantine Empire, and its mosaics show both Churches' shared faith.",
    alt: "A church apse covered in mosaic: a gold cross within a blue circle of stars above a green meadow, where a bishop stands with arms raised among white sheep.",
    width: 880,
    height: 907,
    focus: "50% 40%",
  },
  {
    id: "period-christendom",
    title: "The Coronation of Charlemagne",
    artist: "Raphael and workshop",
    date: "1516–17",
    collection: "Stanza dell'Incendio del Borgo, Vatican Museums",
    source:
      "https://commons.wikimedia.org/wiki/File:Raphael_-_Coronation_of_Charlemagne.jpg",
    licence: "Public domain",
    credit:
      "Raphael and workshop, The Coronation of Charlemagne, 1516–17. Stanza dell'Incendio del Borgo, Vatican Museums. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "Pope Leo III crowns Charlemagne emperor in St Peter's on Christmas Day 800, the founding moment of Western Christendom. Raphael's workshop gave the pope and the emperor the faces of Leo X and King Francis I, alluding to the politics of their own day.",
    alt: "A fresco: in a crowded basilica, a seated pope places a crown on a kneeling emperor, surrounded by bishops, courtiers and soldiers.",
    width: 880,
    height: 659,
    focus: "55% 50%",
  },
  {
    id: "period-friars",
    title: "St Francis Receiving the Stigmata",
    artist: "Giotto",
    date: "about 1297–99",
    collection: "Musée du Louvre, Paris",
    source:
      "https://commons.wikimedia.org/wiki/File:F0459_Louvre_Giotto_Stigmates_INV309_rwk.jpg",
    licence: "Public domain",
    credit:
      "Giotto, St Francis Receiving the Stigmata, about 1297–99. Musée du Louvre, Paris. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "On Mount La Verna, Francis receives the wounds of Christ from a crucified seraph. Below, three small scenes show Pope Innocent III dreaming of Francis holding up the Lateran church, the pope approving the Franciscan Rule, and Francis preaching to the birds. Giotto signed it on the frame.",
    alt: "A gold-ground panel: Francis kneels on a rocky mountain, looking up at a winged figure of Christ crucified; three small scenes run along the bottom.",
    width: 554,
    height: 1040,
    focus: "50% 35%",
  },
  {
    id: "period-renaissance",
    title: "The Disputation of the Holy Sacrament",
    artist: "Raphael",
    date: "1509–10",
    collection: "Stanza della Segnatura, Vatican Museums",
    source:
      "https://commons.wikimedia.org/wiki/File:Disputa_del_Sacramento_(Rafael).jpg",
    licence: "Public domain",
    credit:
      "Raphael, The Disputation of the Holy Sacrament, 1509–10. Stanza della Segnatura, Vatican Museums. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "Heaven and earth meet at the Eucharist on the altar: above, the Trinity, Mary and the saints; below, popes, Fathers and theologians discuss the mystery. Raphael painted it for the papal library, facing his School of Athens, uniting theology and philosophy.",
    alt: "A fresco: Christ sits in glory among the saints on clouds above; below, crowds of theologians and popes gather on either side of an altar with the Eucharist.",
    width: 880,
    height: 634,
    focus: "50% 45%",
  },
  {
    id: "period-reformation",
    title: "Luther at the Diet of Worms",
    artist: "Anton von Werner",
    date: "1877",
    collection: "Staatsgalerie Stuttgart",
    source:
      "https://commons.wikimedia.org/wiki/File:%D0%9B%D1%8E%D1%82%D0%B5%D1%80_%D0%B2_%D0%92%D0%BE%D1%80%D0%BC%D1%81%D0%B5.jpg",
    licence: "Public domain",
    credit:
      "Anton von Werner, Luther at the Diet of Worms, 1877. Staatsgalerie Stuttgart. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "In 1521 Martin Luther refused before the emperor Charles V and the imperial diet to recant his writings. Von Werner painted the scene three and a half centuries later for a German audience; it is an interpretation, not a record of the event.",
    alt: "In a crowded hall, a man in a black monk's habit stands before an assembly of princes, churchmen and the young emperor, seated under a canopy.",
    width: 880,
    height: 456,
    focus: "50% 50%",
  },
  {
    id: "period-catholic-reformation",
    title: "The Council of Trent",
    artist: "Pasquale Cati",
    date: "1588",
    collection: "Altemps Chapel, Santa Maria in Trastevere, Rome",
    source:
      "https://commons.wikimedia.org/wiki/File:Pasquale_Cati,_Il_Concilio_di_Trento,_1588._Santa_Maria_in_Trastevere,_Cappella_Altemps_-FG_(cropped).jpg",
    licence: "CC0 1.0 (public domain dedication)",
    credit:
      "Pasquale Cati, The Council of Trent, 1588. Altemps Chapel, Santa Maria in Trastevere, Rome. Photograph by Fabrizio Garrisi, released under CC0. CC0, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "The bishops of the Council of Trent (1545–63) sit in session, while in the foreground the figure of the Church sits enthroned among the virtues, with heresy defeated at her feet. Painted twenty-five years after the council closed, it shows how the council's reforms were celebrated.",
    alt: "A fresco: rows of bishops in white mitres sit in council in a hall at the top; below, a crowned woman representing the Church sits among allegorical figures.",
    width: 880,
    height: 911,
    focus: "50% 35%",
  },
  {
    id: "period-revolution",
    title: "Portrait of Pope Pius IX",
    artist: "Charles Picqué",
    date: "1866",
    collection: "Museum of Fine Arts (MSK), Ghent",
    source:
      "https://commons.wikimedia.org/wiki/File:Charles_Picqu%C3%A9_-_Portrait_of_Pope_Pius_IX_-_1911-GC_-_Museum_of_Fine_Arts_Ghent_(MSK).jpg",
    licence: "Public domain",
    credit:
      "Charles Picqué, Portrait of Pope Pius IX, 1866. Museum of Fine Arts (MSK), Ghent. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Pius IX, pope from 1846 to 1878, the longest reign after St Peter's, lived through the loss of the Papal States, defined the Immaculate Conception in 1854 and called the First Vatican Council in 1869. Picqué painted this portrait during his pontificate.",
    alt: "Pope Pius IX, an elderly man in a white cassock, red cape and stole, sits with his right hand raised in blessing.",
    width: 831,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "saint-stephen",
    title: "Saint Stephen",
    artist: "Carlo Crivelli",
    date: "1476",
    collection: "National Gallery, London",
    institutionUrl:
      "https://www.nationalgallery.org.uk/paintings/carlo-crivelli-saint-stephen",
    source:
      "https://commons.wikimedia.org/wiki/File:Saint_Stephen_(Carlo_Crivelli).jpg",
    licence: "Public domain",
    credit:
      "Carlo Crivelli, Saint Stephen, 1476. National Gallery, London. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Stephen, the first martyr, wears a deacon's dalmatic and holds a book and the palm of martyrdom. The stones on his head and shoulder recall his death by stoning. Crivelli painted it as one panel of a large altarpiece in Ascoli Piceno.",
    alt: "A young deacon in a rich gold and red vestment holds a book and a palm frond, with stones resting on his head and shoulder.",
    width: 679,
    height: 1040,
    focus: "50% 20%",
  },
  {
    id: "saint-augustine",
    title: "Saint Augustine",
    artist: "Philippe de Champaigne",
    date: "about 1645–50",
    collection: "Los Angeles County Museum of Art",
    source:
      "https://commons.wikimedia.org/wiki/File:Saint_Augustine_by_Philippe_de_Champaigne.jpg",
    licence: "Public domain",
    credit:
      "Philippe de Champaigne, Saint Augustine, about 1645–50. Los Angeles County Museum of Art. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Augustine, as bishop, writes at his desk, his heart burning with love and his eyes fixed on the Truth above him, as heretical books lie underfoot. Champaigne gathers into one image his search for truth, his conversion and his teaching.",
    alt: "Augustine, a bearded bishop in a gold cope, holds a flaming heart and a pen at a desk covered with books, looking up toward a radiant light.",
    width: 815,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "saint-monica",
    title: "Saints Augustine and Monica",
    artist: "Ary Scheffer",
    date: "1846–55",
    collection: "Musée de la Vie romantique, Paris",
    source:
      "https://commons.wikimedia.org/wiki/File:Scheffer,_Ary_-_Saint_Augustin_et_Sainte_Monique_-_88.45_-_Mus%C3%A9e_de_la_Vie_romantique.jpg",
    licence: "Public domain",
    credit:
      "Ary Scheffer, Saints Augustine and Monica, 1846–55. Musée de la Vie romantique, Paris. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Mother and son sit together at a window in Ostia, gazing upward. Shortly before her death they spoke there of the life of heaven, a scene Augustine describes in his Confessions. Scheffer painted the subject several times.",
    alt: "Monica, in a pale veil, and her son Augustine, in red, sit side by side, gazing up to the sky in quiet conversation.",
    width: 813,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "saint-francis",
    title: "Saint Francis in the Desert",
    artist: "Giovanni Bellini",
    date: "about 1480",
    collection: "The Frick Collection, New York",
    source:
      "https://commons.wikimedia.org/wiki/File:Giovanni_Bellini_-_Saint_Francis_in_the_Desert_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Giovanni Bellini, Saint Francis in the Desert, about 1480. The Frick Collection, New York. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Francis steps out of his hermit's cell into the morning light, arms open and face lifted, in a landscape full of God's creatures. The scene is often read as his reception of the stigmata or his joy in creation.",
    alt: "Francis, barefoot in a brown habit, stands with arms open, gazing toward light in a rocky landscape with a donkey, a heron and a distant town.",
    width: 880,
    height: 771,
    focus: "70% 50%",
  },
  {
    id: "saint-thomas-aquinas",
    title: "Saint Thomas Aquinas",
    artist: "Carlo Crivelli",
    date: "1476",
    collection: "National Gallery, London",
    institutionUrl:
      "https://www.nationalgallery.org.uk/paintings/carlo-crivelli-saint-thomas-aquinas",
    source:
      "https://commons.wikimedia.org/wiki/File:Saint_Thomas_Aquinas_by_Carlo_Crivelli.jpg",
    licence: "Public domain",
    credit:
      "Carlo Crivelli, Saint Thomas Aquinas, 1476. National Gallery, London. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Thomas, in the black and white habit of the Dominicans, holds a book and a model of a church, signs of his teaching and of his service to the Church. Crivelli painted it for the same altarpiece as his Saint Stephen.",
    alt: "Thomas Aquinas, a Dominican friar in black and white, holds an open book and a small model of a church.",
    width: 697,
    height: 1040,
    focus: "50% 20%",
  },
  {
    id: "saint-catherine-of-siena",
    title: "Saint Catherine of Siena Receiving the Stigmata",
    artist: "Giovanni di Paolo",
    date: "about 1447–65",
    collection: "The Metropolitan Museum of Art, New York",
    institutionUrl: "https://www.metmuseum.org/art/collection/search/458974",
    source:
      "https://commons.wikimedia.org/wiki/File:Saint_Catherine_of_Siena_Receiving_the_Stigmata_MET_DP366040.jpg",
    licence: "CC0 1.0 (public domain dedication)",
    credit:
      "Giovanni di Paolo, Saint Catherine of Siena Receiving the Stigmata, about 1447–65. The Metropolitan Museum of Art, New York. CC0, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Catherine kneels before an altar in a Sienese church, and rays from the crucified Christ reach her hands. One of a series of scenes from her life painted in Siena around the time of her canonization in 1461, it shows the inner union with Christ described in her life.",
    alt: "Catherine, a nun in a white habit and black mantle, kneels in a church before a crucifix, from which thin rays of light reach her.",
    width: 758,
    height: 1040,
    focus: "50% 40%",
  },
  {
    id: "saint-thomas-more",
    title: "Sir Thomas More",
    artist: "Hans Holbein the Younger",
    date: "1527",
    collection: "The Frick Collection, New York",
    source:
      "https://commons.wikimedia.org/wiki/File:Hans_Holbein,_the_Younger_-_Sir_Thomas_More_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Hans Holbein the Younger, Sir Thomas More, 1527. The Frick Collection, New York. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Holbein painted More from life, seven years before he was imprisoned for refusing the oath that would have denied the Pope's authority over the Church in England. He wears the chain of office of a royal servant. This is a historical portrait, not an imagined one.",
    alt: "Thomas More, a middle-aged man in a dark fur-trimmed coat and velvet sleeves, wears a gold chain and sits before a green curtain.",
    width: 836,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "saint-teresa-of-avila",
    title: "Saint Teresa of Ávila",
    artist: "Peter Paul Rubens",
    date: "about 1615",
    collection: "Kunsthistorisches Museum, Vienna",
    source:
      "https://commons.wikimedia.org/wiki/File:Peter_Paul_Rubens_-_Hl._Therese_von_Avila_-_GG_7119_-_Kunsthistorisches_Museum.jpg",
    licence: "Public domain",
    credit:
      "Peter Paul Rubens, Saint Teresa of Ávila, about 1615. Kunsthistorisches Museum, Vienna. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Teresa, in the Carmelite habit, looks up from her writing toward the dove of the Holy Spirit. Rubens painted it in the year after her beatification. The pen recalls her books on prayer, such as The Interior Castle.",
    alt: "Teresa, a Carmelite nun in a brown habit and white mantle, holds a quill and looks upward, inspired.",
    width: 880,
    height: 871,
    focus: "50% 30%",
  },
  {
    id: "saint-joseph",
    title: "Saint Joseph and the Christ Child",
    artist: "Guido Reni",
    date: "about 1640",
    collection: "Museum of Fine Arts, Houston",
    institutionUrl:
      "https://emuseum.mfah.org/objects/36092/saint-joseph-and-the-christ-child",
    source:
      "https://commons.wikimedia.org/wiki/File:Guido_Reni_-_Saint_Joseph_and_the_Christ_Child_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Guido Reni, Saint Joseph and the Christ Child, about 1640. Museum of Fine Arts, Houston. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Joseph holds the infant Jesus tenderly in his arms, the child reaching to his face. Guido Reni's paintings of St Joseph helped spread devotion to him as a loving father in the seventeenth century.",
    alt: "An elderly, bearded Joseph in a yellow cloak cradles the infant Jesus, who reaches up and touches his face.",
    width: 864,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "saint-juan-diego",
    title: "Our Lady of Guadalupe",
    artist: "The image on the tilma of St Juan Diego",
    date: "1531",
    collection: "Basilica of Our Lady of Guadalupe, Mexico City",
    source:
      "https://commons.wikimedia.org/wiki/File:1531_Nuestra_Se%C3%B1ora_de_Guadalupe_anagoria.jpg",
    licence: "Public domain",
    credit:
      "The image on the tilma of St Juan Diego, Our Lady of Guadalupe, 1531. Basilica of Our Lady of Guadalupe, Mexico City. Public domain, via Wikimedia Commons.",
    kind: "photograph",
    context:
      "This is a photograph of the image venerated at Guadalupe, on the cloak (tilma) of St Juan Diego, which according to the tradition appeared in December 1531. Mary appears as a young woman of the people, clothed with the sun and standing on the moon.",
    alt: "Mary, with dark skin, hands joined in prayer, wears a blue-green star-covered mantle; golden rays surround her, and an angel holds up the crescent moon beneath her feet.",
    width: 693,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "saint-kateri",
    title: "Saint Kateri Tekakwitha",
    artist: "Attributed to Joseph Légaré",
    date: "1843 (as catalogued)",
    collection: "Location not recorded",
    source:
      "https://commons.wikimedia.org/wiki/File:Kateri_Tekakwitha_-_Claude_Chauchetiere.jpg",
    licence: "Public domain",
    credit:
      "Attributed to Joseph Légaré, Saint Kateri Tekakwitha, 1843 (as catalogued). Location not recorded. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "A nineteenth-century depiction of Kateri, the Mohawk woman baptized in 1676, in a long blanket and holding a cross, with a mission church behind her. It is not a portrait from life; the earliest image of her was painted by a Jesuit who knew her.",
    alt: "A young Indigenous woman wrapped in a dark blanket holds a cross, standing by a river with a white church behind her.",
    width: 784,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "saint-isidore",
    title: "The Miracle at the Well",
    artist: "Alonso Cano",
    date: "1638–40",
    collection: "Museo del Prado, Madrid",
    institutionUrl:
      "https://www.museodelprado.es/coleccion/obra-de-arte/el-milagro-del-pozo/c6452609-b56f-40ce-a056-b815481be789",
    source:
      "https://commons.wikimedia.org/wiki/File:El_milagro_del_pozo._Alonso_Cano_(1638-1640).jpg",
    licence: "Public domain",
    credit:
      "Alonso Cano, The Miracle at the Well, 1638–40. Museo del Prado, Madrid. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "According to the story of his life, Isidore, a farm labourer of Madrid, and his wife prayed when their young son fell into a deep well, and the water rose to bring the child to safety. Cano painted the moment in Madrid, where Isidore is patron.",
    alt: "In a dark interior, Isidore in a brown cloak gestures toward a well where the water has risen to bring up a small child; his wife and others watch.",
    width: 722,
    height: 1040,
    focus: "50% 50%",
  },
  {
    id: "saint-elizabeth-ann-seton",
    title: "Elizabeth Ann Bayley Seton",
    artist: "Charles Balthazar Julien Févret de Saint-Mémin",
    date: "1797",
    collection: "National Gallery of Art, Washington",
    institutionUrl:
      "https://www.nga.gov/collection/art-object-page.214403.html",
    source:
      "https://commons.wikimedia.org/wiki/File:Elizabeth_Ann_Bayley_Seton_2015.19.1584.6.12.jpg",
    licence: "Public domain",
    credit:
      "Charles Balthazar Julien Févret de Saint-Mémin, Elizabeth Ann Bayley Seton, 1797. National Gallery of Art, Washington. Public domain, via Wikimedia Commons.",
    kind: "drawing",
    context:
      "A profile portrait drawn from life when Elizabeth was a young wife and mother in New York, years before her conversion and her founding of the Sisters of Charity. Saint-Mémin used a mechanical device to trace exact profiles.",
    alt: "A circular profile portrait of a young woman with short curled hair and a bonnet, facing right.",
    width: 823,
    height: 1040,
    focus: "50% 35%",
  },
  {
    id: "saint-ozanam",
    title: "Frédéric Ozanam",
    artist: "Antoine Maurin, after Louis Janmot",
    date: "published 1862",
    collection: "Frontispiece to his Œuvres complètes (Paris, 1862)",
    source:
      "https://commons.wikimedia.org/wiki/File:Fr%C3%A9d%C3%A9ric_Ozanam_2_(cropped).jpg",
    licence: "Public domain",
    credit:
      "Antoine Maurin, after Louis Janmot, Frédéric Ozanam, published 1862. Frontispiece to his Œuvres complètes (Paris, 1862). Public domain, via Wikimedia Commons.",
    kind: "drawing",
    context:
      "An engraving of Ozanam made for his collected works soon after his death in 1853, based on a drawing by his friend, the painter Louis Janmot. Ozanam, a scholar, co-founded the Society of St Vincent de Paul in 1833.",
    alt: "An engraved portrait of a bearded man with dark, swept-back hair, shown in profile, wearing a dark coat.",
    width: 744,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "saint-newman",
    title: "John Henry Newman",
    artist: "John Everett Millais",
    date: "1881",
    collection: "National Portrait Gallery, London",
    source:
      "https://commons.wikimedia.org/wiki/File:John_Henry_Newman_by_Sir_John_Everett_Millais,_1st_Bt.jpg",
    licence: "Public domain",
    credit:
      "John Everett Millais, John Henry Newman, 1881. National Portrait Gallery, London. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Millais painted Newman from life two years after he was made a cardinal, in the scarlet of that office. He was then eighty. He was canonized in 2019.",
    alt: "Cardinal Newman, an elderly man with white hair, in scarlet cardinal's robes, sits in a chair with his hands folded.",
    width: 804,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "saint-louis-zelie",
    title: "Zélie and Louis Martin",
    artist: "Unidentified photographers",
    date: "about 1875",
    collection:
      "Two photographs, shown side by side; the original prints' location is not recorded",
    source:
      "https://commons.wikimedia.org/wiki/File:Collagelouiszeliemartin.jpg",
    licence: "Public domain",
    credit:
      "Unidentified photographers, Zélie and Louis Martin, about 1875. Two photographs, shown side by side; the original prints' location is not recorded. Public domain, via Wikimedia Commons.",
    kind: "photograph",
    context:
      "Photographs of Zélie and Louis Martin, the parents of St Thérèse of Lisieux, in the years when they ran a lace business and a watchmaker's shop in Alençon. They were canonized together in 2015.",
    alt: "Two old sepia photographs side by side: a woman in a dark dress seated at a table, and a bearded man in a dark coat seated with a cane.",
    width: 880,
    height: 673,
    focus: "50% 30%",
  },
  {
    id: "saint-bernadette",
    title: "Bernadette Soubirous",
    artist: "Abbé Paul Bernadou",
    date: "about 1861–62",
    collection: "Photograph; the original print's location is not recorded",
    source: "https://commons.wikimedia.org/wiki/File:Bernadette_Soubirous.jpg",
    licence: "Public domain",
    credit:
      "Abbé Paul Bernadou, Bernadette Soubirous, about 1861–62. Photograph; the original print's location is not recorded. Public domain, via Wikimedia Commons.",
    kind: "photograph",
    context:
      "A photograph of Bernadette at about seventeen, a few years after the apparitions at Lourdes in 1858, taken by a local priest. She wears the shawl and headscarf of the Pyrenees.",
    alt: "A black-and-white photograph of a young woman in a white headscarf and patterned shawl, seated, with her hands folded.",
    width: 806,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "saint-therese",
    title: "Thérèse Martin before entering Carmel",
    artist: "Unknown photographer",
    date: "about 1886–88",
    collection: "A print displayed at the Basilica of St Thérèse, Lisieux",
    source: "https://commons.wikimedia.org/wiki/File:Theresia_van_Lisieux.jpg",
    licence: "Public domain",
    credit:
      "Unknown photographer, Thérèse Martin before entering Carmel, about 1886–88. A print displayed at the Basilica of St Thérèse, Lisieux. Public domain, via Wikimedia Commons.",
    kind: "photograph",
    context:
      "A studio photograph of Thérèse Martin as a girl, before she entered the Carmel of Lisieux at fifteen in 1888. Photographs taken of her inside the Carmel are better known; this one shows the young woman from an ordinary family.",
    alt: "A black-and-white portrait of a girl with her hair pinned up, wearing a dark dress, looking calmly at the camera.",
    width: 879,
    height: 1040,
    focus: "50% 25%",
  },
  {
    id: "subj-trinity",
    title: "The Trinity (The Hospitality of Abraham)",
    artist: "Andrei Rublev",
    date: "about 1425–27",
    collection: "State Tretyakov Gallery, Moscow",
    source:
      "https://commons.wikimedia.org/wiki/File:Andrey_Rublev_-_%D0%A1%D0%B2._%D0%A2%D1%80%D0%BE%D0%B8%D1%86%D0%B0_-_Google_Art_Project.jpg",
    licence: "Public domain",
    credit:
      "Andrei Rublev, The Trinity (The Hospitality of Abraham), about 1425–27. State Tretyakov Gallery, Moscow. Public domain, via Wikimedia Commons.",
    kind: "icon",
    context:
      "The three angels who visited Abraham at Mamre sit around a table with a chalice, an image the Church has long read as a figure of the Holy Trinity. Rublev, a monk, painted it for the monastery of the Holy Trinity near Moscow. It is one of the most loved icons of the Christian East.",
    alt: "An icon: three angels with golden wings and blue and green robes sit around a white table with a chalice, inclining their heads toward one another.",
    width: 840,
    height: 1040,
    focus: "50% 45%",
  },
  {
    id: "subj-scripture",
    title: "Saint Jerome Writing",
    artist: "Caravaggio",
    date: "1605–06",
    collection: "Galleria Borghese, Rome",
    source:
      "https://commons.wikimedia.org/wiki/File:Saint_Jerome_Writing-Caravaggio_(1605-6).jpg",
    licence: "Public domain",
    credit:
      "Caravaggio, Saint Jerome Writing, 1605–06. Galleria Borghese, Rome. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Jerome, the great translator of the Bible into Latin, reaches across the table to dip his pen as he reads, a skull beside him as a reminder of death. Caravaggio painted it for Cardinal Scipione Borghese.",
    alt: "An old, balding man in a red cloak reads a large book and reaches for an inkwell, with a skull resting on books at the other end of the table.",
    width: 880,
    height: 627,
    focus: "60% 50%",
  },
  {
    id: "subj-church",
    title: "The Delivery of the Keys",
    artist: "Pietro Perugino",
    date: "1481–82",
    collection: "Sistine Chapel, Vatican City",
    source:
      "https://commons.wikimedia.org/wiki/File:Entrega_de_las_llaves_a_San_Pedro_(Perugino).jpg",
    licence: "Public domain",
    credit:
      "Pietro Perugino, The Delivery of the Keys, 1481–82. Sistine Chapel, Vatican City. Public domain, via Wikimedia Commons.",
    kind: "fresco",
    context:
      "Christ gives the keys of the kingdom of heaven to Peter, kneeling before him among the apostles, in a vast piazza with a domed temple beyond. Perugino painted it on the wall of the Sistine Chapel, where popes are elected.",
    alt: "A fresco: Christ hands two keys to the kneeling Peter, surrounded by apostles, in a great paved square with a domed building and triumphal arches behind.",
    width: 880,
    height: 531,
    focus: "50% 70%",
  },
  {
    id: "subj-salvation",
    title: "The Return of the Prodigal Son",
    artist: "Rembrandt",
    date: "about 1668",
    collection: "State Hermitage Museum, Saint Petersburg",
    source:
      "https://commons.wikimedia.org/wiki/File:Rembrandt_Harmensz._van_Rijn_-_The_Return_of_the_Prodigal_Son.jpg",
    licence: "Public domain",
    credit:
      "Rembrandt, The Return of the Prodigal Son, about 1668. State Hermitage Museum, Saint Petersburg. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "The son kneels in rags with his head against his father's breast, and the father lays both hands on his back: the parable of God's mercy to the sinner who returns. Rembrandt painted it near the end of his life.",
    alt: "A young man in torn clothes kneels and leans into the embrace of an old man in a red cloak, who rests both hands on his back; others watch in shadow.",
    width: 811,
    height: 1040,
    focus: "35% 40%",
  },
  {
    id: "subj-sacraments",
    title: "The Seven Sacraments Altarpiece",
    artist: "Rogier van der Weyden",
    date: "about 1440–45",
    collection: "Royal Museum of Fine Arts (KMSKA), Antwerp",
    source:
      "https://commons.wikimedia.org/wiki/File:Rogier_van_der_Weyden_-_De_Zeven_Sacramenten_-_393-395_-_Royal_Museum_of_Fine_Arts_Antwerp.jpg",
    licence: "Public domain",
    credit:
      "Rogier van der Weyden, The Seven Sacraments Altarpiece, about 1440–45. Royal Museum of Fine Arts (KMSKA), Antwerp. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Inside a Gothic church, the crucified Christ stands at the centre while the Mass is offered behind him, and the other six sacraments are celebrated in the side aisles, each marked by an angel. Rogier van der Weyden shows how the sacraments flow from the cross.",
    alt: "A three-panel altarpiece showing the inside of a tall church: the Crucifixion in the nave, with baptism, confirmation, confession, marriage and other rites in the side aisles.",
    width: 880,
    height: 760,
    focus: "50% 55%",
  },
  {
    id: "subj-last-things",
    title: "The Last Judgment (detail: the blessed)",
    artist: "Fra Angelico",
    date: "about 1431",
    collection: "Museo di San Marco, Florence",
    source: "https://commons.wikimedia.org/wiki/File:Fra_Angelico_009.jpg",
    licence: "Public domain",
    credit:
      "Fra Angelico, The Last Judgment (detail: the blessed), about 1431. Museo di San Marco, Florence. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "A detail of Fra Angelico's Last Judgment: below the saints in glory, the blessed join hands with angels and dance through a flowering garden toward the gate of heaven, lit with gold. The full panel shows Christ the judge at the centre and the rising of the dead; only the side of the blessed is shown here.",
    alt: "Saints and angels in bright robes join hands and dance in a circle in a garden of trees and flowers, while others walk toward a golden gate; rows of saints sit above.",
    width: 830,
    height: 561,
    focus: "50% 50%",
  },
  {
    id: "subj-reason",
    title: "The Triumph of Saint Thomas Aquinas",
    artist: "Benozzo Gozzoli",
    date: "about 1470–75",
    collection: "Musée du Louvre, Paris",
    source: "https://commons.wikimedia.org/wiki/File:Benozzo_Gozzoli_004.jpg",
    licence: "Public domain",
    credit:
      "Benozzo Gozzoli, The Triumph of Saint Thomas Aquinas, about 1470–75. Musée du Louvre, Paris. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Thomas sits enthroned between Aristotle and Plato, with the philosopher Averroes at his feet, and Christ above. Gozzoli shows the conviction that reason and faith work together toward the one Truth.",
    alt: "Thomas Aquinas sits enthroned with an open book, flanked by two philosophers, a turbaned man lying at his feet and Christ in glory above; a crowd of clergy gathers below.",
    width: 427,
    height: 1040,
    focus: "50% 30%",
  },
  {
    id: "subj-moral",
    title: "Moses Presenting the Tablets of the Law",
    artist: "Philippe de Champaigne",
    date: "about 1648",
    collection: "Milwaukee Art Museum",
    source:
      "https://commons.wikimedia.org/wiki/File:Philippe_de_Champaigne_-_Moses_Presenting_the_Tablets_of_the_Law_-_c._1648.jpg",
    licence: "Public domain",
    credit:
      "Philippe de Champaigne, Moses Presenting the Tablets of the Law, about 1648. Milwaukee Art Museum. Public domain, via Wikimedia Commons.",
    kind: "painting",
    context:
      "Moses holds the tablets of the Ten Commandments toward the viewer, the words of the Law plainly written. Champaigne painted several versions of this calm, direct image of God's law given to his people.",
    alt: "Moses, with a long grey beard and rays of light at his brow, holds up two stone tablets covered with writing.",
    width: 802,
    height: 1040,
    focus: "55% 35%",
  },
];
