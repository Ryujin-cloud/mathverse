import { APP_CONFIG } from './core/config.js';
import { router } from './core/router.js';
import { appState } from './core/state.js';
import { storageService } from './services/storage.service.js';
import { renderDashboard } from './modules/dashboard/dashboard.js';
import { renderCurriculum } from './modules/curriculum/curriculum.js';

const app = document.getElementById('app');
const pageMeta = {
  curriculum:['Kurikulum SD–Kuliah','Jelajahi struktur pembelajaran dari fondasi hingga tingkat universitas.','▤'],
  learning:['Ruang Belajar','Materi disusun menjadi konsep, penjelasan, contoh, dan latihan.','▹'],
  practice:['Practice Center','Latihan soal akan menyesuaikan topik dan tingkat kesulitan.','✎'],
  exam:['Exam Center','Evaluasi pemahaman melalui ujian per bab dan jenjang.','▣'],
  tutor:['AI Mathematics Tutor','Tutor virtual untuk membantu memahami konsep dan langkah penyelesaian.','✧'],
  progress:['Progress Center','Pantau materi yang dipelajari, nilai, dan penguasaan konsep.','◷'],
  calculator:['Kalkulator','Ruang alat bantu perhitungan matematika.','▦'],
  profile:['Profil & Pengaturan','Kelola identitas belajar dan preferensi aplikasi.','◉']
};
function renderPage(route) {
  if (route === 'dashboard') { app.innerHTML = renderDashboard(); return; }

  if (route === 'curriculum') {
    renderCurriculum().then(html => {
      app.innerHTML = html;
    }).catch(error => {
      console.error('Curriculum Error:', error);
      app.innerHTML = '<section class="panel"><h2>Gagal membuka kurikulum</h2><p>Periksa data kurikulum.</p></section>';
    });
    return;
  }
  const [title, description, icon] = pageMeta[route] ?? pageMeta.curriculum;
  const ready = ['curriculum','learning','practice','exam','progress','calculator','profile'].includes(route);
  app.innerHTML = `<div class="eyebrow">MATHVERSE MODULE</div><div class="placeholder-page"><div><div class="placeholder-icon">${icon}</div><h2>${title}</h2><p>${description}</p><div class="notice">Modul ini sudah terdaftar dalam arsitektur. Implementasi fungsionalnya dijadwalkan pada fase pengembangan berikutnya.</div><a class="text-link" href="#dashboard">← Kembali ke dashboard</a></div></div>`;
  if (route === 'tutor') app.querySelector('.notice').textContent = 'AI Tutor belum terhubung ke layanan AI. Pada fase tutor, integrasi akan dilakukan melalui backend yang aman.';
}
function applyTheme(theme) {
  const safeTheme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = safeTheme;
  appState.set('theme', safeTheme);
  storageService.set('settings', { ...storageService.get('settings', {}), theme: safeTheme });
  document.getElementById('theme-toggle').textContent = safeTheme === 'dark' ? '☼' : '☾';
}
function initShell() {
  const savedTheme = storageService.get('settings', {}).theme ?? APP_CONFIG.defaultTheme;
  applyTheme(savedTheme);
  document.getElementById('theme-toggle').addEventListener('click', () => applyTheme(appState.get('theme') === 'dark' ? 'light' : 'dark'));
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const closeMenu = () => { sidebar.classList.remove('open'); overlay.classList.remove('show'); };
  document.getElementById('menu-toggle').addEventListener('click', () => { sidebar.classList.toggle('open'); overlay.classList.toggle('show'); });
  overlay.addEventListener('click', closeMenu);
  sidebar.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.getElementById('profile-shortcut').addEventListener('click', () => router.navigate('profile'));
  app.addEventListener('click', event => { const level = event.target.closest('[data-level]'); if (level) router.navigate('curriculum'); });
  router.init(renderPage);
}
initShell();
