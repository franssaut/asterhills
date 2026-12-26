import { useState } from 'react'

const WA = '6282391059216'
const HARGA = 316000000
const waLink = (teks) => `https://wa.me/${WA}?text=${encodeURIComponent(teks)}`
const rupiah = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID')

const keunggulan = [
  { judul: 'Tanpa DP, Tanpa Bunga', isi: 'Harga dibagi rata 60 bulan. Yang kamu bayar sama dengan harga rumahnya — tidak ada bunga yang membengkak di tengah jalan.' },
  { judul: 'Cukup KTP', isi: 'Tidak perlu slip gaji, tidak perlu BI checking. Syaratnya sederhana, prosesnya langsung dengan developer.' },
  { judul: '2 Kamar Tidur', isi: 'Tipe 30 yang ringkas dan fungsional untuk pasangan muda atau keluarga kecil yang baru mulai.' },
  { judul: 'Kawasan Tembesi', isi: 'Area hunian yang terus berkembang di Batam, dekat kebutuhan harian dan akses ke kawasan industri.' },
]

const rincian = [
  ['Harga rumah Tipe 30', 'Rp316.000.000'],
  ['Uang muka (DP)', 'Rp0 — tanpa DP'],
  ['Tenor cash bertahap', '60 bulan'],
  ['Bunga', '0%'],
  ['Cicilan per bulan', '± Rp5.266.667'],
  ['Syarat', 'Cukup KTP'],
]

const faq = [
  ['Apakah benar tanpa DP?', 'Benar. Skema cash bertahap Aster Hills tanpa uang muka — harga Rp316 juta langsung dibagi 60 bulan.'],
  ['Apa saja syaratnya?', 'Cukup KTP. Tidak ada BI checking dan tidak perlu slip gaji karena pembayaran langsung ke developer.'],
  ['Apakah ada bunga?', 'Tidak. Bunga 0% selama tenor, jadi total yang dibayar sama dengan harga rumah.'],
  ['Bagaimana cara survei?', 'Chat WhatsApp 0823-9105-9216 untuk mengatur jadwal. Survei gratis dan tanpa kewajiban membeli.'],
]

function Simulasi() {
  const [tenor, setTenor] = useState(60)
  return (
    <div className="calc">
      <h2>Simulasi Cicilan</h2>
      <label htmlFor="tenor">Tenor: {tenor} bulan</label>
      <input id="tenor" type="range" min="12" max="60" step="12" value={tenor}
        onChange={(e) => setTenor(Number(e.target.value))} />
      <p>Cicilan per bulan</p>
      <p className="out">{rupiah(HARGA / tenor)}</p>
      <p className="note">Simulasi dari harga Rp316 juta, bunga 0%. Angka final dikonfirmasi saat survei.</p>
    </div>
  )
}

export default function App() {
  return (
    <>
      <header>
        <div className="wrap nav">
          <div className="logo">Aster<span>Hills</span></div>
          <a className="btn" href={waLink('Halo, saya mau info Aster Hills Tipe 30')}>Chat WhatsApp</a>
        </div>
      </header>

      <main className="wrap">
        <div className="hero">
          <div>
            <p className="eyebrow">Tembesi · Batam</p>
            <h1>Rumah Sendiri, <em>Tanpa DP</em>, Cukup KTP</h1>
            <p className="lead">Aster Hills Tipe 30 — rumah 2 kamar untuk keluarga muda di Tembesi, Batam. Bayar cash bertahap langsung ke developer, tanpa bunga dan tanpa BI checking.</p>
            <div className="badges">
              {['Cash Bertahap 60x', 'Bunga 0%', 'Tanpa DP', 'Cukup KTP'].map((b) => (
                <span className="badge" key={b}>{b}</span>
              ))}
            </div>
            <p className="price">Harga <b>Rp316 juta</b><br />Cicilan ± <b>Rp5.266.667</b>/bulan selama 60 bulan</p>
            <a className="btn" href={waLink('Halo, saya mau survei Aster Hills')}>Jadwalkan Survei</a>
          </div>
          <img src="/aster-hills.jpg" alt="Aster Hills Tipe 30 Tembesi Batam" />
        </div>

        <section>
          <h2>Kenapa Aster Hills?</h2>
          <div className="grid">
            {keunggulan.map((k) => (
              <div className="card" key={k.judul}><h3>{k.judul}</h3><p>{k.isi}</p></div>
            ))}
          </div>
        </section>

        <section>
          <h2>Rincian Pembayaran</h2>
          <table>
            <thead><tr><th>Keterangan</th><th>Jumlah</th></tr></thead>
            <tbody>
              {rincian.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}
            </tbody>
          </table>
        </section>

        <section><Simulasi /></section>

        <section>
          <h2>Tanya Jawab</h2>
          {faq.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </section>

        <div className="cta">
          <h2>Unit Terbatas di Tembesi</h2>
          <p>Skema tanpa DP dan cukup KTP membuat unit cepat diambil. Amankan jadwal surveimu hari ini.</p>
          <a className="btn" href={waLink('Halo, saya mau info Aster Hills Tipe 30')}>Chat 0823-9105-9216</a>
        </div>
      </main>

      <footer>
        <div className="wrap">Aster Hills · Tembesi, Batam · Pemasaran oleh Frans Saut Hutapea — Aset Rumah Batam · WA 0823-9105-9216</div>
      </footer>
      <a className="wa-float" href={waLink('Halo, saya mau info Aster Hills')}>WhatsApp</a>
    </>
  )
}
