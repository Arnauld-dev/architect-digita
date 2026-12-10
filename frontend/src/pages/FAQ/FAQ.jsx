import { questionsFaq } from '../../data/faq.js'
import PageBanniere from '../../components/PageBanniere/PageBanniere.jsx'
import Accordion from '../../components/Accordion/Accordion.jsx'

function FAQ() {
  return (
    <>
      <PageBanniere titre="Questions fréquentes" intro="Les réponses aux questions les plus posées." />
      <section className="section">
        <div className="container container-etroit">
          <Accordion questions={questionsFaq} />
        </div>
      </section>
    </>
  )
}

export default FAQ