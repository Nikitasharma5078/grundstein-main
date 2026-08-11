// Central course data. Replace/expand this as you add real lesson content.
// Every lesson's `vocab` array also powers the flashcard deck for that level.
export const COURSES = {
  a1: {
    level: "A1",
    band: "Grundstufe",
    shape: "circle",
    color: "bg-gold",
    title: "Foundations",
    desc: "Greetings, the alphabet, basic sentence structure.",
    lessons: [
      { id: "a1-1", title: "Hallo & Guten Tag", desc: "Greetings and introductions", vocab: [
        ["Hallo", "Hello"], ["Guten Tag", "Good day"], ["Wie geht's?", "How are you?"], ["Danke", "Thank you"],
      ] },
      { id: "a1-2", title: "Der, die, das", desc: "Gendered articles", vocab: [
        ["der Mann", "the man"], ["die Frau", "the woman"], ["das Kind", "the child"], ["der Tisch", "the table"],
      ], grammar: {
        intro: "In German, every noun has a grammatical gender. Learn the noun together with its article: not just Tisch, but der Tisch.",
        rules: [
          ["der", "masculine nouns", "der Mann · der Tisch"],
          ["die", "feminine nouns", "die Frau · die Tasche"],
          ["das", "neuter nouns", "das Kind · das Buch"],
        ],
        note: "A noun's gender is not always logical. For example, das Mädchen (girl) is neuter. Treat the article as part of the word from day one.",
        plural: "In the plural, every noun uses die: die Männer, die Frauen, die Bücher.",
      }, dialogue: {
        title: "In the classroom",
        lines: [
          ["Lea", "Ist das der Tisch?", "Is that the table?"],
          ["Omar", "Ja. Und das ist die Tasche.", "Yes. And that is the bag."],
          ["Lea", "Ist das das Buch von Frau Weber?", "Is that Ms Weber's book?"],
          ["Omar", "Genau!", "Exactly!"],
        ],
      }, pronunciation: "Say the article and noun as one unit: der Tisch, die Frau, das Kind. Give der a short, soft sound — it is closer to ‘dair’ than English ‘there’.",
      culture: "German nouns are always capitalised, even in the middle of a sentence. This makes them easier to spot when you read.",
      },
      { id: "a1-3", title: "Zahlen 1–100", desc: "Numbers and counting", vocab: [
        ["eins", "one"], ["zehn", "ten"], ["zwanzig", "twenty"], ["hundert", "hundred"],
      ] },
      { id: "a1-4", title: "Sein und Haben", desc: "To be and to have", vocab: [
        ["ich bin", "I am"], ["du hast", "you have"], ["er ist", "he is"], ["wir haben", "we have"],
      ] },
      { id: "a1-5", title: "Familie", desc: "Family members", vocab: [
        ["die Mutter", "the mother"], ["der Vater", "the father"], ["die Schwester", "the sister"], ["der Bruder", "the brother"],
      ] },
      { id: "a1-6", title: "Farben", desc: "Colours", vocab: [
        ["rot", "red"], ["blau", "blue"], ["grün", "green"], ["gelb", "yellow"],
      ] },
      { id: "a1-7", title: "Der Alltag", desc: "Daily routines and time", vocab: [
        ["aufstehen", "to get up"], ["frühstücken", "to have breakfast"], ["um acht Uhr", "at eight o'clock"], ["schlafen", "to sleep"],
      ] },
      { id: "a1-8", title: "Meine Stadt", desc: "Places around town", vocab: [
        ["der Bahnhof", "the train station"], ["die Apotheke", "the pharmacy"], ["die Schule", "the school"], ["nah", "near"],
      ] },
      { id: "a1-9", title: "Im Restaurant", desc: "Ordering food politely", vocab: [
        ["die Speisekarte", "the menu"], ["ich möchte", "I would like"], ["die Rechnung", "the bill"], ["bitte", "please"],
      ] },
    ],
  },
  a2: {
    level: "A2",
    band: "Grundstufe",
    shape: "circle",
    color: "bg-gold",
    title: "Everyday German",
    desc: "Shopping, directions, simple past tense.",
    lessons: [
      { id: "a2-1", title: "Einkaufen", desc: "Shopping vocabulary", vocab: [
        ["der Supermarkt", "the supermarket"], ["kaufen", "to buy"], ["kosten", "to cost"], ["billig", "cheap"],
      ] },
      { id: "a2-2", title: "Wegbeschreibung", desc: "Giving directions", vocab: [
        ["links", "left"], ["rechts", "right"], ["geradeaus", "straight ahead"], ["die Straße", "the street"],
      ] },
      { id: "a2-3", title: "Perfekt", desc: "The conversational past", vocab: [
        ["ich habe gemacht", "I made/did"], ["ich bin gegangen", "I went"], ["gestern", "yesterday"], ["letzte Woche", "last week"],
      ] },
      { id: "a2-4", title: "Essen & Trinken", desc: "Food and drink", vocab: [
        ["das Brot", "the bread"], ["das Wasser", "the water"], ["lecker", "delicious"], ["der Kaffee", "the coffee"],
      ] },
      { id: "a2-5", title: "Wetter", desc: "Talking about weather", vocab: [
        ["es regnet", "it's raining"], ["die Sonne", "the sun"], ["kalt", "cold"], ["warm", "warm"],
      ] },
      { id: "a2-6", title: "Beim Arzt", desc: "Health and appointments", vocab: [
        ["die Schmerzen", "the pain"], ["krank", "ill"], ["der Termin", "the appointment"], ["die Tablette", "the tablet"],
      ] },
      { id: "a2-7", title: "Wohnungssuche", desc: "Finding a place to live", vocab: [
        ["die Wohnung", "the apartment"], ["die Miete", "the rent"], ["möbliert", "furnished"], ["frei", "available"],
      ] },
      { id: "a2-8", title: "Modalverben", desc: "Can, must and want", vocab: [
        ["können", "can / to be able to"], ["müssen", "must / to have to"], ["wollen", "to want"], ["dürfen", "may / to be allowed to"],
      ] },
    ],
  },
  b1: {
    level: "B1",
    band: "Aufbaustufe",
    shape: "square",
    color: "bg-navy",
    title: "Opinions & Experience",
    desc: "Expressing opinions, connectors, Präteritum.",
    lessons: [
      { id: "b1-1", title: "Meiner Meinung nach", desc: "Giving opinions", vocab: [
        ["meiner Meinung nach", "in my opinion"], ["ich finde", "I think/find"], ["einerseits", "on one hand"], ["andererseits", "on the other hand"],
      ] },
      { id: "b1-2", title: "Präteritum", desc: "Simple past for narration", vocab: [
        ["ich war", "I was"], ["ich hatte", "I had"], ["es gab", "there was/were"], ["damals", "back then"],
      ] },
      { id: "b1-3", title: "Nebensätze", desc: "Subordinate clauses", vocab: [
        ["weil", "because"], ["obwohl", "although"], ["dass", "that"], ["wenn", "if/when"],
      ] },
      { id: "b1-4", title: "Reisen", desc: "Travel vocabulary", vocab: [
        ["der Flughafen", "the airport"], ["die Reise", "the trip"], ["buchen", "to book"], ["das Gepäck", "the luggage"],
      ] },
      { id: "b1-5", title: "Arbeit & Beruf", desc: "Talking about work and careers", vocab: [
        ["die Erfahrung", "the experience"], ["die Stelle", "the position"], ["sich bewerben", "to apply"], ["die Fähigkeit", "the skill"],
      ] },
      { id: "b1-6", title: "Medien & Nachrichten", desc: "Discussing current events", vocab: [
        ["die Nachricht", "the news item"], ["berichten", "to report"], ["zuverlässig", "reliable"], ["die Quelle", "the source"],
      ] },
      { id: "b1-7", title: "Relativsätze", desc: "Adding detail with relative clauses", vocab: [
        ["der, die, das", "who / which / that"], ["dessen", "whose"], ["worüber", "about which"], ["erklären", "to explain"],
      ] },
    ],
  },
  b2: {
    level: "B2",
    band: "Aufbaustufe",
    shape: "square",
    color: "bg-navy",
    title: "Professional German",
    desc: "Workplace language, formal writing, Konjunktiv II.",
    lessons: [
      { id: "b2-1", title: "Konjunktiv II", desc: "The conditional mood", vocab: [
        ["ich würde", "I would"], ["ich könnte", "I could"], ["wenn ich Zeit hätte", "if I had time"], ["an deiner Stelle", "in your place"],
      ] },
      { id: "b2-2", title: "Geschäftskorrespondenz", desc: "Formal emails", vocab: [
        ["Sehr geehrte Damen und Herren", "Dear Sir or Madam"], ["mit freundlichen Grüßen", "kind regards"], ["der Anhang", "the attachment"], ["die Bewerbung", "the application"],
      ] },
      { id: "b2-3", title: "Im Büro", desc: "Workplace vocabulary", vocab: [
        ["die Besprechung", "the meeting"], ["die Frist", "the deadline"], ["der Kollege", "the colleague"], ["der Bericht", "the report"],
      ] },
      { id: "b2-4", title: "Präsentieren", desc: "Structuring a presentation", vocab: [
        ["zunächst", "first of all"], ["darauf eingehen", "to address"], ["zusammenfassen", "to summarise"], ["die Folie", "the slide"],
      ] },
      { id: "b2-5", title: "Diskutieren & Verhandeln", desc: "Making a case and reaching agreement", vocab: [
        ["vorschlagen", "to suggest"], ["zustimmen", "to agree"], ["der Kompromiss", "the compromise"], ["überzeugen", "to convince"],
      ] },
      { id: "b2-6", title: "Nominalisierung", desc: "More formal written German", vocab: [
        ["die Entscheidung", "the decision"], ["die Entwicklung", "the development"], ["die Verbesserung", "the improvement"], ["hinsichtlich", "regarding"],
      ] },
    ],
  },
  c1: {
    level: "C1",
    band: "Fortgeschritten",
    shape: "triangle",
    color: "bg-burgundy",
    title: "Fluency & Nuance",
    desc: "Idioms, passive voice, near-native precision.",
    lessons: [
      { id: "c1-1", title: "Passiv", desc: "Passive voice constructions", vocab: [
        ["es wird gemacht", "it is being made"], ["es wurde gebaut", "it was built"], ["von", "by"], ["die Handlung", "the action"],
      ] },
      { id: "c1-2", title: "Redewendungen", desc: "Idioms and set phrases", vocab: [
        ["die Daumen drücken", "to keep fingers crossed"], ["ins Wasser fallen", "to fall through (plan)"], ["auf dem Laufenden sein", "to be up to date"], ["den Nagel auf den Kopf treffen", "to hit the nail on the head"],
      ] },
      { id: "c1-3", title: "Nuancierte Meinungen", desc: "Nuanced argumentation", vocab: [
        ["dennoch", "nevertheless"], ["insofern", "insofar as"], ["nichtsdestotrotz", "nonetheless"], ["differenziert betrachten", "to consider critically"],
      ] },
      { id: "c1-4", title: "Akademisch Schreiben", desc: "Building a precise written argument", vocab: [
        ["die These", "the thesis"], ["belegen", "to substantiate"], ["die Voraussetzung", "the prerequisite"], ["schlussfolgern", "to conclude"],
      ] },
      { id: "c1-5", title: "Register & Stil", desc: "Choosing the right tone", vocab: [
        ["umgangssprachlich", "colloquial"], ["sachlich", "objective"], ["die Formulierung", "the phrasing"], ["angemessen", "appropriate"],
      ] },
      { id: "c1-6", title: "Debattieren", desc: "Responding to complex arguments", vocab: [
        ["einwenden", "to object"], ["zugestehen", "to concede"], ["widerlegen", "to refute"], ["der Standpunkt", "the standpoint"],
      ] },
    ],
  },
};
