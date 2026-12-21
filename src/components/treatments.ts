type Treatment = { name: string; href: string; note: string; image: string; alt: string };

/** The five treatments, as the homepage ring shows them. */
export const treatments: Treatment[] = [
  {
    name: "Botox and fillers",
    href: "/treatments/botox-and-fillers",
    note: "Softer lines, and you still look like you.",
    image: "/images/treat-botox",
    alt: "A gloved hand holds a fine needle above a woman's forehead",
  },
  {
    name: "Laser",
    href: "/treatments/laser",
    note: "For pigment, redness and unwanted hair.",
    image: "/images/treat-laser",
    alt: "A woman in dark safety glasses has laser treatment on her arm",
  },
  {
    name: "Skin rejuvenation",
    href: "/treatments/skin-rejuvenation",
    note: "Peels and microneedling for texture and tone.",
    image: "/images/treat-skin",
    alt: "Close view of clear skin, with a drop of serum on the cheek",
  },
  {
    name: "Body contouring",
    href: "/treatments/body-contouring",
    note: "Non-surgical shaping, planned over several weeks.",
    image: "/images/treat-body",
    alt: "A woman in a pale bodysuit lies on the floor of a white studio",
  },
  {
    name: "Facials",
    href: "/treatments/facials",
    note: "Medical facials, matched to your skin.",
    image: "/images/treat-facials",
    alt: "A white mask is brushed onto a woman's face",
  },
];

type Photo = { src: string; alt: string };

export type Detail = {
  slug: string;
  name: string;
  /** The page title, one short line. */
  title: string;
  lead: string;
  description: string;
  photo: Photo;
  list: Photo;
  /** What it treats, in a few words, for the list page. */
  for: string;
  /** The lowest price, for the list page. */
  from: string;
  facts: [string, string][];
  what: string;
  second?: Photo;
  /** Shown beside the days after the treatment. */
  day: Photo;
  steps: { when: string; text: string }[];
  good: string[];
  wait: string[];
  prices: [string, string][];
  safety: string[];
  aftercare: string[];
  questions: { q: string; a: string }[];
};

export const details: Detail[] = [
  {
    slug: "botox-and-fillers",
    day: { src: "/images/day-botox.webp", alt: "A doctor in pink gloves checks the jaw and neck of a smiling woman" },
    name: "Botox and fillers",
    title: "Softer lines, still your face",
    lead: "Botox relaxes the muscles that crease your skin. Fillers put back volume that years have taken. We use small doses and check you after two weeks.",
    description:
      "Botox and dermal fillers in Chennai, given by Dr Ila Varadhan. Small doses, a two-week review and clear prices from ₹12,000.",
    photo: {
      src: "/images/page-botox.webp",
      alt: "A gloved hand rests on a woman's chin as a fine needle touches her lip",
    },
    list: {
      src: "/images/list-botox.webp",
      alt: "A syringe is held to a woman's lips as she lies back with her eyes closed",
    },
    for: "Frown lines, forehead lines, crow’s feet, thin lips, hollow cheeks",
    from: "₹12,000",
    facts: [
      ["Appointment", "30 to 45 minutes"],
      ["Back to work", "The same day"],
      ["You see it", "In 3 to 14 days"],
      ["It lasts", "Botox 3 to 4 months, fillers 9 to 18"],
    ],
    what: "Most people want to look rested, not changed. So we treat the few lines that bother you, leave the ones that make your face yours, and stop short rather than overdo it.",
    second: {
      src: "/images/page-botox-lips.webp",
      alt: "Side view of a woman's lips and cheek in soft blue light",
    },
    steps: [
      {
        when: "Day 0",
        text: "Numbing cream, then a few fine injections. Small bumps fade within the hour, and you can go back to work.",
      },
      {
        when: "Day 1",
        text: "Stay upright for four hours. Skip the gym, saunas and facials until tomorrow. A small bruise is possible.",
      },
      {
        when: "Day 3",
        text: "Botox starts to soften the lines. Any swelling from filler goes down.",
      },
      {
        when: "Week 2",
        text: "Your review visit. We look at the result with you and add a small top-up if it needs one, at no charge.",
      },
      {
        when: "Month 4",
        text: "Botox wears off slowly and evenly. Book again only if you liked it.",
      },
    ],
    good: [
      "Lines that stay when your face is still",
      "Frown lines that make you look cross",
      "Lips or cheeks that have thinned over time",
      "You want a small change, not a new face",
    ],
    wait: [
      "You are pregnant or breastfeeding",
      "You have a nerve or muscle condition, such as myasthenia gravis",
      "There is a cold sore or infection near the area",
      "You have an important event in less than two weeks",
    ],
    prices: [
      ["Frown lines", "₹12,000"],
      ["Forehead lines", "₹12,000"],
      ["Crow’s feet", "₹12,000"],
      ["Three areas", "₹18,000"],
      ["Lip filler, 1 ml", "₹28,000"],
      ["Cheek filler, 1 ml", "₹30,000"],
      ["Under-eye filler", "₹32,000"],
    ],
    safety: [
      "Only licensed products from authorised distributors, opened in front of you",
      "The batch number goes into your record",
      "Every filler we use can be dissolved, and the enzyme to do it is kept in the room",
      "A nurse stays with you for fifteen minutes afterwards",
    ],
    aftercare: [
      "Don’t rub or massage the area for a day",
      "No alcohol on the day of treatment",
      "Cold packs help with any swelling",
      "Call us if a bruise grows or anything hurts more after the first day",
    ],
    questions: [
      {
        q: "Will people be able to tell?",
        a: "Not if it is done well. We aim for movement that looks natural and use less product rather than more.",
      },
      {
        q: "What if I don’t like the result?",
        a: "Botox wears off by itself. Fillers can be dissolved in one short visit. We talk this through before we start.",
      },
      {
        q: "Is it the same as at a salon?",
        a: "No. Here a doctor examines you, injects, and sees you again. Botox is a prescription medicine and should only be given by a doctor.",
      },
    ],
  },
  {
    slug: "laser",
    day: { src: "/images/day-laser.webp", alt: "A practitioner in safety glasses passes a laser handpiece over a client's jaw" },
    second: { src: "/images/fit-laser.webp", alt: "Under a magnifying lamp, a practitioner works a fine handpiece over a client's cheek" },
    name: "Laser",
    title: "Clearer skin, in steady sessions",
    lead: "Light, set to your skin type, fades pigment, calms redness and removes unwanted hair. Darker Indian skin needs careful settings, and we test a patch first.",
    description:
      "Laser for pigmentation, redness and hair removal in Chennai, set for Indian skin and done by a doctor. Patch test first, sessions from ₹8,000.",
    photo: {
      src: "/images/page-laser.webp",
      alt: "A clinician in safety glasses treats a woman lying on a couch with a laser",
    },
    list: {
      src: "/images/list-laser.webp",
      alt: "A laser handpiece moves across smooth, gel-covered skin",
    },
    for: "Pigmentation, melasma, sun spots, redness, unwanted hair",
    from: "₹3,500",
    facts: [
      ["Appointment", "20 to 60 minutes"],
      ["Back to work", "The same day"],
      ["You see it", "After the second session"],
      ["Sessions", "Usually four to six"],
    ],
    what: "Laser works best when it is patient. We start low, watch how your skin answers, and turn it up only when it is safe to. Most people need four to six visits a month apart.",
    steps: [
      {
        when: "Patch test",
        text: "A small test on hidden skin, a week before. It tells us the settings your skin can take.",
      },
      {
        when: "Day 0",
        text: "You wear safety glasses. Each pulse feels like a warm snap. Your skin may look pink for a few hours.",
      },
      {
        when: "Day 2",
        text: "Pigment may darken before it flakes away. This is expected. Don’t pick at it.",
      },
      {
        when: "Week 4",
        text: "The next session. We photograph the area each time, so we both see the change.",
      },
      {
        when: "Month 6",
        text: "A review once the course is done, and a plan for keeping the result.",
      },
    ],
    good: [
      "Sun spots, freckles and uneven tone",
      "Redness and small visible vessels",
      "Hair you are tired of waxing or shaving",
      "You can protect your skin from the sun during the course",
    ],
    wait: [
      "You have a fresh tan or plan to travel to the beach",
      "You take isotretinoin, or did in the last six months",
      "You are pregnant",
      "You have an active rash, infection or open wound on the area",
    ],
    prices: [
      ["Patch test", "Free"],
      ["Pigment, full face", "₹8,000 a session"],
      ["Redness, full face", "₹8,000 a session"],
      ["Hair removal, underarms", "₹3,500 a session"],
      ["Hair removal, full legs", "₹12,000 a session"],
      ["Course of four, face", "₹32,000"],
    ],
    safety: [
      "Settings are chosen by the doctor for your skin type, never by a default",
      "A patch test before every first course",
      "Eye protection for you and for us, every session",
      "Machines are serviced every quarter, with records kept",
    ],
    aftercare: [
      "Sunscreen, SPF 50, every day of the course",
      "No scrubs, peels or retinol for a week",
      "Cool water and a plain moisturiser only for two days",
      "Call us if a patch blisters or stays red past three days",
    ],
    questions: [
      {
        q: "Is laser safe for darker skin?",
        a: "Yes, with the right machine and careful settings. That is why we patch test and start low.",
      },
      {
        q: "Does laser hair removal last for ever?",
        a: "It reduces hair a great deal, and most people need one top-up session a year.",
      },
      {
        q: "Can melasma come back?",
        a: "It can, especially with sun and hormones. We give you a plan to keep it calm after the course.",
      },
    ],
  },
  {
    slug: "skin-rejuvenation",
    day: { src: "/images/day-skin.webp", alt: "A woman lies back with her eyes closed while a small probe rests on her cheek" },
    second: { src: "/images/fit-skin.webp", alt: "A gloved doctor gives a fine skin-booster injection near a client's mouth" },
    name: "Skin rejuvenation",
    title: "Smoother skin, from the inside out",
    lead: "Medical peels and microneedling ask your skin to renew itself. Over a few sessions, scars soften, pores tighten and tone evens out.",
    description:
      "Chemical peels and microneedling in Chennai for acne scars, texture and dull skin, planned by a doctor. Sessions from ₹7,500.",
    photo: {
      src: "/images/page-skin.webp",
      alt: "A woman with clear skin rests her head on her hand",
    },
    list: {
      src: "/images/list-skin.webp",
      alt: "Close view of a young woman's clear skin and brown eyes",
    },
    for: "Acne scars, open pores, rough texture, fine lines, dull tone",
    from: "₹7,500",
    facts: [
      ["Appointment", "45 to 60 minutes"],
      ["Back to work", "Usually the next day"],
      ["You see it", "From week four"],
      ["Sessions", "Three to six, a month apart"],
    ],
    what: "Skin repairs itself slowly. Each session starts that repair again, so results build over months rather than days. We match the depth to your skin and your diary.",
    steps: [
      {
        when: "Day 0",
        text: "Numbing cream for thirty minutes, then the peel or microneedling. It feels warm and prickly.",
      },
      {
        when: "Day 1",
        text: "Skin looks pink, like mild sunburn. Most people go back to work the next day.",
      },
      {
        when: "Day 4",
        text: "Light flaking as the old surface lifts. Keep moisturising and let it go by itself.",
      },
      {
        when: "Week 4",
        text: "The next session. Texture already looks finer, and each round adds to it.",
      },
      {
        when: "Month 6",
        text: "Scars and pores look their best once new collagen has formed.",
      },
    ],
    good: [
      "Rolling or boxcar acne scars",
      "Large pores and rough texture",
      "Dull, tired-looking skin",
      "Early fine lines",
    ],
    wait: [
      "You have active acne with painful spots",
      "You take isotretinoin, or did in the last six months",
      "You tend to form raised scars or keloids",
      "You have a skin infection or cold sore",
    ],
    prices: [
      ["Medical peel", "₹7,500"],
      ["Microneedling, face", "₹12,000"],
      ["Microneedling with PRP", "₹16,000"],
      ["Course of three, face", "₹33,000"],
    ],
    safety: [
      "Single-use needle cartridges, opened in front of you",
      "Peel strength chosen for your skin type and tested first",
      "A sterile field for every microneedling session",
      "Photos at each visit, so progress is measured, not guessed",
    ],
    aftercare: [
      "No make-up for 24 hours",
      "Sunscreen every day, and a hat outdoors for a week",
      "No retinol, acids or scrubs for five days",
      "Don’t pick at flaking skin",
    ],
    questions: [
      {
        q: "Which is better for me, a peel or microneedling?",
        a: "Peels work on tone and surface texture. Microneedling works deeper, on scars. Many plans use both, and we decide after looking at your skin.",
      },
      {
        q: "How many sessions will I need?",
        a: "Usually three for texture and up to six for deeper scars. You will have a number in your written plan.",
      },
      {
        q: "Does it hurt?",
        a: "With numbing cream, most people feel warmth and light prickling. You can ask us to pause at any time.",
      },
    ],
  },
  {
    slug: "body-contouring",
    day: { src: "/images/day-body.webp", alt: "A client lies under a towel beneath a contouring machine by a bright window" },
    second: { src: "/images/fit-body.webp", alt: "The ringed head of a contouring applicator, close up, above a brown towel" },
    name: "Body contouring",
    title: "A firmer shape, without surgery",
    lead: "Cold and low-level laser reduce stubborn fat, and radio frequency firms loose skin. It suits areas that don’t change with diet or exercise.",
    description:
      "Non-surgical body contouring in Chennai: fat reduction and skin tightening, planned over weeks by a doctor. Sessions from ₹15,000.",
    photo: {
      src: "/images/page-body.webp",
      alt: "A woman lies on a couch under the arms of a body-shaping laser machine",
    },
    list: {
      src: "/images/list-body.webp",
      alt: "A soft green light from a contouring machine on a woman's hip",
    },
    for: "Stubborn fat on tummy, hips and thighs, loose skin after weight loss",
    from: "₹12,000",
    facts: [
      ["Appointment", "45 to 60 minutes"],
      ["Back to work", "The same day"],
      ["You see it", "From week six"],
      ["Sessions", "Four to eight, a week apart"],
    ],
    what: "Body contouring is not weight loss. It shapes areas that stay the same however well you eat and train. We measure you at the start and at every visit, so the change is on record.",
    steps: [
      {
        when: "Day 0",
        text: "We measure and photograph the area, then you lie down while the machine works. Many people read or sleep.",
      },
      {
        when: "Day 1",
        text: "The area may feel tender or numb for a day or two. You can carry on as normal.",
      },
      {
        when: "Week 1",
        text: "The next session. Drink plenty of water and keep active between visits.",
      },
      {
        when: "Week 6",
        text: "The body has cleared the treated fat cells, and the shape starts to show.",
      },
      {
        when: "Month 3",
        text: "Final measurements and photos, side by side with the first ones.",
      },
    ],
    good: [
      "Fat that stays despite diet and exercise",
      "You are within about ten kilos of your goal weight",
      "Loose skin after weight loss or pregnancy",
      "You can come in weekly for a few weeks",
    ],
    wait: [
      "You hope to lose a lot of weight",
      "You are pregnant or gave birth in the last six months",
      "You have a pacemaker or metal implant in the area",
      "You have a hernia or an open wound on the area",
    ],
    prices: [
      ["One area, one session", "₹15,000"],
      ["Skin tightening, one area", "₹12,000"],
      ["Course of six, one area", "₹78,000"],
    ],
    safety: [
      "A doctor checks your health and medicines before the first session",
      "Machines are approved for medical use and serviced every quarter",
      "Skin is checked during and after each session",
      "Measurements and photos are taken the same way every time",
    ],
    aftercare: [
      "Drink two to three litres of water a day during the course",
      "A short walk after each session helps",
      "Gentle massage of the area if it feels tight",
      "Call us if any patch stays numb or sore after three days",
    ],
    questions: [
      {
        q: "Will the fat come back?",
        a: "Treated fat cells are gone for good. Remaining cells can still grow if weight goes up, so the result lasts best with a steady weight.",
      },
      {
        q: "How much will I lose?",
        a: "Most people lose two to four centimetres from the treated area over a course. It is a change in shape, not on the scales.",
      },
      {
        q: "Is it painful?",
        a: "Most people feel cold, warmth or a deep tingling. It is rarely more than uncomfortable.",
      },
    ],
  },
  {
    slug: "facials",
    day: { src: "/images/day-facials.webp", alt: "A woman in a towel turban has a clay mask brushed onto her cheek" },
    second: { src: "/images/fit-facials.webp", alt: "A woman wrapped in a soft white towel rests under a clay mask" },
    name: "Facials",
    title: "Facials with a doctor’s plan",
    lead: "Medical facials clean, calm and feed your skin, using products chosen for it. They keep good skin good between other treatments.",
    description:
      "Medical facials in Chennai matched to your skin by a doctor: hydrating, clearing and brightening facials from ₹4,500.",
    photo: {
      src: "/images/page-facials.webp",
      alt: "A woman wrapped in a white robe and towel lies back during a facial",
    },
    list: {
      src: "/images/list-facials.webp",
      alt: "A woman lies under a soft blanket with a cream mask on her face",
    },
    for: "Congested pores, dryness, dullness, upkeep between treatments",
    from: "₹4,500",
    facts: [
      ["Appointment", "60 minutes"],
      ["Back to work", "Straight away"],
      ["You see it", "The same day"],
      ["How often", "Every four to six weeks"],
    ],
    what: "A good facial does one job well. We look at your skin first and choose to clear, calm, hydrate or brighten, rather than doing a little of everything.",
    steps: [
      {
        when: "Minute 0",
        text: "We look at your skin under magnification and choose the facial.",
      },
      {
        when: "Minute 10",
        text: "Gentle cleansing and, if needed, careful extraction of blocked pores.",
      },
      {
        when: "Minute 30",
        text: "A mask or serum chosen for your skin, with a calm face and neck massage.",
      },
      {
        when: "Minute 55",
        text: "Sunscreen, and a short note on what to use at home.",
      },
      {
        when: "Week 5",
        text: "The best time for the next one, as your skin has turned over once.",
      },
    ],
    good: [
      "Blocked pores and occasional breakouts",
      "Dry or tight skin",
      "Skin that looks tired",
      "Upkeep between laser or peel sessions",
    ],
    wait: [
      "You have a skin infection or cold sore",
      "You had a peel or laser in the last week",
      "You have very inflamed acne, which needs a doctor’s treatment first",
    ],
    prices: [
      ["Hydrating facial", "₹4,500"],
      ["Clearing facial", "₹5,500"],
      ["Brightening facial", "₹6,500"],
      ["Six facials over a year", "₹30,000"],
    ],
    safety: [
      "Products chosen by the doctor, with full ingredient lists on request",
      "Fresh, single-use tools for extraction",
      "Patch test for any active ingredient you haven’t used before",
    ],
    aftercare: [
      "Skip make-up for the rest of the day if you can",
      "Wear sunscreen, even indoors near windows",
      "Avoid scrubs and acids for two days",
    ],
    questions: [
      {
        q: "How is this different from a salon facial?",
        a: "A doctor chooses the facial and the products for your skin, and we stay away from harsh scrubs and steam that can make pigment worse.",
      },
      {
        q: "Will I break out afterwards?",
        a: "Rarely. If a spot or two appears in the first days, it usually settles within the week.",
      },
      {
        q: "Can I have a facial before an event?",
        a: "Yes. Two or three days before is ideal, so any redness has gone.",
      },
    ],
  },
];

export const detail = (slug: string) => details.find((d) => d.slug === slug);
