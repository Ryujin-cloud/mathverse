import { storageService } from '../../services/storage.service.js';
const levels = [
  { id:'sd', code:'SD', title:'Sekolah Dasar', range:'Kelas 1–6', desc:'Bangun fondasi berhitung dan logika.' },
  { id:'smp', code:'SMP', title:'Sekolah Menengah Pertama', range:'Kelas 7–9', desc:'Kenali aljabar dan geometri.' },
  { id:'sma', code:'SMA', title:'Sekolah Menengah Atas', range:'Kelas 10–12', desc:'Jelajahi matematika lanjutan.' },
  { id:'kuliah', code:'UNI', title:'Perguruan Tinggi', range:'Universitas', desc:'Pelajari matematika akademik.' }
];
export function renderDashboard() {
  const progress = storageService.get('progress', { completedLessons:[], examScores:[] });
  const completed = progress.completedLessons?.length ?? 0;
  const scores = progress.examScores ?? [];
  const average = scores.length ? Math.round(scores.reduce((sum,item)=>sum+item.score,0)/scores.length) : 0;
  const date = new Intl.DateTimeFormat('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());
  return `
    <div class="welcome-row"><div><div class="eyebrow">YOUR LEARNING UNIVERSE</div><h1 class="page-title">Selamat datang di MATHVERSE.</h1><p class="page-subtitle">Mulai perjalanan matematika dari konsep paling dasar.</p></div><div class="date-label">${date}</div></div>
    <section class="hero-card"><div class="hero-content"><div class="hero-kicker">MATHEMATICS · WITHOUT LIMITS</div><h2>Setiap ahli pernah menjadi pemula.</h2><p>Pahami konsep, latih kemampuan, dan bangun kepercayaan diri. Satu langkah kecil hari ini adalah kemajuan.</p><a class="primary-button" href="#curriculum">Jelajahi kurikulum <span>→</span></a></div><div class="hero-art" aria-hidden="true"><div class="orbit"><div class="orbit-core">∑</div></div></div></section>
    <section class="stats-grid"><article class="stat-card"><div class="stat-top"><span>Materi selesai</span><span class="stat-icon">▤</span></div><div class="stat-value">${completed}</div><div class="stat-note">Materi yang telah dituntaskan</div></article><article class="stat-card"><div class="stat-top"><span>Rata-rata nilai</span><span class="stat-icon">◎</span></div><div class="stat-value">${average}<small style="font-size:12px;color:var(--muted)">/100</small></div><div class="stat-note">Berdasarkan ujian tersimpan</div></article><article class="stat-card"><div class="stat-top"><span>Jenjang tersedia</span><span class="stat-icon">⌘</span></div><div class="stat-value">04</div><div class="stat-note">SD hingga perguruan tinggi</div></article></section>
    <div class="section-heading"><h3>Mulai dari mana saja</h3><a class="text-link" href="#curriculum">Lihat semua kurikulum →</a></div>
    <section class="level-grid">${levels.map(level=>`<button class="level-card" data-level="${level.id}"><div class="level-code">${level.code}</div><strong>${level.title}</strong><small>${level.range}</small><p class="stat-note">${level.desc}</p></button>`).join('')}</section>
    <div class="content-grid" style="margin-top:20px"><section class="panel"><div class="section-heading"><h3>Lanjutkan belajar</h3><span class="text-link">FOUNDATION</span></div><p class="panel-desc">Materi awal yang direkomendasikan untuk membangun fondasi.</p><div class="continue-card"><div class="lesson-symbol">01</div><div class="lesson-info"><span class="lesson-tag">SD · KELAS 1 · DASAR</span><strong>Mengenal Bilangan</strong><small>Konsep angka dan urutan bilangan</small></div><a class="arrow-button" href="#learning" aria-label="Buka ruang belajar">→</a></div></section>
    <section class="panel"><div class="section-heading"><h3>Akses cepat</h3></div><p class="panel-desc">Buka fitur utama MATHVERSE.</p><div class="quick-grid"><a class="quick-card" href="#practice"><span class="quick-icon">✎</span><strong>Latihan soal</strong><small>Asah pemahaman</small></a><a class="quick-card" href="#tutor"><span class="quick-icon">✧</span><strong>AI Tutor</strong><small>Belajar bersama AI</small></a><a class="quick-card" href="#progress"><span class="quick-icon">◷</span><strong>Progres</strong><small>Pantau perkembangan</small></a><a class="quick-card" href="#calculator"><span class="quick-icon">▦</span><strong>Kalkulator</strong><small>Alat bantu hitung</small></a></div></section></div>`;
}
