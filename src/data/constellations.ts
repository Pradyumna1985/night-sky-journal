export type SeasonId = "winter" | "spring" | "summer" | "autumn";

export interface StarPoint {
  /** Stable key used by the constellation line list. */
  id: string;
  name: string;
  /** Position in the map's 0–100 coordinate space. */
  x: number;
  y: number;
  /** Relative map brightness from 0.2 (faint) to 1 (bright). */
  brightness: number;
}

export interface StarLine {
  from: string;
  to: string;
}

export interface HemisphereDirections {
  north: readonly string[];
  south: readonly string[];
}

export interface Constellation {
  id: string;
  name: string;
  season: SeasonId;
  /** A related name, asterism, or tradition; the notes explain its scope. */
  alternateName: string;
  stars: readonly StarPoint[];
  lines: readonly StarLine[];
  story: string;
  deepDive: string;
  brightestStar: string;
  /** Approximate distance to the named brightest star, in light-years. */
  distanceLightYears: number;
  bestMonths: string;
  findItSteps: HemisphereDirections;
  funFact: string;
}

export const constellations = [
  {
    id: "orion",
    name: "Orion",
    season: "winter",
    alternateName: "Mrigashira, a nearby Indian nakshatra linked with a deer",
    stars: [
      { id: "betelgeuse", name: "Betelgeuse", x: 27, y: 22, brightness: 0.9 },
      { id: "bellatrix", name: "Bellatrix", x: 73, y: 24, brightness: 0.72 },
      { id: "alnitak", name: "Alnitak", x: 43, y: 46, brightness: 0.66 },
      { id: "alnilam", name: "Alnilam", x: 51, y: 43, brightness: 0.73 },
      { id: "mintaka", name: "Mintaka", x: 59, y: 46, brightness: 0.64 },
      { id: "saiph", name: "Saiph", x: 32, y: 76, brightness: 0.63 },
      { id: "rigel", name: "Rigel", x: 70, y: 75, brightness: 1 },
    ],
    lines: [
      { from: "betelgeuse", to: "bellatrix" },
      { from: "betelgeuse", to: "alnitak" },
      { from: "bellatrix", to: "mintaka" },
      { from: "alnitak", to: "alnilam" },
      { from: "alnilam", to: "mintaka" },
      { from: "alnitak", to: "saiph" },
      { from: "mintaka", to: "rigel" },
      { from: "saiph", to: "rigel" },
    ],
    story:
      "On a clear winter night, three bright stars make a neat row across Orion’s belt. In one Greek story, Orion was a great hunter who walked beneath the stars with his faithful dogs. He loved the wild places and was proud of his skill, so the gods placed his image in the sky as a reminder that courage is best when it is kind. Far away, Indian sky-watchers noticed a little group of stars in this part of the heavens and called it Mrigashira, the deer’s head. Different skies can hold different stories, and Orion invites us to look for both.",
    deepDive:
      "Orion is one of the easiest winter patterns to recognize. Its three belt stars—Alnitak, Alnilam, and Mintaka—sit between the bright stars Betelgeuse and Rigel. Rigel is the constellation’s brightest star, a blue-white supergiant about 860 light-years away; Betelgeuse is a red supergiant whose brightness changes over time. The Orion Nebula, below the belt, is a nearby stellar nursery visible as a faint blur from dark locations. In Indian astronomy, Mrigashira is a lunar mansion (nakshatra) in this region, not another name for the whole Western constellation.",
    brightestStar: "Rigel",
    distanceLightYears: 860,
    bestMonths: "December–February (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "On a winter evening, look toward the southern half of the sky.",
        "Find three similar bright stars in a short, straight row: Orion’s Belt.",
        "Look above the belt for reddish Betelgeuse and below it for blue-white Rigel.",
      ],
      south: [
        "On a summer evening, look toward the northern half of the sky.",
        "Find three similar bright stars in a short, straight row: Orion’s Belt.",
        "Look above the belt for reddish Betelgeuse and below it for blue-white Rigel.",
      ],
    },
    funFact:
      "The Orion Nebula is a stellar nursery: a cloud of gas and dust where new stars are forming.",
  },
  {
    id: "taurus",
    name: "Taurus",
    season: "winter",
    alternateName: "Krittika, the Pleiades star group in Indian astronomy",
    stars: [
      { id: "elnath", name: "Elnath", x: 22, y: 22, brightness: 0.72 },
      { id: "zeta", name: "Zeta Tauri", x: 38, y: 35, brightness: 0.45 },
      { id: "aldebaran", name: "Aldebaran", x: 57, y: 53, brightness: 1 },
      { id: "epsilon", name: "Epsilon Tauri", x: 74, y: 36, brightness: 0.38 },
      { id: "theta", name: "Theta Tauri", x: 78, y: 53, brightness: 0.42 },
      { id: "pleione", name: "Pleione", x: 32, y: 73, brightness: 0.4 },
      { id: "maia", name: "Maia", x: 40, y: 69, brightness: 0.48 },
      { id: "electra", name: "Electra", x: 47, y: 77, brightness: 0.38 },
    ],
    lines: [
      { from: "elnath", to: "zeta" },
      { from: "zeta", to: "aldebaran" },
      { from: "aldebaran", to: "epsilon" },
      { from: "aldebaran", to: "theta" },
      { from: "pleione", to: "maia" },
      { from: "maia", to: "electra" },
    ],
    story:
      "Taurus is the bull whose face is marked by the little V of stars around Aldebaran. In a Greek tale, Zeus became a gentle white bull to carry Europa safely across the sea. Nearby, the Pleiades glitter like a tiny handful of diamonds. Greek storytellers imagined seven sisters there, while Indian sky-watchers named this star cluster Krittika, a group of bright mothers. The Pleiades and the bull belong to different star patterns, even though they appear close together. Find the V first, then look a little farther away for the close-knit sparkle of the sisters.",
    deepDive:
      "Taurus is a large zodiac constellation. Its orange giant Aldebaran marks the bull’s eye and is the brightest star in the constellation, about 65 light-years away. The V-shaped Hyades cluster surrounds it in the sky, though Aldebaran is a foreground star and not a member of that cluster. The Pleiades (M45) are a separate, young open cluster nearby; several blue stars are visible to the unaided eye. In Indian astronomy, Krittika names the Pleiades lunar mansion, not the whole constellation of Taurus.",
    brightestStar: "Aldebaran",
    distanceLightYears: 65,
    bestMonths: "November–January (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "Find Orion’s three belt stars on a winter evening.",
        "Follow the belt upward to a bright orange star, Aldebaran.",
        "Look nearby for a small V of stars, then search for the Pleiades’ tiny cluster.",
      ],
      south: [
        "Find Orion’s three belt stars on a summer evening in the northern sky.",
        "Follow the belt upward to a bright orange star, Aldebaran.",
        "Look nearby for a small V of stars, then search for the Pleiades’ tiny cluster.",
      ],
    },
    funFact:
      "The Pleiades are a separate star cluster; Aldebaran only appears to sit among the V-shaped Hyades.",
  },
  {
    id: "canis-major",
    name: "Canis Major",
    season: "winter",
    alternateName: "Sopdet, the ancient Egyptian name associated with Sirius",
    stars: [
      { id: "wezen", name: "Wezen", x: 45, y: 24, brightness: 0.5 },
      { id: "adhara", name: "Adhara", x: 26, y: 42, brightness: 0.73 },
      { id: "sirius", name: "Sirius", x: 56, y: 52, brightness: 1 },
      { id: "mirzam", name: "Mirzam", x: 78, y: 43, brightness: 0.56 },
      { id: "aludra", name: "Aludra", x: 36, y: 72, brightness: 0.45 },
      { id: "muliphein", name: "Muliphein", x: 65, y: 75, brightness: 0.35 },
    ],
    lines: [
      { from: "wezen", to: "adhara" },
      { from: "adhara", to: "sirius" },
      { from: "sirius", to: "mirzam" },
      { from: "sirius", to: "aludra" },
      { from: "aludra", to: "muliphein" },
    ],
    story:
      "Canis Major is the bigger of the two dogs that follow Orion in many Greek star stories. Its brightest point, Sirius, shines so strongly that people around the world gave it special names. In ancient Egypt, the star was called Sopdet. Its first appearance before sunrise each year helped mark the turning of the seasons and was watched closely beside the Nile. The dog does not need a complicated outline: find Sirius, the dazzling point of light, and let the fainter stars around it become the animal’s body and legs. It is a friendly guide on clear winter nights.",
    deepDive:
      "Canis Major is easy to find because it contains Sirius, the brightest star in Earth’s night sky. Sirius is a binary system: Sirius A and its faint white-dwarf companion orbit one another. The brighter star is about 8.6 light-years away. Ancient Egyptian records connected the seasonal dawn rising of Sirius—called Sopdet—with the calendar and the Nile’s annual flood. Its visibility date changes slightly by location and era, so the star is best treated as a seasonal marker rather than a precise clock.",
    brightestStar: "Sirius",
    distanceLightYears: 8.6,
    bestMonths: "December–March (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "Find Orion’s Belt during a winter evening.",
        "Follow the belt down and left toward the brightest star in the night sky.",
        "That dazzling white point is Sirius; the nearby fainter stars outline the Big Dog.",
      ],
      south: [
        "Find Orion’s Belt during a summer evening in the northern sky.",
        "Follow the belt down and left toward the brightest star in the night sky.",
        "That dazzling white point is Sirius; the nearby fainter stars outline the Big Dog.",
      ],
    },
    funFact:
      "Sirius looks unusually bright partly because it is relatively close to us, just 8.6 light-years away.",
  },
  {
    id: "ursa-major",
    name: "Ursa Major",
    season: "spring",
    alternateName: "Saptarishi, the Seven Sages of Indian tradition",
    stars: [
      { id: "dubhe", name: "Dubhe", x: 20, y: 31, brightness: 0.82 },
      { id: "merak", name: "Merak", x: 37, y: 43, brightness: 0.68 },
      { id: "phecda", name: "Phecda", x: 57, y: 41, brightness: 0.65 },
      { id: "megrez", name: "Megrez", x: 61, y: 24, brightness: 0.43 },
      { id: "alioth", name: "Alioth", x: 78, y: 22, brightness: 1 },
      { id: "mizar", name: "Mizar", x: 83, y: 47, brightness: 0.78 },
      { id: "alkaid", name: "Alkaid", x: 91, y: 70, brightness: 0.75 },
    ],
    lines: [
      { from: "dubhe", to: "merak" },
      { from: "merak", to: "phecda" },
      { from: "phecda", to: "megrez" },
      { from: "megrez", to: "dubhe" },
      { from: "megrez", to: "alioth" },
      { from: "alioth", to: "mizar" },
      { from: "mizar", to: "alkaid" },
    ],
    story:
      "Seven bright stars make the familiar Big Dipper, part of the much larger Great Bear. In a Greek story, Callisto was changed into a bear and lifted into the sky so she would be safe among the stars. Other cultures saw a cart, a plough, or a group of wise elders. In Indian tradition, the seven stars are the Saptarishi, or Seven Sages, remembered as teachers who keep wisdom alive. These stars circle the northern sky through the year. On spring evenings they stand high, as if the great bear is stretching its long tail above the world.",
    deepDive:
      "Ursa Major is a large northern constellation; the Big Dipper is only one of its asterisms. The seven Dipper stars are Dubhe, Merak, Phecda, Megrez, Alioth, Mizar, and Alkaid. Alioth is the brightest, about 83 light-years away. Dubhe and Merak are called pointer stars because a line through them leads toward Polaris. In Indian astronomy, the seven prominent stars are associated with the Saptarishi, the Seven Sages. The constellation stays above the horizon all year for many northern observers, but is not visible from most far-southern locations.",
    brightestStar: "Alioth",
    distanceLightYears: 83,
    bestMonths: "April–June (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "Look high in the northern sky on a spring evening.",
        "Find a bowl made from four stars with a curved handle of three stars.",
        "The whole seven-star shape is the Big Dipper, part of the Great Bear.",
      ],
      south: [
        "Ursa Major is below the horizon from most Southern Hemisphere locations.",
        "In northern tropical locations, look low toward the northern sky in autumn.",
        "If you are farther south, use the Southern Cross to find the southern sky pole instead.",
      ],
    },
    funFact:
      "Mizar, the middle star in the Dipper’s handle, has a nearby companion that keen eyes can sometimes separate.",
  },
  {
    id: "leo",
    name: "Leo",
    season: "spring",
    alternateName: "Simha, the Lion in Indian zodiac traditions",
    stars: [
      { id: "regulus", name: "Regulus", x: 29, y: 56, brightness: 1 },
      { id: "eta", name: "Eta Leonis", x: 20, y: 42, brightness: 0.35 },
      { id: "algieba", name: "Algieba", x: 37, y: 30, brightness: 0.72 },
      { id: "adhafera", name: "Adhafera", x: 52, y: 22, brightness: 0.45 },
      { id: "rasalas", name: "Rasalas", x: 61, y: 34, brightness: 0.43 },
      { id: "zosma", name: "Zosma", x: 73, y: 51, brightness: 0.57 },
      { id: "denebola", name: "Denebola", x: 87, y: 64, brightness: 0.75 },
    ],
    lines: [
      { from: "regulus", to: "eta" },
      { from: "eta", to: "algieba" },
      { from: "algieba", to: "adhafera" },
      { from: "adhafera", to: "rasalas" },
      { from: "rasalas", to: "zosma" },
      { from: "zosma", to: "denebola" },
    ],
    story:
      "Leo is a lion stepping quietly through the spring sky. Greek storytellers linked him to the Nemean Lion, whose golden coat could not be pierced by ordinary weapons. Heracles, known in Rome as Hercules, had to meet the lion with courage and cleverness rather than a sword. The curved row of stars above Leo’s head is often called the Sickle, like a backward question mark. Regulus glows at the bottom of that curve as the lion’s heart. Indian zodiac traditions call this part of the sky Simha, the lion, so two old traditions meet in a shape many people can recognize.",
    deepDive:
      "Leo is a zodiac constellation with a distinctive backward question-mark asterism, the Sickle. Regulus, the brightest star, marks the lion’s heart and lies about 79 light-years away. Denebola marks the tail. The Sun passes through Leo each year, so the constellation is best viewed in the evening during northern spring, when it stands opposite the Sun in the sky. In Indian zodiac traditions, Simha corresponds to Leo; traditional lunar mansions divide the sky differently from the modern Western constellation boundaries.",
    brightestStar: "Regulus",
    distanceLightYears: 79,
    bestMonths: "April–May (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "Look toward the southern sky on a spring evening.",
        "Find the curved Sickle shape, like a backward question mark.",
        "The bright star at the lower end of the curve is Regulus, the lion’s heart.",
      ],
      south: [
        "Look toward the northern sky on an autumn evening.",
        "Find the curved Sickle shape, like a backward question mark.",
        "The bright star at the lower end of the curve is Regulus, the lion’s heart.",
      ],
    },
    funFact:
      "Regulus spins so fast that one turn takes only about 16 hours; the Sun takes roughly 27 days.",
  },
  {
    id: "virgo",
    name: "Virgo",
    season: "spring",
    alternateName: "Kanya, the Maiden in Indian zodiac traditions",
    stars: [
      { id: "spica", name: "Spica", x: 49, y: 74, brightness: 1 },
      { id: "vindemiatrix", name: "Vindemiatrix", x: 68, y: 27, brightness: 0.62 },
      { id: "heze", name: "Heze", x: 57, y: 49, brightness: 0.44 },
      { id: "zavijava", name: "Zavijava", x: 38, y: 39, brightness: 0.38 },
      { id: "porrima", name: "Porrima", x: 44, y: 53, brightness: 0.54 },
      { id: "auva", name: "Auva", x: 28, y: 33, brightness: 0.36 },
    ],
    lines: [
      { from: "auva", to: "zavijava" },
      { from: "zavijava", to: "porrima" },
      { from: "porrima", to: "heze" },
      { from: "heze", to: "spica" },
      { from: "heze", to: "vindemiatrix" },
    ],
    story:
      "Virgo is often pictured as a maiden holding a sheaf of wheat. In Greek stories, she is sometimes connected with Demeter, who cared for growing crops, and sometimes with her daughter Persephone, whose yearly return brings spring. The bright star Spica means “ear of grain” and rests in the figure’s hand. Far from being a single agreed-upon character, Virgo has represented harvest, care, and renewal in different tellings. Look for Spica as a cool white point of light, then trace the fainter stars upward to imagine a figure reaching across the season’s changing sky.",
    deepDive:
      "Virgo is the second-largest of the 88 modern constellations and lies along the ecliptic, the Sun’s apparent yearly path. Spica, its brightest star, is a close pair of hot blue stars about 250 light-years away. The name comes from the Latin word for a head of grain, traditionally shown in the maiden’s hand. The Sun is in Virgo around September, so the constellation is prominent in evening skies during northern spring. In Indian zodiac traditions, Kanya is the corresponding sign, though zodiac signs and constellation boundaries are not identical systems.",
    brightestStar: "Spica",
    distanceLightYears: 250,
    bestMonths: "April–June (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "On a spring evening, follow the Big Dipper’s curved handle away from its bowl.",
        "Continue the arc to bright orange Arcturus, then curve onward to Spica.",
        "Spica is the brightest point in the broad, faint outline of Virgo.",
      ],
      south: [
        "On an autumn evening, look toward the northern sky for bright orange Arcturus.",
        "Continue the curve from Arcturus to the bright white star Spica.",
        "Spica is the brightest point in the broad, faint outline of Virgo.",
      ],
    },
    funFact:
      "Spica is a spectroscopic binary: its two stars are so close that a telescope cannot separate them as individual points.",
  },
  {
    id: "scorpius",
    name: "Scorpius",
    season: "summer",
    alternateName: "Te Matau a Māui, the Māori fishhook pattern in this region",
    stars: [
      { id: "dschubba", name: "Dschubba", x: 32, y: 25, brightness: 0.53 },
      { id: "acrab", name: "Acrab", x: 24, y: 34, brightness: 0.4 },
      { id: "antares", name: "Antares", x: 43, y: 46, brightness: 1 },
      { id: "epsilon", name: "Epsilon Scorpii", x: 50, y: 57, brightness: 0.48 },
      { id: "shaula", name: "Shaula", x: 62, y: 76, brightness: 0.78 },
      { id: "lesath", name: "Lesath", x: 70, y: 70, brightness: 0.61 },
      { id: "sargas", name: "Sargas", x: 79, y: 52, brightness: 0.72 },
      { id: "wei", name: "Wei", x: 88, y: 39, brightness: 0.4 },
    ],
    lines: [
      { from: "acrab", to: "dschubba" },
      { from: "dschubba", to: "antares" },
      { from: "antares", to: "epsilon" },
      { from: "epsilon", to: "sargas" },
      { from: "sargas", to: "wei" },
      { from: "sargas", to: "shaula" },
      { from: "shaula", to: "lesath" },
    ],
    story:
      "Scorpius curves across the sky with a long tail and a bright red heart. In a Greek story, the giant hunter Orion boasted that no creature could defeat him. A scorpion rose from the earth and proved him wrong. The two were placed on opposite sides of the sky, so they never appear together above the horizon in the same season. In Aotearoa New Zealand, Māori sky traditions see a fishhook in the sweep of these stars, connected with Māui and the great catch. The pattern can be a scorpion or a hook, depending on the story you carry with you.",
    deepDive:
      "Scorpius is a southern zodiac constellation whose curved body and tail are easiest to see on northern summer evenings, low in the southern sky. Antares is a red supergiant about 550 light-years away; its name means “rival of Mars” because it can appear similarly red. Shaula and Lesath mark the sting. In Māori tradition, the prominent curved pattern is often associated with Te Matau a Māui, Māui’s fishhook. Antares is a variable star, so its apparent brightness changes slightly over time.",
    brightestStar: "Antares",
    distanceLightYears: 550,
    bestMonths: "July–August (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "On a summer evening, look low toward the southern horizon.",
        "Find a bright reddish star, Antares, then trace the long curve beside it.",
        "Follow the curve down to the close pair that marks the scorpion’s stinger.",
      ],
      south: [
        "On a winter evening, look high in the northern sky.",
        "Find a bright reddish star, Antares, then trace the long curve beside it.",
        "Follow the curve down to the close pair that marks the scorpion’s stinger.",
      ],
    },
    funFact:
      "Antares is so large that, if it replaced our Sun, its surface would extend beyond the orbit of Mars.",
  },
  {
    id: "cygnus",
    name: "Cygnus",
    season: "summer",
    alternateName: "The Northern Cross, a familiar cross-shaped asterism",
    stars: [
      { id: "deneb", name: "Deneb", x: 50, y: 16, brightness: 1 },
      { id: "sadr", name: "Sadr", x: 51, y: 48, brightness: 0.63 },
      { id: "albireo", name: "Albireo", x: 52, y: 83, brightness: 0.58 },
      { id: "gienah", name: "Gienah", x: 22, y: 50, brightness: 0.49 },
      { id: "delta", name: "Delta Cygni", x: 78, y: 46, brightness: 0.45 },
      { id: "epsilon", name: "Epsilon Cygni", x: 35, y: 67, brightness: 0.42 },
    ],
    lines: [
      { from: "deneb", to: "sadr" },
      { from: "sadr", to: "albireo" },
      { from: "gienah", to: "sadr" },
      { from: "sadr", to: "delta" },
      { from: "gienah", to: "epsilon" },
    ],
    story:
      "Cygnus is a swan gliding along the bright river of the Milky Way. Its longest line of stars suggests a neck and body, while the crosspiece becomes wide wings. Greek storytellers told several swan tales; in one, the musician Orpheus was honored among the stars after his songs brought comfort even to the wild. Another sky-watcher may simply see a shining cross and call it the Northern Cross. Deneb, the swan’s tail, is one corner of the Summer Triangle. Follow the bird’s long shape through the dark and you may notice that the Milky Way seems to flow around it like water.",
    deepDive:
      "Cygnus lies across the Milky Way and is easy to recognize from its cross-shaped asterism, the Northern Cross. Deneb marks the tail and is the brightest star; estimates place it roughly 2,600 light-years away, though its exact distance is uncertain. Together with Vega in Lyra and Altair in Aquila, Deneb forms the Summer Triangle. The colorful double star Albireo marks the swan’s head and is a favorite binocular target. Greek stories offer more than one swan identity, so no single myth explains every version of Cygnus.",
    brightestStar: "Deneb",
    distanceLightYears: 2600,
    bestMonths: "July–September (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "On a summer evening, find the three bright stars of the Summer Triangle.",
        "Deneb is the highest of the three when the triangle is high in the evening sky.",
        "Trace a long line from Deneb through Sadr to Albireo to make the swan’s body.",
      ],
      south: [
        "On a winter evening, look low toward the northern sky for the Summer Triangle.",
        "Deneb is the highest of its three bright stars when the triangle is visible.",
        "Trace a long line through Sadr toward Albireo to make the swan’s body.",
      ],
    },
    funFact:
      "Deneb is so luminous that it remains visible across a great distance, even though it is much farther away than Vega.",
  },
  {
    id: "lyra",
    name: "Lyra",
    season: "summer",
    alternateName: "The Harp, the musical instrument in Greek star maps",
    stars: [
      { id: "vega", name: "Vega", x: 49, y: 23, brightness: 1 },
      { id: "epsilon1", name: "Epsilon Lyrae 1", x: 38, y: 43, brightness: 0.35 },
      { id: "epsilon2", name: "Epsilon Lyrae 2", x: 43, y: 47, brightness: 0.32 },
      { id: "zeta", name: "Zeta Lyrae", x: 60, y: 44, brightness: 0.43 },
      { id: "delta1", name: "Delta Lyrae 1", x: 32, y: 68, brightness: 0.42 },
      { id: "sulafat", name: "Sulafat", x: 62, y: 70, brightness: 0.53 },
    ],
    lines: [
      { from: "vega", to: "epsilon1" },
      { from: "vega", to: "zeta" },
      { from: "epsilon1", to: "epsilon2" },
      { from: "epsilon1", to: "delta1" },
      { from: "zeta", to: "sulafat" },
      { from: "delta1", to: "sulafat" },
    ],
    story:
      "Lyra is a small constellation with one star that shines like a tiny lantern: Vega. Greek storytellers placed a lyre, a kind of harp, in the sky to remember Orpheus, whose music could calm animals and move stones. When he played, the night seemed to listen. Vega marks the top of the little instrument, with quieter stars making its frame. Though Lyra is not large, it is easy to find because Vega is brilliant. In summer, look for it beside two other bright stars that form the broad Summer Triangle, then imagine music drifting gently across the stars.",
    deepDive:
      "Lyra is a compact northern constellation dominated by Vega, its brightest star, about 25 light-years away. Vega is one of the closest bright stars to Earth and was among the first stars, after the Sun, to be photographed. Epsilon Lyrae, near Vega, is a famous multiple-star system; binoculars show two stars, while a telescope can reveal more. Vega is one corner of the Summer Triangle with Deneb and Altair. In Greek tradition, Lyra represents the lyre associated with the musician Orpheus.",
    brightestStar: "Vega",
    distanceLightYears: 25,
    bestMonths: "June–August (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "On a summer evening, look overhead for the three bright stars of the Summer Triangle.",
        "The brightest of the three is Vega, high in the sky.",
        "Look just beside Vega for the small, tilted shape of Lyra.",
      ],
      south: [
        "On a winter evening, look toward the northern sky for the Summer Triangle.",
        "The brightest of its three stars is Vega.",
        "Look just beside Vega for the small, tilted shape of Lyra.",
      ],
    },
    funFact:
      "Epsilon Lyrae looks like one star to the unaided eye, but a small telescope reveals a pair of close pairs.",
  },
  {
    id: "aquila",
    name: "Aquila",
    season: "summer",
    alternateName: "The Eagle, the classical figure beside the Summer Triangle",
    stars: [
      { id: "altair", name: "Altair", x: 50, y: 48, brightness: 1 },
      { id: "tarazed", name: "Tarazed", x: 33, y: 28, brightness: 0.62 },
      { id: "alshain", name: "Alshain", x: 64, y: 67, brightness: 0.45 },
      { id: "delta", name: "Delta Aquilae", x: 24, y: 54, brightness: 0.39 },
      { id: "lambda", name: "Lambda Aquilae", x: 78, y: 40, brightness: 0.38 },
      { id: "theta", name: "Theta Aquilae", x: 82, y: 59, brightness: 0.34 },
    ],
    lines: [
      { from: "tarazed", to: "altair" },
      { from: "altair", to: "alshain" },
      { from: "delta", to: "altair" },
      { from: "altair", to: "lambda" },
      { from: "lambda", to: "theta" },
    ],
    story:
      "Aquila is an eagle soaring beside Cygnus and Lyra. In Greek mythology, the eagle served Zeus and carried the young cupbearer Ganymede up to Olympus. The constellation’s bright star Altair marks the bird’s body, with two fainter stars close on either side like outstretched wings. Altair belongs to the Summer Triangle, a large pattern easy to spot on warm northern nights. The eagle is not drawn with many stars, but its simple shape is enough to spark a story. Look for the bright center and let the wings stretch into the surrounding darkness.",
    deepDive:
      "Aquila is an equatorial constellation whose brightest star, Altair, is about 17 light-years away. Altair rotates very rapidly—completing a turn in roughly nine hours—which makes it wider at the equator than at the poles. With Vega and Deneb, Altair forms the Summer Triangle, a useful guide across the northern summer sky. In Greek and Roman traditions, Aquila is the eagle associated with Zeus/Jupiter. Its brightest three stars form a short line that can suggest the bird’s body and wings.",
    brightestStar: "Altair",
    distanceLightYears: 17,
    bestMonths: "July–September (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "Find the Summer Triangle on a summer evening.",
        "Altair is the bright star at the southern point of the triangle.",
        "Look for a short row of stars on either side of Altair to make the eagle’s wings.",
      ],
      south: [
        "Find the Summer Triangle low in the northern sky on a winter evening.",
        "Altair is the bright star at the southern point of the triangle’s shape.",
        "Look for a short row of stars on either side of Altair to make the eagle’s wings.",
      ],
    },
    funFact:
      "Altair spins so quickly that its equator bulges outward; it completes one rotation in about nine hours.",
  },
  {
    id: "cassiopeia",
    name: "Cassiopeia",
    season: "autumn",
    alternateName: "The W, a five-star asterism used by sky-watchers worldwide",
    stars: [
      { id: "caph", name: "Caph", x: 17, y: 48, brightness: 0.59 },
      { id: "schedar", name: "Schedar", x: 34, y: 28, brightness: 1 },
      { id: "gamma", name: "Gamma Cassiopeiae", x: 51, y: 53, brightness: 0.64 },
      { id: "ruchbah", name: "Ruchbah", x: 70, y: 32, brightness: 0.46 },
      { id: "segin", name: "Segin", x: 87, y: 56, brightness: 0.42 },
    ],
    lines: [
      { from: "caph", to: "schedar" },
      { from: "schedar", to: "gamma" },
      { from: "gamma", to: "ruchbah" },
      { from: "ruchbah", to: "segin" },
    ],
    story:
      "Cassiopeia is a queen in a Greek story and one of the easiest shapes to find: five stars make a zigzag W. The queen was proud of her beauty, and the story says her boasting angered the sea gods. Her family’s adventure led to the rescue of her daughter Andromeda, another nearby constellation. To remember Cassiopeia’s lesson, imagine the W as a throne that rocks through the sky: sometimes upright, sometimes upside down. The stars circle the north, so their shape changes as the night goes on. Find the zigzag, and you have found the queen.",
    deepDive:
      "Cassiopeia is a northern circumpolar constellation, recognized by five bright stars that form a W or M depending on its position in the sky. Schedar is its brightest star, an orange giant about 230 light-years away. The constellation lies opposite the Big Dipper across Polaris, so either pattern can help locate the north star. In Greek mythology, Cassiopeia is the queen whose boast about her daughter’s beauty angered Poseidon. The W is an asterism: a familiar shape made from stars inside the larger constellation.",
    brightestStar: "Schedar",
    distanceLightYears: 230,
    bestMonths: "September–November (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "Look high in the northern sky on an autumn evening.",
        "Find five bright stars that zigzag like a W or M.",
        "The W and the Big Dipper lie on opposite sides of Polaris, the North Star.",
      ],
      south: [
        "Look low toward the northern horizon on an autumn evening.",
        "Find five bright stars that zigzag like a W or M; visibility depends on how far south you are.",
        "From far-southern locations, Cassiopeia may stay below the horizon.",
      ],
    },
    funFact:
      "Cassiopeia circles Polaris, so it can look upright, sideways, or upside down at different times of night.",
  },
  {
    id: "andromeda",
    name: "Andromeda",
    season: "autumn",
    alternateName: "The Chained Maiden in Greek star-map tradition",
    stars: [
      { id: "alpheratz", name: "Alpheratz", x: 21, y: 29, brightness: 0.9 },
      { id: "delta", name: "Delta Andromedae", x: 39, y: 44, brightness: 0.4 },
      { id: "mirach", name: "Mirach", x: 57, y: 58, brightness: 0.82 },
      { id: "almach", name: "Almach", x: 77, y: 72, brightness: 0.72 },
      { id: "mu", name: "Mu Andromedae", x: 70, y: 50, brightness: 0.37 },
      { id: "nu", name: "Nu Andromedae", x: 83, y: 42, brightness: 0.34 },
    ],
    lines: [
      { from: "alpheratz", to: "delta" },
      { from: "delta", to: "mirach" },
      { from: "mirach", to: "almach" },
      { from: "mirach", to: "mu" },
      { from: "mu", to: "nu" },
    ],
    story:
      "Andromeda’s stars stretch away from the Great Square of Pegasus like a path across the night. In a Greek tale, Andromeda was chained to a rock beside the sea because of a quarrel among the gods. Perseus arrived in time to set her free, and the two stories were placed close together in the sky. Today, the constellation is a gentle guide to a much farther sight: the Andromeda Galaxy, a faint blur that can be seen without a telescope from a very dark place. The galaxy is not a star in the pattern, but a whole island of stars beyond our own.",
    deepDive:
      "Andromeda is a northern constellation extending from the Great Square of Pegasus. Alpheratz is its brightest star, about 97 light-years away; it is often treated as a corner of Pegasus’s Great Square, though formally it belongs to Andromeda. The Andromeda Galaxy (M31) lies about 2.5 million light-years away and is the most distant object commonly visible to the unaided eye under dark skies. In Greek mythology, Andromeda was rescued by Perseus. A clear, moonless sky makes the galaxy easiest to notice.",
    brightestStar: "Alpheratz",
    distanceLightYears: 97,
    bestMonths: "September–November (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "Find the Great Square of Pegasus high in the eastern sky during autumn.",
        "From its northeast corner, follow a chain of stars extending outward.",
        "Under a dark sky, look between the chain and Cassiopeia for a faint oval glow: M31.",
      ],
      south: [
        "On an autumn evening, look low in the northern sky for the Great Square of Pegasus.",
        "From its northeast corner, follow a chain of stars extending outward.",
        "M31 is hard to see near the horizon and needs a very dark, clear sky.",
      ],
    },
    funFact:
      "The light from the Andromeda Galaxy began its journey to Earth about 2.5 million years ago.",
  },
  {
    id: "pegasus",
    name: "Pegasus",
    season: "autumn",
    alternateName: "The Winged Horse, a familiar figure from Greek stories",
    stars: [
      { id: "markab", name: "Markab", x: 25, y: 70, brightness: 0.75 },
      { id: "scheat", name: "Scheat", x: 25, y: 25, brightness: 0.72 },
      { id: "algenib", name: "Algenib", x: 70, y: 72, brightness: 0.57 },
      { id: "enif", name: "Enif", x: 88, y: 39, brightness: 1 },
      { id: "homam", name: "Homam", x: 55, y: 19, brightness: 0.39 },
    ],
    lines: [
      { from: "markab", to: "scheat" },
      { from: "scheat", to: "homam" },
      { from: "homam", to: "algenib" },
      { from: "algenib", to: "markab" },
      { from: "markab", to: "enif" },
    ],
    story:
      "Pegasus is the winged horse of Greek legend. The poet Bellerophon rode Pegasus on brave adventures, though the stories remind us that even heroes should stay humble. Four stars make a huge square in the sky, often called the Great Square of Pegasus. The horse’s neck reaches out from one corner, led by bright Enif. Though the square belongs mostly to Pegasus, one corner star is Alpheratz, which astronomers place in Andromeda. This shared corner is a lovely reminder that the sky’s official borders are modern lines drawn across old, overlapping stories.",
    deepDive:
      "Pegasus is a large northern constellation best known for the Great Square, an asterism formed by Markab, Scheat, Algenib, and Alpheratz. Alpheratz is officially part of Andromeda, despite appearing as a corner of the square. Enif, Pegasus’s brightest star, is an orange supergiant roughly 690 light-years away. Pegasus reaches high in the northern autumn sky. In Greek myth, the winged horse sprang from the blood of Medusa and later carried the hero Bellerophon; the constellation’s outline shows only a simplified part of the animal.",
    brightestStar: "Enif",
    distanceLightYears: 690,
    bestMonths: "September–November (Northern Hemisphere evenings)",
    findItSteps: {
      north: [
        "On an autumn evening, look east for a large, tilted square of four stars.",
        "That is the Great Square; follow its western corner outward to the bright star Enif.",
        "The square and the line toward Enif mark the main outline of Pegasus.",
      ],
      south: [
        "On an autumn evening, look low toward the northern sky for a large, tilted square.",
        "The Great Square is easy to spot once it clears the horizon.",
        "Follow its western corner outward to Enif, the bright star at the horse’s nose.",
      ],
    },
    funFact:
      "The Great Square looks empty at first, but a dark sky reveals many faint stars inside it.",
  },
  {
    id: "ursa-minor",
    name: "Ursa Minor",
    season: "autumn",
    alternateName: "Dhruva Tara, the steadfast Pole Star in Indian tradition",
    stars: [
      { id: "polaris", name: "Polaris", x: 19, y: 21, brightness: 1 },
      { id: "yildun", name: "Yildun", x: 34, y: 38, brightness: 0.42 },
      { id: "epsilon", name: "Epsilon Ursae Minoris", x: 50, y: 53, brightness: 0.32 },
      { id: "zeta", name: "Zeta Ursae Minoris", x: 65, y: 66, brightness: 0.28 },
      { id: "eta", name: "Eta Ursae Minoris", x: 73, y: 78, brightness: 0.27 },
      { id: "kochab", name: "Kochab", x: 79, y: 49, brightness: 0.78 },
      { id: "pherkad", name: "Pherkad", x: 82, y: 68, brightness: 0.59 },
    ],
    lines: [
      { from: "polaris", to: "yildun" },
      { from: "yildun", to: "epsilon" },
      { from: "epsilon", to: "zeta" },
      { from: "zeta", to: "eta" },
      { from: "eta", to: "pherkad" },
      { from: "pherkad", to: "kochab" },
      { from: "kochab", to: "polaris" },
    ],
    story:
      "Ursa Minor is the Little Bear, a small dipper whose handle ends at Polaris, the North Star. In an Indian story, Dhruva was a child who stayed devoted and steady through hardship. His patience earned him an honored place in the sky, where travelers could use the star as a guide. Polaris is close to the north celestial pole, so it seems to stay nearly still while the other stars circle around it. The Little Bear’s faint stars can be tricky to see, but begin with Polaris and look for the small bowl nearby. This constellation is visible only from the Northern Hemisphere.",
    deepDive:
      "Ursa Minor is a northern circumpolar constellation whose brightest star is Polaris, about 440 light-years away. Polaris is not exactly at the north celestial pole, but it lies close enough to serve as a useful direction marker; Earth’s slow axial precession means the pole’s position changes over thousands of years. The Little Dipper is an asterism within the constellation, with Polaris at the end of its handle. In Indian tradition, Polaris is known as Dhruva Tara and is associated with the steadfast child Dhruva. Ursa Minor is not visible from most of the Southern Hemisphere.",
    brightestStar: "Polaris",
    distanceLightYears: 440,
    bestMonths: "Visible year-round from much of the Northern Hemisphere",
    findItSteps: {
      north: [
        "Find the Big Dipper and use the two stars at the outside of its bowl as pointers.",
        "Continue their line away from the bowl until you reach Polaris.",
        "Look around Polaris for the faint Little Dipper; it is easiest under dark skies.",
      ],
      south: [
        "Ursa Minor and Polaris are below the horizon from the Southern Hemisphere.",
        "To find south instead, locate the Southern Cross and extend its long axis toward the south celestial pole.",
        "The Southern Cross is a different constellation, but it can help with direction.",
      ],
    },
    funFact:
      "Polaris is actually a multiple-star system, although its companions appear as a single point to our eyes.",
  },
] satisfies readonly Constellation[];

export const constellationById = Object.fromEntries(
  constellations.map((constellation) => [constellation.id, constellation]),
) as Record<string, Constellation | undefined>;

export const seasons = [
  {
    id: "winter",
    name: "Winter",
    shortName: "Win",
    months: "December–February",
    intro: "The crisp winter sky is full of bright stars and bold shapes.",
  },
  {
    id: "spring",
    name: "Spring",
    shortName: "Spr",
    months: "March–May",
    intro: "Follow the Big Dipper’s handle into the calm spring sky.",
  },
  {
    id: "summer",
    name: "Summer",
    shortName: "Sum",
    months: "June–August",
    intro: "The Milky Way rises like a silver river through summer.",
  },
  {
    id: "autumn",
    name: "Autumn",
    shortName: "Aut",
    months: "September–November",
    intro: "Autumn brings wide star patterns and a steady northern guide.",
  },
] as const satisfies readonly {
  id: SeasonId;
  name: string;
  shortName: string;
  months: string;
  intro: string;
}[];

export type SeasonInfo = (typeof seasons)[number];
