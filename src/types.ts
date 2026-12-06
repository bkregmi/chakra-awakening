export interface VivekanandaPhilosophy {
  overview: string;
  quotes: string[];
  teachingText: string;
  practiceInstructions: string;
}

export interface Chakra {
  id: number;
  name: string;
  sanskritName: string;
  englishName: string;
  color: string; // Tailwind class identifier, e.g., "emerald-500"
  colorHex: string; // Actual color hex value
  textColor: string; // Tailwind text class
  bgGradient: string; // Tailwind gradient background
  petalCount: number;
  element: string;
  seedMantra: string;
  frequency: number; // Solfeggio frequency (Hz)
  physicalLocation: string;
  focusText: string;
  imagePath: string;
  geometrySymbol: string;
  spiritualMeaning: string;
  balancedFeel: string[];
  unbalancedFeel: string[];
  vivekanandaPhilosophy: VivekanandaPhilosophy;
}

export const CHAKRAS_DATA: Chakra[] = [
  {
    id: 1,
    name: "Muladhara",
    sanskritName: "मूलाधार",
    englishName: "Root Chakra",
    color: "rose-600",
    colorHex: "#E11D48",
    textColor: "text-rose-400",
    bgGradient: "from-rose-950/40 to-stone-900/40",
    petalCount: 4,
    element: "Earth (Prithvi)",
    seedMantra: "LAM",
    frequency: 396,
    physicalLocation: "Base of the spinal column, near the coccygeal plexus",
    focusText: "Foundation, physical survival, stability, storage of mental impressions (Samskaras)",
    geometrySymbol: "Golden Square",
    spiritualMeaning: "The seat of the Kundalini energy, representing the dormant potential of the infinite spirit coiled at the root of existence.",
    balancedFeel: [
      "Security",
      "Humility",
      "Groundedness",
      "Stability",
      "High Vitality & Energy",
      "Optimal Weight",
      "Healthy Eating",
      "Proper Elimination"
    ],
    unbalancedFeel: [
      "Insecurity & Doubt",
      "Fear & Anxiety",
      "Instability",
      "Low Self-Esteem",
      "Anemia or Weakness",
      "Over or Under Weight",
      "Constipation"
    ],
    imagePath: "/images/chakra_1_muladhara_1783719564111.jpg",
    vivekanandaPhilosophy: {
      overview: "The foundation of all psychic and spiritual ascension. In Vivekananda's Raja Yoga, the Muladhara is the absolute warehouse where all our past impressions and sensations are stored in their latent form.",
      quotes: [
        "The center where all the residual sensations are stored is called the Muladhara-chakra, and the coiled-up energy of action is Kundalini, the sleeping Mother-energy.",
        "To awaken the Kundalini is the one and only way to attain divine wisdom, superconscious perception, and the realization of the spirit.",
        "When the Kundalini is aroused, it forces its passage through the Sushumna nadi, and as it opens center after center, a tremendous expansion of consciousness occurs."
      ],
      teachingText: "Swami Vivekananda explains that most human beings live with their spiritual energy locked in the Muladhara, where it manifests only as basic biological drives and physical desires. When a Yogi undergoes systematic mental and respiratory discipline (Pranayama), this stored-up energy is heated and awakened, starting its glorious upward journey along the spine.",
      practiceInstructions: "Sit erect. Focus your mind at the very base of the spine. Visualize a radiant red lotus with four petals, enclosing a brilliant golden square. Inhale slowly, feeling the cosmic breath (Prana) striking this root center. Chant the seed sound 'LAM' mentally or aloud, feeling the vibrations loosening the dormant power."
    }
  },
  {
    id: 2,
    name: "Svadhisthana",
    sanskritName: "स्वाधिष्ठान",
    englishName: "Sacral Chakra",
    color: "orange-500",
    colorHex: "#F97316",
    textColor: "text-orange-400",
    bgGradient: "from-orange-950/40 to-stone-900/40",
    petalCount: 6,
    element: "Water (Apas)",
    seedMantra: "VAM",
    frequency: 417,
    physicalLocation: "At the root of the organs of generation, lower abdomen",
    focusText: "Creativity, subconscious impulses, control of desires, purification of mental habits",
    geometrySymbol: "Silver Crescent Moon",
    spiritualMeaning: "The gateway of emotional purification, where raw subconscious waves (Vritti) are transformed into elevated creative and spiritual aspirations.",
    balancedFeel: [
      "Creative Expression",
      "Healthy Friendships & Connections",
      "Emotional Stability",
      "High Vitality",
      "Sensory Mastery",
      "Joy & Playfulness"
    ],
    unbalancedFeel: [
      "Emotional Turbulence",
      "Fear of Intimacy or Change",
      "Creative Blocks",
      "Depression & Apathy",
      "Codependency",
      "Sensory Overindulgence"
    ],
    imagePath: "/images/chakra_2_svadhisthana_1783719572734.jpg",
    vivekanandaPhilosophy: {
      overview: "The domain of subconscious habits and moral purification. Vivekananda emphasizes that our character is the sum total of our mental tendencies, which reside as latent currents in this sacral region.",
      quotes: [
        "Every work that we do, every movement of the body, every thought that we think, leaves a seed in the subconscious mind... these are what make up our character.",
        "We are what our thoughts have made us; so take care about what you think. Words are secondary. Thoughts live; they travel far.",
        "The mind is like a lake, and every thought is a ripple. We must learn to quiet the ripples so that the true Atman at the bottom can be seen."
      ],
      teachingText: "According to Swami Vivekananda, spiritual progress is impossible without complete mastery over creative and emotional energies (Ojas). Svadhisthana represents the stage where the seeker must deliberately redirect lower desires upward, sublimating sexual and sensory urges into spiritual intellect (Ojas Shakti), which serves as the fuel for higher meditation.",
      practiceInstructions: "Concentrate on the lower abdomen, just below the navel. Visualize a glowing orange lotus with six petals surrounding a shining silver crescent moon. Let the mind float like peaceful water. Breathe rhythmically, dissolving old subconscious habits, and chant the seed sound 'VAM'."
    }
  },
  {
    id: 3,
    name: "Manipura",
    sanskritName: "मणिपूर",
    englishName: "Solar Plexus Chakra",
    color: "amber-500",
    colorHex: "#F59E0B",
    textColor: "text-amber-400",
    bgGradient: "from-amber-950/40 to-stone-900/40",
    petalCount: 10,
    element: "Fire (Tejas)",
    seedMantra: "RAM",
    frequency: 528,
    physicalLocation: "Opposite the navel, in the solar plexus region",
    focusText: "Willpower, self-mastery, conversion of physical energy to spiritual power (Ojas)",
    geometrySymbol: "Red Inverted Triangle",
    spiritualMeaning: "The powerhouse of physical and vital energy, where digestion and outer forces are converted into inner spiritual dynamism.",
    balancedFeel: [
      "Strong Willpower & Self-Discipline",
      "Confidence & Inner Strength",
      "Warmth & Generosity",
      "Reliable & Responsible",
      "Healthy Digestion"
    ],
    unbalancedFeel: [
      "Low Self-Esteem & Weak Will",
      "Anger, Frustration & Aggression",
      "Need for Absolute Control",
      "Digestive Disorders",
      "Helplessness & Lethargy"
    ],
    imagePath: "/images/chakra_3_manipura_1783719580461.jpg",
    vivekanandaPhilosophy: {
      overview: "The throne of dynamic willpower and spiritual digestion. Vivekananda asserts that the Prana (vital force) governing physical strength and mental determination is concentrated in the solar plexus.",
      quotes: [
        "The infinite giant is there, and he is sleeping. You must wake him up. Arise, awake, and stop not till the goal is reached!",
        "Physical strength is indeed necessary, but spiritual strength of will is the supreme factor. A single strong will can move mountains.",
        "All the forces of the body, which we call Prana, can be gathered together, concentrated, and directed inward to achieve total self-governance."
      ],
      teachingText: "In Raja Yoga lectures, Swami Vivekananda describes the solar plexus as a critical station of vital governance. It is the seat of the fiery metabolic breath (Samana), which digests both food and experience. By mastering the Manipura chakra, the seeker transforms external ambition and aggression into unyielding spiritual determination and fearlessness.",
      practiceInstructions: "Establish your awareness in the solar plexus area behind the navel. See a ten-petaled golden-yellow lotus containing a burning, bright red inverted triangle. Inhale, filling this fire center with cosmic energy. Exhale, feeling strength radiating through every nerve. Chant 'RAM' with intense resolution."
    }
  },
  {
    id: 4,
    name: "Anahata",
    sanskritName: "अनाहत",
    englishName: "Heart Chakra",
    color: "emerald-500",
    colorHex: "#10B981",
    textColor: "text-emerald-400",
    bgGradient: "from-emerald-950/40 to-stone-900/40",
    petalCount: 12,
    element: "Air (Vayu)",
    seedMantra: "YAM",
    frequency: 639,
    physicalLocation: "At the heart, behind the sternum",
    focusText: "Unconditional love for Lord Radha-Krishna, Vrindavan Rupa Dhyana, divine ecstasy",
    geometrySymbol: "Golden-White Hexagram (Shatkona)",
    spiritualMeaning: "The throne of ultimate Prema and Bhakti, where Vrindavan blooms in the heart and the seeker becomes entirely absorbed in the beauty of Radha and Krishna.",
    balancedFeel: [
      "Unconditional Love (Prema)",
      "Deep Spiritual Bliss (Ananda)",
      "Compassion & Empathy",
      "Forgiveness & Tolerance",
      "Total Mind/Body Oblivion (Samadhi)",
      "Strong Immunity"
    ],
    unbalancedFeel: [
      "Separation & Loneliness",
      "Jealousy & Possessiveness",
      "Anger & Resentment",
      "Dryness of Heart",
      "Emotional Turbulence",
      "Circulatory Issues"
    ],
    imagePath: "/images/chakra_4_anahata_1783719587928.jpg",
    vivekanandaPhilosophy: {
      overview: "The sacred threshold of supreme love, Prema, and pure Bhakti. Vivekananda describes the heart as the center where the seeker is completely soaked and immersed in divine beauty and love, rising above all physical and intellectual bondages.",
      quotes: [
        "It is in the heart that the Lord resides. He is the witness of our thoughts, the thread on which all our lives are strung.",
        "Love is the only law of life. He who loves lives, he who is selfish is dying. Therefore, love for love's sake, because it is the only law of growth.",
        "At the heart center, the Yogi begins to hear the silent, unuttered, eternal music of the universe—the unstruck chord of spiritual union."
      ],
      teachingText: "According to Vivekananda, when Kundalini rises to the Anahata, the Yogi rises above purely physical and egoic struggles. The chest area becomes light, and a deep, boundless compassion for all living beings wells up naturally. Here, the intellectual path of Jnana and the emotional path of Bhakti converge in absolute, selfless adoration of the Divine inside all.",
      practiceInstructions: "Focus deeply on the center of your chest, within your heart lotus. Visualize the beautiful Vrindavan blooming inside. See Sri Radha-Krishna standing under the blossoming Kadamba tree by the gently flowing Yamuna, mesmerizing all cows, birds, and trees with the flute's melody. Breathe gently, forget the physical body, and chant 'YAM'."
    }
  },
  {
    id: 5,
    name: "Vishuddha",
    sanskritName: "विशुद्ध",
    englishName: "Throat Chakra",
    color: "cyan-500",
    colorHex: "#06B6D4",
    textColor: "text-cyan-400",
    bgGradient: "from-cyan-950/40 to-stone-900/40",
    petalCount: 16,
    element: "Space / Ether (Akasha)",
    seedMantra: "HAM",
    frequency: 741,
    physicalLocation: "At the throat, near the thyroid gland",
    focusText: "Expression of truth, cosmic space, purification of intellect, artistic creativity",
    geometrySymbol: "White Circle with Silver Inverted Triangle",
    spiritualMeaning: "The portal of absolute clarity, where all dualities and conflicts are purified into harmonious truth, leading to highly creative communication.",
    balancedFeel: [
      "Clear Communication",
      "Absolute Truthfulness",
      "Artistic Expression",
      "Active Listening",
      "Peaceful Self-Expression"
    ],
    unbalancedFeel: [
      "Difficulty Speaking Truth",
      "Gossiping & Deceit",
      "Fear of Speaking Out",
      "Shyness & Throat Congestion",
      "Hyper-Critical of Self & Others"
    ],
    imagePath: "/images/chakra_5_vishuddha_1783719599471.jpg",
    vivekanandaPhilosophy: {
      overview: "The center of cosmic ether and truth-consciousness. For Vivekananda, the Vishuddha is the seat of high discrimination, where the seeker communicates with the universe through the purified medium of speech and artistic sound.",
      quotes: [
        "Truth does not pay homage to any society, ancient or modern. Society has to pay homage to Truth or die.",
        "Devotion to truth is the one supreme virtue. When a man has practiced absolute truthfulness in thought, word, and deed, whatever he says becomes true.",
        "The fine vibrations of the Akasha (ether) are the carriers of spiritual thought. Purify your throat, your voice, and your mind to become a channel of divine truth."
      ],
      teachingText: "Swami Vivekananda teaches that the Vishuddha chakra is where the seeker's communication is refined. It represents the space element, symbolizing vastness and non-attachment. A purified throat center allows the speaker to utter words of power (Mantra-shakti) that can stir the souls of thousands, because they speak not from the small ego, but from the infinite space of truth.",
      practiceInstructions: "Focus your attention at the hollow of your throat. Visualize a beautiful turquoise-blue lotus with sixteen petals, enclosing a pure white circle. Breathe with a soft sound at the back of your throat. Chant 'HAM', feeling your voice vibrating in the vastness of cosmic space."
    }
  },
  {
    id: 6,
    name: "Ajna",
    sanskritName: "आज्ञा",
    englishName: "Third Eye Chakra",
    color: "indigo-600",
    colorHex: "#4F46E5",
    textColor: "text-indigo-400",
    bgGradient: "from-indigo-950/40 to-stone-900/40",
    petalCount: 2,
    element: "Mind (Manas)",
    seedMantra: "OM",
    frequency: 852,
    physicalLocation: "Between the eyebrows, at the cavernous plexus",
    focusText: "Intuition, supreme intellect, direct perception of Truth, self-realization",
    geometrySymbol: "Brilliant Inverted Triangle with Third Eye",
    spiritualMeaning: "The center of conscious command, where the mind transcends physical sensory limits to directly perceive the unity of life.",
    balancedFeel: [
      "Sharp Intuition & Wisdom",
      "Single-Pointed Concentration",
      "Mental Clarity & Focus",
      "Vivid Imagination",
      "Spiritual Insight"
    ],
    unbalancedFeel: [
      "Confusion & Indecision",
      "Cynicism & Intellectual Pride",
      "Lack of Focus",
      "Headaches & Nightmares",
      "Detachment from Reality"
    ],
    imagePath: "/images/chakra_6_ajna_1783719607854.jpg",
    vivekanandaPhilosophy: {
      overview: "The throne of intuition and superconscious vision. Vivekananda explains that in the Ajna chakra, the mind is concentrated into a single focal beam, piercing the veil of Maya to see things as they truly are.",
      quotes: [
        "The power of attention, when properly guided and directed to the internal world, will analyze the mind, and illumine for us the very depths of our soul.",
        "The mind concentrated is a lamp. It shows us everything, even the most hidden truths of nature, and reveals the spiritual light within.",
        "At the center between the eyebrows, the seeker transcends the senses. The mind operates directly, without the instrument of physical eyes."
      ],
      teachingText: "In his practical guides on Raja Yoga, Swami Vivekananda explains that concentration (Dharana) at the space between the eyebrows is the swiftest way to quiet the intellect. When the Kundalini reaches the Ajna, the illusions of name, form, and separation begin to dissolve. The Yogi develops direct spiritual insight, or 'Pratibha'—the light of supreme intuition that makes one master of oneself.",
      practiceInstructions: "Direct your internal gaze to the space between your eyebrows. Visualize a deep indigo lotus with only two petals, holding a shining white inverted triangle enclosing a radiant third eye. Keep your body perfectly still. Chant the cosmic sound 'OM' slowly, letting it dissolve all thought."
    }
  },
  {
    id: 7,
    name: "Sahasrara",
    sanskritName: "सहस्रार",
    englishName: "Crown Chakra",
    color: "violet-600",
    colorHex: "#7C3AED",
    textColor: "text-violet-400",
    bgGradient: "from-violet-950/40 to-stone-900/40",
    petalCount: 1000,
    element: "Cosmic Consciousness (Atman)",
    seedMantra: "SILENT",
    frequency: 963,
    physicalLocation: "The crown of the head, cerebral cortex",
    focusText: "Absolute liberation (Samadhi), union of Soul and Cosmos, infinite peace",
    geometrySymbol: "Pure Radiant Circle of Light",
    spiritualMeaning: "The destination of the spiritual journey, where the individual soul (Jivatman) merges with the supreme ocean of consciousness (Paramatman).",
    balancedFeel: [
      "Spiritual Connection",
      "Infinite Peace",
      "Cosmic Wisdom",
      "Open-Mindedness",
      "Divine Consciousness"
    ],
    unbalancedFeel: [
      "Spiritual Cynicism & Denial",
      "Alienation & Isolation",
      "Apathy & Meaninglessness",
      "Rigid Dogmatic Beliefs",
      "Cognitive Fog"
    ],
    imagePath: "/images/chakra_7_sahasrara_1783719615478.jpg",
    vivekanandaPhilosophy: {
      overview: "The summit of Raja Yoga and spiritual evolution. Swami Vivekananda describes the Sahasrara as the final stage of Samadhi—absolute union, where all dualities and bondages vanish forever.",
      quotes: [
        "When the Kundalini reaches the Sahasrara... the Yogi becomes free. There is no more birth or death, no more pain or pleasure. The soul shines in its own native, infinite glory.",
        "I am neither the mind, nor the intellect, nor the ego... I am existence absolute, knowledge absolute, bliss absolute (Chidananda Rupa Shivoham).",
        "The ocean of infinite energy has been reached, the bubble has burst and merged into the vast sea. This is the state of Nirvikalpa Samadhi."
      ],
      teachingText: "In the ultimate chapters of Raja Yoga, Swami Vivekananda details the state of Samadhi. When the Kundalini reaches the Sahasrara, the brain becomes a center of immense spiritual force. The individual consciousness expands to encompass the entire cosmos. The seeker realizes they were never the limited body or mind, but the birthless, deathless, infinite Atman.",
      practiceInstructions: "Focus your awareness slightly above the crown of your head. Visualize a majestic, infinite thousand-petaled violet and pure white lotus, blooming in a field of divine, blindingly brilliant light. Breathe in a completely relaxed, effortless state. Sit in absolute silence, letting go of all identification with your body and mind."
    }
  }
];
