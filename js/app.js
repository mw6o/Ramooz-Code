/* ============================================================
   RAMOOZ CODE — Shared Application Script
   يُحمَّل في كل صفحة. يحتوي: الثيم، التخزين، الهيدر/الفوتر، أيقونات.
   ============================================================ */

/* ---------- 1. CONFIG ---------- */
const CONFIG = {
  founder: {
    nameAr: 'المهندس محمد الشذر',
    nameEn: 'Mohammed Al-Shather',
    role: 'مطور برمجيات وصانع محتوى تقني عراقي',
    bio: 'مطور برمجيات وصانع محتوى تقني عراقي، مهتم بنشر المعرفة البرمجية ودعم الشباب والطلاب العراقيين في مجال التكنولوجيا.',
    quote: 'صناعة المعرفة التقنية تبدأ بإتاحة الفرصة للجميع.',
  },
  social: {
    instagramPersonal: 'https://www.instagram.com/mw_60/',
    instagramCompany: 'https://www.instagram.com/ramooz.software/',
  },
  logoUrl: '',
};

/* ---------- 2. STORAGE ---------- */
const Storage = {
  KEY: 'ramooz_v1',
  data: null,

  load() {
    try {
      this.data = JSON.parse(localStorage.getItem(this.KEY)) || this.defaults();
    } catch { this.data = this.defaults(); }
    return this.data;
  },
  defaults() {
    return {
      completedLessons: {},
      lastLesson: null,
      quizScores: {},
      completedChallenges: {},
      openedProjects: {},
      theme: 'light',
    };
  },
  save() {
    try { localStorage.setItem(this.KEY, JSON.stringify(this.data)); }
    catch (e) { console.warn('Storage error', e); }
  },
  reset() { this.data = this.defaults(); this.save(); },

  markLessonComplete(course, id) {
    this.data.completedLessons[course + '-' + id] = true;
    this.save();
  },
  unmarkLesson(course, id) {
    delete this.data.completedLessons[course + '-' + id];
    this.save();
  },
  isLessonComplete(course, id) {
    return !!this.data.completedLessons[course + '-' + id];
  },
  getCourseProgress(course) {
    const total = (window.COURSES && window.COURSES[course] && window.COURSES[course].lessons || []).length;
    if (!total) return 0;
    const done = Object.keys(this.data.completedLessons)
      .filter(k => k.startsWith(course + '-')).length;
    return Math.round((done / total) * 100);
  },
  setLastLesson(course, id) {
    this.data.lastLesson = { course, id };
    this.save();
  },
  saveQuizScore(quizId, score) {
    const prev = this.data.quizScores[quizId] || 0;
    if (score > prev) this.data.quizScores[quizId] = score;
    this.save();
  },
  markChallengeComplete(id) {
    this.data.completedChallenges[id] = true;
    this.save();
  },
  markProjectOpened(id) {
    this.data.openedProjects[id] = true;
    this.save();
  },
};

/* ---------- 3. THEME ---------- */
const Theme = {
  init() {
    const saved = Storage.data.theme || 'light';
    document.documentElement.setAttribute('data-theme', saved);
  },
  toggle() {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    Storage.data.theme = next;
    Storage.save();
  },
};

/* ---------- 4. ICONS (SVG inline) ---------- */
const Icons = {
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  terminal: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  book: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  target: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
  award: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>`,
  folder: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  zap: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  instagram: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
  globe: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  bookOpen: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
};

/* ---------- 5. HEADER & FOOTER INJECTION ---------- */
function getCurrentPage() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  return path.replace('.html', '') || 'index';
}

function renderHeader() {
  const page = getCurrentPage();
  const links = [
    { href: 'index.html', key: 'index', label: 'الرئيسية' },
    { href: 'courses.html', key: 'courses', label: 'المسارات' },
    { href: 'playground.html', key: 'playground', label: 'محرر الأكواد' },
    { href: 'challenges.html', key: 'challenges', label: 'التحديات' },
    { href: 'quizzes.html', key: 'quizzes', label: 'الاختبارات' },
    { href: 'projects.html', key: 'projects', label: 'المشاريع' },
    { href: 'dictionary.html', key: 'dictionary', label: 'القاموس' },
    { href: 'dashboard.html', key: 'dashboard', label: 'تقدمي' },
  ];
  return `
    <header class="header">
      <div class="container header-inner">
        <a href="index.html" class="logo">
          <div class="logo-mark">R</div>
          <div>Ramooz Code<small>أكاديمية رموز للبرمجة</small></div>
        </a>
        <nav class="nav-main" id="navMain">
          ${links.map(l => `<a class="nav-link ${page === l.key ? 'active' : ''}" href="${l.href}">${l.label}</a>`).join('')}
        </nav>
        <div class="header-actions">
          <button class="icon-btn" onclick="Theme.toggle()" title="تغيير المظهر" aria-label="تغيير المظهر">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>
          </button>
          <button class="icon-btn menu-toggle" onclick="document.getElementById('navMain').classList.toggle('open')" aria-label="القائمة">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
        </div>
      </div>
    </header>
  `;
}

function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="logo" style="margin-bottom:12px;">
              <div class="logo-mark">R</div>
              <div>Ramooz Code<small>أكاديمية رموز للبرمجة</small></div>
            </div>
            <p style="color:var(--muted);font-size:13px;max-width:300px;">
              ابدأ من الأساسيات، واصنع مستقبلك بالكود. منصة عربية لتعليم البرمجة من الصفر.
            </p>
          </div>
          <div>
            <h4>المسارات</h4>
            <ul>
              <li><a href="python.html">Python</a></li>
              <li><a href="html.html">HTML</a></li>
              <li><a href="css.html">CSS</a></li>
              <li><a href="js.html">JavaScript</a></li>
            </ul>
          </div>
          <div>
            <h4>المنصة</h4>
            <ul>
              <li><a href="about.html">من نحن</a></li>
              <li><a href="founder.html">المؤسس</a></li>
              <li><a href="help.html">المساعدة</a></li>
              <li><a href="dashboard.html">تقدمي</a></li>
            </ul>
          </div>
          <div>
            <h4>تابعنا</h4>
            <ul>
              <li><a href="${CONFIG.social.instagramPersonal}" target="_blank" rel="noopener">Instagram شخصي</a></li>
              <li><a href="${CONFIG.social.instagramCompany}" target="_blank" rel="noopener">Instagram الشركة</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© <span id="year"></span> Ramooz Code — أكاديمية رموز للبرمجة. جميع الحقوق محفوظة.</span>
          <span>صُنع بشغف للطلاب العراقيين والعرب</span>
        </div>
      </div>
    </footer>
  `;
}

/* ---------- 6. UTILITIES ---------- */
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

/* ---------- 7. AUTO INIT ---------- */
document.addEventListener('DOMContentLoaded', () => {
  Storage.load();
  Theme.init();

  // حقن الهيدر والفوتر تلقائياً
  const headerSlot = document.getElementById('site-header');
  const footerSlot = document.getElementById('site-footer');
  if (headerSlot) headerSlot.outerHTML = renderHeader();
  if (footerSlot) footerSlot.outerHTML = renderFooter();

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // شغّل دالة تهيئة الصفحة إن وُجدت
  if (typeof window.initPage === 'function') {
    try { window.initPage(); } catch (e) { console.error('initPage error:', e); }
  }
});
