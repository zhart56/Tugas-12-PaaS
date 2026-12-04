import { members } from '../data/members.js'

export default function Team() {
  return (
    <main className="container">
      <section className="team-head">
        <span className="hero-badge">Satu Tugas, Satu Tim</span>
        <h1 className="hero-title">
          Profil <span className="gradient-text">Anggota Kelompok</span>
        </h1>
        <p className="hero-sub">
          Halaman ini memuat seluruh profil anggota beserta peran masing-masing dalam pengerjaan Tugas 12.
        </p>
      </section>

      <section className="team-grid">
        {members.map((m) => (
          <article key={m.nim} className="member-card">
            <div
              className="member-avatar"
              style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}99)` }}
            >
              {m.initials}
            </div>
            <h3 className="member-name">{m.name}</h3>
            <p className="member-nim">{m.nim}</p>
            <span className="member-role" style={{ color: m.color }}>
              {m.role}
            </span>
            <p className="member-desc">{m.desc}</p>
          </article>
        ))}
      </section>
    </main>
  )
}