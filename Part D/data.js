// =============================================================================
//TODO     data.js — Du lieu bai doc va cau hinh
// =============================================================================
//
// PASSAGE: Social media issues
// Grade 11 — Unit 9: Social Issues
// =============================================================================

var PASSAGE = {
  meta: {
    passageId: "g11-u9-social-media-issues",
    title: "Social media issues",
    subtitle: "Grade 11 – Unit 9: Social Issues",
    unit: "G11 · Unit 9",
    grade: "Reading",
    audioFile: "Part D/Para-D.mp3",
    estimatedDuration: null,
    imageFile: "Part D/Image-D.jpg",
  },

  // ─── Mang tu ─────────────────────────────────────────────────────────────
  words: [
    // ── Title ────────────────────────────────────────────────────────────
    // indices 0–2
    { w: "SOCIAL", hl: "header" },
    { w: "MEDIA", hl: "header" },
    { w: "ISSUES", hl: "header" },

    // ── Paragraph 1 — Intro: benefits & harms of social media ───────────

    // Sentence 1: indices 3–18
    { w: "It", p: true },
    { w: "is" },
    { w: "hard", hl: "adj" },
    { w: "to" },
    { w: "imagine", hl: "verb" },
    { w: "a" },
    { w: "Gen" },
    { w: "Z" },
    { w: "teenager" },
    { w: "growing", hl: "verb" },
    { w: "up" },
    { w: "without" },
    { w: "smartphones", hl: "noun" },
    { w: "and" },
    { w: "social", hl: "adj" },
    { w: "media.", hl: "noun" },

    // Sentence 2: indices 19–36
    { w: "However," },
    { w: "while" },
    { w: "these" },
    { w: "sites", hl: "noun" },
    { w: "provide", hl: "verb" },
    { w: "entertainment", hl: "noun" },
    { w: "and" },
    { w: "ways" },
    { w: "to" },
    { w: "connect", hl: "verb" },
    { w: "with" },
    { w: "people," },
    { w: "they" },
    { w: "can" },
    { w: "also" },
    { w: "harm", hl: "verb" },
    { w: "young" },
    { w: "people." },

    // ── Paragraph 2 — Risks: cyberbullying, confidence, bad content ─────

    // Sentence 3: indices 37–45
    { w: "One", p: true },
    { w: "of" },
    { w: "the" },
    { w: "risks", hl: "noun" },
    { w: "is" },
    { w: "cyberbullying,", hl: "noun" },
    { w: "especially" },
    { w: "body", hl: "noun" },
    { w: "shaming.", hl: "noun" },

    // Sentence 4: indices 46–65
    { w: "Social", hl: "adj" },
    { w: "media", hl: "noun" },
    { w: "users", hl: "noun" },
    { w: "often" },
    { w: "hide", hl: "verb" },
    { w: "their" },
    { w: "identities", hl: "noun" },
    { w: "online," },
    { w: "so" },
    { w: "it" },
    { w: "is" },
    { w: "easier" },
    { w: "for" },
    { w: "them" },
    { w: "to" },
    { w: "post", hl: "verb" },
    { w: "offensive", hl: "adj" },
    { w: "comments", hl: "noun" },
    { w: "or" },
    { w: "images.", hl: "noun" },

    // Sentence 5: indices 66–74
    { w: "Social" },
    { w: "media" },
    { w: "can" },
    { w: "also" },
    { w: "make" },
    { w: "teens" },
    { w: "feel" },
    { w: "less", hl: "adv" },
    { w: "confident.", hl: "adj" },

    // Sentence 6: indices 75–109
    { w: "As" },
    { w: "images" },
    { w: "of" },
    { w: "paper-thin", hl: "adj" },
    { w: "models", hl: "noun" },
    { w: "and" },
    { w: "glamorous", hl: "adj" },
    { w: "'influencers'", hl: "noun" },
    { w: "with" },
    { w: "expensive", hl: "adj" },
    { w: "cars", hl: "noun" },
    { w: "and" },
    { w: "clothes", hl: "noun" },
    { w: "are" },
    { w: "everywhere," },
    { w: "teenagers" },
    { w: "start" },
    { w: "thinking" },
    { w: "that" },
    { w: "being" },
    { w: "slim", hl: "adj" },
    { w: "and" },
    { w: "rich" },
    { w: "is" },
    { w: "the" },
    { w: "only" },
    { w: "way" },
    { w: "to" },
    { w: "be" },
    { w: "accepted", hl: "verb" },
    { w: "in" },
    { w: "society", hl: "noun" },
    { w: "and" },
    { w: "become", hl: "verb" },
    { w: "successful.", hl: "adj" },

    // Sentence 7: indices 110–128
    { w: "In" },
    { w: "addition," },
    { w: "there" },
    { w: "is" },
    { w: "a" },
    { w: "risk", hl: "noun" },
    { w: "that" },
    { w: "they" },
    { w: "meet" },
    { w: "bad" },
    { w: "people" },
    { w: "online," },
    { w: "as" },
    { w: "well" },
    { w: "as" },
    { w: "come", hl: "verb" },
    { w: "across", hl: "verb" },
    { w: "harmful", hl: "adj" },
    { w: "content.", hl: "noun" },

    // ── Paragraph 3 — Staying safe: roles of parents & teachers ─────────

    // Sentence 8: indices 129–143
    { w: "Parents", p: true },
    { w: "can't" },
    { w: "ban", hl: "verb" },
    { w: "teenagers" },
    { w: "from" },
    { w: "social", hl: "adj" },
    { w: "networks", hl: "noun" },
    { w: "because" },
    { w: "it" },
    { w: "is" },
    { w: "actually" },
    { w: "impossible", hl: "adj" },
    { w: "to" },
    { w: "do" },
    { w: "so." },

    // Sentence 9: indices 144–153
    { w: "Therefore," },
    { w: "young" },
    { w: "people" },
    { w: "should" },
    { w: "learn" },
    { w: "how" },
    { w: "to" },
    { w: "stay", hl: "verb" },
    { w: "safe", hl: "adj" },
    { w: "online." },

    // Sentence 10: indices 154–177
    { w: "Parents" },
    { w: "and" },
    { w: "teachers" },
    { w: "play", hl: "verb" },
    { w: "an" },
    { w: "essential", hl: "adj" },
    { w: "role", hl: "noun" },
    { w: "here" },
    { w: "as" },
    { w: "knowing" },
    { w: "how" },
    { w: "their" },
    { w: "children" },
    { w: "and" },
    { w: "students" },
    { w: "use" },
    { w: "the" },
    { w: "Internet" },
    { w: "is" },
    { w: "essential", hl: "adj" },
    { w: "for" },
    { w: "protecting", hl: "verb" },
    { w: "them" },
    { w: "online." },
  ],

  // ─── Timestamps thu cong (tuy chon) ──────────────────────────────────────
  manualTimestamps: [],

  // ─── Sentences ────────────────────────────────────────────────────────────
  sentences: [
    { start: 0,   end: 2   },  // SOCIAL MEDIA ISSUES (title)
    { start: 3,   end: 18  },  // It is hard to imagine... social media.
    { start: 19,  end: 36  },  // However, while these sites provide... young people.
    { start: 37,  end: 45  },  // One of the risks is cyberbullying... body shaming.
    { start: 46,  end: 65  },  // Social media users often hide... comments or images.
    { start: 66,  end: 74  },  // Social media can also make teens feel less confident.
    { start: 75,  end: 109 },  // As images of paper-thin models... become successful.
    { start: 110, end: 128 },  // In addition, there is a risk... harmful content.
    { start: 129, end: 143 },  // Parents can't ban teenagers... to do so.
    { start: 144, end: 153 },  // Therefore, young people... stay safe online.
    { start: 154, end: 177 },  // Parents and teachers play... them online.
  ],

  // ─── Calibration anchors ──────────────────────────────────────────────────
  calibrationAnchors: [
    { idx: 0,   label: "SOCIAL MEDIA ISSUES" },
    { idx: 3,   label: "It is hard to imagine a Gen Z teenager..." },
    { idx: 19,  label: "However, while these sites provide entertainment..." },
    { idx: 37,  label: "One of the risks is cyberbullying..." },
    { idx: 46,  label: "Social media users often hide their identities..." },
    { idx: 66,  label: "Social media can also make teens feel less confident." },
    { idx: 75,  label: "As images of paper-thin models and glamorous..." },
    { idx: 110, label: "In addition, there is a risk that they meet bad people..." },
    { idx: 129, label: "Parents can't ban teenagers from social networks..." },
    { idx: 144, label: "Therefore, young people should learn how to stay safe online." },
    { idx: 154, label: "Parents and teachers play an essential role..." },
  ],
};


// =============================================================================
//TODO    MODE_DATA — Data cho cac mode khac
// =============================================================================

var MODE_DATA = {

  // ─── Fill in the Blank ─────────────────────────────────────────────────────
  fillBlank: {
    levels: {
      1: {
        variants: {
          vocab: { label: '📝 Adjectives & Adverbs', gapTypes: ['adj', 'adv'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      2: {
        variants: {
          vocab: { label: '📝 Verbs', gapTypes: ['verb'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      3: {
        variants: {
          vocab: { label: '📝 Nouns', gapTypes: ['noun'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
      'hw': {
        variants: {
          vocab: { label: '📝 Nouns & Verbs', gapTypes: ['noun', 'verb'] },
        },
        defaultVariant: 'vocab',
        maxReplays: 3,
      },
    },
  },



  //TODO ─── True / False / Not Given ──────────────────────────────────────────────
  tfng: {
    levels: {

      //* ── Level 1 — Basic recall ────────────────────────────────────────────
      1: {
        questions: [
          {
            id: 1,
            text: "It is easy to imagine a Gen Z teenager growing up without smartphones.",
            answer: "FALSE",
            explanation: "The text says 'It is hard to imagine a Gen Z teenager growing up without smartphones and social media.'",
            highlight: [3, 18],
          },
          {
            id: 2,
            text: "Social media sites provide entertainment and ways to connect with people.",
            answer: "TRUE",
            explanation: "'while these sites provide entertainment and ways to connect with people, they can also harm young people.'",
            highlight: [19, 36],
          },
          {
            id: 3,
            text: "One of the risks of social media is cyberbullying.",
            answer: "TRUE",
            explanation: "'One of the risks is cyberbullying, especially body shaming.'",
            highlight: [37, 45],
          },
          {
            id: 4,
            text: "Social media users always use their real names online.",
            answer: "FALSE",
            explanation: "The text says 'Social media users often hide their identities online.'",
            highlight: [46, 65],
          },
          {
            id: 5,
            text: "Parents can easily ban teenagers from social networks.",
            answer: "FALSE",
            explanation: "The text says 'Parents can't ban teenagers from social networks because it is actually impossible to do so.'",
            highlight: [129, 143],
          },
        ],
      },

      //* ── Level 2 — Inference & paraphrase ─────────────────────────────────
      2: {
        questions: [
          {
            id: 1,
            text: "Hiding identities online makes it easier to post offensive content.",
            answer: "TRUE",
            explanation: "'Social media users often hide their identities online, so it is easier for them to post offensive comments or images.'",
            highlight: [46, 65],
          },
          {
            id: 2,
            text: "Social media can make teenagers feel less confident about themselves.",
            answer: "TRUE",
            explanation: "'Social media can also make teens feel less confident.'",
            highlight: [66, 74],
          },
          {
            id: 3,
            text: "All influencers on social media are honest about their real lives.",
            answer: "NOT GIVEN",
            explanation: "The text describes 'glamorous influencers' but does not say whether they are honest.",
            highlight: [75, 109],
          },
          {
            id: 4,
            text: "Teenagers may encounter bad people and harmful content online.",
            answer: "TRUE",
            explanation: "'there is a risk that they meet bad people online, as well as come across harmful content.'",
            highlight: [110, 128],
          },
          {
            id: 5,
            text: "Parents and teachers have no role in protecting teenagers online.",
            answer: "FALSE",
            explanation: "The text says 'Parents and teachers play an essential role here.'",
            highlight: [154, 177],
          },
        ],
      },

      //* ── Level 3 — Close reading & traps ──────────────────────────────────
      3: {
        questions: [
          {
            id: 1,
            text: "Social media only harms young people and has no benefits.",
            answer: "FALSE",
            explanation: "The text says sites 'provide entertainment and ways to connect with people' but they 'can also harm young people' — both sides are mentioned.",
            highlight: [19, 36],
          },
          {
            id: 2,
            text: "Body shaming is mentioned as an example of cyberbullying.",
            answer: "TRUE",
            explanation: "'One of the risks is cyberbullying, especially body shaming.'",
            highlight: [37, 45],
          },
          {
            id: 3,
            text: "The passage says teenagers should stop using the Internet completely.",
            answer: "FALSE",
            explanation: "The text says young people should 'learn how to stay safe online' — not stop using the Internet.",
            highlight: [144, 153],
          },
          {
            id: 4,
            text: "Being slim and rich is truly the only way to be successful in society.",
            answer: "FALSE",
            explanation: "The text says teenagers 'start thinking that being slim and rich is the only way' — this is their false belief, not a fact.",
            highlight: [75, 109],
          },
          {
            id: 5,
            text: "Parents should monitor their children's Internet use every minute of the day.",
            answer: "NOT GIVEN",
            explanation: "The text says parents should know 'how their children use the Internet', but it does not say they should monitor them every minute.",
            highlight: [154, 177],
          },
        ],
      },

      // ── Homework — Micro-unit T/F ─────────────────────────────────────
      'hw': {
        questions: [
          {
            id: 1,
            text: "It is hard to imagine a Gen Z teenager without social media.",
            answer: "TRUE",
            explanation: "'It is hard to imagine a Gen Z teenager growing up without smartphones and social media.'",
            highlight: [3, 18],
          },
          {
            id: 2,
            text: "Social media sites have both good and bad effects on young people.",
            answer: "TRUE",
            explanation: "The sites 'provide entertainment and ways to connect' but 'can also harm young people.'",
            highlight: [19, 36],
          },
          {
            id: 3,
            text: "Cyberbullying is one of the risks of social media.",
            answer: "TRUE",
            explanation: "'One of the risks is cyberbullying, especially body shaming.'",
            highlight: [37, 45],
          },
          {
            id: 4,
            text: "Hiding identities online makes people post nicer comments.",
            answer: "FALSE",
            explanation: "The text says it makes it 'easier for them to post offensive comments or images.'",
            highlight: [46, 65],
          },
          {
            id: 5,
            text: "Images of paper-thin models make teens feel more confident.",
            answer: "FALSE",
            explanation: "'Social media can also make teens feel less confident' because of these images.",
            highlight: [66, 74],
          },
          {
            id: 6,
            text: "Teenagers may come across harmful content online.",
            answer: "TRUE",
            explanation: "'there is a risk that they... come across harmful content.'",
            highlight: [110, 128],
          },
          {
            id: 7,
            text: "Parents can easily stop teens from using social networks.",
            answer: "FALSE",
            explanation: "The text says 'Parents can't ban teenagers from social networks because it is actually impossible to do so.'",
            highlight: [129, 143],
          },
          {
            id: 8,
            text: "Young people should learn how to stay safe online.",
            answer: "TRUE",
            explanation: "'young people should learn how to stay safe online.'",
            highlight: [144, 153],
          },
          {
            id: 9,
            text: "Parents and teachers play an essential role in online safety.",
            answer: "TRUE",
            explanation: "'Parents and teachers play an essential role here.'",
            highlight: [154, 177],
          },
          {
            id: 10,
            text: "Teachers don't need to know how students use the Internet.",
            answer: "FALSE",
            explanation: "The text says knowing 'how their children and students use the Internet is essential for protecting them online.'",
            highlight: [154, 177],
          },
        ],
      },
    },
  },



  //TODO  ─── Gap-Fill ──────────────────────────────────────────────────────────────
  gapfill: {
    levels: {

      //* ── Level 1 — Key content words ───────────────────────────────────────
      1: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "It is", blank: "hard", after: "to imagine a Gen Z teenager without social media.", highlight: [5, 5] },
          { sentence: "These sites provide entertainment and ways to", blank: "connect", after: "with people.", highlight: [28, 28] },
          { sentence: "One of the risks is", blank: "cyberbullying", after: ", especially body shaming.", highlight: [42, 42] },
          { sentence: "Social media can also make teens feel less", blank: "confident", after: ".", highlight: [74, 74] },
          { sentence: "Parents and teachers play an essential", blank: "role", after: "in protecting teens online.", highlight: [160, 160] },
        ],
      },

      //* ── Level 2 — Different words, more variety ───────────────────────────
      2: {
        instruction: "Complete each sentence with NO MORE THAN TWO WORDS from the passage.",
        items: [
          { sentence: "Social media sites provide", blank: "entertainment", after: "and ways to connect with people.", highlight: [24, 24] },
          { sentence: "Users often", blank: "hide", after: "their identities online.", highlight: [50, 50] },
          { sentence: "It is easier for them to post offensive comments or", blank: "images", after: ".", highlight: [65, 65] },
          { sentence: "There is a risk that they come across", blank: "harmful content", after: ".", highlight: [127, 128] },
          { sentence: "Young people should learn how to stay", blank: "safe", after: "online.", highlight: [152, 152] },
        ],
      },

      //* ── Level 3 — Harder words, less obvious context ──────────────────────
      3: {
        instruction: "Complete each sentence with ONE WORD ONLY from the passage.",
        items: [
          { sentence: "Social media sites can also", blank: "harm", after: "young people.", highlight: [34, 34] },
          { sentence: "Images of paper-thin models and", blank: "glamorous", after: "influencers are everywhere.", highlight: [81, 81] },
          { sentence: "Teenagers think being slim and rich is the only way to be", blank: "accepted", after: "in society.", highlight: [104, 104] },
          { sentence: "It is actually", blank: "impossible", after: "for parents to ban teenagers from social networks.", highlight: [140, 140] },
          { sentence: "Knowing how children use the Internet is essential for", blank: "protecting", after: "them online.", highlight: [175, 175] },
        ],
      },

      // ── Homework — Micro-unit Gap-Fill ──────────────────────────────────
      'hw': {
        instruction: "Complete each sentence with ONE WORD from the passage.",
        items: [
          { sentence: "It is hard to ______ a Gen Z teenager without social media.", blank: "imagine", after: "", highlight: [7, 7] },
          { sentence: "Social media sites can ______ young people.", blank: "harm", after: "", highlight: [34, 34] },
          { sentence: "One of the risks is ______.", blank: "cyberbullying", after: "", highlight: [42, 42] },
          { sentence: "Social media users often ______ their identities online.", blank: "hide", after: "", highlight: [50, 50] },
          { sentence: "Images of paper-thin ______ are everywhere.", blank: "models", after: "", highlight: [79, 79] },
          { sentence: "Parents can't ______ teenagers from social networks.", blank: "ban", after: "", highlight: [131, 131] },
          { sentence: "Parents and teachers play an ______ role.", blank: "essential", after: "", highlight: [159, 159] },
        ],
      },
    },
  },



  //TODO ─── Multiple Choice ───────────────────────────────────────────────────────
  mcq: {
    levels: {

      //* ── Level 1 — Basic comprehension ─────────────────────────────────────
      1: {
        questions: [
          {
            text: "According to the passage, what do social media sites provide?",
            options: ["Only harmful content", "Entertainment and ways to connect", "Free smartphones", "Homework help"],
            correct: 1,
          },
          {
            text: "What is mentioned as a form of cyberbullying?",
            options: ["Body shaming", "Physical fighting", "Stealing money", "Noisy classrooms"],
            correct: 0,
          },
          {
            text: "Why is it easier for social media users to post offensive content?",
            options: ["Because they are rich", "Because they hide their identities online", "Because they are teachers", "Because they use smartphones"],
            correct: 1,
          },
          {
            text: "How do images of models and influencers make teens feel?",
            options: ["More confident", "Happier", "Less confident", "Richer"],
            correct: 2,
          },
          {
            text: "Why can't parents ban teenagers from social networks?",
            options: ["Because it costs too much", "Because it is actually impossible to do so", "Because teachers don't allow it", "Because teens don't use them"],
            correct: 1,
          },
          {
            text: "Who plays an essential role in protecting teens online?",
            options: ["Only the government", "Only social media companies", "Parents and teachers", "Only friends"],
            correct: 2,
          },
        ],
      },

      //* ── Level 2 — Vocabulary & usage ──────────────────────────────────────
      2: {
        questions: [
          {
            text: "The word 'harm' in the passage is closest in meaning to:",
            options: ["Help", "Hurt", "Teach", "Ignore"],
            correct: 1,
          },
          {
            text: "What does 'hide their identities' mean?",
            options: ["Share personal information", "Keep who they really are secret", "Use real names", "Delete accounts"],
            correct: 1,
          },
          {
            text: "The word 'offensive' means:",
            options: ["Kind and polite", "Rude and hurtful", "Funny", "Educational"],
            correct: 1,
          },
          {
            text: "'Paper-thin' is used to describe models as:",
            options: ["Made of paper", "Extremely thin", "Tall", "Short"],
            correct: 1,
          },
          {
            text: "'Come across' in the passage means:",
            options: ["Run away from", "Encounter by chance", "Cross the road", "Communicate with"],
            correct: 1,
          },
          {
            text: "The word 'essential' means:",
            options: ["Optional", "Very important", "Boring", "Difficult"],
            correct: 1,
          },
        ],
      },

      //* ── Level 3 — Analysis & inference ────────────────────────────────────
      3: {
        questions: [
          {
            text: "What is the main purpose of this passage?",
            options: ["To promote social media", "To discuss problems with social media and how to stay safe", "To describe famous influencers", "To advertise smartphones"],
            correct: 1,
          },
          {
            text: "Why does the author mention paper-thin models and glamorous influencers?",
            options: ["To recommend them", "To explain why teens may feel less confident", "To list famous people", "To promote fashion"],
            correct: 1,
          },
          {
            text: "The passage implies that social media's effect on teenagers is:",
            options: ["Completely positive", "Completely negative", "Both positive and negative", "Not important"],
            correct: 2,
          },
          {
            text: "Which statement best reflects the author's view?",
            options: ["Teenagers should never use social media", "Teenagers should learn to use social media safely", "Parents should ban all technology", "Social media has no real risks"],
            correct: 1,
          },
          {
            text: "What can be inferred about teenagers' self-image?",
            options: ["Social media has no influence on it", "Social media can negatively affect it", "Teens always feel confident", "Only models affect teen self-image"],
            correct: 1,
          },
          {
            text: "Why does the author say parents and teachers play an 'essential' role?",
            options: ["Because they make the rules", "Because knowing how teens use the Internet helps protect them", "Because they pay for the Internet", "Because teens listen to them"],
            correct: 1,
          },
        ],
      },

      // ── Homework — Mixed MCQ ─────────────────────────────────────────────
      'hw': {
        questions: [
          // Gap-fill MCQ
          {
            text: "Social media sites can ______ young people.",
            options: ["help only", "harm", "ignore", "teach"],
            correct: 1,
          },
          {
            text: "Users often ______ their identities online.",
            options: ["show", "hide", "share", "write"],
            correct: 1,
          },
          {
            text: "Social media can make teens feel less ______.",
            options: ["tired", "confident", "happy", "sleepy"],
            correct: 1,
          },
          {
            text: "Parents can't ______ teenagers from social networks.",
            options: ["teach", "help", "ban", "save"],
            correct: 2,
          },
          // Word Meaning
          {
            text: "'Imagine' means:",
            options: ["to forget", "to picture in your mind", "to speak loudly", "to read"],
            correct: 1,
          },
          {
            text: "'Offensive' means:",
            options: ["polite", "rude and hurtful", "friendly", "funny"],
            correct: 1,
          },
          {
            text: "'Glamorous' means:",
            options: ["simple", "attractive and exciting", "boring", "ugly"],
            correct: 1,
          },
          {
            text: "'Impossible' means:",
            options: ["very easy", "not able to happen", "fun", "required"],
            correct: 1,
          },
          // Paraphrase
          {
            text: "'It is hard to imagine a Gen Z teenager without social media' means:",
            options: ["Gen Z teens don't use social media", "Social media is a big part of Gen Z teens' lives", "Teens hate social media", "Social media is new"],
            correct: 1,
          },
          {
            text: "'Come across harmful content' means:",
            options: ["Create bad content", "Encounter bad content by chance", "Hide from bad content", "Write comments on content"],
            correct: 1,
          },
          {
            text: "'Parents and teachers play an essential role' means:",
            options: ["Parents and teachers act in a play", "Parents and teachers are very important", "Parents and teachers are optional", "Parents and teachers play games"],
            correct: 1,
          },
          {
            text: "'Stay safe online' means:",
            options: ["Never use the Internet", "Use the Internet in a safe way", "Stay at home", "Go offline forever"],
            correct: 1,
          },
        ],
      },
    },
  },



  //TODO ─── Information Scanning ──────────────────────────────────────────────────
  scanning: {
    levels: {

      //* ── Level 1 — Direct retrieval ────────────────────────────────────────
      1: {
        instruction: "Find the answer in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "What two things do social media sites provide?",
            answer: "Entertainment and ways to connect with people.",
          },
          {
            text: "What is one risk of social media mentioned in the passage?",
            answer: "Cyberbullying (especially body shaming).",
          },
          {
            text: "Who plays an essential role in protecting teens online?",
            answer: "Parents and teachers.",
          },
        ],
      },

      //* ── Level 2 — Word-level scanning ─────────────────────────────────────
      2: {
        instruction: "Find the exact word or phrase in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "Find the adjective that describes the kind of models whose images are everywhere online.",
            answer: "paper-thin",
          },
          {
            text: "What word describes the kind of content teenagers may come across online?",
            answer: "harmful",
          },
          {
            text: "What two words describe why teens think they need to be a certain way to succeed?",
            answer: "slim and rich",
          },
        ],
      },

      //* ── Level 3 — Phrase retrieval & paraphrase ───────────────────────────
      3: {
        instruction: "Find the answer in the passage using your own words where needed. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "Why is it easier for social media users to post offensive comments or images?",
            answer: "Because they often hide their identities online.",
          },
          {
            text: "Why can't parents simply ban teenagers from social networks?",
            answer: "Because it is actually impossible to do so.",
          },
          {
            text: "According to the passage, what three main risks do teenagers face on social media?",
            answer: "Cyberbullying (body shaming), losing confidence from images of paper-thin models and glamorous influencers, and meeting bad people or coming across harmful content.",
          },
        ],
      },

      // ── Homework — Info Scanning ──────────────────────────────────────────
      'hw': {
        instruction: "Find the answer in the passage. Write it, then click 'Reveal' to check.",
        questions: [
          {
            text: "What can social media sites also do to young people?",
            answer: "harm them",
          },
          {
            text: "What is especially mentioned as a form of cyberbullying?",
            answer: "body shaming",
          },
          {
            text: "What do social media users often hide online?",
            answer: "their identities",
          },
          {
            text: "How do images of paper-thin models make teens feel?",
            answer: "less confident",
          },
          {
            text: "Why can't parents ban teens from social networks?",
            answer: "it is actually impossible to do so",
          },
          {
            text: "Find a word that means 'hurt or damage'.",
            answer: "harm",
          },
          {
            text: "Find a word that means 'very important'.",
            answer: "essential",
          },
        ],
      },
    },
  },

};
