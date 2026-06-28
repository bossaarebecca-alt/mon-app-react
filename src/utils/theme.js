// src/utils/theme.js
// Constantes de design partagées — cohérentes avec celles de mon-blog

export const POLICE_TITRE = "'Poppins', sans-serif"
export const POLICE_TEXTE = "'Inter', Arial, sans-serif"

export const DEGRADE_PRINCIPAL = 'linear-gradient(135deg, #E91E8C, #6C3FC5)'

// Image de fond (code à l'écran), libre de droits — Pexels
export const IMAGE_FOND_PAGE = 'https://images.pexels.com/photos/3888151/pexels-photo-3888151.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=1'

export const STYLE_FOND_PAGE = {
  backgroundImage: `linear-gradient(180deg, rgba(20,16,38,0.93) 0%, rgba(35,20,48,0.90) 100%), url('${IMAGE_FOND_PAGE}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundAttachment: 'fixed',
  backgroundRepeat: 'no-repeat',
  minHeight: '100vh'
}

export const STYLE_HERO_IMAGE = {
  backgroundImage: `linear-gradient(135deg, rgba(233,30,140,0.88), rgba(108,63,197,0.88)), url('${IMAGE_FOND_PAGE}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
}

// Ambiance par condition météo — couleur d'accent + emoji déjà présent dans les données
export const AMBIANCE_METEO = {
  'Ensoleillé': { couleur: '#F5A623', fond: '#FFF7E8' },
  'Nuageux': { couleur: '#7C8B9E', fond: '#EEF1F4' },
  'Pluvieux': { couleur: '#3D7DCA', fond: '#E8F1FB' },
  'Partiellement nuageux': { couleur: '#5BA3C9', fond: '#EAF5FA' },
  'Venteux': { couleur: '#5FAE8E', fond: '#EAF7F1' },
}

export function ambianceMeteo(condition) {
  return AMBIANCE_METEO[condition] || { couleur: '#E91E8C', fond: '#FCE8F3' }
}
