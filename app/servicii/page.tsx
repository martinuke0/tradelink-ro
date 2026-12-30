const trades = [
  { id: 1, name: 'Mihai Electric', service: 'Electrician', city: 'Cluj-Napoca', rating: 4.9, rate: '80-120 RON/oră' },
  { id: 2, name: 'Instalator Pro Iași', service: 'Instalator', city: 'Iași', rating: 4.7, rate: '70-100 RON/oră' },
  { id: 3, name: 'Zugrăveala Timiș', service: 'Zugrav', city: 'Timișoara', rating: 4.6, rate: '50-80 RON/oră' },
  { id: 4, name: 'Constructor Brașov', service: 'Zidărie / renovări', city: 'Brașov', rating: 4.8, rate: 'proiect' },
]

export default function Servicii() {
  return (
    <div className="container">
      <h1>Meseriași disponibili</h1>
      <div className="grid">
        {trades.map(t => (
          <div key={t.id} className="card">
            <h3>{t.name}</h3>
            <p><strong>Serviciu:</strong> {t.service}</p>
            <p><strong>Oraș:</strong> {t.city}</p>
            <p><strong>Tarif:</strong> {t.rate}</p>
            <p>⭐ {t.rating}</p>
            <button className="btn" style={{marginTop:'0.5rem'}}>Contactează</button>
          </div>
        ))}
      </div>
    </div>
  )
}
