// src/pages/APropos.jsx
import EnTete from '../components/EnTete'
import Pied from '../components/Pied'

const competences = ['HTML', 'CSS', 'JavaScript', 'React', 'Git', 'GitHub']

function APropos() {
  return (
    <div>
      <EnTete icone="profil" titre="À propos" texte="Qui je suis et ce que j'ai appris." />

      <div className="page">
        <div className="conteneur etroit">
          <div className="carte">
            <p className="texte-long">
              Je suis BOSSA'A Rebecca, étudiante en troisième année de Licence en informatique,
              développeuse web en apprentissage à Lomé, au Togo. J'ai appris Git, GitHub,
              HTML, CSS, JavaScript et React en construisant des projets concrets comme celui-ci.
            </p>

            <h3 className="sous-titre">Compétences</h3>
            <div className="tags">
              {competences.map(nom => <span key={nom} className="tag">{nom}</span>)}
            </div>
          </div>
        </div>
      </div>

      <Pied />
    </div>
  )
}

export default APropos
