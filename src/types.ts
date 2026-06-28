/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Schedule interface
export interface ScheduleItem {
  id: string;
  time: string;
  task: string;
  category: "study" | "workout" | "routine" | "personal";
}

// Private digital note interface
export interface DigitalNote {
  id: string;
  title: string;
  content: string;
  date: string;
  category: "general" | "formula" | "reflection";
}

// Period log interface
export interface PeriodLog {
  id: string;
  startDate: string;
  endDate: string;
  symptoms: string[];
  flow: "light" | "medium" | "heavy";
  notes?: string;
}

// Alarm interface
export interface RoutineAlarm {
  id: string;
  time: string;
  label: string;
  active: boolean;
  repeatDays: string[]; // e.g. ["Mon", "Tue"]
}

// --- HARDCODED DATA ARRAYS ---

export interface BibleVerse {
  verse: string;
  reference: string;
  sermon: string;
}

export const BIBLE_VERSES: BibleVerse[] = [
  {
    verse: "She is clothed with strength and dignity; she can laugh at the days to come.",
    reference: "Proverbs 31:25",
    sermon: "Dear Eyram, God made you with immense resilience and elegant grace. You do not need to fear the future because He is already there, paving your path. Walk with your head high today!"
  },
  {
    verse: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
    reference: "Jeremiah 29:11",
    sermon: "Your journey in Agricultural Engineering and life is fully secure in His hands. Keep doing your absolute best; His layout for your success is grander than your wildest dreams!"
  },
  {
    verse: "The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?",
    reference: "Psalm 27:1",
    sermon: "Whenever those little anxieties try to whisper in your ear, remember who holds your hand. You are a daughter of the Most High God, blessed with sound wisdom and a mighty spirit!"
  },
  {
    verse: "God is within her, she will not fall; God will help her at break of day.",
    reference: "Psalm 46:5",
    sermon: "No matter how tough the university workload gets, or how intense the study blocks feel, God's strength is inside you. Sleep in peace and wake up empowered!"
  },
  {
    verse: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
    reference: "Proverbs 3:5-6",
    sermon: "Eyram, your intellect is amazing, but matching it with divine trust makes you completely unstoppable. Let Him guide your career, your engineering designs, and your heart."
  }
];

export interface TeasingCompliment {
  text: string;
  emoji: string;
}

export const TEASING_COMPLIMENTS: TeasingCompliment[] = [
  { text: "Beautiful Eyram, you're so smart that even your calculator gets jealous when you solve Agricultural Engineering math. Lol! 😘", emoji: "😉" },
  { text: "Argh! How is it possible for one girl to have 100% beauty, 100% brains, and still be the coolest person on Earth? Oops, you're just built different! 😂", emoji: "❤️" },
  { text: "Lady, your smile is brighter than a high-tech solar-powered greenhouse at peak afternoon sunshine! Awwn... 😍", emoji: "✨" },
  { text: "You're an absolute Queen. Even on days when you feel like 'Argh! why is this formula so hard?', you crush it like a total boss! 👑", emoji: "💅" },
  { text: "Let's be honest, Eyram: you drive me crazy in the best way possible. Your laugh is literally music, and your wisdom is pure gold! 😘", emoji: "🥰" },
  { text: "Oops! Did it hurt when you fell from heaven? Or did you just land smoothly like a high-precision GPS-guided farm drone? 😂🤣", emoji: "✈️" },
  { text: "Cutie, you are legally forbidden from looking this pretty while studying soil mechanics. It is simply unfair to the rest of the classroom! Lol! 😘", emoji: "🌸" }
];

export interface FunnyJoke {
  setup: string;
  punchline: string;
}

export const FUNNY_JOKES: FunnyJoke[] = [
  {
    setup: "Why did the premium human hair wig fly away when you walked into the room?",
    punchline: "Because your radiant beauty literally blew its tracks right off! Awwn, oops! 🤣😂"
  },
  {
    setup: "Why did the high-end lace front wig submit a formal job application to you?",
    punchline: "It said, 'Please hire me to sit on Eyram's head, I want to experience true royalty!' Lol! 😘"
  },
  {
    setup: "What happens when you wear a stunning new wig to your Agricultural Engineering presentation?",
    punchline: "The professor forgets the syllabus entirely, and the wig receives a grade of A+ for absolute perfection! 😂"
  },
  {
    setup: "Why is your nose the absolute smartest organ in your body?",
    punchline: "Because it instantly smells when someone is trying to play games with you, and it says, 'Argh! Not on my watch!' 🤣"
  },
  {
    setup: "Why did the perfume bottle start sweating when you held it?",
    punchline: "It knew your cute little nose has the most high-class, premium taste in the entire world! Lol! 😘"
  },
  {
    setup: "Why do wigs always stand up in respect whenever Queen Eyram walks past?",
    punchline: "Because they know they are looking at the ultimate hair champion of Ghana! Awwn, too elegant! 😂💅"
  },
  {
    setup: "What did the cute nose say to the stylish wig?",
    punchline: "Together, we frame the prettiest face in the whole engineering department! Oops, no lies detected! 😘❤️"
  }
];

export interface VisionStory {
  title: string;
  story: string;
}

export const VISION_STORIES: VisionStory[] = [
  {
    title: "The Ultimate CEO: Eyram's Billion-Dollar Smart Farm Empire",
    story: "It's the year 2032. The sun rises over the sprawling, highly-automated acres of 'Eyram Ag-Tech Solutions'. Drones hum gracefully through the fresh morning air, scanning premium cocoa and high-yield vegetable grids. You stand on the viewing balcony of your state-of-the-art glass headquarters, holding a hot cup of lemon grass tea. Your custom dashboard flashes green—profits are at an all-time high! Just then, a gorgeous metallic-blue Porsche Taycan slides smoothly up the driveway. Out steps your loving, supportive husband, holding a bouquet of fresh orchids and smiling. Your two beautiful, healthy kids run out of the lobby yelling, 'Mommy, Daddy is here!' You look at him and say, 'Awwn, you guys are early!' He hugs you tight and whispers, 'Always on time for the most successful, beautiful CEO in West Africa.' Your heart is filled with pure peace. Truly, Know God, Know Peace!"
  },
  {
    title: "A Romantic Getaway: From Accra to the Swiss Alps",
    story: "After launching a revolutionary automated irrigation system that secured a $50 million global grant, Eyram decided it was time to unwind. In your sleek garage sits a custom BMW i8 and a sporty Porsche Cayenne, but today, you are leaving them parked. You and your loving husband are flying first class to St. Moritz, Switzerland! As you check into your luxurious heated chalet overlooking the snow-capped mountain peaks, he wraps a warm cashmere scarf around your shoulders and pulls you close. 'Oops! Did I forget to tell you how incredibly beautiful you look in winter wear, my Queen?' you laugh, 'Lol, you say that every single day!' He kisses your forehead. 'Because it's true every single day.' You spend the evening sipping warm hot chocolate by the fireplace, talking about how far God has brought you both. There is no stress, no doubt—just deep, romantic, and visionary peace."
  },
  {
    title: "The Dream Home & Cozy Sunday Mornings",
    story: "Sunday morning inside your beautiful, architecturally-stunning home in Accra's finest residential area. The kitchen is vast, filled with high-tech appliances and a warm, elegant rose-gold aesthetic. You are preparing some delicious pancakes and milo with bread and egg for the family, humming your favorite worship song. Your kids are playing happily on the manicured lawn outside, where a miniature automated garden designed by you waters the flowers automatically. Your husband sneaks up behind you, wraps his arms around your waist, and rests his chin on your shoulder. 'You are the heart of this home, Eyram. Smartest Agricultural Engineer by day, and the most loving wife and mother by night.' You turn around and kiss him, 'Awwn, stop it! You're making me blush!' He smiles and says, 'I'm just state-of-the-art facts, my love.' You both watch the children laugh in the sunshine, knowing God's blessing is fully manifest in your lives."
  }
];

export interface BedtimeStory {
  title: string;
  story: string;
}

export const BEDTIME_STORIES: BedtimeStory[] = [
  {
    title: "The Gentle Whisper of the Autumn Willows",
    story: "Once upon a time, in a peaceful valley where the sky shone with millions of twinkling silver stars, there stood a magnificent willow tree. Its leaves shimmered with a soft rose-gold glow whenever the night breeze brushed against them. Every evening, the breeze would carry a gentle, sweet lullaby across the valley, whispered specifically for Princess Eyram. It sang of your gentle heart, your immense wisdom, and how highly you are loved. Close your eyes now, sweet Eyram. Let the worries of the day drift away like dry leaves on a calm stream. You are safe, you are protected, and you are God's precious jewel. Rest your mind, dear lady. Tomorrow is filled with new mercies. Sleep tight. 😘"
  },
  {
    title: "The Quiet Starry Lagoon of Peace",
    story: "Imagine a secret lagoon, hidden behind soft mossy banks where tiny glowing fireflies dance to the rhythm of gentle ripples. The water is perfectly warm and completely still, reflecting the majestic constellations above. On the shore rests a beautiful canopy bed made of silk and soft lavender pillows. As you lay down, the soft sound of distant rainfall hums a sweet, comforting melody. The night sky wraps around you like a protective velvet blanket. You have worked so hard today, beautiful Eyram. Your brilliant brain has solved so many problems. Now, it is time to let it rest. Breathe in peace, breathe out any tension. Sleep in the absolute safety of His love. Goodnight, Princess. ✨"
  },
  {
    title: "The Flight of the Glowing Heart Lanterns",
    story: "In a quiet garden high up in the mountains, soft glowing lanterns shaped like hearts slowly drift up into the midnight sky. Each lantern carries a prayer for your peace, your health, your dreams, and your joy. They rise higher and higher, lighting up the darkness with a warm, comforting rose-gold glow. Your angels are standing guard all around your room, keeping you completely safe. You don't have to carry any heavy thoughts tonight. Let them go. Let your heart be light, and let your dreams be sweet, romantic, and beautiful. You are loved beyond measure, Queen Eyram. Sweet dreams. 😘💤"
  }
];

export interface AgTechCareer {
  title: string;
  salary: string;
  description: string;
  iconName: string;
}

export const AG_TECH_CAREERS: AgTechCareer[] = [
  {
    title: "Precision Agriculture Specialist",
    salary: "$95,000 - $140,000+",
    description: "Integrating high-tech drones, satellite mapping, and GPS-guided machinery to optimize crop yields and minimize waste. Perfect for someone with high-level analytical skills like Eyram!",
    iconName: "Drone"
  },
  {
    title: "Smart Greenhouse Designer & Automation Engineer",
    salary: "$105,000 - $155,000+",
    description: "Creating automated micro-climate environments that control soil hydration, humidity, and nutrients using real-time sensors and solar grids.",
    iconName: "Cpu"
  },
  {
    title: "Global Agricultural Sustainable Consultant",
    salary: "$110,000 - $180,000+",
    description: "Advising multi-national organizations and governments on sustainable land development, water-conserving irrigation systems, and climate-resilient farming solutions.",
    iconName: "Globe"
  },
  {
    title: "Director of Ag-Robot System Integration",
    salary: "$120,000 - $195,000+",
    description: "Leading the development of robotic harvesters, AI-powered weed control machinery, and smart packing systems that revolutionize the food supply chain.",
    iconName: "Bot"
  }
];

export interface AgBusinessIdea {
  title: string;
  investment: string;
  potential: string;
  steps: string[];
}

export const AG_BUSINESS_IDEAS: AgBusinessIdea[] = [
  {
    title: "Smart Solar-Powered Hydroponic Farm",
    investment: "Medium (Scalable)",
    potential: "High-margin daily leafy greens & herbs for premium supermarkets and hotels in Accra.",
    steps: [
      "Set up a vertical PVC pipe system under a shading net to utilize 90% less water.",
      "Integrate simple solar pumps to cycle mineral-rich water automatically.",
      "Package premium organic basil, lettuce, and mint under a clean brand: 'Eyram's Greens'."
    ]
  },
  {
    title: "Drone-Based Mapping & Spraying Service",
    investment: "Low-Medium",
    potential: "Lucrative B2B service helping large commercial cocoa and maize farms map out crop health.",
    steps: [
      "Acquire an agricultural spraying and imaging drone certificate.",
      "Offer health diagnostics, weed detection maps, and high-precision liquid fertilizer spraying.",
      "Charge per acre, saving commercial farmers up to 40% on standard labor and chemical costs."
    ]
  },
  {
    title: "Value-Added Processed Spices & Fruits Export",
    investment: "Low",
    potential: "Extremely high international demand for organically dried, powdered ginger, chili, and mangoes.",
    steps: [
      "Source surplus fresh harvests directly from local farmers during peak season at low cost.",
      "Use clean solar dehydrators to preserve nutrients and powder them beautifully.",
      "Package in elegant, eco-friendly glass jars and list on Amazon / export to global organic stores."
    ]
  }
];

export interface UsefulLink {
  label: string;
  url: string;
  description: string;
}

export const USEFUL_LINKS: UsefulLink[] = [
  {
    label: "ASABE (American Society of Agricultural and Biological Engineers)",
    url: "https://www.asabe.org",
    description: "Access globally recognized engineering journals, international student standards, and career development databases."
  },
  {
    label: "IAgrE (Institution of Agricultural Engineers)",
    url: "https://iagre.org",
    description: "Professional body for engineers in agriculture, offering scholarships, webinars, and UK/European professional registration."
  },
  {
    label: "FAO Sustainable Agricultural Technologies Guide",
    url: "https://www.fao.org/sustainable-agricultural-technologies/en/",
    description: "United Nations technical guides and papers on smart farming, drone application, and water conservation models."
  },
  {
    label: "Mastercard Foundation Scholarships for African Students",
    url: "https://mastercardfdn.org/all/scholarships/",
    description: "Incredible full-funding scholarships for postgraduate agricultural studies at world-class universities."
  }
];

export interface WordPuzzleChallenge {
  scrambled: string;
  answer: string;
  hint: string;
}

export const WORD_PUZZLES: WordPuzzleChallenge[] = [
  { scrambled: "NORDE", answer: "DRONE", hint: "High-flying smart mapping eye in Agricultural Engineering!" },
  { scrambled: "YBRUTEA", answer: "BEAUTY", hint: "Eyram has 100% of this, shining bright like rose gold!" },
  { scrambled: "HITFA", answer: "FAITH", hint: "What anchors you, knowing God brings ultimate peace." },
  { scrambled: "IOIRGNARTI", answer: "IRRIGATION", hint: "Smart watering system to keep crops healthy and strong." },
  { scrambled: "SEOSRN", answer: "SENSOR", hint: "Detects soil moisture and humidity in high-tech farming." },
  { scrambled: "SUHNBAD", answer: "HUSBAND", hint: "Your future partner-in-crime who will drive Porsche cars with you!" },
  { scrambled: "GIW", answer: "WIG", hint: "That premium crown that looks gorgeous on Queen Eyram's head! 😘" },
  { scrambled: "OENS", answer: "NOSE", hint: "The cute little organ on your face that sniffs out beautiful perfumes! 😂" }
];
