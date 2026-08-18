// Central course data. Every lesson's `vocab` array also powers the
// flashcard deck and the multiple-choice test for that level.
// Each lesson also carries `grammar` (rule + examples + a common-mistake
// note) and `exercise` (a real fill-in-the-blank check) so the lesson page
// is never showing placeholder content.
export const COURSES = {
  a1: {
    level: "A1",
    band: "Grundstufe",
    shape: "circle",
    color: "bg-gold",
    title: "Foundations",
    desc: "Greetings, the alphabet, basic sentence structure.",
    lessons: [
      {
        id: "a1-1",
        title: "Hallo & Guten Tag",
        desc: "Greetings and introductions",
        vocab: [
          ["Hallo", "Hello"],
          ["Guten Tag", "Good day"],
          ["Wie geht's?", "How are you?"],
          ["Danke, gut", "Thanks, good"],
          ["Ich heiße...", "My name is..."],
          ["Auf Wiedersehen", "Goodbye"],
        ],
        grammar: {
          rule:
            "German has two ways to say \"you\": informal du (friends, family, kids) and formal Sie (strangers, work, anyone older). The verb changes with each: du heißt vs. Sie heißen.",
          examples: [
            ["Wie heißt du?", "What's your name? (informal)"],
            ["Wie heißen Sie?", "What's your name? (formal)"],
            ["Ich heiße Anna.", "My name is Anna."],
          ],
          note:
            "Sie (formal \"you\") is always capitalized, even mid-sentence — that's how it's told apart from sie (\"she\"/\"they\").",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Wie ___ du?",
          options: ["heißt", "heißen", "heiße"],
          correct: "heißt",
        },
      },
      {
        id: "a1-2",
        title: "Der, die, das",
        desc: "Gendered articles",
        vocab: [
          ["der Mann", "the man"],
          ["die Frau", "the woman"],
          ["das Kind", "the child"],
          ["der Tisch", "the table"],
          ["die Lampe", "the lamp"],
          ["das Buch", "the book"],
        ],
        grammar: {
          rule:
            "Every German noun has a grammatical gender — masculine (der), feminine (die), or neuter (das) — and it's mostly not predictable from meaning, so it's learned together with the noun, not afterward.",
          examples: [
            ["der Tisch ist groß.", "The table is big."],
            ["die Lampe ist neu.", "The lamp is new."],
            ["das Kind spielt.", "The child is playing."],
          ],
          note:
            "Always learn a noun with its article — \"Tisch\" alone is incomplete, \"der Tisch\" is the actual vocabulary item.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "___ Tisch ist groß.",
          options: ["Der", "Die", "Das"],
          correct: "Der",
        },
      },
      {
        id: "a1-3",
        title: "Zahlen 1–100",
        desc: "Numbers and counting",
        vocab: [
          ["eins", "one"],
          ["zehn", "ten"],
          ["zwanzig", "twenty"],
          ["dreißig", "thirty"],
          ["hundert", "hundred"],
          ["einundzwanzig", "twenty-one"],
        ],
        grammar: {
          rule:
            "From 21 upward, German numbers say the unit before the ten, joined by und (\"and\"): 21 = ein-und-zwanzig (\"one-and-twenty\"), 34 = vier-und-dreißig.",
          examples: [
            ["einundzwanzig", "21 — one-and-twenty"],
            ["fünfunddreißig", "35 — five-and-thirty"],
            ["zweiundsiebzig", "72 — two-and-seventy"],
          ],
          note:
            "This unit-before-ten order trips up English speakers most on phone numbers and prices — say the whole compound number, don't split it.",
        },
        exercise: {
          prompt: "How do you write 23 in German?",
          sentence: "23 = ___",
          options: ["dreiundzwanzig", "zwanzigdrei", "zweidrei"],
          correct: "dreiundzwanzig",
        },
      },
      {
        id: "a1-4",
        title: "Sein und Haben",
        desc: "To be and to have",
        vocab: [
          ["ich bin", "I am"],
          ["du hast", "you have"],
          ["er ist", "he is"],
          ["wir haben", "we have"],
          ["sie sind", "they are"],
          ["ihr habt", "you all have"],
        ],
        grammar: {
          rule:
            "sein (\"to be\") and haben (\"to have\") are the two most common irregular verbs and are worth memorizing fully: ich bin/habe, du bist/hast, er/sie/es ist/hat, wir sind/haben, ihr seid/habt, sie/Sie sind/haben.",
          examples: [
            ["Wir haben zwei Kinder.", "We have two children."],
            ["Ich bin müde.", "I am tired."],
            ["Habt ihr Zeit?", "Do you all have time?"],
          ],
          note:
            "Unlike English \"I am 20 years,\" German uses sein for age too — Ich bin 20 Jahre alt — so don't reach for haben there even though age \"belongs\" to you.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Wir ___ zwei Kinder.",
          options: ["haben", "hat", "habt"],
          correct: "haben",
        },
      },
      {
        id: "a1-5",
        title: "Familie",
        desc: "Family members",
        vocab: [
          ["die Mutter", "the mother"],
          ["der Vater", "the father"],
          ["die Schwester", "the sister"],
          ["der Bruder", "the brother"],
          ["die Eltern", "the parents"],
          ["die Großmutter", "the grandmother"],
        ],
        grammar: {
          rule:
            "Possessive articles (mein, dein, sein, ihr...) take the same ending pattern as \"ein\": no ending before a masculine or neuter noun in the nominative, but -e before a feminine one.",
          examples: [
            ["mein Bruder", "my brother (masculine)"],
            ["meine Schwester", "my sister (feminine)"],
            ["mein Kind", "my child (neuter)"],
          ],
          note:
            "It's easy to default to \"meine\" for everything — check the noun's gender first, since masculine and neuter take no ending in the nominative.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Das ist ___ Bruder.",
          options: ["mein", "meine", "meinen"],
          correct: "mein",
        },
      },
      {
        id: "a1-6",
        title: "Farben",
        desc: "Colours",
        vocab: [
          ["rot", "red"],
          ["blau", "blue"],
          ["grün", "green"],
          ["gelb", "yellow"],
          ["schwarz", "black"],
          ["weiß", "white"],
        ],
        grammar: {
          rule:
            "A colour used after sein (\"the table is red\") takes no ending — it's a predicate adjective. Used directly before a noun (\"the red table\"), it takes an ending that matches gender and case.",
          examples: [
            ["Der Tisch ist rot.", "The table is red. (predicate — no ending)"],
            ["der rote Tisch", "the red table (before the noun — takes -e)"],
            ["Die Blume ist gelb.", "The flower is yellow."],
          ],
          note:
            "Beginners often add an ending after sein by analogy with \"der rote Tisch\" — but ist rot stays bare.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Der Tisch ist ___.",
          options: ["rot", "rote", "roten"],
          correct: "rot",
        },
      },
      {
        id: "a1-7",
        title: "Mein Alltag",
        desc: "Daily routines and telling time",
        vocab: [["aufstehen", "to get up"], ["frühstücken", "to have breakfast"], ["zur Arbeit gehen", "to go to work"], ["um acht Uhr", "at eight o'clock"], ["abends", "in the evening"], ["schlafen gehen", "to go to sleep"]],
        grammar: {
          rule: "With a specific time, German uses um: um acht Uhr. In a normal main clause the verb stays in second position, even when the time comes first.",
          examples: [["Ich stehe um sieben Uhr auf.", "I get up at seven."], ["Um acht Uhr gehe ich zur Arbeit.", "At eight I go to work."], ["Abends koche ich.", "In the evening I cook."]],
          note: "With a separable verb such as aufstehen, the prefix moves to the end: Ich stehe auf.",
        },
        exercise: { prompt: "Fill in the blank:", sentence: "Ich stehe um sieben Uhr ___.", options: ["auf", "an", "ein"], correct: "auf" },
      },
      {
        id: "a1-8",
        title: "Fragen stellen",
        desc: "Useful question words",
        vocab: [["wer", "who"], ["was", "what"], ["wo", "where"], ["wann", "when"], ["warum", "why"], ["wie", "how"]],
        grammar: {
          rule: "Questions with a question word begin with that word, then put the verb second: Wo wohnst du? Yes/no questions begin directly with the verb: Wohnst du in Berlin?",
          examples: [["Wo wohnst du?", "Where do you live?"], ["Wann beginnt der Kurs?", "When does the course begin?"], ["Warum lernst du Deutsch?", "Why are you learning German?"]],
          note: "Do not add a second question word or English-style do/does. The conjugated German verb does the job.",
        },
        exercise: { prompt: "Choose the question word:", sentence: "___ wohnst du? — In München.", options: ["Wo", "Wann", "Warum"], correct: "Wo" },
      },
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
      {
        id: "a2-1",
        title: "Einkaufen",
        desc: "Shopping vocabulary",
        vocab: [
          ["der Supermarkt", "the supermarket"],
          ["kaufen", "to buy"],
          ["kosten", "to cost"],
          ["billig", "cheap"],
          ["die Kasse", "the checkout"],
          ["das Angebot", "the offer/deal"],
        ],
        grammar: {
          rule:
            "möchten (\"would like\") is the polite way to ask for something, softer than wollen (\"want\"). It conjugates as: ich möchte, du möchtest, er/sie möchte, wir möchten.",
          examples: [
            ["Ich möchte einen Kaffee.", "I would like a coffee."],
            ["Möchten Sie noch etwas?", "Would you like anything else?"],
            ["Wir möchten bezahlen.", "We'd like to pay."],
          ],
          note:
            "möchte already means \"would like\" — don't add würde in front of it, that's redundant (unlike English \"I would like\").",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Ich ___ einen Kaffee, bitte.",
          options: ["möchte", "möchten", "willst"],
          correct: "möchte",
        },
      },
      {
        id: "a2-2",
        title: "Wegbeschreibung",
        desc: "Giving directions",
        vocab: [
          ["links", "left"],
          ["rechts", "right"],
          ["geradeaus", "straight ahead"],
          ["die Straße", "the street"],
          ["die Ampel", "the traffic light"],
          ["abbiegen", "to turn"],
        ],
        grammar: {
          rule:
            "Directions use the imperative (command form). For formal Sie, it's simply the infinitive + Sie, verb first: Gehen Sie geradeaus. For informal du, drop the -en/-st ending: Geh geradeaus.",
          examples: [
            ["Gehen Sie geradeaus!", "Go straight ahead! (formal)"],
            ["Biegen Sie links ab!", "Turn left! (formal)"],
            ["Geh nach rechts!", "Go right! (informal)"],
          ],
          note:
            "With separable verbs like abbiegen, the prefix (ab-) jumps to the end of the sentence: Biegen Sie links ab, not Abbiegen Sie links.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "___ Sie geradeaus!",
          options: ["Gehen", "Gehst", "Geht"],
          correct: "Gehen",
        },
      },
      {
        id: "a2-3",
        title: "Perfekt",
        desc: "The conversational past",
        vocab: [
          ["ich habe gemacht", "I made/did"],
          ["ich bin gegangen", "I went"],
          ["gestern", "yesterday"],
          ["letzte Woche", "last week"],
          ["schon", "already"],
          ["noch nicht", "not yet"],
        ],
        grammar: {
          rule:
            "The Perfekt (spoken past) is built with haben or sein + a past participle sent to the end of the sentence. Most verbs use haben; verbs of motion or change of state (gehen, fahren, werden) use sein.",
          examples: [
            ["Ich habe das Buch gelesen.", "I read the book."],
            ["Ich bin nach Berlin gefahren.", "I traveled to Berlin."],
            ["Wir haben Pizza gegessen.", "We ate pizza."],
          ],
          note:
            "Regular participles wrap the stem in ge-...-t (gemacht), but many common verbs are irregular (gegangen, gegessen, gelesen) and just need memorizing.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Ich habe das Buch ___.",
          options: ["gelesen", "lesen", "las"],
          correct: "gelesen",
        },
      },
      {
        id: "a2-4",
        title: "Essen & Trinken",
        desc: "Food and drink",
        vocab: [
          ["das Brot", "the bread"],
          ["das Wasser", "the water"],
          ["lecker", "delicious"],
          ["der Kaffee", "the coffee"],
          ["die Rechnung", "the bill"],
          ["bestellen", "to order"],
        ],
        grammar: {
          rule:
            "kein negates a noun (\"no/not any\") and takes the same endings as ein. Use kein instead of nicht whenever you're negating a noun with an indefinite or no article.",
          examples: [
            ["Ich möchte kein Fleisch.", "I don't want any meat."],
            ["Wir haben keinen Kaffee.", "We don't have any coffee."],
            ["Das ist keine gute Idee.", "That's not a good idea."],
          ],
          note:
            "Don't reach for nicht + ein — German just fuses them into kein.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Ich möchte ___ Fleisch.",
          options: ["kein", "nicht", "keine"],
          correct: "kein",
        },
      },
      {
        id: "a2-5",
        title: "Wetter",
        desc: "Talking about weather",
        vocab: [
          ["es regnet", "it's raining"],
          ["die Sonne", "the sun"],
          ["kalt", "cold"],
          ["warm", "warm"],
          ["der Regen", "the rain"],
          ["die Wolke", "the cloud"],
        ],
        grammar: {
          rule:
            "Weather uses the impersonal subject es (\"it\"), the same way English does — but German always keeps it, even where English sometimes drops it in casual speech.",
          examples: [
            ["Es regnet.", "It's raining."],
            ["Es ist kalt heute.", "It's cold today."],
            ["Es schneit im Winter.", "It snows in winter."],
          ],
          note:
            "es here is a grammatical placeholder, not \"it\" referring to something — don't try to substitute er or sie.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "___ regnet heute.",
          options: ["Es", "Er", "Sie"],
          correct: "Es",
        },
      },
      {
        id: "a2-6",
        title: "Beim Arzt",
        desc: "Health and appointments",
        vocab: [["der Termin", "the appointment"], ["Schmerzen haben", "to be in pain"], ["der Kopf", "the head"], ["krank", "ill"], ["das Rezept", "the prescription"], ["sich ausruhen", "to rest"]],
        grammar: {
          rule: "To describe where something hurts, German uses dative: Mir tut der Kopf weh. The person experiencing the pain comes first in the dative, while the body part is the subject.",
          examples: [["Mir tut der Kopf weh.", "My head hurts."], ["Tut dir der Rücken weh?", "Does your back hurt?"], ["Ich habe morgen einen Termin.", "I have an appointment tomorrow."]],
          note: "The verb in wehtun separates in a main clause: Der Kopf tut mir weh.",
        },
        exercise: { prompt: "Fill in the blank:", sentence: "Mir ___ der Kopf weh.", options: ["tut", "tun", "tust"], correct: "tut" },
      },
      {
        id: "a2-7",
        title: "Vergleichen",
        desc: "Comparatives and choices",
        vocab: [["größer", "bigger"], ["kleiner", "smaller"], ["besser", "better"], ["teurer", "more expensive"], ["als", "than"], ["genauso", "just as"]],
        grammar: {
          rule: "The comparative usually adds -er and is followed by als: größer als. For equality, use so ... wie or genauso ... wie.",
          examples: [["Berlin ist größer als Bonn.", "Berlin is bigger than Bonn."], ["Der Zug ist schneller als der Bus.", "The train is faster than the bus."], ["Heute ist es genauso warm wie gestern.", "Today is just as warm as yesterday."]],
          note: "English more does not translate directly here: besser, not mehr gut; größer, not mehr groß.",
        },
        exercise: { prompt: "Fill in the blank:", sentence: "Der Zug ist schneller ___ der Bus.", options: ["als", "wie", "denn"], correct: "als" },
      },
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
      {
        id: "b1-1",
        title: "Meiner Meinung nach",
        desc: "Giving opinions",
        vocab: [
          ["meiner Meinung nach", "in my opinion"],
          ["ich finde", "I think/find"],
          ["einerseits", "on one hand"],
          ["andererseits", "on the other hand"],
          ["ich stimme zu", "I agree"],
          ["ich bin dagegen", "I'm against it"],
        ],
        grammar: {
          rule:
            "German main clauses always put the conjugated verb in second position — not necessarily the second word. If you open with a phrase like meiner Meinung nach, that phrase counts as \"position one\" and the verb still comes right after it, before the subject.",
          examples: [
            ["Meiner Meinung nach ist das Buch gut.", "In my opinion, the book is good."],
            ["Heute gehe ich ins Kino.", "Today I'm going to the cinema."],
            ["Ich finde den Film langweilig.", "I find the film boring."],
          ],
          note:
            "A common English-speaker mistake: Meiner Meinung nach das Buch ist gut — keeping subject-then-verb order. The verb must move to slot two.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Meiner Meinung nach ___ das Buch sehr interessant.",
          options: ["ist", "sein", "war"],
          correct: "ist",
        },
      },
      {
        id: "b1-2",
        title: "Präteritum",
        desc: "Simple past for narration",
        vocab: [
          ["ich war", "I was"],
          ["ich hatte", "I had"],
          ["es gab", "there was/were"],
          ["damals", "back then"],
          ["ich ging", "I went"],
          ["ich sagte", "I said"],
        ],
        grammar: {
          rule:
            "Präteritum is the written/narrative past — used in books, news, and formal writing, while Perfekt dominates in speech. sein and haben are the big exceptions: even in spoken German, people say war and hatte rather than the Perfekt forms.",
          examples: [
            ["Ich war gestern krank.", "I was sick yesterday."],
            ["Es gab kein Brot mehr.", "There was no more bread."],
            ["Damals hatten wir kein Auto.", "Back then we didn't have a car."],
          ],
          note:
            "For most other verbs in conversation, Perfekt (ich habe gemacht) is far more natural than Präteritum (ich machte) — but war/hatte are the reliable exceptions.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Ich ___ gestern sehr müde.",
          options: ["war", "bin", "warst"],
          correct: "war",
        },
      },
      {
        id: "b1-3",
        title: "Nebensätze",
        desc: "Subordinate clauses",
        vocab: [
          ["weil", "because"],
          ["obwohl", "although"],
          ["dass", "that"],
          ["wenn", "if/when"],
          ["während", "while"],
          ["bevor", "before"],
        ],
        grammar: {
          rule:
            "In a subordinate clause introduced by weil, dass, obwohl, wenn, etc., the conjugated verb is pushed all the way to the end of the clause — a very different pattern from the verb-second rule in main clauses.",
          examples: [
            ["Ich bleibe zu Hause, weil ich krank bin.", "I'm staying home because I'm sick."],
            ["Er sagt, dass er müde ist.", "He says that he's tired."],
            ["Obwohl es regnet, gehen wir spazieren.", "Although it's raining, we're going for a walk."],
          ],
          note:
            "The verb-final rule is easy to forget mid-sentence — weil ich bin krank comes naturally to English speakers, but German requires weil ich krank bin.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Ich bleibe zu Hause, weil ich krank ___.",
          options: ["bin", "ich bin", "bin ich"],
          correct: "bin",
        },
      },
      {
        id: "b1-4",
        title: "Reisen",
        desc: "Travel vocabulary",
        vocab: [
          ["der Flughafen", "the airport"],
          ["die Reise", "the trip"],
          ["buchen", "to book"],
          ["das Gepäck", "the luggage"],
          ["die Unterkunft", "the accommodation"],
          ["der Zug", "the train"],
        ],
        grammar: {
          rule:
            "For travel destinations, use nach for cities and countries without an article (nach Berlin, nach Deutschland), and in for countries that take an article (in die Schweiz, in die USA).",
          examples: [
            ["Ich fliege nach Berlin.", "I'm flying to Berlin."],
            ["Wir fahren in die Schweiz.", "We're driving to Switzerland."],
            ["Sie reist nach Italien.", "She's traveling to Italy."],
          ],
          note:
            "zu is for specific places or people (zum Bahnhof, zu meiner Freundin), not for cities and countries — mixing up nach and zu is one of the most common travel-vocab errors.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Ich fliege morgen ___ Berlin.",
          options: ["nach", "zu", "in"],
          correct: "nach",
        },
      },
      {
        id: "b1-5",
        title: "Arbeit & Bewerbung",
        desc: "Jobs and applications",
        vocab: [["die Stelle", "the position"], ["sich bewerben", "to apply"], ["die Erfahrung", "experience"], ["die Fähigkeit", "skill"], ["das Vorstellungsgespräch", "job interview"], ["einstellen", "to hire"]],
        grammar: {
          rule: "Sich bewerben takes um + accusative for the role and bei + dative for the company: Ich bewerbe mich um eine Stelle bei einer Firma.",
          examples: [["Ich bewerbe mich um die Stelle.", "I am applying for the position."], ["Sie bewirbt sich bei einer Bank.", "She is applying at a bank."], ["Ich habe Erfahrung im Vertrieb.", "I have experience in sales."]],
          note: "bewerben is reflexive here, so do not omit mich, dich, or sich.",
        },
        exercise: { prompt: "Fill in the blank:", sentence: "Ich bewerbe mich ___ die Stelle.", options: ["um", "für", "an"], correct: "um" },
      },
      {
        id: "b1-6",
        title: "Reklamationen",
        desc: "Making a complaint politely",
        vocab: [["sich beschweren", "to complain"], ["der Mangel", "the defect"], ["umtauschen", "to exchange"], ["die Erstattung", "the refund"], ["leider", "unfortunately"], ["zufrieden", "satisfied"]],
        grammar: {
          rule: "To make a polite request or complaint, use Konjunktiv II forms such as könnte and würde: Ich würde gern ... or Könnten Sie bitte ...?",
          examples: [["Ich würde das gern umtauschen.", "I would like to exchange this."], ["Könnten Sie mir helfen?", "Could you help me?"], ["Leider bin ich nicht zufrieden.", "Unfortunately, I am not satisfied."]],
          note: "A polite complaint is direct about the problem but soft in tone; bitte and könnte are more natural than an imperative.",
        },
        exercise: { prompt: "Choose the polite request:", sentence: "___ Sie mir bitte helfen?", options: ["Könnten", "Können", "Konntet"], correct: "Könnten" },
      },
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
      {
        id: "b2-1",
        title: "Konjunktiv II",
        desc: "The conditional mood",
        vocab: [
          ["ich würde", "I would"],
          ["ich könnte", "I could"],
          ["wenn ich Zeit hätte", "if I had time"],
          ["an deiner Stelle", "in your place"],
          ["ich sollte", "I should"],
          ["ich wäre", "I would be"],
        ],
        grammar: {
          rule:
            "Konjunktiv II expresses hypotheticals and politeness. For most verbs, use würde + infinitive; but sein, haben, and modal verbs get their own dedicated forms (wäre, hätte, könnte, sollte) that are used instead of würde sein / würde haben.",
          examples: [
            ["Wenn ich Zeit hätte, würde ich kommen.", "If I had time, I would come."],
            ["Das wäre schön.", "That would be nice."],
            ["Ich könnte dir helfen.", "I could help you."],
          ],
          note:
            "Avoid würde haben and würde sein — native speakers use hätte and wäre directly; würde is reserved mainly for regular verbs.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Wenn ich Zeit ___, würde ich kommen.",
          options: ["hätte", "habe", "hatte"],
          correct: "hätte",
        },
      },
      {
        id: "b2-2",
        title: "Geschäftskorrespondenz",
        desc: "Formal emails",
        vocab: [
          ["Sehr geehrte Damen und Herren", "Dear Sir or Madam"],
          ["mit freundlichen Grüßen", "kind regards"],
          ["der Anhang", "the attachment"],
          ["die Bewerbung", "the application"],
          ["hiermit", "hereby"],
          ["ich beziehe mich auf", "I am writing regarding"],
        ],
        grammar: {
          rule:
            "Formal correspondence always uses Sie, never du, and pairs a fixed opening (Sehr geehrte Damen und Herren for an unknown recipient, or Sehr geehrte/r Herr/Frau [Name] when known) with a fixed close (Mit freundlichen Grüßen).",
          examples: [
            ["Sehr geehrter Herr Müller,", "Dear Mr. Müller,"],
            ["Anbei finden Sie meine Bewerbung.", "Please find my application attached."],
            ["Mit freundlichen Grüßen,", "Kind regards,"],
          ],
          note:
            "The close is Grüßen (dative plural), not Grüße — it's a fossilized fixed phrase, so the ending doesn't follow ordinary noun rules.",
        },
        exercise: {
          prompt: "Fill in the blank (standard email closing):",
          sentence: "Mit freundlichen ___",
          options: ["Grüßen", "Grüße", "Gruß"],
          correct: "Grüßen",
        },
      },
      {
        id: "b2-3",
        title: "Im Büro",
        desc: "Workplace vocabulary",
        vocab: [
          ["die Besprechung", "the meeting"],
          ["die Frist", "the deadline"],
          ["der Kollege", "the colleague"],
          ["der Bericht", "the report"],
          ["die Aufgabe", "the task"],
          ["zuständig sein", "to be responsible"],
        ],
        grammar: {
          rule:
            "Separable-prefix verbs (teilnehmen, vorbereiten, abschließen) split in a main clause: the prefix detaches and moves to the very end of the sentence, while the base verb stays in position two.",
          examples: [
            ["Ich nehme an der Besprechung teil.", "I'm taking part in the meeting."],
            ["Wir bereiten den Bericht vor.", "We're preparing the report."],
            ["Sie schließt das Projekt ab.", "She's finishing the project."],
          ],
          note:
            "In a subordinate clause the prefix rejoins the verb at the end instead: ...weil ich an der Besprechung teilnehme.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Ich ___ an der Besprechung teil.",
          options: ["nehme", "nimmt", "nehmen"],
          correct: "nehme",
        },
      },
      {
        id: "b2-4",
        title: "Präsentieren",
        desc: "Presenting ideas clearly",
        vocab: [["zunächst", "first of all"], ["darüber hinaus", "in addition"], ["die Folie", "the slide"], ["hervorheben", "to highlight"], ["zusammenfassen", "to summarize"], ["die Rückfrage", "the follow-up question"]],
        grammar: {
          rule: "Presentation connectors such as zunächst, anschließend, and darüber hinaus take the first position in a main clause, so the conjugated verb follows immediately.",
          examples: [["Zunächst stelle ich das Ziel vor.", "First, I will present the goal."], ["Darüber hinaus zeigen die Zahlen einen Trend.", "In addition, the figures show a trend."], ["Zum Schluss fasse ich die Ergebnisse zusammen.", "Finally, I summarize the results."]],
          note: "After a connector, do not keep subject-verb order: Zunächst stelle ich..., not Zunächst ich stelle....",
        },
        exercise: { prompt: "Fill in the blank:", sentence: "Zunächst ___ ich die Ergebnisse vor.", options: ["stelle", "ich stelle", "stellen"], correct: "stelle" },
      },
      {
        id: "b2-5",
        title: "Verhandeln",
        desc: "Negotiating and compromising",
        vocab: [["der Vorschlag", "the proposal"], ["zustimmen", "to agree"], ["der Kompromiss", "the compromise"], ["die Bedingung", "the condition"], ["entgegenkommen", "to accommodate"], ["aushandeln", "to negotiate"]],
        grammar: {
          rule: "Conditional negotiation often uses falls (in case) or sofern (provided that), both of which send the verb to the end of their subordinate clause.",
          examples: [["Wir stimmen zu, sofern der Preis sinkt.", "We agree provided the price goes down."], ["Falls Sie zustimmen, beginnen wir morgen.", "If you agree, we will start tomorrow."], ["Ich könnte Ihnen entgegenkommen.", "I could accommodate you."]],
          note: "sofern is more formal than wenn and works especially well in business agreements.",
        },
        exercise: { prompt: "Fill in the blank:", sentence: "Wir stimmen zu, sofern der Preis ___.", options: ["sinkt", "sinken", "sinkte"], correct: "sinkt" },
      },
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
      {
        id: "c1-1",
        title: "Passiv",
        desc: "Passive voice constructions",
        vocab: [
          ["es wird gemacht", "it is being made"],
          ["es wurde gebaut", "it was built"],
          ["von", "by (agent)"],
          ["die Handlung", "the action"],
          ["durch", "by/through (means)"],
          ["das Vorgangspassiv", "process passive"],
        ],
        grammar: {
          rule:
            "The passive is formed with werden + past participle. If you name who performed the action, use von + dative for a person or agent, and durch + accusative for an impersonal cause or means.",
          examples: [
            ["Das Haus wird von einem Architekten gebaut.", "The house is being built by an architect."],
            ["Die Stadt wurde durch das Erdbeben zerstört.", "The city was destroyed by the earthquake."],
            ["Der Brief wurde gestern geschrieben.", "The letter was written yesterday."],
          ],
          note:
            "werden is also the future-tense and \"to become\" verb, so context matters — Er wird Arzt (\"he's becoming a doctor\") vs. Er wird gelobt (\"he is being praised\") look similar but are structurally different.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Das Haus wird ___ einem bekannten Architekten gebaut.",
          options: ["von", "durch", "mit"],
          correct: "von",
        },
      },
      {
        id: "c1-2",
        title: "Redewendungen",
        desc: "Idioms and set phrases",
        vocab: [
          ["die Daumen drücken", "to keep fingers crossed"],
          ["ins Wasser fallen", "to fall through (plan)"],
          ["auf dem Laufenden sein", "to be up to date"],
          ["den Nagel auf den Kopf treffen", "to hit the nail on the head"],
          ["die Katze im Sack kaufen", "to buy a pig in a poke"],
          ["Schwein haben", "to be lucky"],
        ],
        grammar: {
          rule:
            "Idioms are fixed expressions — the individual words often don't translate literally, and swapping in a synonym usually breaks the phrase entirely, so they need to be learned as whole units.",
          examples: [
            ["Ich drücke dir die Daumen!", "I'm keeping my fingers crossed for you!"],
            ["Das Konzert ist ins Wasser gefallen.", "The concert fell through."],
            ["Er trifft immer den Nagel auf den Kopf.", "He always hits the nail on the head."],
          ],
          note:
            "die Daumen drücken uses Daumen (thumbs), not Finger — German crosses thumbs, not fingers, so translating the English gesture literally gives the wrong idiom.",
        },
        exercise: {
          prompt: "Fill in the blank (idiom for good luck):",
          sentence: "Ich drücke dir die ___.",
          options: ["Daumen", "Finger", "Hände"],
          correct: "Daumen",
        },
      },
      {
        id: "c1-3",
        title: "Nuancierte Meinungen",
        desc: "Nuanced argumentation",
        vocab: [
          ["dennoch", "nevertheless"],
          ["insofern", "insofar as"],
          ["nichtsdestotrotz", "nonetheless"],
          ["differenziert betrachten", "to consider critically"],
          ["zumal", "especially since"],
          ["geschweige denn", "let alone"],
        ],
        grammar: {
          rule:
            "Connectors like dennoch, folglich, and allerdings count as \"position one\" when they open a sentence, so the verb still comes second, right after them, followed by the subject — the same verb-second rule as any other sentence opener.",
          examples: [
            ["Er hatte wenig Zeit, dennoch schaffte er es rechtzeitig.", "He had little time; nevertheless, he managed it in time."],
            ["Allerdings bleibt die Frage offen.", "However, the question remains open."],
            ["Folglich müssen wir den Plan ändern.", "Consequently, we have to change the plan."],
          ],
          note:
            "dennoch schaffte er es keeps verb-subject order after the connector — writing dennoch er schaffte es is a common near-native slip that still marks non-native writing.",
        },
        exercise: {
          prompt: "Fill in the blank:",
          sentence: "Er hatte wenig Zeit, ___ schaffte er es rechtzeitig.",
          options: ["dennoch", "deshalb", "weil"],
          correct: "dennoch",
        },
      },
      {
        id: "c1-4",
        title: "Stil & Register",
        desc: "Choosing formal or informal language",
        vocab: [["die Anrede", "the form of address"], ["umgangssprachlich", "colloquial"], ["angemessen", "appropriate"], ["formulieren", "to phrase"], ["die Nuance", "the nuance"], ["verbindlich", "courteous/binding"]],
        grammar: {
          rule: "Formal German often uses nominal style and impersonal phrasing, while everyday German favors direct verbs. Choosing between them is a question of register, not just correctness.",
          examples: [["Wir bitten um Ihr Verständnis.", "We ask for your understanding."], ["Bitte haben Sie Verständnis.", "Please understand."], ["Eine zeitnahe Rückmeldung wäre wünschenswert.", "A prompt reply would be appreciated."]],
          note: "At C1 level, sounding natural means matching the situation: a formal email should not sound like a chat message, even if both are grammatical.",
        },
        exercise: { prompt: "Choose the more formal phrasing:", sentence: "___", options: ["Wir bitten um Ihr Verständnis.", "Bitte versteh das.", "Verstehst du?"], correct: "Wir bitten um Ihr Verständnis." },
      },
      {
        id: "c1-5",
        title: "Indirekte Rede",
        desc: "Reporting what others say",
        vocab: [["behaupten", "to claim"], ["berichten", "to report"], ["angeblich", "allegedly"], ["zufolge", "according to"], ["die Quelle", "the source"], ["wiedergeben", "to reproduce/report"]],
        grammar: {
          rule: "Konjunktiv I is used in formal reporting to show distance from a statement: Er sagt, er habe keine Zeit. In everyday speech, indicative or Konjunktiv II is more common.",
          examples: [["Sie berichtet, sie habe den Vertrag gelesen.", "She reports that she has read the contract."], ["Der Minister erklärte, die Lage sei stabil.", "The minister stated that the situation was stable."], ["Laut der Quelle werde morgen entschieden.", "According to the source, a decision will be made tomorrow."]],
          note: "Konjunktiv I does not say that a claim is false; it signals that you are reporting it rather than asserting it yourself.",
        },
        exercise: { prompt: "Fill in the blank:", sentence: "Er sagt, er ___ keine Zeit.", options: ["habe", "hat", "hätte"], correct: "habe" },
      },
    ],
  },
};
