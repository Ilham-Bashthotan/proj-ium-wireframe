/**
 * nav.js — User Portal
 * Inject navbar dan footer ke semua halaman user secara dinamis.
 * Penggunaan: <script src="nav.js"></script>
 *             kemudian panggil: renderUserNav('home') dan renderUserFooter()
 */

function renderUserNav(activePage) {
  const pages = [
    { id: 'home', label: 'Beranda', href: 'home.html', icon: 'home' },
    { id: 'lowongan', label: 'Lowongan', href: 'lowongan.html', guard: true, icon: 'briefcase' },
    { id: 'mitra', label: 'Mitra Industri', href: 'mitra.html', icon: 'building-2' },
  ];

  if (isLoggedIn()) {
    pages.push({ id: 'profil', label: 'Profil Saya', href: 'profil.html', icon: 'user' });
  }

  const links = pages.map(p => {
    const cls = p.id === activePage ? 'nav-link active' : 'nav-link';
    const guard = p.guard ? `onclick="return guardNav(event,'${p.href}')"` : '';
    const icon = p.icon ? `<i data-lucide="${p.icon}" style="width:14px;height:14px;margin-right:6px"></i>` : '';
    return `<a class="${cls}" href="${p.href}" ${guard} style="display:flex;align-items:center">${icon}${p.label}</a>`;
  }).join('\n      ');

  const logoutBtn = isLoggedIn()
    ? `<div class="nav-link" onclick="logoutUser()" style="cursor:pointer;display:flex;align-items:center"><i data-lucide="log-out" style="width:14px;height:14px;margin-right:6px"></i>Keluar</div>`
    : `<a class="nav-link" href="login.html" style="display:flex;align-items:center"><i data-lucide="log-in" style="width:14px;height:14px;margin-right:6px"></i>Masuk / Daftar</a>`;

  document.getElementById('navbar-placeholder').innerHTML = `
    <div class="navbar">
      <div class="navbar-brand">Telkom Career Hub</div>
      <div class="navbar-nav">
        ${links}
        ${logoutBtn}
      </div>
    </div>
    
    <!-- Login Required Modal -->
    <div class="modal-overlay" id="modal-auth-required">
      <div class="modal-box modal-sm">
        <div class="modal-header">
          <div class="modal-title">Akses Terbatas</div>
          <div class="modal-close" onclick="closeAuthModal()">✕</div>
        </div>
        <div class="modal-body">
          <div style="text-align:center; padding: 10px 0;">
            <div class="logo-icon" style="width:50px;height:50px;margin:0 auto 15px; border-radius: 12px; font-size: 16px;">TCH</div>
            <p style="font-size: 13px; font-weight: 700; margin-bottom: 8px;">Anda harus login terlebih dahulu</p>
            <p style="font-size: 11px; color: var(--muted);">Silakan masuk ke akun Anda atau daftar baru untuk melihat detail lowongan dan mengelola profil.</p>
          </div>
        </div>
        <div class="modal-footer" style="justify-content: center; gap: 10px; border-top: none; padding-top: 0; padding-bottom: 20px;">
          <div class="btn" style="flex:1" onclick="closeAuthModal()">Nanti Saja</div>
          <a href="login.html" class="btn btn-primary" style="flex:1; background: var(--text); color: #fff;">Masuk / Daftar</a>
        </div>
      </div>
    </div>`;
}

function renderUserFooter() {
  const el = document.getElementById('footer-placeholder');
  if (!el) return;
  el.innerHTML = `
    <footer class="main-footer">
      <div class="footer-container">
        <div class="footer-logo-section">
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:15px">
            <div class="logo-icon" style="border-radius:8px;width:36px;height:36px;font-size:11px">TCH</div>
            <div>
              <div style="font-weight:700;font-size:13px">Telkom Career Hub</div>
              <div style="font-size:11px;color:var(--muted)">SMK Telkom Bandung</div>
            </div>
          </div>
          <div style="font-size:11px;color:var(--muted);line-height:1.8">
            <div style="display:flex;align-items:center;gap:6px"><i data-lucide="map-pin" style="width:12px;height:12px"></i> Jl. Radio Palasari No.1, Bandung</div>
            <div style="display:flex;align-items:center;gap:6px"><i data-lucide="phone" style="width:12px;height:12px"></i> (022) 7300888</div>
            <div style="display:flex;align-items:center;gap:6px"><i data-lucide="mail" style="width:12px;height:12px"></i> info@smktelkom.sch.id</div>
          </div>
        </div>
        <div class="footer-links-section">
          <div class="footer-col-title">Aplikasi Siswa</div>
          <ul class="footer-links">
            <li><a href="#">E-Rapor</a></li>
            <li><a href="#">Perpustakaan Digital</a></li>
            <li><a href="#">Absensi Online</a></li>
          </ul>
        </div>
        <div class="footer-map-section">
          <div class="footer-col-title">Lokasi Kami</div>
          <div class="footer-map-container" style="height: 150px; border-radius: 4px; overflow: hidden;">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.558356134375!2d107.628469314773!3d-6.943261994983584!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e860959074d7%3A0xc3b839600e16807e!2sSMK%20Telkom%20Bandung!5e0!3m2!1sid!2sid!4v1651756543210!5m2!1sid!2sid" 
              width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
          </div>
        </div>
      </div>
      <div class="footer-copyright">Copyright &copy; 2026 SMK Telkom Bandung</div>
    </footer>`;
}

// ---- Auth helpers ----
function isLoggedIn() {
  return !!sessionStorage.getItem('userLoggedIn');
}

function logoutUser() {
  sessionStorage.removeItem('userLoggedIn');
  window.location.href = 'home.html';
}

function guardNav(event, url, element) {
  if (!isLoggedIn()) {
    if (event) event.preventDefault();
    const modal = document.getElementById('modal-auth-required');
    if (modal) modal.classList.add('active');
    return false;
  }
  if (url) {
    const el = element || (event ? event.currentTarget : null);
    const isAnchor = el && el.tagName === 'A';
    if (!isAnchor) {
      window.location.href = url;
      return false;
    }
  }
  return true;
}

function closeAuthModal() {
  document.getElementById('modal-auth-required').classList.remove('active');
}

function triggerRegister(event) {
  if (event) event.preventDefault();
  window.location.href = 'login.html';
}

// Inject Lucide
(function() {
  const script = document.createElement('script');
  script.src = 'https://unpkg.com/lucide@latest';
  script.onload = () => {
    lucide.createIcons();
    // Observe DOM changes
    const observer = new MutationObserver(() => lucide.createIcons());
    observer.observe(document.body, { childList: true, subtree: true });
  };
  document.head.appendChild(script);
})();
