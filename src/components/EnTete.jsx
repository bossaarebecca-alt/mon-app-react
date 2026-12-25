import Icone from './Icones'

// En-tête commun aux pages d'outils
function EnTete({ icone, titre, texte }) {
  return (
    <header className="entete">
      <div className="pastille grande"><Icone nom={icone} /></div>
      <h1>{titre}</h1>
      {texte && <p>{texte}</p>}
    </header>
  )
}

export default EnTete
