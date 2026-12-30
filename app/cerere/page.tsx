'use client'
import { useState } from 'react'

export default function Cerere() {
  const [sent, setSent] = useState(false)
  if (sent) return <div className="container"><h1>Cerere postată!</h1><p>Meseriașii din oraș te contactează curând.</p></div>
  return (
    <div className="container">
      <h1>Postează o cerere</h1>
      <form onSubmit={(e)=>{e.preventDefault(); setSent(true)}} style={{maxWidth:500}}>
        <label>Serviciu</label>
        <select>
          <option>Electrician</option>
          <option>Instalator</option>
          <option>Zugrav</option>
          <option>Zidărie / renovare</option>
          <option>Altele</option>
        </select>
        <label>Oraș</label>
        <input required placeholder="Cluj-Napoca" />
        <label>Descriere scurtă</label>
        <textarea rows={4} placeholder="Ce ai nevoie?" />
        <label>Telefon</label>
        <input type="tel" required />
        <button className="btn" type="submit">Trimite</button>
      </form>
    </div>
  )
}
