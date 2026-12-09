// Content of the "Help Zaporizhzhia" section (/help-zaporizhzhia): a hub page and short
// guides written for people worldwide who search how to help Zaporizhzhia, displaced
// people, children and people with disabilities in Ukraine. Figures carry their sources.
// Text may contain [label](/path) links; see renderInline in the section's pages.

export const HELP_BASE_PATH = "/help-zaporizhzhia";

export const helpFund = {
  name: "Opportunity Development Fund",
  localName: "Фонд розвитку можливостей",
  city: "Zaporizhzhia, Ukraine",
  description:
    "A charitable foundation in Zaporizhzhia that supports internally displaced families, children and people with disabilities living in the frontline city."
};

export const helpContacts = {
  telegramUrl: "https://t.me/+380955176495",
  telegramLabel: "+380 95 517 64 95",
  email: "vladkatintam@gmail.com"
};

export type HelpSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type HelpSource = { label: string; url: string };

export type HelpGuide = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  keywords: string[];
  lead: string;
  sections: HelpSection[];
  sources: HelpSource[];
};

export const helpUpdated = "2026-12-09";

const src = {
  fedorov: {
    label: "Mezha / Radio Liberty: Zaporizhzhia governor on 700,000 residents and 200,000 displaced people",
    url: "https://mezha.net/eng/bukvy/6087c2ab_zaporizhzhia_governor_sees/"
  },
  undp: {
    label: "UNDP Ukraine: Zaporizhzhia, a city people want to stay in (April 2026)",
    url: "https://www.undp.org/ukraine/stories/zaporizhzhia-city-people-want-stay"
  },
  hnrp: {
    label: "UN OCHA: Ukraine Humanitarian Needs and Response Plan 2026",
    url: "https://humanitarianaction.info/document/ukraine-humanitarian-needs-and-response-plan-2026/article/12-humanitarian-needs-and-risks-3"
  },
  unicef: {
    label: "UNICEF Ukraine Humanitarian Situation Report No. 62 (January–September 2026)",
    url: "https://www.unicef.org/ukraine/en/media/60146/file/Ukraine%20Humanitarian%20Situation%20Report%20No.%2062%20-%20January-September%202026.pdf.pdf"
  },
  unHospital: {
    label: "UNDP Ukraine: a hospital in Zaporizhzhia held together by its staff and partners",
    url: "https://www.undp.org/ukraine/the-lights-stay-on/it-is-important-to-know-we-are-not-alone"
  },
  unDisabled: {
    label: "UN Ukraine: humanitarians reach displaced people with disabilities",
    url: "https://ukraine.un.org/en/node/304285"
  },
  euDonate: {
    label: "European Commission: how you can donate to help people in Ukraine",
    url: "https://commission.europa.eu/topics/eu-solidarity-ukraine/donate_en"
  },
  unNewsEvac: {
    label: "UN News: fleeing the frontline in Ukraine (November 2025)",
    url: "https://news.un.org/en/story/2025/11/1166410"
  },
  euronewsEvac: {
    label: "Euronews: Ukraine orders evacuation of children and parents from Zaporizhzhia and Dnipropetrovsk regions (January 2026)",
    url: "https://www.euronews.com/2026/01/02/ukraine-orders-evacuation-of-3000-children-and-parents-from-two-regions-as-russian-forces-"
  },
  euromaidanEvac: {
    label: "Euromaidan Press: forced evacuation of children from frontline areas, Huliaipole (January 2026)",
    url: "https://euromaidanpress.com/2026/01/02/ukraine-orders-forced-evacuation-of-children-from-frontline-areas/"
  },
  mezhaEvac: {
    label: "Mezha: evacuation of frontline residents in Zaporizhzhia region and hotlines",
    url: "https://mezha.net/eng/?p=641993"
  },
  helpage: {
    label: "HelpAge International: supporting older people in Ukraine",
    url: "https://www.helpage.org/what-we-do/humanitarian-action/supporting-older-people-in-ukraine/"
  },
  helpagePension: {
    label: "HelpAge International: millions of older Ukrainians continue to suffer after three years of war",
    url: "https://www.helpage.org/news/millions-of-older-ukrainians-continue-to-suffer-after-three-years-of-war/"
  },
  unhcrOlder: {
    label: "UNHCR Ukraine: protecting older people in times of war and displacement (April 2026)",
    url: "https://www.unhcr.org/sites/ua/files/2026-04/Protection%20of%20Older%20People%20in%20War%20&%20Displacement.pdf"
  },
  wfp: {
    label: "World Food Programme: Ukraine appeal, families near the front line",
    url: "https://www.wfp.org/support-us/stories/ukraine-appeal"
  },
  cedem: {
    label: "CEDEM: new rules for foreign volunteers in Ukraine from 1 July 2026",
    url: "https://cedem.org.ua/en/news/new-rules-foreign-volunteers/"
  },
  redCrossVolunteer: {
    label: "Ukrainian Red Cross: volunteer engagement",
    url: "https://redcross.org.ua/en/news/2026/03/142153/"
  }
};

export const helpFacts = [
  {
    value: "≈ 200,000",
    label: "displaced people among Zaporizhzhia's roughly 700,000 residents",
    source: src.fedorov
  },
  {
    value: "≈ 20 km",
    label: "from the city to the front line, as of early 2026",
    source: src.undp
  },
  {
    value: "10.8 million",
    label: "people in Ukraine need humanitarian assistance in 2026",
    source: src.hnrp
  }
];

export const helpFaq = [
  {
    question: "Who does the Opportunity Development Fund help?",
    answer:
      "Internally displaced families who fled to Zaporizhzhia from occupied and frontline towns, children, and people with disabilities living in the city."
  },
  {
    question: "How can I donate to help people in Zaporizhzhia?",
    answer:
      "Write to us on Telegram or by email. We will reply with the foundation's official details and tell you what your donation will cover right now. We publish bank details on this page as soon as they are ready."
  },
  {
    question: "Can I send clothes, food or medicine from abroad?",
    answer:
      "Yes, but please ask us first. Needs change from week to week, and money often goes further because supplies can be bought locally without shipping and customs costs."
  },
  {
    question: "Is donating here the same as supporting the New Ukraine Daily newsroom?",
    answer:
      "No. The newsroom's PayPal page pays for running the website. Help for displaced families, children and people with disabilities goes to the foundation, separately."
  },
  {
    question: "How do I know my help reaches people?",
    answer:
      "Ask us for photos and receipts of what was bought and delivered. Before giving to any Ukrainian charity, you can also check it in the official registers; our guide explains how."
  }
];

export const helpGuides: HelpGuide[] = [
  {
    slug: "how-to-help-zaporizhzhia",
    title: "How to Help Zaporizhzhia: Practical Ways to Support a Frontline City",
    metaTitle: "How to Help Zaporizhzhia, Ukraine: Practical Ways to Support",
    description:
      "Zaporizhzhia is 20 km from the front and hosts about 200,000 displaced people. Here are practical ways to help from anywhere in the world: money, supplies, skills.",
    image: "/help/help-zaporizhzhia-hero.svg",
    imageAlt: "Illustration of Zaporizhzhia at dusk with the river and the dam",
    keywords: ["how to help Zaporizhzhia", "donate Zaporizhzhia", "Zaporizhzhia charity", "humanitarian aid Zaporizhzhia"],
    lead:
      "Zaporizhzhia is a city of about 700,000 people in southern Ukraine, roughly 20 kilometres from the front line. Around 200,000 of its residents are people displaced from occupied and frontline towns. You can help them from anywhere in the world.",
    sections: [
      {
        heading: "Why Zaporizhzhia needs help now",
        paragraphs: [
          "Since 2022 the city has become a refuge for families from Melitopol, Berdiansk, Polohy, Huliaipole and other towns of the region, as well as from Kherson, Donetsk and Luhansk regions and Crimea. Many arrived with one bag and no job.",
          "UNDP describes Zaporizhzhia as a humanitarian and social hub for communities under occupation or on the front line. The city lives with regular missile, drone and glide-bomb attacks and with power cuts after strikes on energy infrastructure."
        ]
      },
      {
        heading: "Five ways to help from abroad",
        bullets: [
          "Donate money to a local organisation that knows the families. Money buys exactly what is missing, locally, without shipping costs.",
          "Fund a specific need: a winter kit, school supplies, medicine, a power bank or a heater for a family.",
          "Send supplies only after asking what is needed. See [Money or supplies?](/help-zaporizhzhia/money-or-supplies-ukraine-aid).",
          "Offer your skills: translation, design, IT, legal or psychological support online.",
          "Share verified stories and appeals with your friends, church, school or company."
        ]
      },
      {
        heading: "Who we help",
        paragraphs: [
          "The Opportunity Development Fund (Фонд розвитку можливостей) works in Zaporizhzhia with [displaced families](/help-zaporizhzhia/help-internally-displaced-people-ukraine), [children](/help-zaporizhzhia/help-children-ukraine-war) and [people with disabilities](/help-zaporizhzhia/help-people-with-disabilities-ukraine). Write to us and we will tell you what is needed this week."
        ]
      },
      {
        heading: "Before you give",
        paragraphs: [
          "Give to organisations you can check. Ask for official details, registration and reports, and read [how to check a Ukrainian charity](/help-zaporizhzhia/how-to-check-ukrainian-charity). If you prefer large agencies, the European Commission keeps a list of humanitarian partners working in Ukraine."
        ]
      }
    ],
    sources: [src.fedorov, src.undp, src.euDonate]
  },
  {
    slug: "help-internally-displaced-people-ukraine",
    title: "How to Help Internally Displaced People (IDPs) in Ukraine",
    metaTitle: "How to Help Internally Displaced People in Ukraine (IDPs)",
    description:
      "About 3.5 million Ukrainians are displaced inside their own country. What displaced families need most and how you can help them in Zaporizhzhia.",
    image: "/help/help-displaced-people.svg",
    imageAlt: "Illustration of a displaced family with a suitcase walking toward a house with a heart",
    keywords: ["help displaced Ukrainians", "IDP Ukraine charity", "internally displaced people Ukraine donate"],
    lead:
      "Not every Ukrainian who fled the war left the country. About 3.5 million people are internally displaced inside Ukraine, and many of them live in frontline cities such as Zaporizhzhia.",
    sections: [
      {
        heading: "Who internally displaced people are",
        paragraphs: [
          "Internally displaced people, or IDPs, are people who had to leave their homes but stayed in Ukraine. In Zaporizhzhia most come from the occupied south of the region, as well as from Kherson, Donetsk and Luhansk regions and Crimea.",
          "Some found work and rebuilt their lives. Others, often older people, single mothers and people with disabilities, depend on social payments and help from charities."
        ]
      },
      {
        heading: "What displaced families need most",
        bullets: [
          "Housing: rent, repairs of temporary housing, furniture and bedding.",
          "Food and hygiene kits, especially for large families and older people.",
          "Medicine and medical care for chronic conditions.",
          "Winter support: warm clothes, heaters, power banks and generators.",
          "Help finding work, retraining and childcare.",
          "Legal advice on documents, payments and property left behind."
        ]
      },
      {
        heading: "How you can help",
        paragraphs: [
          "The most flexible help is money given to a local organisation that knows each family. It can pay rent for a month, buy medicine or cover a child's school supplies without the costs of shipping.",
          "You can also fund one specific need. Write to us and we will suggest families and items that match what you want to give."
        ]
      },
      {
        heading: "Displacement in numbers",
        paragraphs: [
          "The UN estimates that 10.8 million people in Ukraine need humanitarian assistance in 2026. In Zaporizhzhia alone, about 200,000 residents are displaced people, according to the head of the regional administration."
        ]
      }
    ],
    sources: [src.unicef, src.hnrp, src.fedorov]
  },
  {
    slug: "help-children-ukraine-war",
    title: "How to Help Children Affected by the War in Ukraine",
    metaTitle: "How to Help Children in Ukraine Affected by the War",
    description:
      "2.2 million children in Ukraine need humanitarian help. Practical ways to support children in frontline Zaporizhzhia: school, warmth, safety and care.",
    image: "/help/help-children.svg",
    imageAlt: "Illustration of children drawing a sunny picture at an easel",
    keywords: ["help Ukrainian children", "donate for children in Ukraine", "children Zaporizhzhia help"],
    lead:
      "UNICEF counts 2.2 million children in need inside Ukraine. In Zaporizhzhia, children grow up with air-raid sirens, lessons in shelters and nights without electricity.",
    sections: [
      {
        heading: "What life is like for children in a frontline city",
        paragraphs: [
          "Many schools in Zaporizhzhia teach online or in underground classrooms. Children of displaced families often lost their home, friends and familiar routine at the same time.",
          "Frequent attacks and blackouts make it hard to study, sleep and play. Psychologists working with children talk about stress, anxiety and the need for a safe, predictable space."
        ]
      },
      {
        heading: "What children need",
        bullets: [
          "School supplies, backpacks and tablets or laptops for online lessons.",
          "Warm clothes and shoes for winter.",
          "Safe activities: art, sports and clubs that give children a normal routine.",
          "Psychological support for children and parents.",
          "Baby food, nappies and hygiene items for families with small children."
        ]
      },
      {
        heading: "How to help",
        paragraphs: [
          "Fund a school kit, a winter outfit or a term of a children's club through a local foundation. Ask for a photo or receipt of what was bought; good organisations share them without being asked twice.",
          "Please do not ask for personal photos of children for social media. Many families are afraid for relatives still living under occupation."
        ]
      }
    ],
    sources: [src.unicef, src.hnrp]
  },
  {
    slug: "help-people-with-disabilities-ukraine",
    title: "Supporting People with Disabilities in Frontline Ukraine",
    metaTitle: "How to Help People with Disabilities in Ukraine",
    description:
      "People with disabilities face the hardest evacuations and the least accessible shelters. How to help people with disabilities in Zaporizhzhia.",
    image: "/help/help-people-with-disabilities.svg",
    imageAlt: "Illustration of a person in a wheelchair with a helper near an accessible ramp",
    keywords: ["disabled people Ukraine help", "help people with disabilities Ukraine war", "wheelchair Ukraine donate"],
    lead:
      "For a person in a wheelchair, an air-raid alert means stairs to a basement shelter and a lift that stops when the power goes out. People with disabilities are among those hit hardest by the war.",
    sections: [
      {
        heading: "Why the war is harder for people with disabilities",
        paragraphs: [
          "Evacuation from frontline towns is slow and complicated for people who cannot walk or see. Many arrive in Zaporizhzhia without their usual equipment, medicine or carers.",
          "Shelters, apartments and transport are rarely accessible. Blackouts stop lifts and medical devices that need electricity."
        ]
      },
      {
        heading: "What helps most",
        bullets: [
          "Mobility aids: wheelchairs, walkers, crutches and their repair.",
          "Power for medical devices: power stations and batteries.",
          "Hygiene and care products, including adult nappies.",
          "Medicine and rehabilitation sessions.",
          "Help at home from carers and volunteers, and transport to doctors."
        ]
      },
      {
        heading: "How to help",
        paragraphs: [
          "Equipment should match the person: the right wheelchair size or the right battery capacity. That is why it is better to fund a specific request through a local organisation than to ship equipment blindly.",
          "Write to us and we will share current requests from people with disabilities in Zaporizhzhia."
        ]
      },
      {
        heading: "Humanitarian response so far",
        paragraphs: [
          "The UN reports that more than 130,000 displaced people with disabilities had received at least one type of humanitarian assistance in Ukraine by the end of August 2025. Needs remain far larger than the help available."
        ]
      }
    ],
    sources: [src.unDisabled, src.hnrp]
  },
  {
    slug: "winter-aid-zaporizhzhia",
    title: "Winter in Zaporizhzhia: How to Help Families Through Blackouts and Cold",
    metaTitle: "Winter Aid for Ukraine: Help Zaporizhzhia Through Blackouts",
    description:
      "Strikes on energy leave Zaporizhzhia without light and heat in winter. What families need to stay warm and how you can help this winter.",
    image: "/help/help-winter-blackouts.svg",
    imageAlt: "Illustration of a snowy night window, a candle and a generator during a blackout",
    keywords: ["Ukraine winter aid", "generators for Ukraine", "help Ukraine blackouts", "Zaporizhzhia winter"],
    lead:
      "Every winter Russia targets Ukraine's power grid. In Zaporizhzhia, a strike can leave apartment blocks without electricity, water and heating for hours or days in freezing weather.",
    sections: [
      {
        heading: "What a blackout means for a family",
        paragraphs: [
          "When the power goes out, high-rise buildings lose lifts, water pumps and often heating. Older people and people with disabilities may stay trapped in cold apartments on upper floors.",
          "Displaced families usually rent the cheapest housing, which is often the worst insulated."
        ]
      },
      {
        heading: "What helps people get through winter",
        bullets: [
          "Warm clothes, blankets and sleeping bags.",
          "Power banks, rechargeable lamps and portable power stations.",
          "Heaters and fuel where it is safe to use them.",
          "Generators for shelters, community centres and buildings with vulnerable residents.",
          "Window repairs after blast damage."
        ]
      },
      {
        heading: "How to help this winter",
        paragraphs: [
          "Winter needs are urgent and seasonal, so speed matters. Money sent in November and December can be turned into blankets, lamps and power stations within days, bought locally.",
          "Write to us to fund a winter kit for a family or a power station for a person who depends on medical equipment."
        ]
      }
    ],
    sources: [src.undp, src.unHospital, src.hnrp]
  },
  {
    slug: "money-or-supplies-ukraine-aid",
    title: "Money or Supplies? How to Send Humanitarian Aid to Ukraine",
    metaTitle: "Money or Supplies? How to Send Humanitarian Aid to Ukraine",
    description:
      "Should you donate money or send a box of supplies to Ukraine? The pros and cons of each, and how to send humanitarian aid to Zaporizhzhia the right way.",
    image: "/help/help-money-or-supplies.svg",
    imageAlt: "Illustration of a coin and boxes of supplies, two ways to send aid",
    keywords: ["send humanitarian aid to Ukraine", "how to send aid to Ukraine", "donate money or goods Ukraine"],
    lead:
      "Many people want to send a box of clothes or food to Ukraine. It is a kind instinct, but in most cases money does more. Here is how to decide.",
    sections: [
      {
        heading: "Why money usually goes further",
        bullets: [
          "Most goods are available in Ukrainian shops, often cheaper than abroad.",
          "Shipping from abroad can cost as much as the goods themselves.",
          "Money buys exactly what a family needs this week, in the right size.",
          "Buying locally supports Ukrainian businesses and jobs."
        ]
      },
      {
        heading: "When sending supplies makes sense",
        bullets: [
          "Specialised items that are scarce or expensive in Ukraine, such as some medical equipment.",
          "Large bulk donations from companies, sent with the receiving organisation.",
          "Items a recipient has asked for by name."
        ]
      },
      {
        heading: "How to send supplies the right way",
        paragraphs: [
          "Always ask the receiving organisation what is needed before you send anything. Unsorted used clothes often end up unused.",
          "Agree on the delivery address and paperwork in advance. Parcels sent to private people can be taxed, while humanitarian cargo for organisations follows its own rules."
        ]
      },
      {
        heading: "Ask us first",
        paragraphs: [
          "Write to us on Telegram or by email with what you would like to give. We will tell you whether money or a parcel would help more right now."
        ]
      }
    ],
    sources: [src.euDonate]
  },
  {
    slug: "how-to-check-ukrainian-charity",
    title: "How to Check a Ukrainian Charity Before You Donate",
    metaTitle: "How to Check a Ukrainian Charity Before You Donate",
    description:
      "Simple checks to make sure a Ukrainian charity is real before you donate: official registers, bank details, reports and warning signs of scams.",
    image: "/help/help-check-charity.svg",
    imageAlt: "Illustration of a magnifying glass with a check mark over a registration document",
    keywords: ["legit Ukrainian charities", "how to verify Ukraine charity", "Ukraine donation scams"],
    lead:
      "Most people who ask for help for Ukraine are honest. But scammers use the war too. A few simple checks protect your money and the people you want to help.",
    sections: [
      {
        heading: "Check the official registers",
        bullets: [
          "Every registered Ukrainian organisation has an eight-digit code called the EDRPOU code. Ask for it.",
          "Look the code up in the Unified State Register or in free services such as Opendatabot or YouControl: name, address, date of registration, managers.",
          "Check that the organisation is listed in the State Tax Service register of non-profit organisations."
        ]
      },
      {
        heading: "Check the bank details",
        bullets: [
          "Donations should go to the organisation's own account, not to a random private card.",
          "The account holder's name should match the registered name of the organisation."
        ]
      },
      {
        heading: "Ask for reports",
        paragraphs: [
          "Good organisations show what they bought and who received it: receipts, photos, short reports. Ask before you donate and after."
        ]
      },
      {
        heading: "Warning signs",
        bullets: [
          "Pressure to give immediately, or emotional messages with no details.",
          "Requests to pay in cryptocurrency or gift cards only.",
          "No way to contact a real person, or refusal to answer questions.",
          "Copied photos of children or ruined buildings that appear on other websites."
        ]
      },
      {
        heading: "Checking us",
        paragraphs: [
          "Ask us for the Opportunity Development Fund's registration details and reports on Telegram or by email; we will send them before you give."
        ]
      }
    ],
    sources: [src.euDonate]
  },
  {
    slug: "how-businesses-can-help-ukraine",
    title: "How Businesses Can Help Ukraine and Zaporizhzhia",
    metaTitle: "How Businesses Can Help Ukraine: Donations, Jobs and Skills",
    description:
      "Companies can do more than donate: match employee giving, fund equipment, offer remote jobs and skills. Practical ways for businesses to help Zaporizhzhia.",
    image: "/help/help-businesses.svg",
    imageAlt: "Illustration of an office building with a heart, a business supporting Ukraine",
    keywords: ["how businesses can help Ukraine", "corporate donations Ukraine", "company support Ukraine"],
    lead:
      "Businesses can help Ukraine in ways individuals cannot: larger donations, equipment, jobs and professional skills.",
    sections: [
      {
        heading: "Ways a company can help",
        bullets: [
          "Corporate donations or matching what employees give.",
          "Funding equipment for a shelter, school or community centre: generators, laptops, furniture.",
          "Donating your products where they are genuinely needed.",
          "Remote jobs or freelance work for displaced Ukrainians.",
          "Pro bono skills: legal, accounting, IT, design, translation, marketing."
        ]
      },
      {
        heading: "Make it a project, not a one-off",
        paragraphs: [
          "The most useful corporate help is planned with the receiving organisation: a clear goal, a budget and a report at the end. It also gives employees a story they can follow.",
          "Write to us and we will suggest a project in Zaporizhzhia that matches your company's size and skills."
        ]
      }
    ],
    sources: [src.euDonate, src.hnrp]
  },
  {
    slug: "life-in-zaporizhzhia-frontline-city",
    title: "Life in Zaporizhzhia: A Frontline City 20 km From the War",
    metaTitle: "Life in Zaporizhzhia Today: A Frontline City in Ukraine",
    description:
      "What daily life is like in Zaporizhzhia, a city of 700,000 people 20 km from the front line: attacks, blackouts, displaced families and people who stay.",
    image: "/help/help-life-in-zaporizhzhia.svg",
    imageAlt: "Illustration of a tram passing apartment blocks in Zaporizhzhia with a sunflower",
    keywords: ["life in Zaporizhzhia", "Zaporizhzhia today", "Zaporizhzhia frontline city"],
    lead:
      "Zaporizhzhia is one of Ukraine's large industrial cities, on the Dnipro river in the south-east. Today it is also a frontline city: as of early 2026 the front line was about 20 kilometres away.",
    sections: [
      {
        heading: "A city that keeps working",
        paragraphs: [
          "Trams run, factories work, shops and cafés stay open. Rescuers, power engineers and doctors go out on shift on the same streets where their families live.",
          "UNDP describes the city as a humanitarian and social hub for communities under occupation or on the front line."
        ]
      },
      {
        heading: "Living with attacks",
        paragraphs: [
          "Missile, drone and glide-bomb attacks are a regular part of life. Strikes on energy infrastructure cause blackouts, and air-raid alerts can last for hours.",
          "Hospitals keep working under this pressure; with EU funding, UNDP provided Zaporizhzhia with two cogeneration units in 2025 to keep power and heat running."
        ]
      },
      {
        heading: "A home for displaced people",
        paragraphs: [
          "About 700,000 people live in Zaporizhzhia, and about 200,000 of them are displaced people, according to regional governor Ivan Fedorov. Many came from Melitopol, Berdiansk and other occupied towns of the region.",
          "Our newsroom works from Zaporizhzhia, and the Opportunity Development Fund helps displaced families, children and people with disabilities here. [See how you can help](/help-zaporizhzhia)."
        ]
      }
    ],
    sources: [src.undp, src.unHospital, src.fedorov]
  },
  {
    slug: "help-older-people-ukraine",
    title: "How to Help Older People in Ukraine During the War",
    metaTitle: "How to Help Elderly People in Ukraine During the War",
    description:
      "A quarter of Ukrainians are over 60, and many stayed behind in frontline towns. How to help older people in Zaporizhzhia with food, medicine, warmth and company.",
    image: "/help/help-older-people.svg",
    imageAlt: "Illustration of a volunteer bringing a bag of groceries to an older woman with a cane",
    keywords: ["help elderly Ukraine", "older people Ukraine war donate", "adopt a grandparent Ukraine", "pensioners Ukraine help"],
    lead:
      "Ukraine is often called the world's oldest humanitarian crisis: about a quarter of its people are over 60. Many of them stayed in frontline towns when younger relatives left, and they are the ones most likely to be alone when the power goes out.",
    sections: [
      {
        heading: "Why older people need special attention",
        paragraphs: [
          "UNHCR reports that people over 60 accounted for nearly half of civilian deaths in frontline areas in 2025, although they make up a quarter of the population. Most residents who remain in frontline settlements are older people.",
          "Pensions are small. In a HelpAge survey, 68% of older Ukrainians said their pension did not cover even basic needs such as food or heating, and many skip meals or stay in cold homes to save money."
        ]
      },
      {
        heading: "What older people in Zaporizhzhia need",
        bullets: [
          "Food parcels and hot meals, especially for people who live alone.",
          "Medicine for chronic conditions: heart, blood pressure, diabetes.",
          "Warm clothes, blankets and heaters for winter.",
          "Lamps and power banks for blackouts, and hearing aids or glasses.",
          "Someone to visit, call and accompany them to the doctor."
        ]
      },
      {
        heading: "How you can help",
        paragraphs: [
          "Fund a monthly food and medicine parcel for one older person. Some donors take this on for a year, the way people elsewhere support a grandparent; see [how to sponsor a family](/help-zaporizhzhia/sponsor-ukrainian-family).",
          "Many older people evacuated from the region's frontline villages arrive in Zaporizhzhia with very little. Write to us and we will tell you about a specific person and what they need."
        ]
      }
    ],
    sources: [src.helpage, src.unhcrOlder, src.helpagePension]
  },
  {
    slug: "help-evacuees-frontline-ukraine",
    title: "How to Help People Evacuated From Frontline Towns in Ukraine",
    metaTitle: "How to Help Evacuees From Frontline Towns in Ukraine",
    description:
      "Evacuations continue from frontline villages of the Zaporizhzhia region. What evacuees need in the first weeks and how you can help them start again.",
    image: "/help/help-evacuees.svg",
    imageAlt: "Illustration of an evacuation bus with suitcases driving away from smoke toward safety",
    keywords: ["help evacuees Ukraine", "evacuation frontline Ukraine donate", "Zaporizhzhia region evacuation help"],
    lead:
      "As the front line moves, people from villages and small towns of the Zaporizhzhia region are evacuated, often with only minutes to pack. Many of them come to Zaporizhzhia city first.",
    sections: [
      {
        heading: "Evacuations from the Zaporizhzhia region",
        paragraphs: [
          "In late 2025 Russian forces took Huliaipole in the east of the region. In January 2026 Ukraine ordered the evacuation of more than 3,000 children with their parents from frontline settlements in the Zaporizhzhia and Dnipropetrovsk regions.",
          "Evacuations of adults continue from frontline communities, often under drone attacks. Police and volunteer groups bring people out, and many evacuees are older people or people who cannot walk."
        ]
      },
      {
        heading: "What evacuees need in the first weeks",
        bullets: [
          "A place to stay: rent, a bed, bedding and kitchen basics.",
          "Clothes and shoes, because many leave with one bag.",
          "Medicine and a doctor, often for chronic conditions that went untreated.",
          "Cash for the first weeks until social payments start.",
          "Help with documents, registration as a displaced person and payments.",
          "Psychological support after the shock of leaving home."
        ]
      },
      {
        heading: "How you can help",
        paragraphs: [
          "UN agencies say 46% of people passing through transit sites are older or have limited mobility, and housing is one of the biggest gaps. Money given to a local organisation can pay a first month's rent or buy a bed the same week.",
          "Write to us and we will connect your help with a family that has just arrived in Zaporizhzhia. Read more about [helping displaced people](/help-zaporizhzhia/help-internally-displaced-people-ukraine)."
        ]
      }
    ],
    sources: [src.euronewsEvac, src.euromaidanEvac, src.unNewsEvac]
  },
  {
    slug: "sponsor-ukrainian-family",
    title: "How to Sponsor a Ukrainian Family With a Monthly Donation",
    metaTitle: "Sponsor a Ukrainian Family: Monthly Support That Works",
    description:
      "A small monthly donation to one family in Zaporizhzhia can cover food, medicine or rent. How family sponsorship works and how to start.",
    image: "/help/help-sponsor-family.svg",
    imageAlt: "Illustration of a family next to a calendar with a heart marked every month",
    keywords: ["sponsor a Ukrainian family", "monthly donation Ukraine", "adopt a family Ukraine", "support a family in Ukraine"],
    lead:
      "One-off donations help in an emergency. Regular support for one family helps them plan: pay rent, buy medicine on time and keep children in school.",
    sections: [
      {
        heading: "Why monthly support matters",
        paragraphs: [
          "Displaced families and older people in Zaporizhzhia live on small social payments that rarely cover rent, food and medicine together. A predictable amount each month closes that gap.",
          "Attention to the war fades and donations fall, while the needs stay. Monthly donors are what keep help going."
        ]
      },
      {
        heading: "What a sponsorship can cover",
        bullets: [
          "Food and hygiene products for a family each month.",
          "Medicine for an older person or a person with a disability.",
          "Part of the rent for a displaced family.",
          "School supplies, clubs or tutoring for a child.",
          "Utility bills and winter heating."
        ]
      },
      {
        heading: "How it works with us",
        bullets: [
          "Write to us on Telegram or by email and say how much you can give each month.",
          "We suggest a family or a person whose needs match your amount.",
          "You receive short updates with receipts and, where the family agrees, photos.",
          "You can stop or change the amount at any time."
        ]
      },
      {
        heading: "Privacy and dignity",
        paragraphs: [
          "We share first names and needs, not addresses or full names. Many families have relatives in occupied territory, so their safety comes first."
        ]
      }
    ],
    sources: [src.helpagePension, src.hnrp]
  },
  {
    slug: "volunteer-for-ukraine-from-abroad",
    title: "How to Volunteer for Ukraine From Abroad",
    metaTitle: "How to Volunteer for Ukraine From Abroad: Online and On Site",
    description:
      "You do not have to travel to the front to volunteer for Ukraine. Remote tasks that help Zaporizhzhia, and what to know before coming to Ukraine in 2026.",
    image: "/help/help-volunteer-abroad.svg",
    imageAlt: "Illustration of a globe and a laptop with a heart, volunteering for Ukraine from abroad",
    keywords: ["volunteer for Ukraine from abroad", "remote volunteering Ukraine", "volunteer in Ukraine 2026", "online volunteer Ukraine"],
    lead:
      "Thousands of people abroad want to give their time, not only money. Much of the most useful volunteering for Ukraine can be done from home.",
    sections: [
      {
        heading: "Volunteer remotely",
        bullets: [
          "Translation of letters, reports and appeals into English, German and other languages.",
          "Fundraising in your town, church, school or company.",
          "Design, video and social media for small Ukrainian organisations.",
          "IT help: websites, forms, spreadsheets, online security.",
          "Online lessons and conversation practice for children and adults.",
          "Legal, medical or psychological consultations if you are a professional."
        ]
      },
      {
        heading: "Volunteering in Ukraine",
        paragraphs: [
          "Travelling to Ukraine is a serious decision. Frontline cities like Zaporizhzhia are attacked regularly, so work through an established organisation that has a safety plan and insurance.",
          "New rules in force since 1 July 2026 let foreign volunteers and humanitarian workers apply for a temporary residence permit without first holding a long-term visa. For details, contact Ukraine's State Migration Service."
        ]
      },
      {
        heading: "Volunteer with us",
        paragraphs: [
          "We especially need help with translation, fundraising abroad and spreading the word about families in Zaporizhzhia. Write to us with what you can do and how many hours a month you have."
        ]
      }
    ],
    sources: [src.cedem, src.redCrossVolunteer]
  },
  {
    slug: "help-frontline-communities-ukraine",
    title: "How to Help People Living Near the Front Line in Ukraine",
    metaTitle: "How to Help People in Frontline Towns and Villages of Ukraine",
    description:
      "About a million people live near the front line in Ukraine, where shops, clinics and power often fail. What frontline communities need and how to help.",
    image: "/help/help-frontline-communities.svg",
    imageAlt: "Illustration of a small frontline village with a damaged roof and an aid van delivering boxes",
    keywords: ["help frontline communities Ukraine", "aid to frontline towns Ukraine", "help people near front line Ukraine", "frontline villages Zaporizhzhia"],
    lead:
      "Not everyone can or will leave. Older people, people caring for sick relatives and those with nowhere to go stay in villages and towns a few kilometres from the fighting.",
    sections: [
      {
        heading: "Life near the front line",
        paragraphs: [
          "The World Food Programme says about one million people living near the front line in Ukraine struggle to find food each day. Shops close or run empty, and drones make the roads dangerous.",
          "Power, water and gas are cut by attacks, and clinics and pharmacies close. The UN estimates that about 3.1 million people in need live within 50 km of the front line."
        ]
      },
      {
        heading: "What helps most",
        bullets: [
          "Food parcels and drinking water delivered by volunteers.",
          "Medicine and first-aid kits.",
          "Materials to cover broken windows and roofs.",
          "Power banks, lamps and radios for long blackouts.",
          "Help to evacuate for those who decide to leave."
        ]
      },
      {
        heading: "How you can help",
        paragraphs: [
          "Deliveries to frontline villages are risky and expensive, so they are best done by local organisations that know the roads and the people. Your donation pays for the parcels and the fuel.",
          "If you have relatives in a frontline community of the Zaporizhzhia region who want to leave, regional authorities publish evacuation hotlines, including the Coordination Humanitarian Center at 0 800 339 291. Write to us and we will help you find the right contact."
        ]
      }
    ],
    sources: [src.wfp, src.hnrp, src.mezhaEvac]
  }
];


// Open Graph images must be PNG; every illustration has a PNG twin next to it.
export function helpShareImage(image: string) {
  return image.replace(/\.svg$/, ".png");
}

export type HelpLang = "en" | "de";

export type HelpFact = { value: string; label: string; source: HelpSource };
export type HelpFaqItem = { question: string; answer: string };

// Everything a language version of the section needs. Guides are listed in the
// same order in every language, which is how a page finds its translation.
export type HelpCopy = {
  lang: HelpLang;
  ogLocale: string;
  dateLocale: string;
  basePath: string;
  homePath: string;
  sectionName: string;
  fund: { name: string; localName: string; description: string };
  hub: {
    metaTitle: string;
    title: string;
    description: string;
    keywords: string[];
    eyebrow: string;
    ctaHelp: string;
    ctaGuides: string;
    heroAlt: string;
    shareAlt: string;
    factsLabel: string;
    sourceLabel: string;
    whoLabel: string;
    whoParagraphs: string[];
    whoBullets: string[];
    whoOutro: string;
    guidesLabel: string;
    guidesHeading: string;
    faqLabel: string;
    faqHeading: string;
    separateNote: string;
    otherLanguage: string;
  };
  facts: HelpFact[];
  faq: HelpFaqItem[];
  guides: HelpGuide[];
  guide: {
    byline: string;
    updated: string;
    sources: string;
    contactUs: string;
    moreGuides: string;
    allWays: string;
    otherLanguage: string;
  };
  contact: {
    heading: string;
    text: string;
    telegram: string;
    email: string;
    emailSubject: string;
    telegramPrefix: string;
    emailPrefix: string;
    bankNote: string;
  };
  callout: { strong: string; text: string; button: string };
};

export const helpEn: HelpCopy = {
  lang: "en",
  ogLocale: "en_US",
  dateLocale: "en-GB",
  basePath: HELP_BASE_PATH,
  homePath: "/",
  sectionName: "Help Zaporizhzhia",
  fund: helpFund,
  hub: {
    metaTitle: "Help Zaporizhzhia: Support Displaced Families and Children",
    title: "Help Zaporizhzhia: Support Displaced Families, Children and People with Disabilities",
    description:
      "How to help people in Zaporizhzhia, Ukraine: displaced families, children and people with disabilities in a frontline city. Practical guides and a direct contact.",
    keywords: [
      "help Zaporizhzhia",
      "Zaporizhzhia charity",
      "donate Zaporizhzhia",
      "help displaced people Ukraine",
      "help Ukrainian children",
      "help people with disabilities Ukraine"
    ],
    eyebrow: "Help Zaporizhzhia",
    ctaHelp: "I want to help",
    ctaGuides: "Read the guides",
    heroAlt: "Illustration of Zaporizhzhia at dusk with the river and the dam, a heart above the city",
    shareAlt: "Illustration of Zaporizhzhia at dusk with a heart above the city",
    factsLabel: "Zaporizhzhia in numbers",
    sourceLabel: "Source",
    whoLabel: "Who we are",
    whoParagraphs: [
      "We are a charitable foundation in Zaporizhzhia, a city of about 700,000 people roughly 20 kilometres from the front line. Around 200,000 of its residents are people who fled occupied and frontline towns.",
      "We help three groups that the war hits hardest:"
    ],
    whoBullets: [
      "[Internally displaced families](/help-zaporizhzhia/help-internally-displaced-people-ukraine) who arrived with almost nothing;",
      "[Children](/help-zaporizhzhia/help-children-ukraine-war) growing up with sirens, shelters and blackouts;",
      "[People with disabilities](/help-zaporizhzhia/help-people-with-disabilities-ukraine) for whom every alert and blackout is harder."
    ],
    whoOutro:
      "You can help with money, supplies, equipment or your skills, from anywhere in the world. Write to us and we will tell you what is needed this week.",
    guidesLabel: "Guides",
    guidesHeading: "How you can help",
    faqLabel: "Questions",
    faqHeading: "Frequently asked questions",
    separateNote:
      "New Ukraine Daily is the newsroom; the Opportunity Development Fund is a separate charitable foundation in the same city. Donations to the newsroom on the [Support page](/donate) pay for running this website and do not go to the foundation.",
    otherLanguage: "Diese Seite auf Deutsch"
  },
  facts: helpFacts,
  faq: helpFaq,
  guides: helpGuides,
  guide: {
    byline: "By Vladyslav Kot, Zaporizhzhia",
    updated: "Updated",
    sources: "Sources",
    contactUs: "Contact us →",
    moreGuides: "More guides",
    allWays: "All ways to help →",
    otherLanguage: "Auf Deutsch lesen →"
  },
  contact: {
    heading: "Want to help? Write to us",
    text: "Tell us how you would like to help: money, supplies, equipment or your skills. We will reply with what is needed right now in Zaporizhzhia and how to send it. We answer in English, Ukrainian and Russian.",
    telegram: "Message us on Telegram",
    email: "Email us",
    emailSubject: "Help for Zaporizhzhia",
    telegramPrefix: "Telegram",
    emailPrefix: "Email",
    bankNote:
      "The foundation's bank details will be published here soon. Until then, write to us and we will send official details directly."
  },
  callout: {
    strong: "Want to help people in Zaporizhzhia?",
    text: "Displaced families, children and people with disabilities here need support.",
    button: "See how to help →"
  }
};
