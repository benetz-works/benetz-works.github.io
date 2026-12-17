const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
  htmlElement.setAttribute('data-theme', currentTheme);
  themeToggle.textContent = currentTheme === 'dark' ? '[ LIGHT ]' : '[ DARK ]';
}

themeToggle.addEventListener('click', () => {
  if (htmlElement.getAttribute('data-theme') === 'dark') {
    htmlElement.removeAttribute('data-theme');
    localStorage.setItem('theme', 'light');
    themeToggle.textContent = '[ DARK ]';
  } else {
    htmlElement.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    themeToggle.textContent = '[ LIGHT ]';
  }
});

const cursor = document.getElementById('cursor');
let mx = innerWidth / 2, my = innerHeight / 2;
let cx = mx, cy = my;

addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function loop() {
  cx += (mx - cx) * 0.2;
  cy += (my - cy) * 0.2;
  cursor.style.left = cx + 'px';
  cursor.style.top = cy + 'px';
  requestAnimationFrame(loop);
}
loop();

document.querySelectorAll('a, .project-card, .theme-btn, .modal-close, .showcase-card, .modal-btn-link').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
});

const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.section-header, .project-card, .about-layout, .contact-box, .showcase-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)';
  observer.observe(el);
});

const modal = document.getElementById('workModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

const archiveData = {
  'revivaltv': {
    title: 'RevivaLTV',
    type: 'corporate',
    overview: 'Media independen yang fokus pada pemberitaan esports Indonesia. Menyajikan berita harian, artikel mendalam, dan konten visual melalui website serta berbagai media sosial dan kanalYouTube.',
    roles: [
      { title: 'Product Owner (Revivalpedia)', year: '2021-2022', desc: 'Memimpin pengembangan ensiklopedia esports Indonesia (revivalpedia.com). Bertanggung jawab penuh atas arah produk dan terus melakukan pengembangan fitur.' },
      { title: 'Content Specialist', year: '2020-2021', desc: 'Memegang tanggung jawab yang lebih besar dengan memimpin tim dalam perencanaan dan eksekusi konten. Mengatur alur kerja tim dan strategi konten secara menyeluruh untuk memastikan output berkualitas.' },
      { title: 'Content Creator', year: '2018-2020', desc: 'Memproduksi konten untuk platform media sosial dan YouTube RevivaLTV. Menulis script, mengatur jadwal tayang, dan mengelola operasional harian layaknya seorang manager konten.' },
      { title: 'Esports Journalist', year: '2016-2018', desc: 'Meliput dan menulis berita harian seputar skena esports di seluruh dunia. Juga mengelola media sosial.' }
    ]
  },
  'unipin': {
    title: 'UniPin',
    type: 'corporate',
    overview: 'Platform pengisian ulang (top-up) untuk berbagai game populer dan layanan hiburan digital.',
    roles: [
      { title: 'Content Creator', year: '2022', desc: 'Merancang dan mengeksekusi pembuatan video untuk media sosial UniPin.' }
    ]
  },
  'prosduction': {
    title: 'Prosduction',
    type: 'corporate',
    overview: 'Rumah produksi (production house) milik Dyland PROS yang berfokus pada pembuatan konten kreatif, manajemen talent, dan eksekusi kampanye brand.',
    roles: [
      { title: 'Creative Director', year: '2024-2026', desc: 'Bekerja day-to-day dengan talent, merancang ide, menulis script, hingga membantu setup produksi. Juga mengelola kebutuhan talent dan brand jika ada kerjasama.' }
    ]
  },
  'kafesenja': {
    title: 'Kafe Senja',
    type: 'personal',
    overview: 'Sebuah proyek berbasis komunitas via Discord. Kafe Senja dibuat untuk menyatukan circle-circle dari berbagai server berbeda. Tempat ngobrol, mabar, dan cerita bareng dengan suasana yang santai.',
    roles: [
      { title: 'Owner & Admin', year: '2021-Sekarang', desc: 'Membangun struktur server dari nol, mengelola anggota komunitas, dan menyelenggarakan event internal untuk menjaga komunitas tetap aktif.' }
    ],
    link: 'https://discord.gg/RVFpquWCjP',
    linkText: '[ GABUNG DISCORD ]'
  },
  'kapan-rilis': {
    title: 'Kapan Rilis',
    type: 'personal',
    overview: 'Website yang menyediakan informasi lengkap mengenai jadwal rilis film, game, dan album musik. Dilengkapi dengan berita terbaru seputar industri hiburan.',
    roles: [
      { title: 'Founder & Developer', year: '2026-Sekarang', desc: 'Merancang konsep, membangun website dari nol, dan mengelola konten harian.' }
    ],
    link: 'https://kapanrilis.com',
    linkText: '[ KUNJUNGI WEBSITE ]'
  },
  'serba-serbi': {
    title: 'Serba Serbi Gamers',
    overview: 'Sebuah program dari Nimo TV. Bertanggung jawab dalam promosi media sosial, penyusunan judul, dan penulisan deskripsi untuk setiap video.',
    roles: [
      { title: 'Social Media Promotion & Copywriting', year: '-', desc: 'Mengurus promosi di media sosial, sekaligus menulis judul dan deskripsi video agar lebih menarik.' }
    ],
    link: 'https://youtube.com/playlist?list=PL7VQbyUY9tg9KMc4tgCturzL8eZ7-yFxu',
    linkText: '[ TONTON PLAYLIST ]'
  }
};

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    const target = card.dataset.target;
    const data = archiveData[target];

    if (data) {
      modalTitle.textContent = data.title;
      
      const overviewLabel = data.type === 'corporate' ? '[ TENTANG PERUSAHAAN ]' : '[ TENTANG PROYEK ]';
      
      let htmlContent = `
        <div class="modal-overview">
          <span class="mono overview-label">${overviewLabel}</span>
          <p>${data.overview}</p>
        </div>
        <div class="modal-roles">
          <span class="mono overview-label" style="margin-bottom: 1rem;">[ PERAN & TANGGUNG JAWAB ]</span>
      `;
      
      data.roles.forEach(role => {
        htmlContent += `
          <div class="archive-item">
            <span class="year">${role.year}</span>
            <h4>${role.title}</h4>
            <p>${role.desc}</p>
          </div>
        `;
      });
      
      htmlContent += `</div>`;
      modalBody.innerHTML = htmlContent;

      if (data.link) {
        const linkEl = document.createElement('a');
        linkEl.href = data.link;
        linkEl.target = '_blank';
        linkEl.rel = 'noopener';
        linkEl.className = 'modal-btn-link mono';
        linkEl.textContent = data.linkText;
        modalBody.appendChild(linkEl);
      }
      
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  });
});

function closeModal() {
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
});