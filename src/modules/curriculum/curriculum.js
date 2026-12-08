import { curriculumService } from '../../services/curriculum.service.js';

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[char]);
}

export async function renderCurriculum() {
  try {
    await curriculumService.loadCurriculum();

    const levels = curriculumService.getLevels();

    if (!levels.length) {
      return '<section class="panel"><h2>Kurikulum belum tersedia</h2></section>';
    }

    return `
      <section class="curriculum-page">
        <div class="page-title">
          <div class="eyebrow">MATHVERSE LEARNING SYSTEM</div>
          <h1>Jelajahi Kurikulum</h1>
          <p class="page-subtitle">
            Pilih jenjang pendidikan dan temukan materi matematika.
          </p>
        </div>

        ${levels.map(level => `
          <section class="panel curriculum-level">
            <div class="section-heading">
              <h2>${escapeHTML(level.code)} — ${escapeHTML(level.title)}</h2>
              <span>${escapeHTML(level.gradeRange)}</span>
            </div>

            <p class="panel-desc">
              ${escapeHTML(level.description)}
            </p>

            ${(level.subjects ?? []).map(subject => `
              <div class="curriculum-subject">
                <h3>${escapeHTML(subject.title)}</h3>

                <div class="curriculum-topics">
                  ${(subject.topics ?? []).map(topic => `
                    <article class="curriculum-topic">
                      <div>
                        <strong>${escapeHTML(topic.title)}</strong>
                        <p>${escapeHTML(topic.description)}</p>
                        <small>
                          ${escapeHTML(topic.grade)} ·
                          ${escapeHTML(topic.difficulty)}
                        </small>
                      </div>
                    </article>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </section>
        `).join('')}
      </section>
    `;
  } catch (error) {
    console.error('Curriculum Error:', error);

    return `
      <section class="panel">
        <h2>Gagal memuat kurikulum</h2>
        <p>${escapeHTML(error.message)}</p>
      </section>
    `;
  }
}
