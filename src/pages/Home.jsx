import { Link } from 'react-router-dom'

const features = [
  {
    icon: '⚡',
    title: 'Deploy Instan',
    desc: 'Setiap perubahan kode langsung dibangun dan dipublikasikan otomatis tanpa konfigurasi rumit.',
  },
  {
    icon: '🌐',
    title: 'Domain Global',
    desc: 'Aplikasi dapat diakses siapa saja melalui domain publik yang dibuat otomatis oleh Vercel.',
  },
  {
    icon: '📊',
    title: 'Observability',
    desc: 'Pantau log runtime, build, dan analitik pengunjung langsung dari satu dasbor.',
  },
  {
    icon: '🛡️',
    title: 'Firewall & Keamanan',
    desc: 'Lapisan proteksi bawaan menjaga aplikasi dari trafik berbahaya.',
  },
]

export default function Home() {
  return (
    <main className="container">
      <section className="hero">
        <span className="hero-badge">Tugas 12 · Platform as a Service</span>
        <h1 className="hero-title">
          Selamat datang di <span className="gradient-text">CloudPioneer</span>
        </h1>
        <p className="hero-sub">
          Aplikasi front-end hasil pengembangan kelompok. Dibangun dengan React dan Vite,
          lalu di-deploy ke Vercel sebagai demonstrasi layanan PaaS.
        </p>
        <div className="hero-actions">
          <Link to="/team" className="btn btn-primary">
            Lihat Profil Anggota
          </Link>
          <a href="#fitur" className="btn btn-ghost">
            Pelajari Fitur
          </a>
        </div>
      </section>

      <section id="fitur" className="features">
        <h2 className="section-title">Fitur Utama</h2>
        <div className="feature-grid">
          {features.map((f) => (
            <article key={f.title} className="card">
              <div className="card-icon">{f.icon}</div>
              <h3 className="card-title">{f.title}</h3>
              <p className="card-desc">{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <div className="cta-box">
          <h2 className="cta-title">Kenali tim di balik aplikasi ini</h2>
          <p className="cta-sub">
            Setiap anggota memiliki peran yang jelas dan berkontribusi dalam pembangunan aplikasi.
          </p>
          <Link to="/team" className="btn btn-primary">
            Buka Halaman Profil
          </Link>
        </div>
      </section>
    </main>
  )
}