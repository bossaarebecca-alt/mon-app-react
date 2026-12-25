// src/pages/Blagues.jsx
import { useState, useEffect } from 'react'
import EnTete from '../components/EnTete'
import Icone from '../components/Icones'
import Pied from '../components/Pied'

// Blagues en français, utilisées si l'API ne répond pas
const blaguesLocales = [
  { setup: 'Pourquoi les développeurs préfèrent le mode sombre ?', punchline: 'Parce que la lumière attire les bugs.' },
  { setup: 'Combien de développeurs faut-il pour changer une ampoule ?', punchline: "Aucun, c'est un problème matériel." },
  { setup: 'Pourquoi les programmeurs confondent Halloween et Noël ?', punchline: 'Parce que 31 OCT = 25 DEC.' },
  { setup: 'Quelle est la différence entre un bug et une fonctionnalité ?', punchline: 'La documentation.' },
  { setup: "Pourquoi le site web est allé chez le médecin ?", punchline: "Il avait un problème de cache." },
  { setup: 'Pourquoi Git est-il le meilleur ami des développeurs ?', punchline: "Parce qu'il se souvient toujours de ce que tu as fait." },
  { setup: 'Que dit un développeur CSS quand il est perdu ?', punchline: 'Je ne sais plus où centrer mes idées.' },
  { setup: 'Comment appelle-t-on un code sans aucun bug ?', punchline: "Un code qu'on n'a pas encore testé." },
]

function blagueLocaleAuHasard() {
  return blaguesLocales[Math.floor(Math.random() * blaguesLocales.length)]
}

function Blagues() {
  const [blague, setBlague] = useState(null)
  const [source, setSource] = useState('api') // 'api' ou 'locale'
  const [chargement, setChargement] = useState(true)

  // Appel à l'API ; si elle échoue, on affiche une blague locale (jamais d'erreur à l'écran)
  function recupererBlague() {
    fetch('https://official-joke-api.appspot.com/random_joke')
      .then(res => {
        if (!res.ok) throw new Error('Réponse invalide')
        return res.json()
      })
      .then(data => {
        if (!data.setup) throw new Error('Données invalides')
        setBlague(data)
        setSource('api')
        setChargement(false)
      })
      .catch(() => {
        setBlague(blagueLocaleAuHasard())
        setSource('locale')
        setChargement(false)
      })
  }

  function chargerBlague() {
    setChargement(true)
    recupererBlague()
  }

  useEffect(() => {
    recupererBlague()
  }, [])

  return (
    <div>
      <EnTete icone="blague" titre="Blague du jour" texte="Une blague aléatoire à chaque clic." />

      <div className="page">
        <div className="conteneur etroit centre-texte">
          <div className="carte blague-carte flotte-lent">
            {chargement ? (
              <p className="desc">Chargement d'une blague...</p>
            ) : (
              <>
                <p className="blague-setup">{blague?.setup}</p>
                <p className="blague-chute">{blague?.punchline}</p>
              </>
            )}
          </div>

          <button onClick={chargerBlague} className="btn btn-turquoise bouton-icone">
            <Icone nom="actualiser" /> Nouvelle blague
          </button>

          <p className="note">
            {source === 'api'
              ? 'Blague en anglais, fournie par une API publique (official-joke-api).'
              : "L'API est indisponible pour le moment : voici une blague de ma collection, en français."}
          </p>
        </div>
      </div>

      <Pied />
    </div>
  )
}

export default Blagues
