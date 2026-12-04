const batch = (id: string, keys: string[]) => Object.fromEntries(keys.map((key, i) => [key, `/manus-storage/public/async-images/${id}/image-${i + 1}.webp`]));
export const assets: Record<string, string> = {
  ...batch('cf5sOCmnJciMZCzA7XlP9F', ['hero', 'signature', 'artisan', 'inspection', 'boutique']),
  ...batch('NdhcvYSmY4VX5f0BU6QOyc', ['eternelle', 'serena', 'aurora', 'celeste', 'lumiere']),
  ...batch('WkmmJGGFQiLdhVU84E1oul', ['ivy', 'aria', 'solene', 'riviere', 'muse']),
  ...batch('9fyWrF0ovD4HxLNfTjvQdf', ['anais', 'aurelie', 'elara', 'noa', 'fleur']),
  ...batch('4ahjzFUVtx85cGjzHNiCnG', ['everyday', 'wedding', 'anniversary', 'statement', 'celebrations']),
  ...batch('5vpGtOiMUB9ifSedvprtyM', ['ivyAlt', 'ariaAlt', 'soleneAlt', 'riviereAlt', 'museAlt']),
  ...batch('FaQGGD9NxYkk4dLUpol9kz', ['anaisAlt']),
  ...batch('GCZWwpSVCQE6GsziGe9iw3', ['eternelleAlt', 'serenaAlt', 'auroraAlt', 'celesteAlt', 'lumiereAlt']),
  ...batch('zjf6CKrpH7Ipl5pjPBMb2z', ['ringsCategory', 'earringsCategory', 'necklacesCategory', 'ivyAlt2', 'ariaAlt2']),
  ...batch('4Ke4cqvrdKosmsykPIwrfN', ['braceletsCategory', 'pendantsCategory', 'aurelieAlt', 'elaraAlt', 'noaAlt']),
  ...batch('ebgWMElebQBISgiq9doO9P', ['fleurAlt', 'amara', 'amaraAlt', 'signatureSide', 'signatureMacro']),
};
