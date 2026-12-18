type Treatment = { name: string; href: string; note: string; image: string; alt: string };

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
