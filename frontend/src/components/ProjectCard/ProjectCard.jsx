import ImageProvisoire from '../ImageProvisoire/ImageProvisoire.jsx'

function ProjectCard({ projet }) {
  return (
    <article className="carte carte-image">
      <ImageProvisoire texte="Image du projet à fournir" ratio="16 / 9" />
      <div className="carte-corps">
        <h3>{projet.titre}</h3>
        <p className="carte-texte">{projet.description}</p>
        {projet.technologies && projet.technologies.length > 0 && (
          <p className="niveau">Technologies : {projet.technologies.join(', ')}</p>
        )}
      </div>
    </article>
  )
}

export default ProjectCard