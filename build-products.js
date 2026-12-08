
const SVG_PDF = `<svg class="svg-icon-stroke" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>`;
const SVG_WA = `<svg class="svg-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.28-2.42 5.84a8.19 8.19 0 01-5.82 2.41h-.01c-1.42 0-2.82-.37-4.06-1.07l-.29-.17-3.02.79.81-2.95-.19-.3a8.196 8.196 0 01-1.26-4.55c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.64c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.14.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.42 1.44.54.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z"/></svg>`;
const SVG_MENU = `<svg class="svg-icon-stroke" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
const SVG_CLOSE = `<svg class="svg-icon-stroke" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
const SVG_PHONE = `<svg class="svg-icon-stroke" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`;
const SVG_MAIL = `<svg class="svg-icon-stroke" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`;
const SVG_PIN = `<svg class="svg-icon-stroke" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`;
const SVG_STAR = `<svg class="svg-icon" viewBox="0 0 24 24" width="14" height="14" fill="#F59E0B" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;

/**
 * JJ & COMPANY — STATIC PRODUCT PAGE GENERATOR
 * Generates:
 * 1. 3 Dedicated Category Hub Pages (/products/rollers.html, /products/brushes.html, /products/accessories.html)
 * 2. 29 Individual Product Pages in /products/
 * 3. Updates /sitemap.xml
 */

const fs = require('fs');
const path = require('path');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'products.json'), 'utf8'));
const productsDir = path.join(__dirname, 'products');

if (!fs.existsSync(productsDir)) {
  fs.mkdirSync(productsDir, { recursive: true });
}

function escapeHtml(text) {
  if (!text) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getHeaderHtml(activeNav = 'products') {
  return `
  <!-- Main Header: Clean, Minimal, Integrated -->
  <header class="site-header">
    <div class="container header-container">
      <a href="/" class="brand-logo" title="JJ &amp; Company Home">
        <picture>
          <source srcset="/assets/images/jj-company-logo-nav.webp" type="image/webp">
          <img src="/assets/images/jj-company-logo-nav.png" alt="JJ &amp; Company Logo" class="logo-img" width="44" height="44">
        </picture>
        <div class="brand-text">
          <span class="brand-name">JJ &amp; COMPANY</span>
          <span class="brand-tagline">Paint Applicator Manufacturer</span>
        </div>
      </a>

      <nav class="nav-menu" aria-label="Main Navigation">
        <div class="nav-item-dropdown">
          <a href="/products.html" class="nav-link active dropdown-link-btn" aria-haspopup="true">
            <span>Product</span>
            <svg class="chevron-icon" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </a>
          <div class="nav-dropdown-panel" role="menu">
            <a href="/products/rollers.html" class="nav-dropdown-item" role="menuitem">Roller</a>
            <a href="/products/brushes.html" class="nav-dropdown-item" role="menuitem">Brush</a>
            <a href="/products/maruti-auto-gloss-thinner.html" class="nav-dropdown-item" role="menuitem">Thinner</a>
            <a href="/products/nico-wood-polish.html" class="nav-dropdown-item" role="menuitem">Polish</a>
            <a href="/products/cumi-abrasives-machine-paper.html" class="nav-dropdown-item" role="menuitem">Sand Papers</a>
            <a href="/products/wooden-steel-pata.html" class="nav-dropdown-item" role="menuitem">Scraper</a>
          </div>
        </div>
        <a href="/resources.html" class="nav-link">Resources</a>
        <a href="/dealer.html" class="nav-link">Dealership</a>
        <a href="/career.html" class="nav-link">Career</a>
        <a href="/contact.html" class="nav-link">Contact US</a>
      </nav>

      <div class="header-cta-group">
        <a href="/assets/docs/JJ_Company_Master_Catalogue_2026.pdf" download class="btn btn-secondary btn-sm" aria-label="Download Master Catalogue">
          ${SVG_PDF} <span>Catalogue (PDF)</span>
        </a>
        <button id="mobileToggle" class="mobile-toggle" aria-label="Open Navigation Menu">${SVG_MENU}</button>
      </div>
    </div>
  </header>

  <!-- Mobile Drawer -->
  <div id="mobileBackdrop" class="mobile-backdrop"></div>
  <aside id="mobileDrawer" class="mobile-nav-drawer" aria-label="Mobile Navigation">
    <div>
      <div class="mobile-drawer-header">
        <div class="brand-logo">
          <picture>
            <source srcset="/assets/images/jj-company-logo-nav.webp" type="image/webp">
            <img src="/assets/images/jj-company-logo-nav.png" alt="JJ &amp; Company Logo" class="logo-img" width="40" height="40">
          </picture>
          <span class="brand-name">JJ &amp; COMPANY</span>
        </div>
        <button id="mobileClose" class="mobile-toggle" aria-label="Close Menu">${SVG_CLOSE}</button>
      </div>
      <nav class="mobile-nav-links">
        <div class="mobile-dropdown-wrapper" id="mobileProductDropdown">
          <button type="button" class="mobile-dropdown-toggle" id="mobileProductToggle" aria-expanded="false" aria-controls="mobileProductMenu">
            <span class="mobile-dropdown-toggle-text">1. Product Range</span>
            <svg class="chevron-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div class="mobile-dropdown-menu" id="mobileProductMenu" role="region" aria-labelledby="mobileProductToggle">
            <a href="/products/rollers.html" class="mobile-dropdown-item">
              <span class="mobile-dropdown-bullet">1</span>
              <div class="mobile-dropdown-item-text">
                <span class="mobile-dropdown-item-title">Roller</span>
                <span class="mobile-dropdown-item-desc">Wall Fin® cage rollers &amp; refills</span>
              </div>
            </a>
            <a href="/products/brushes.html" class="mobile-dropdown-item">
              <span class="mobile-dropdown-bullet">2</span>
              <div class="mobile-dropdown-item-text">
                <span class="mobile-dropdown-item-title">Brush</span>
                <span class="mobile-dropdown-item-desc">Panama™ pure &amp; synthetic brushes</span>
              </div>
            </a>
            <a href="/products/maruti-auto-gloss-thinner.html" class="mobile-dropdown-item">
              <span class="mobile-dropdown-bullet">3</span>
              <div class="mobile-dropdown-item-text">
                <span class="mobile-dropdown-item-title">Thinner</span>
                <span class="mobile-dropdown-item-desc">Maruti auto gloss solvent thinner</span>
              </div>
            </a>
            <a href="/products/nico-wood-polish.html" class="mobile-dropdown-item">
              <span class="mobile-dropdown-bullet">4</span>
              <div class="mobile-dropdown-item-text">
                <span class="mobile-dropdown-item-title">Polish</span>
                <span class="mobile-dropdown-item-desc">Nico French &amp; wood polish</span>
              </div>
            </a>
            <a href="/products/cumi-abrasives-machine-paper.html" class="mobile-dropdown-item">
              <span class="mobile-dropdown-bullet">5</span>
              <div class="mobile-dropdown-item-text">
                <span class="mobile-dropdown-item-title">Sand Papers</span>
                <span class="mobile-dropdown-item-desc">Cumi abrasive sheets &amp; discs</span>
              </div>
            </a>
            <a href="/products/wooden-steel-pata.html" class="mobile-dropdown-item">
              <span class="mobile-dropdown-bullet">6</span>
              <div class="mobile-dropdown-item-text">
                <span class="mobile-dropdown-item-title">Scraper</span>
                <span class="mobile-dropdown-item-desc">Stainless steel &amp; wooden putty pata</span>
              </div>
            </a>
            <a href="/products.html" class="mobile-dropdown-all">
              <span>View All Products</span>
              <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </a>
          </div>
        </div>
        <a href="/resources.html" class="nav-link">2. Resources</a>
        <a href="/dealer.html" class="nav-link">3. Dealership</a>
        <a href="/career.html" class="nav-link">4. Career</a>
        <a href="/contact.html" class="nav-link">5. Contact US</a>
      </nav>
    </div>
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <a href="/assets/docs/JJ_Company_Master_Catalogue_2026.pdf" download class="btn btn-primary btn-block">${SVG_PDF} <span>Master Catalogue (PDF)</span></a>
      <a href="https://wa.me/919422775429" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-whatsapp btn-block">${SVG_WA} <span>Chat on WhatsApp</span></a>
    </div>
  </aside>
  `;
}

function getFooterHtml() {
  const isoToday = new Date().toISOString().split('T')[0];
  return `
  <!-- Manufacturer Colophon -->
  <footer class="site-footer">
    <div class="container">
      <div class="footer-colophon-grid">
        <!-- Col 1: Identity & Legal -->
        <div class="footer-colophon-identity">
          <a href="/" class="footer-brand-mark" aria-label="JJ &amp; Company Home">
            <picture>
              <source srcset="/assets/images/jj-company-logo-nav.webp" type="image/webp">
              <img src="/assets/images/jj-company-logo-nav.png" alt="JJ &amp; Company Logo" class="footer-logo-img" width="36" height="36">
            </picture>
            <span class="footer-brand-name">JJ &amp; Company</span>
          </a>
          <p class="footer-descriptor">Commercial paint applicators, Wall Fin® rollers, and trade finishing tools.</p>
          <address class="footer-address">
            The J. J. &amp; Company<br>
            Plot No-8, Dixit Wadi, Pande Chowk Rd<br>
            Jalgaon, Maharashtra 425001<br>
            <span class="footer-gstin">GSTIN: 27ACXPN6682N1ZC</span>
          </address>
        </div>

        <!-- Col 2: Navigation -->
        <div class="footer-colophon-col">
          <h3 class="footer-col-heading">Navigation</h3>
          <ul class="footer-col-list">
            <li><a href="/">Home</a></li>
            <li><a href="/about.html">About the manufacturer</a></li>
            <li><a href="/resources.html">Trade resources</a></li>
            <li><a href="/dealer.html">Dealership network</a></li>
            <li><a href="/career.html">Careers</a></li>
            <li><a href="/contact.html">Contact desk</a></li>
          </ul>
        </div>

        <!-- Col 3: Product Range -->
        <div class="footer-colophon-col">
          <h3 class="footer-col-heading">Product range</h3>
          <ul class="footer-col-list">
            <li><a href="/products/rollers.html">Wall Fin® rollers</a></li>
            <li><a href="/products/brushes.html">Panama™ brushes</a></li>
            <li><a href="/products/maruti-auto-gloss-thinner.html">Maruti thinners</a></li>
            <li><a href="/products/nico-wood-polish.html">Nico polish</a></li>
            <li><a href="/products/cumi-abrasives-machine-paper.html">Abrasives &amp; sandpaper</a></li>
            <li><a href="/products/wooden-steel-pata.html">Putty pata &amp; scrapers</a></li>
            <li><a href="/products.html">All products</a></li>
          </ul>
        </div>

        <!-- Col 4: Logistics & Dispatch -->
        <div class="footer-colophon-col">
          <h3 class="footer-col-heading">Direct trade dispatch</h3>
          <p class="footer-col-text">Daily regional logistics dispatching across Maharashtra and Madhya Pradesh.</p>
          <a href="/assets/docs/JJ_Company_Master_Catalogue_2026.pdf" download class="footer-catalog-link">
            ${SVG_PDF}
            <span>Catalogue (PDF)</span>
          </a>
          <div class="footer-social-row">
            <a href="https://www.instagram.com/jjandcompany313/" target="_blank" rel="noopener noreferrer nofollow" class="footer-social-link" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.indiamart.com/kgn-works-pune/" target="_blank" rel="noopener noreferrer nofollow" class="footer-social-link" aria-label="IndiaMART">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
            </a>
            <a href="https://www.facebook.com/people/JJ-Company/61594625407272/" target="_blank" rel="noopener noreferrer nofollow" class="footer-social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="https://wa.me/919422775429" target="_blank" rel="noopener noreferrer nofollow" class="footer-social-link" aria-label="WhatsApp">
              ${SVG_WA}
            </a>
          </div>
        </div>
      </div>

      <div class="footer-colophon-bottom">
        <p class="footer-copyright">&copy; <span id="currentYear">2026</span> The J. J. &amp; Company. Commercial paint applicators &amp; trade tools. &bull; By <span class="author" itemprop="author">J. J. &amp; Company Technical &amp; Manufacturing Division</span> &bull; <time datetime="${isoToday}">Updated: ${isoToday}</time></p>
        <div class="footer-meta-links">
          <a href="/privacy-policy.html">Privacy policy</a>
          <a href="/sitemap.xml">Sitemap</a>
          <a href="/dealer.html">Trade terms</a>
        </div>
        <p class="footer-regional-hubs">
          Regional trade hubs: <a href="/locations/jalgaon.html">Jalgaon</a>, <a href="/locations/dhule.html">Dhule</a>, <a href="/locations/nandurbar.html">Nandurbar</a>, <a href="/locations/buldhana.html">Buldhana</a>, <a href="/locations/madhya-pradesh.html">Madhya Pradesh</a>
        </p>
      </div>
    </div>
  </footer>

  <!-- Floating WhatsApp -->
  <a id="floatingWhatsApp" href="https://wa.me/919422775429" target="_blank" rel="noopener noreferrer nofollow" class="floating-whatsapp"
    aria-label="Chat on WhatsApp">
    ${SVG_WA}
    <span class="floating-whatsapp-tooltip">Chat with Us</span>
  </a>

  <script defer src="/js/site-data.js?v=5.9"></script>
  <script defer src="/js/main.js?v=5.9"></script>
  <script>
    document.getElementById("currentYear").textContent = new Date().getFullYear();
  </script>
  `;
}

// Map category IDs to their dedicated subpages
const categoryUrlMap = {
  'paint-rollers': '/products/rollers.html',
  'panama-brushes': '/products/brushes.html',
  'accessories': '/products/accessories.html'
};

// Wooster-Style Technical Application & Compatibility Matrix Generator
function getWoosterMatrixHtml(p) {
  let surfaces = [];
  let coatings = [];
  let coreInfo = '';

  const name = (p.name || '').toLowerCase();
  const cat = p.category;

  if (cat === 'paint-rollers') {
    if (name.includes('epoxy')) {
      surfaces = ['Smooth Concrete', 'Industrial Floors', 'Metal Tanks', 'Levelled Screed'];
      coatings = ['Solvent Epoxy', 'Polyurethane', 'Enamel Primers', 'Floor Resins'];
      coreInfo = 'Solvent-Proof Core • Phenolic Bonded';
    } else if (name.includes('texture')) {
      surfaces = ['Rough Exterior Walls', 'Stucco Plaster', 'Brickwork', 'Block Surfaces'];
      coatings = ['Texture Coatings', 'High-Build Emulsions', 'Heavy Acrylics'];
      coreInfo = 'High-Deflection Textured Sleeve • Extreme Nap';
    } else if (name.includes('foam')) {
      surfaces = ['Doors & Frames', 'Cabinetry & Woodwork', 'Metal Trims', 'Ultra-Smooth Surfaces'];
      coatings = ['Gloss Enamels', 'Lacquers', 'Urethane Stains', 'Clear Finishes'];
      coreInfo = 'High-Density Fine Pore Foam • Mirror Finish';
    } else if (name.includes('green') || name.includes('tiger') || name.includes('brown')) {
      surfaces = ['Semi-Rough Plaster', 'Exterior Cement', 'Boundary Walls', 'Textured Ceilings'];
      coatings = ['Exterior Acrylic Emulsions', 'Waterproof Coatings', 'Penta Primers'];
      coreInfo = 'High-Capacity Acrylic Knit • Heavy Paint Pickup';
    } else {
      // Blue Line, Yellow Line, Standard
      surfaces = ['Smooth Interior Putty', 'Plaster of Paris', 'Gypsum Boards', 'Drywall'];
      coatings = ['Interior Premium Emulsions', 'Distempers', 'Wall Primers'];
      coreInfo = 'High-Density Woven Poly • Zero-Shed Lint Free';
    }
  } else if (cat === 'panama-brushes') {
    surfaces = ['Precision Trims', 'Corners & Edges', 'Window Grills', 'Woodwork & Panelling'];
    if (name.includes('cat') || name.includes('bristol')) {
      coatings = ['Oil-Based Enamels', 'High-Gloss Paints', 'PU Varnishes', 'Stains'];
      coreInfo = 'Pure Natural Bristle Blend • Deep Solvent Hold';
    } else if (name.includes('tynex') || name.includes('swan') || name.includes('222')) {
      coatings = ['All Coatings', 'Water-Based Emulsions', 'Gloss Enamels', 'Primers'];
      coreInfo = 'Flagged Tynex Synthetic Fibres • Epoxy Potting';
    } else {
      coatings = ['Interior & Exterior Emulsions', 'Enamels', 'Universal Primers'];
      coreInfo = 'Reinforced Stainless Ferrule • Computerized Epoxy Potting';
    }
  } else {
    // Accessories
    if (name.includes('thinner')) {
      surfaces = ['Metal Degreasing', 'Equipment Wash', 'Spray Gun Cleaning'];
      coatings = ['Auto Gloss Thinning', 'PU Reduction', 'NC Lacquers'];
      coreInfo = 'Virgin Grade Fast-Evaporating Solvent';
    } else if (name.includes('polish')) {
      surfaces = ['Natural Timber', 'Wooden Furniture', 'Doors & Plywood'];
      coatings = ['French Wood Polish', 'Clear Shellac', 'Spirit Stains'];
      coreInfo = 'Hand-Applied Micro-Penetrating Natural Formula';
    } else {
      surfaces = ['Surface Sanding', 'Putty Levelling', 'Rust Removal'];
      coatings = ['Pre-Paint Surface Preparation'];
      coreInfo = 'Electro-Coated Aluminum Oxide Grain';
    }
  }

  const surfacePills = surfaces.map(s => `<span class="compat-pill compat-surface">${escapeHtml(s)}</span>`).join('');
  const coatingPills = coatings.map(c => `<span class="compat-pill compat-coating">${escapeHtml(c)}</span>`).join('');

  return `
    <div class="wooster-matrix-card">
      <div class="matrix-header">
        <span class="matrix-title">Technical Application &amp; Compatibility Guide</span>
        <span class="matrix-subtitle">${escapeHtml(coreInfo)}</span>
      </div>
      <div class="matrix-grid">
        <div class="matrix-col">
          <div class="matrix-col-lbl">Recommended Surfaces:</div>
          <div class="matrix-pills">${surfacePills}</div>
        </div>
        <div class="matrix-col">
          <div class="matrix-col-lbl">Compatible Paints &amp; Coatings:</div>
          <div class="matrix-pills">${coatingPills}</div>
        </div>
      </div>
    </div>
  `;
}

function getProductTradeContentAndFaq(p, categoryObj) {
  const sizesStr = (p.availableSizes && p.availableSizes.length > 0)
    ? p.availableSizes.join(', ')
    : 'standard commercial trade packs';
  const specsEntries = Object.entries(p.specs || {});
  const coreOrGrip = p.construction || p.handleGrip || (specsEntries[2] ? specsEntries[2][1] : 'Heavy-duty trade construction');
  const material = p.fabricType || (p.specs && (p.specs['Fabric Type'] || p.specs['Bristle / Material'] || p.specs['Grade / Formulation'])) || categoryObj.shortName;
  const surfaceUse = p.recommendedUse || p.shortDesc;

  const isRoller = p.category === 'paint-rollers';
  const isBrush = p.category === 'panama-brushes';

  const sourcingLine = p.inHouseManufactured
    ? `Manufactured directly at The J. J. &amp; Company production facility (Plot No-8, Dixit Wadi, Jalgaon), every batch of <strong>${escapeHtml(p.name)}</strong> under official registered brand <strong>Wall Fin®</strong> undergoes balanced core concentricity and nap retention checks before carton sealing.`
    : isBrush
      ? `Imported directly and supplied across Maharashtra and Madhya Pradesh from our Jalgaon distribution depo, <strong>${escapeHtml(p.name)}</strong> features computerized epoxy bristle potting and stainless ferrules so contractors experience zero loose hairs during cutting-in or trim work.`
      : `Stocked in commercial wholesale packaging at our Jalgaon trade depot, <strong>${escapeHtml(p.name)}</strong> pairs with Wall Fin® paint rollers and Panama™ brushes so hardware retailers can source complete surface-preparation orders on a single GST invoice.`;

  const faqs = [
    {
      q: `What surfaces and paints is ${p.name} best suited for?`,
      a: `${p.name} is engineered for ${surfaceUse} Featuring ${material} with ${coreOrGrip}, it delivers reliable material transfer and clean edge finish on site.`
    },
    {
      q: `What sizes and trade specifications are available for ${p.name}?`,
      a: `${p.name} is stocked in ${sizesStr}. Construction specifications: ${specsEntries.slice(0, 4).map(([k, v]) => `${k}: ${v}`).join('; ')}.`
    },
    {
      q: `How do hardware dealers order ${p.name} in wholesale from Jalgaon?`,
      a: `Hardware stores, paint counters, and painting contractors across Jalgaon, Dhule, Nandurbar, Buldhana, and Madhya Pradesh can request direct factory-rate cartons via WhatsApp (+91 94227 75429) with same-day to 48-hour transport dispatch and full GST billing.`
    }
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    }))
  };

  const tradeSectionHtml = `
      <!-- Trade Application Overview & Direct Answer FAQ (SEO + AEO) -->
      <section style="margin-bottom: 56px; padding-top: 32px; border-top: 1px solid var(--border-color);">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 36px; align-items: start;">
          <div>
            <h2 style="font-size: 1.4rem; color: #FFFFFF; font-weight: 800; margin-bottom: 14px;">
              Trade &amp; Application Guide: ${escapeHtml(p.name)}
            </h2>
            <p style="font-size: 0.96rem; color: var(--text-body); line-height: 1.7; margin-bottom: 14px;">
              ${sourcingLine}
            </p>
            <p style="font-size: 0.94rem; color: var(--text-muted); line-height: 1.7; margin-bottom: 14px;">
              Built with <strong>${escapeHtml(coreOrGrip)}</strong> and <strong>${escapeHtml(material)}</strong>, this ${isRoller ? 'paint roller assembly' : (isBrush ? 'professional brush series' : 'surface preparation line')} is specifically tailored for <strong>${escapeHtml(surfaceUse)}</strong>.
            </p>
            <p style="font-size: 0.92rem; color: var(--text-muted); line-height: 1.65; margin: 0;">
              <strong>Regional Wholesale Supply:</strong> Dispatched daily to hardware counters across <a href="/locations/jalgaon.html" style="color: var(--medium-purple); text-decoration: underline;">Jalgaon</a>, <a href="/locations/dhule.html" style="color: var(--medium-purple); text-decoration: underline;">Dhule</a>, <a href="/locations/nandurbar.html" style="color: var(--medium-purple); text-decoration: underline;">Nandurbar</a>, <a href="/locations/buldhana.html" style="color: var(--medium-purple); text-decoration: underline;">Buldhana</a>, and <a href="/locations/madhya-pradesh.html" style="color: var(--medium-purple); text-decoration: underline;">Madhya Pradesh</a>.
            </p>
          </div>
          <div>
            <h2 style="font-size: 1.4rem; color: #FFFFFF; font-weight: 800; margin-bottom: 14px;">
              Common Dealer Questions
            </h2>
            <div class="faq-dropdown-list">
              ${faqs.map((item, idx) => `
              <details class="faq-dropdown-item"${idx === 0 ? ' open' : ''}>
                <summary class="faq-dropdown-trigger">
                  <h3 class="faq-dropdown-question">${escapeHtml(item.q)}</h3>
                  <span class="faq-dropdown-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                  </span>
                </summary>
                <div class="faq-dropdown-body">
                  <p>${escapeHtml(item.a)}</p>
                </div>
              </details>`).join('')}
            </div>
          </div>
        </div>
      </section>
  `;

  return { faqJsonLd, tradeSectionHtml };
}

// 1. Generate Individual Product Pages
data.products.forEach(p => {
  const pageUrl = `https://jjandcompany.net/products/${p.id}.html`;
  const categoryObj = data.categories.find(c => c.id === p.category);
  const categoryUrl = categoryUrlMap[p.category];

  const waText = encodeURIComponent(`Hello JJ & Company, I am interested in wholesale dealer rates for: ${p.name}. Please share pricing.`);
  const waUrl = `https://wa.me/919422775429?text=${waText}`;

  const cleanName = p.name.replace(/&amp;/g, '&');
  const pageTitle = `${cleanName} | JJ & Company`;

  let cleanMeta = p.shortDesc.replace(/"/g, '&quot;').replace(/\s+/g, ' ').trim();
  if (cleanMeta.length > 155) {
    cleanMeta = cleanMeta.slice(0, 152).replace(/\s+\S*$/, '') + '...';
  }

  const fullProdLabel = p.name;
  const { faqJsonLd, tradeSectionHtml } = getProductTradeContentAndFaq(p, categoryObj);

  // Build specs rows (NO MOQ anywhere)
  const specsRowsHtml = Object.entries(p.specs).map(([key, val]) => `
    <tr>
      <th style="padding: 12px 16px; border-bottom: 1px solid rgba(147, 112, 219, 0.16); background: rgba(147, 112, 219, 0.08); text-align: left; width: 35%; font-weight: 700; color: var(--medium-purple); font-size: 0.9rem;">${escapeHtml(key)}</th>
      <td style="padding: 12px 16px; border-bottom: 1px solid rgba(147, 112, 219, 0.12); color: #FFFFFF; font-size: 0.9rem;">${escapeHtml(val)}</td>
    </tr>
  `).join('');

  // Related products (Unboxed, floating with drop-shadow)
  const relatedHtml = (p.related || []).map(relId => {
    const rel = data.products.find(x => x.id === relId);
    if (!rel) return '';
    return `
      <div style="background: rgba(147, 112, 219, 0.04); border-radius: var(--radius-md); border: 1px solid rgba(147, 112, 219, 0.16); padding: 18px; display: flex; flex-direction: column;">
        <picture>
          <source srcset="${rel.thumbnail.endsWith('.webp') ? rel.thumbnail : rel.thumbnail.replace(/\.(png|jpe?g)$/i, '.webp')}" type="image/webp">
          <img src="${rel.thumbnail.endsWith('.webp') ? rel.thumbnail.replace(/\.webp$/i, '.png') : rel.thumbnail}" alt="${escapeHtml(rel.name)}" style="width: 100%; height: 180px; object-fit: contain; background: transparent; filter: drop-shadow(0 10px 20px rgba(0, 0, 0, 0.6)); margin-bottom: 12px;" loading="lazy" width="280" height="180">
        </picture>
        <h3 style="font-size: 1rem; color: #FFFFFF; margin-bottom: 6px; font-weight: 700;">${escapeHtml(rel.name)}</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 14px; flex-grow: 1;">${escapeHtml(rel.shortDesc.slice(0, 110))}...</p>
        <a href="/products/${rel.id}.html" class="btn btn-outline btn-sm" style="text-align: center;">View Specifications</a>
      </div>
    `;
  }).filter(Boolean).join('');

  const brandName = (p.category === 'paint-rollers' || p.brand === 'Wall Fin' || p.brand === 'Wallfin')
    ? 'Wall Fin®'
    : (p.brand || 'JJ & Company');

  const lowPrice = p.category === 'paint-rollers' ? '65.00' : (p.category === 'panama-brushes' ? '25.00' : '35.00');
  const highPrice = p.category === 'paint-rollers' ? '260.00' : (p.category === 'panama-brushes' ? '185.00' : '450.00');

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": p.name,
    "image": `https://jjandcompany.net${p.pageImage}`,
    "description": p.shortDesc,
    "brand": {
      "@type": "Brand",
      "name": brandName
    },
    "manufacturer": {
      "@type": "Organization",
      "name": p.inHouseManufactured ? "JJ & Company" : (p.category === 'panama-brushes' ? "Panama Brush Partner (Imported)" : p.brand),
      "url": "https://jjandcompany.net"
    },
    "offers": {
      "@type": "AggregateOffer",
      "url": pageUrl,
      "priceCurrency": "INR",
      "lowPrice": lowPrice,
      "highPrice": highPrice,
      "offerCount": "1000",
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "JJ & Company",
        "url": "https://jjandcompany.net"
      },
      "hasMerchantReturnPolicy": {
        "@type": "MerchantReturnPolicy",
        "applicableCountry": "IN",
        "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
        "merchantReturnDays": 7,
        "returnMethod": "https://schema.org/ReturnByMail",
        "returnFees": "https://schema.org/FreeReturn"
      },
      "shippingDetails": {
        "@type": "OfferShippingDetails",
        "shippingRate": {
          "@type": "MonetaryAmount",
          "value": "0",
          "currency": "INR"
        },
        "shippingDestination": {
          "@type": "DefinedRegion",
          "addressCountry": "IN"
        },
        "deliveryTime": {
          "@type": "ShippingDeliveryTime",
          "handlingTime": {
            "@type": "QuantitativeValue",
            "minValue": 1,
            "maxValue": 2,
            "unitCode": "DAY"
          },
          "transitTime": {
            "@type": "QuantitativeValue",
            "minValue": 2,
            "maxValue": 5,
            "unitCode": "DAY"
          }
        }
      }
    }
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://jjandcompany.net/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Catalog",
        "item": "https://jjandcompany.net/products.html"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": categoryObj.shortName,
        "item": `https://jjandcompany.net${categoryUrl}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": p.name,
        "item": pageUrl
      }
    ]
  };

  const pageHtml = `<!DOCTYPE html>
<html lang="en-IN">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(pageTitle)}</title>
  <meta name="author" content="J. J. &amp; Company">
  <meta name="description" content="${escapeHtml(cleanMeta)}">

  <link rel="canonical" href="${pageUrl}">
  <link rel="alternate" hreflang="en-IN" href="${pageUrl}">
  <link rel="alternate" hreflang="x-default" href="${pageUrl}">
  <link rel="alternate" type="application/rss+xml" title="J. J. &amp; Company Feed" href="https://jjandcompany.net/feed.xml">

  <!-- High-Priority Font Preconnections (Eliminates Render Blocking & FCP Delay) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
  <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800,900&display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:ital,wght@0,300..900;1,300..900&display=swap">
  <link rel="stylesheet" href="/css/style.css?v=5.9">

  <!-- Standard Favicons & Google Search Icons -->
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="shortcut icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/icons/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/icons/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="144x144" href="/assets/icons/favicon-144x144.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/favicon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#0E161A">

  <!-- Open Graph / Meta -->
  <meta property="og:type" content="product">
  <meta property="og:title" content="${escapeHtml(p.name)} | JJ &amp; Company">
  <meta property="og:description" content="${escapeHtml(p.shortDesc.slice(0, 155))}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="https://jjandcompany.net${p.pageImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(p.name)} | JJ &amp; Company">
  <meta name="twitter:description" content="${escapeHtml(p.shortDesc.slice(0, 155))}">
  <meta name="twitter:image" content="https://jjandcompany.net${p.pageImage}">

  <!-- Structured Data: Product + Breadcrumbs + FAQ -->
  <script type="application/ld+json">
  ${JSON.stringify(productJsonLd, null, 2)}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbJsonLd, null, 2)}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(faqJsonLd, null, 2)}
  </script>

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-T22MWNL11C"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-T22MWNL11C');
  </script>

  <style>
    :root {
      --fuchsia: #FF00FF;
      --deep-pink: #FF1493;
      --medium-purple: #9370DB;
      --accent: #FF1493;
      --accent-hover: #FF00FF;
      --bg-main: #0E161A;
      --text-main: #FFFFFF;
      --text-body: #E0E8ED;
      --text-muted: #9BB0BA;
      --border-color: rgba(147, 112, 219, 0.22);
    }
    html, body {
      background-color: var(--bg-main);
      color: var(--text-body);
      overflow-x: clip;
    }
    ::selection {
      background-color: #FF00FF;
      color: #FFFFFF;
    }
    :focus-visible {
      outline: 2px solid #FF1493;
      outline-offset: 2px;
    }
    .btn:active, button:active, a:active {
      transform: translateY(1px);
    }
    .btn:disabled, button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  </style>
</head>

<body>
  ${getHeaderHtml('products')}

  <!-- Breadcrumbs Bar -->
  <nav class="breadcrumb-nav" aria-label="Breadcrumbs" style="background: transparent; border-bottom: 1px solid rgba(147, 112, 219, 0.16); padding: 14px 0;">
    <div class="container" style="font-size: 0.85rem; color: var(--text-muted); display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
      <a href="/" style="color: var(--medium-purple); text-decoration: none;">Home</a>
      <span>&rsaquo;</span>
      <a href="/products.html" style="color: var(--medium-purple); text-decoration: none;">Catalog</a>
      <span>&rsaquo;</span>
      <a href="${categoryUrl}" style="color: var(--medium-purple); text-decoration: none;">${escapeHtml(categoryObj.shortName)}</a>
      <span>&rsaquo;</span>
      <span style="color: #FFFFFF; font-weight: 600;">${escapeHtml(p.name)}</span>
    </div>
  </nav>

  <!-- Product Detail Section -->
  <main class="section" style="padding-top: 36px;">
    <div class="container">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 40px; align-items: start; margin-bottom: 56px;">

        <!-- Product Image & Preview (Unboxed, Floating) -->
        <div>
          <div style="border-radius: var(--radius-lg); overflow: hidden; background: transparent; padding: 20px; display: flex; align-items: center; justify-content: center;">
            <picture>
              <source srcset="${p.pageImage.endsWith('.webp') ? p.pageImage : p.pageImage.replace(/\.(png|jpe?g)$/i, '.webp')}" type="image/webp">
              <img src="${p.pageImage.endsWith('.webp') ? p.pageImage.replace(/\.webp$/i, '.png') : p.pageImage}" alt="${escapeHtml(p.name)} - JJ &amp; Company Jalgaon" style="max-width: 100%; max-height: 440px; width: auto; height: auto; display: block; object-fit: contain; filter: drop-shadow(0 20px 35px rgba(0, 0, 0, 0.75));" loading="eager" fetchpriority="high" width="800" height="800">
            </picture>
          </div>
          <div style="margin-top: 14px; display: flex; gap: 10px; justify-content: center; flex-wrap: wrap;">
            ${p.inHouseManufactured ? '<span class="topbar-badge" style="background: rgba(255, 20, 147, 0.15); color: #FF1493; border: 1px solid rgba(255, 20, 147, 0.35); font-weight:700;">IN-HOUSE MANUFACTURED • JALGAON PLANT</span>' : ''}
            ${(p.category === "paint-rollers" || p.brand === "Wallfin" || p.brand === "Wall Fin") ? '<span class="topbar-badge" style="background: rgba(255, 0, 255, 0.15); color: #FF00FF; border: 1px solid rgba(255, 0, 255, 0.35); font-weight:700;">OFFICIAL REGISTERED BRAND ®</span>' : ''}
            ${p.category === 'panama-brushes' ? '<span class="topbar-badge" style="background: rgba(147, 112, 219, 0.18); color: #9370DB; border: 1px solid rgba(147, 112, 219, 0.35); font-weight:700;">AUTHENTIC DIRECT IMPORT</span>' : ''}
          </div>
        </div>

        <!-- Product Summary & Action Details -->
        <div>
          <div style="margin-bottom: 8px;">
            <span class="section-tag" style="margin-bottom: 6px;">${escapeHtml(categoryObj.name)}</span>
            <h1 style="font-size: 2.1rem; color: #FFFFFF; font-weight: 800; line-height: 1.25; margin-bottom: 12px;">
              ${escapeHtml(p.name)}
            </h1>
          </div>

          <p style="font-size: 1.05rem; color: var(--text-body); line-height: 1.65; margin-bottom: 24px;">
            ${escapeHtml(p.shortDesc)}
          </p>

          ${getWoosterMatrixHtml(p)}

          <div style="background: rgba(147, 112, 219, 0.05); padding: 24px; border-radius: var(--radius-md); border: 1px solid rgba(147, 112, 219, 0.18); margin-bottom: 24px;">
            <h2 style="font-size: 1.15rem; color: #FFFFFF; font-weight: 700; margin-bottom: 8px;">Wholesale Supply for ${escapeHtml(fullProdLabel)}</h2>
            <p style="font-size: 0.88rem; color: var(--text-body); line-height: 1.5; margin-bottom: 16px;">
              Direct depo supply for hardware shops, paint counters, and regional stockists. Message our sales desk with your requirements for trade rates and dispatch schedules.
            </p>
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn btn-primary btn-lg" style="flex: 1; text-align: center; justify-content: center;">
                ${SVG_WA} Get Wholesale Rates on WhatsApp
              </a>
              <a href="/dealer.html" class="btn btn-outline btn-lg" style="flex: 1; text-align: center; justify-content: center;">
                Apply for Dealership
              </a>
            </div>
          </div>

          <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <a href="/assets/docs/JJ_Company_Master_Catalogue_2026.pdf" download class="btn btn-outline btn-sm">
              ${SVG_PDF} Download Master Catalogue (PDF)
            </a>
            ${p.category === 'paint-rollers' ? `<a href="/assets/docs/Wall_Fin_Paint_Roller_Catalogue_2026.pdf" download class="btn btn-outline btn-sm">${SVG_PDF} Download Wall Fin Catalogue (PDF)</a>` : ''}
            ${p.category === 'panama-brushes' ? `<a href="/assets/docs/JJ_Company_Panama_Brush_Catalog.pdf" download class="btn btn-outline btn-sm">${SVG_PDF} Download Panama Brush Catalogue (PDF)</a>` : ''}
          </div>
        </div>

      </div>

      <!-- Full Specifications Table -->
      <section style="margin-bottom: 56px;">
        <h2 style="font-size: 1.5rem; color: #FFFFFF; font-weight: 800; margin-bottom: 18px;">
          ${escapeHtml(fullProdLabel)} Specifications
        </h2>
        <div style="overflow-x: auto; border-radius: var(--radius-md);">
          <table style="width: 100%; border-collapse: collapse; background: rgba(147, 112, 219, 0.04); border: 1px solid rgba(147, 112, 219, 0.18);">
            <tbody>
              ${specsRowsHtml}
            </tbody>
          </table>
        </div>
      </section>

      ${tradeSectionHtml}

      <!-- Related Products -->
      ${relatedHtml ? `
      <section style="border-top: 1px solid var(--border-color); padding-top: 40px; margin-bottom: 40px;">
        <div class="section-header" style="text-align: left; margin-bottom: 24px;">
          <h2 style="font-size: 1.5rem; color: var(--text-main); font-weight: 800;">Companion Products for ${escapeHtml(fullProdLabel)}</h2>
        </div>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;">
          ${relatedHtml}
        </div>
      </section>
      ` : ''}

    </div>
  </main>

  ${getFooterHtml()}
</body>

</html>
`;

  const filePath = path.join(productsDir, `${p.id}.html`);
  fs.writeFileSync(filePath, pageHtml);
  console.log(`Generated: products/${p.id}.html`);
});

// 2. Generate the 3 Dedicated Category Hub Pages
const categoriesDef = [
  {
    id: 'paint-rollers',
    name: 'Wall Fin® Paint Rollers',
    fileName: 'rollers.html',
    title: 'Wall Fin® Paint Rollers & Refills Manufacturer — 9" Fixed & 38mm Core',
    metaDesc: 'Direct manufacturer of Wall Fin® paint rollers, 38mm heavy cage rollers, 9-inch refills & epoxy floor rollers at wholesale factory rates from Jalgaon.',
    h1: 'Wall Fin® Paint Rollers &amp; Refills Range',
    badge: 'In-House Manufactured • Official Registered Brand ®',
    intro: 'Manufactured directly at our Jalgaon plant under official registered brand <strong>Wall Fin®</strong>. Built with solvent-proof polypropylene cores, high-density microfiber, and heavy-gauge cage frames across standard 20mm and heavy 38mm diameters.',
    filterCat: 'paint-rollers',
    catalogDownload: '/assets/docs/Wall_Fin_Paint_Roller_Catalogue_2026.pdf',
    catalogName: 'Wall Fin Paint Roller Catalogue (PDF)'
  },
  {
    id: 'panama-brushes',
    name: 'Panama Paint Brushes',
    fileName: 'brushes.html',
    title: 'Panama® Paint Brushes Wholesale Supplier — Swan, PVC & Bristle Range',
    metaDesc: 'Authorized wholesale supplier of authentic Panama paint brushes. Panama Swan, 222, 996 PVC, and pure bristle brushes at direct trade rates from Jalgaon.',
    h1: 'Panama Paint Brushes Collection',
    badge: 'Direct Import • Signature Collection',
    intro: 'Directly imported from specialized brush manufacturing partners and distributed at direct wholesale rates. Built with 100% computerized epoxy bristle potting, stainless steel ferrules, and ergonomic handles to eliminate bristle shedding.',
    filterCat: 'panama-brushes',
    catalogDownload: '/assets/docs/JJ_Company_Panama_Brush_Catalog.pdf',
    catalogName: 'Panama Paint Brush Catalogue (PDF)'
  },
  {
    id: 'accessories',
    name: 'Finishing Accessories & Tools',
    fileName: 'accessories.html',
    title: 'Paint Thinners, Wood Polish & Abrasives Sandpaper Wholesale | JJ & Company',
    metaDesc: 'Wholesale Maruti 2000 auto gloss thinners, Nico wood polish, Cumi abrasives machine paper & putty pata scrapers at direct factory rates from Jalgaon.',
    h1: 'Thinners, Polish, Abrasives &amp; Putty Pata',
    badge: 'Available Companion Range',
    intro: 'Wholesale surface preparation supplies for retail hardware stores and paint stockists. Complete companion stock of Maruti Auto Gloss thinners, Nico wood polish, Cumi abrasives, and precision putty pata.',
    filterCat: 'accessories',
    catalogDownload: '/assets/docs/JJ_Company_Master_Catalogue_2026.pdf',
    catalogName: 'Master Product Catalogue (PDF)'
  }
];

categoriesDef.forEach(cat => {
  const catProducts = data.products.filter(p => p.category === cat.filterCat);
  const pageUrl = `https://jjandcompany.net/products/${cat.fileName}`;

  const cardsHtml = catProducts.map(p => {
    const webpThumb = p.thumbnail.endsWith('.webp') ? p.thumbnail : p.thumbnail.replace(/\.(png|jpe?g)$/i, '.webp');
    const fallbackThumb = p.thumbnail.endsWith('.webp') ? p.thumbnail.replace(/\.webp$/i, '.png') : p.thumbnail;
    const descriptor = (p.availableSizes && p.availableSizes.length > 0)
      ? p.availableSizes.slice(0, 3).join(' • ')
      : (p.shortDesc ? p.shortDesc.slice(0, 45) : 'Trade Standard');

    return `
    <a href="/products/${p.id}.html" class="wooster-product-item" aria-label="${escapeHtml(p.name)}">
      <div class="wooster-product-visual">
        <picture>
          <source srcset="${webpThumb}" type="image/webp">
          <img src="${fallbackThumb}" alt="${escapeHtml(p.name)}" class="wooster-product-img" loading="lazy" width="280" height="240">
        </picture>
      </div>
      <h3 class="wooster-product-name">${escapeHtml(p.name)}</h3>
      <p class="wooster-product-desc">${escapeHtml(descriptor)}</p>
      <span class="wooster-product-view">View &rarr;</span>
    </a>`;
  }).join('');

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://jjandcompany.net/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Catalog",
        "item": "https://jjandcompany.net/products.html"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": cat.h1.replace(/&amp;/g, '&'),
        "item": pageUrl
      }
    ]
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": cat.h1.replace(/&amp;/g, '&'),
    "description": cat.metaDesc,
    "numberOfItems": catProducts.length,
    "itemListElement": catProducts.map((p, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "url": `https://jjandcompany.net/products/${p.id}.html`,
      "name": p.name
    }))
  };

  const catPageHtml = `<!DOCTYPE html>
<html lang="en-IN">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(cat.title)}</title>
  <meta name="author" content="J. J. &amp; Company">
  <meta name="description" content="${escapeHtml(cat.metaDesc)}">

  <link rel="canonical" href="${pageUrl}">
  <link rel="alternate" hreflang="en-IN" href="${pageUrl}">
  <link rel="alternate" hreflang="x-default" href="${pageUrl}">
  <link rel="alternate" type="application/rss+xml" title="J. J. &amp; Company Feed" href="https://jjandcompany.net/feed.xml">

  <!-- High-Priority Font Preconnections (Eliminates Render Blocking & FCP Delay) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preconnect" href="https://api.fontshare.com" crossorigin>
  <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800,900&display=swap">
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Albert+Sans:ital,wght@0,300..900;1,300..900&display=swap">
  <link rel="stylesheet" href="/css/style.css?v=5.9">

  <!-- Standard Favicons & Google Search Icons -->
  <link rel="icon" type="image/x-icon" href="/favicon.ico">
  <link rel="shortcut icon" type="image/x-icon" href="/favicon.ico">
  <link rel="icon" type="image/png" sizes="48x48" href="/assets/icons/favicon-48x48.png">
  <link rel="icon" type="image/png" sizes="96x96" href="/assets/icons/favicon-96x96.png">
  <link rel="icon" type="image/png" sizes="144x144" href="/assets/icons/favicon-144x144.png">
  <link rel="icon" type="image/png" sizes="192x192" href="/assets/icons/favicon-192x192.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/icons/apple-touch-icon.png">
  <link rel="manifest" href="/site.webmanifest">
  <meta name="theme-color" content="#0E161A">

  <!-- Open Graph / Meta -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeHtml(cat.title)}">
  <meta property="og:description" content="${escapeHtml(cat.metaDesc)}">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:image" content="https://jjandcompany.net/assets/images/rollers/hero-roller-isolated.png">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(cat.title)}">
  <meta name="twitter:description" content="${escapeHtml(cat.metaDesc)}">
  <meta name="twitter:image" content="https://jjandcompany.net/assets/images/rollers/hero-roller-isolated.png">

  <!-- Structured Data: Breadcrumbs -->
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbJsonLd, null, 2)}
  </script>

  <!-- Structured Data: ItemList -->
  <script type="application/ld+json">
  ${JSON.stringify(itemListJsonLd, null, 2)}
  </script>

  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-T22MWNL11C"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-T22MWNL11C');
  </script>

  <style>
    :root {
      --fuchsia: #FF00FF;
      --deep-pink: #FF1493;
      --medium-purple: #9370DB;
      --accent: #FF1493;
      --accent-hover: #FF00FF;
      --bg-main: #0E161A;
      --text-main: #FFFFFF;
      --text-body: #E0E8ED;
      --text-muted: #9BB0BA;
      --border-color: rgba(147, 112, 219, 0.22);
    }
    html, body {
      background-color: var(--bg-main);
      color: var(--text-body);
      overflow-x: clip;
    }
    ::selection {
      background-color: #FF00FF;
      color: #FFFFFF;
    }
    :focus-visible {
      outline: 2px solid #FF1493;
      outline-offset: 2px;
    }
  </style>
</head>

<body>
  ${getHeaderHtml('products')}

  <!-- Breadcrumbs Bar -->
  <nav class="breadcrumb-nav" aria-label="Breadcrumbs" style="background: transparent; border-bottom: 1px solid rgba(147, 112, 219, 0.16); padding: 14px 0;">
    <div class="container" style="font-size: 0.85rem; color: var(--text-muted); display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
      <a href="/" style="color: var(--medium-purple); text-decoration: none;">Home</a>
      <span>&rsaquo;</span>
      <a href="/products.html" style="color: var(--medium-purple); text-decoration: none;">Catalog</a>
      <span>&rsaquo;</span>
      <span style="color: #FFFFFF; font-weight: 600;">${cat.h1}</span>
    </div>
  </nav>

  <!-- Page Header -->
  <section class="page-header">
    <div class="container">
      <div class="hero-badge" style="color: #FFFFFF; background: rgba(147, 112, 219, 0.15); border: 1px solid rgba(147, 112, 219, 0.3); margin-bottom: 12px;">
        <span class="hero-badge-dot" style="background-color: var(--fuchsia);" aria-hidden="true"></span>
        ${cat.badge}
      </div>
      <h1 class="page-header-title">
        ${cat.h1}
      </h1>
      <p class="page-header-sub">
        ${cat.intro}
      </p>
      <div style="margin-top: 20px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
        <a href="${cat.catalogDownload}" download class="btn btn-primary btn-sm">
          ${SVG_PDF} Download ${cat.catalogName}
        </a>
        <a href="/dealer.html" class="btn btn-secondary btn-sm">
          Apply for Dealership
        </a>
      </div>
    </div>
  </section>

  <!-- Products Grid Section -->
  <main class="section">
    <div class="container">
      <div class="section-header" style="text-align: left; margin-bottom: 28px;">
        <h2 style="font-size: 1.45rem; color: #FFFFFF; font-weight: 800; margin: 0;">
          All ${escapeHtml(cat.name)} Models &amp; Specifications
        </h2>
      </div>
      <div class="wooster-products-grid" style="margin-bottom: 56px;">
        ${cardsHtml}
      </div>

      <!-- Quick Category Switcher -->
      <div style="background: rgba(147, 112, 219, 0.04); padding: 28px; border-radius: var(--radius-md); border: 1px solid rgba(147, 112, 219, 0.18); text-align: center;">
        <h2 style="font-size: 1.15rem; color: #FFFFFF; margin-bottom: 12px; font-weight: 700;">Explore Categories Outside ${escapeHtml(cat.name)}</h2>
        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <a href="/products/rollers.html" class="btn btn-outline btn-sm">1. Wall Fin® Paint Rollers</a>
          <a href="/products/brushes.html" class="btn btn-outline btn-sm">2. Panama Paint Brushes</a>
          <a href="/products/accessories.html" class="btn btn-outline btn-sm">3. Thinners &amp; Polish</a>
          <a href="/products.html" class="btn btn-secondary btn-sm">View Full Catalog Hub</a>
        </div>
      </div>
    </div>
  </main>

  ${getFooterHtml()}
</body>

</html>
`;

  const catPath = path.join(productsDir, cat.fileName);
  fs.writeFileSync(catPath, catPageHtml);
  console.log(`Generated category: products/${cat.fileName}`);
});

// 3. Update sitemap.xml with all new products and category hubs
const sitemapPath = path.join(__dirname, 'sitemap.xml');
const dateToday = '2026-10-24';

// Regenerate full standard sitemap with all 43 URLs
require('./scripts/generate-sitemap.js');

console.log('Build completed successfully!');
