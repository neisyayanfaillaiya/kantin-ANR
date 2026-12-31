import { useState } from 'react'

const menu = [
  { id: 1, nama: 'Nasi Ayam Geprek', harga: 12000 },
  { id: 2, nama: 'Nasi Telur Balado', harga: 10000 },
  { id: 3, nama: 'Mie Goreng Telur', harga: 11000 },
  { id: 4, nama: 'Es Teh', harga: 4000 },
  { id: 5, nama: 'Es Jeruk', harga: 5000 },
  { id: 6, nama: 'Gorengan', harga: 2000 },
]

export default function App() {
  const [nama, setNama] = useState('')
  const [pesanan, setPesanan] = useState(menu[0].nama)
  const [jumlah, setJumlah] = useState(1)
  const [hasil, setHasil] = useState('')

  function pesan(e) {
    e.preventDefault()
    const item = menu.find((m) => m.nama === pesanan)
    setHasil(`Terima kasih ${nama}, pesanan ${jumlah} x ${pesanan} total Rp${(item.harga * jumlah).toLocaleString('id-ID')} diterima.`)
  }

  return (
    <div>
      <header>
        <h1>Kantin ANR</h1>
        <p>Menu makanan dan minuman, pesan lebih cepat</p>
      </header>
      <main>
        <h2>Daftar Menu</h2>
        <div className="grid">
          {menu.map((m) => (
            <div className="card" key={m.id}>
              <h3>{m.nama}</h3>
              <p>Rp{m.harga.toLocaleString('id-ID')}</p>
              <button onClick={() => setPesanan(m.nama)}>Pilih Menu</button>
            </div>
          ))}
        </div>
        <h2>Form Pemesanan</h2>
        <form className="card" onSubmit={pesan}>
          <label>Nama Pemesan</label>
          <input value={nama} onChange={(e) => setNama(e.target.value)} required placeholder="Nama kamu" />
          <label>Menu</label>
          <select value={pesanan} onChange={(e) => setPesanan(e.target.value)}>
            {menu.map((m) => <option key={m.id}>{m.nama}</option>)}
          </select>
          <label>Jumlah</label>
          <input type="number" min="1" value={jumlah} onChange={(e) => setJumlah(Number(e.target.value))} />
          <button type="submit">Pesan Sekarang</button>
        </form>
        {hasil && <p className="card">{hasil}</p>}
      </main>
    </div>
  )
}
