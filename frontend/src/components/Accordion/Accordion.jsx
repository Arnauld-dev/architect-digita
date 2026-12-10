
function Accordion({ questions }) {
  return (
    <div className="faq">
      {questions.map((q) => (
        <details key={q.question} className="faq-item">
          <summary>{q.question}</summary>
          <p>{q.reponse}</p>
        </details>
      ))}
    </div>
  )
}

export default Accordion