/**
 * Le rendez-vous du club. Une seule source pour les bandeaux d'infos
 * pratiques (accueil, Sorties, pied de page).
 */
export const RENDEZ_VOUS = {
  rythme: "Un jeudi sur deux",
  jour: "Jeudi",
  heureRdv: "18h45",
  heureDepart: "19h",
  distance: "5 km"
} as const;

/**
 * Pas de point de depart fixe : le trace change a chaque sortie, et le lieu
 * est annonce avec chaque date (lu en base pour une sortie publiee).
 */
export const DEPART = {
  nom: "Lieu annoncé avec chaque date",
  adresse: "Aix-en-Provence"
} as const;

/**
 * Prochaine sortie annoncee a la main, pour le compte a rebours de la page
 * Sorties tant qu'aucune sortie n'est publiee en base. Une sortie publiee
 * dans l'admin prend toujours le dessus. Passee la date, le compte a
 * rebours disparait de lui-meme.
 */
export const SORTIE_ANNONCEE = {
  iso: "2026-12-01T19:00:00+01:00",
  libelle: "Mardi 1er décembre · 19h · au Cutback, Aix-en-Provence"
} as const;
