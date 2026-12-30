import Link from 'next/link'

export default function Home() {
  return (
    <>
      <header>
        <div className="container">
          <strong>TradeLink RO</strong>
          <nav>
            <Link href="/servicii">Meseriași</Link>
            <Link href="/cerere">Cere ofertă</Link>
            <Link href="/action-plan">Plan</Link>
          </nav>
        </div>
      </header>
      <section className="hero">
        <div className="container">
          <h1>Meseriași locali, rapid</h1>
          <p>Deficit de electricieni, instalatori, zugravi în orașele secundare. Găsește pe cineva de încredere din zona ta.</p>
          <br />
          <Link href="/cerere" className="btn">Postează cerere</Link>
        </div>
      </section>
      <main className="container">
        <div className="grid">
          <div className="card"><h3>Local</h3><p>Focus Cluj, Iași, Timișoara, Brașov – unde cererea e mare.</p></div>
          <div className="card"><h3>Verificați</h3><p>Referințe + telefon. Fără intermediari opaci.</p></div>
          <div className="card"><h3>Profit</h3><p>Comision pe job sau abonament meseriași.</p></div>
        </div>
      </main>
    </>
  )
}
