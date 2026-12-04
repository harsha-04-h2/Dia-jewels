const assetNames = [
  "hero", "signature", "artisan", "inspection", "boutique",
  "eternelle", "serena", "aurora", "celeste", "lumiere",
  "ivy", "aria", "solene", "riviere", "muse",
  "anais", "aurelie", "elara", "noa", "fleur",
  "everyday", "wedding", "anniversary", "statement", "celebrations",
  "ivyAlt", "ariaAlt", "soleneAlt", "riviereAlt", "museAlt", "anaisAlt",
  "eternelleAlt", "serenaAlt", "auroraAlt", "celesteAlt", "lumiereAlt",
  "ringsCategory", "earringsCategory", "necklacesCategory", "ivyAlt2", "ariaAlt2",
  "braceletsCategory", "pendantsCategory", "aurelieAlt", "elaraAlt", "noaAlt",
  "fleurAlt", "amara", "amaraAlt", "signatureSide", "signatureMacro",
] as const;

export const assets: Record<string, string> = Object.fromEntries(
  assetNames.map((name) => [name, `/visual-assets/${name}.webp`]),
);
