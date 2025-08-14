import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section className="section">
      <div className="card" style={{padding:'64px 24px', textAlign:'center'}}>
        <h1>Réservez votre coiffure en ligne</h1>
        <p>Des prestations soignées, des horaires clairs, une expérience fluide.</p>
        <div style={{marginTop:16}}>
          <Link className="btn btn--primary" to="/reservation">Prendre RDV</Link>
          <Link className="btn btn--ghost" to="/prestations" style={{marginLeft:12}}>Voir les prestations</Link>
        </div>
      </div>
    </section>
  )
}
