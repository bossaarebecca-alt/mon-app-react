// src/utils/theme.js
// Photo de fond (code à l'écran), libre de droits — Pexels
export const IMAGE_FOND_PAGE = 'https://images.pexels.com/photos/3888151/pexels-photo-3888151.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=1'

// Photo de la page de couverture (poste de travail), libre de droits — Pexels
export const IMAGE_COUVERTURE = 'https://images.pexels.com/photos/31198914/pexels-photo-31198914/free-photo-of-modern-workspace-with-laptop-and-monitor-setup.jpeg?auto=compress&w=900&h=1125&dpr=1'

// Couleur d'accent par condition météo
export const AMBIANCE_METEO = {
  'Ensoleillé': { couleur: '#fbbf24', icone: 'soleil' },
  'Nuageux': { couleur: '#94a3b8', icone: 'nuage' },
  'Pluvieux': { couleur: '#60a5fa', icone: 'pluie' },
  'Partiellement nuageux': { couleur: '#7dd3fc', icone: 'mixte' },
  'Venteux': { couleur: '#5eead4', icone: 'vent' },
}

export function ambianceMeteo(condition) {
  return AMBIANCE_METEO[condition] || { couleur: '#5eead4', icone: 'nuage' }
}
