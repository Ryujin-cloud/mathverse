import { APP_CONFIG } from './config.js';
import { appState } from './state.js';
import { eventBus } from './event-bus.js';
const titles = { dashboard:'Dashboard', curriculum:'Kurikulum', learning:'Ruang Belajar', practice:'Latihan Soal', exam:'Ujian', tutor:'AI Mathematics Tutor', progress:'Progres Belajar', calculator:'Kalkulator', profile:'Profil & Pengaturan' };
export const router = {
  current() { return location.hash.replace('#','') || 'dashboard'; },
  navigate(route) { if (APP_CONFIG.routes.includes(route)) location.hash = route; },
  init(render) {
    const resolve = () => { const requested = this.current(); const route = APP_CONFIG.routes.includes(requested) ? requested : 'dashboard'; appState.set('route', route); document.querySelectorAll('[data-route]').forEach(link => link.classList.toggle('active', link.dataset.route === route)); document.getElementById('page-breadcrumb').textContent = titles[route]; render(route); eventBus.emit('route:changed', route); };
    window.addEventListener('hashchange', resolve); resolve();
  }
};
