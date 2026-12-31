import { useEffect, useState } from 'react'

export default function App() {
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [nama, setNama] = useState('')
  const [pesanan, setPesanan] = useState('')
  const [jumlah, setJumlah] = useState(1)
  const [hasil, setHasil] = useState('')

  useEffect(() => {
    fetch('https://dummyjson.com/products/category/groceries?limit=6')
      .then((res) => {
  if (!res.ok) throw new Error('Gagal mengambil menu');
  return res.json();
})
      .then((data) => {
                const namaMenu = ['Nasi Ayam Geprek', 'Nasi Telur Balado', 'Mie Goreng Telur', 'Es Teh', 'Es Jeruk', 'Gorengan']
        const items = data.products.map((p, i) => ({
          id: p.id,
          nama: namaMenu[i],
          harga: Math.round(p.price * 1000),
        }))
        setMenu(items)
        setPesanan(items[0].id)
        setLoading(false)
      })
      .catch(() => {
        setError('Gagal mengambil menu dari API')
        setLoading(false)
      })
  }, [])

  async function pesan(e) {
    e.preventDefault()
    setHasil('Mengirim pesanan...')
    try {
      const res = await fetch('https://dummyjson.com/carts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: 1,
          products: [{ id: Number(pesanan), quantity: jumlah }],
        }),
      })
      const data = await res.json()
      const item = menu.find((m) => m.id === Number(pesanan))
      setHasil(`Terima kasih ${nama}, pesanan ${jumlah} x ${item.nama} berhasil dikirim ke API. ID pesanan: ${data.id}, total Rp${(item.harga * jumlah).toLocaleString('id-ID')}`)
    } catch {
      setHasil('Gagal mengirim pesanan ke API')
    }
  }

  return (
    <div>
      <header>
        <h1>Kantin ANR</h1>
        <p>Menu dari API, pesan lebih cepat</p>
      </header>
      <main>
        <h2>Daftar Menu</h2>
        {loading && <p>Memuat menu dari API...</p>}
        {error && <p>{error}</p>}
        <div className="grid">
          {menu.map((m) => (
            <div className="card" key={m.id}>
              <h3>{m.nama}</h3>
              <p>Rp{m.harga.toLocaleString('id-ID')}</p>
              <button onClick={() => setPesanan(m.id)}>Pilih Menu</button>
            </div>
          ))}
        </div>
        {error && <p role="alert">{error}</p>}
        <h2>Form Pemesanan</h2>
        <form className="card" onSubmit={pesan}>
          <label>Nama Pemesan</label>
          <input value={nama} onChange={(e) => setNama(e.target.value)} required placeholder="Nama kamu" />
          <label>Menu</label>
          <select value={pesanan} onChange={(e) => setPesanan(e.target.value)}>
            {menu.map((m) => <option key={m.id} value={m.id}>{m.nama}</option>)}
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
