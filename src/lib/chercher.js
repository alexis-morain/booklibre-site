// La recherche de la documentation, côté navigateur et sans dépendance : tous
// les mots demandés doivent s'y trouver, sans tenir compte des accents ni de la
// casse. Un mot dans un titre compte plus qu'un mot dans le texte.
export const plat = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/œ/gi, "oe")
    .toLowerCase();

const MAX = 8;

export function chercher(index, demande) {
  const mots = plat(demande).split(/\s+/).filter(Boolean);
  if (!mots.length) return [];
  const notes = [];
  for (const e of index) {
    const [page, titre, texte] = [plat(e.p), plat(e.t), plat(e.x)];
    let note = 0;
    for (const mot of mots) {
      const n = (titre.includes(mot) ? 8 : 0) + (page.includes(mot) ? (e.t ? 3 : 10) : 0) + (texte.includes(mot) ? 1 : 0);
      if (!n) {
        note = 0;
        break;
      }
      note += n;
    }
    if (note) notes.push({ e, note });
  }
  return notes
    .sort((a, b) => b.note - a.note)
    .slice(0, MAX)
    .map(({ e }) => ({ ...e, extrait: e.x.length > 90 ? `${e.x.slice(0, 90).replace(/\s\S*$/, "")}…` : e.x }));
}
