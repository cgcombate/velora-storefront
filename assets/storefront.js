/* ==========================================================================
   VELORA — Storefront interactions (vanilla JS, no dependencies)
   Sections: data → header → hero → catalog → quick add → quick view → search
             → cart → overlays → info/account/lookbook → utilities → init
   Keyed PRODUCTS data mirrors the static product cards in index.html so the
   markup can be mapped 1:1 to Shopify Liquid later.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data
     ------------------------------------------------------------------------ */
  var SIZE_CHARTS = {
    tee: {
      title: 'SIZE CHART — INCHES',
      note: 'Measured flat across the garment in inches. Allow 0.5–1 in tolerance. Boxy fit — size down for a cleaner fit, size up for an oversized drape.'
    },
    fleece: {
      title: 'SIZE CHART — INCHES',
      note: 'Measured flat across the garment in inches. Allow 0.5–1 in tolerance. Cut with room for a hoodie or tee underneath.'
    },
    shell: {
      title: 'SIZE CHART — INCHES',
      note: 'Measured flat across the garment in inches. Allow 0.5–1 in tolerance. Relaxed shell fit designed to layer over a heavyweight tee or hoodie.'
    },
    headwear: {
      title: 'SIZE CHART — INCHES',
      note: 'Width = brim width; length = crown height. Adjustable clasp adds up to 1.2 in of fit. Between sizes? Choose the smaller cap.'
    }
  };

  var PRODUCTS = [
    {
      id: 'box-tee',
      title: 'HEAVYWEIGHT BOX TEE — WASHED BLACK',
      category: 'tees',
      categoryLabel: 'TEES',
      price: 1350,
      tag: 'NEW',
      soldOut: false,
      sku: 'VL-T01',
      imageFront: 'assets/images/products/heavyweight-box-tee-front.svg',
      imageBack: 'assets/images/products/heavyweight-box-tee-back.jpg',
      altFront: 'Heavyweight Box Tee in Washed Black, front — boxy black tee with small Velora crest print',
      altBack: 'Heavyweight Box Tee in Washed Black, back — large white Velora print on the supplied sample photo',
      description: 'Our flagship 280 GSM tee, garment-washed for a soft, broken-in handfeel from the first wear. Cut boxy through the chest and shoulders with a slightly cropped body — designed to sit clean over cargos or wide denim.',
      specs: [
        '280 GSM heavyweight cotton jersey',
        'Boxy, slightly cropped fit — true to size for a relaxed drape',
        'Garment-washed in small batches for a lived-in finish',
        'Water-based screen print — chest crest and full back graphic'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'tee',
      chartRows: [['S', '20', '27'], ['M', '21', '28'], ['L', '22', '29'], ['XL', '23', '30']],
      searchTerms: 'black tee t-shirt heavyweight crest washed boxy back print essential'
    },
    {
      id: 'chrome-flowers-tee',
      title: 'CHROME FLOWERS TEE — FADED PINK',
      category: 'tees',
      categoryLabel: 'TEES',
      price: 1450,
      tag: 'NEW',
      soldOut: false,
      sku: 'VL-T02',
      imageFront: 'assets/images/products/chrome-flowers-tee-front.svg',
      imageBack: 'assets/images/products/chrome-flowers-tee-back.jpg',
      altFront: 'Chrome Flowers Tee in Faded Pink, front — pink tee with chrome flower graphic and Velora logo',
      altBack: 'Chrome Flowers Tee in Faded Pink, back — oversized graphic print on the supplied sample photo',
      description: 'A faded-pink box tee built around our Chrome Flowers graphic — chrome petals on the chest and an oversized back hit. Each piece is garment-dyed to a sun-faded rose, so no two look exactly the same.',
      specs: [
        '260 GSM combed cotton jersey',
        'Oversized boxy silhouette with dropped shoulders',
        'Faded pink garment dye — colour softens with every wash',
        'Chrome Flowers print — front emblem and oversized back graphic'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'tee',
      chartRows: [['S', '21', '27.5'], ['M', '22', '28.5'], ['L', '23', '29.5'], ['XL', '24', '30.5']],
      searchTerms: 'pink tee t-shirt chrome flowers faded rose graphic back print oversized'
    },
    {
      id: 'skate-dept-tee',
      title: 'SKATE DEPT. TEE — OFF BLACK',
      category: 'tees',
      categoryLabel: 'TEES',
      price: 1450,
      tag: null,
      soldOut: false,
      sku: 'VL-T03',
      imageFront: 'assets/images/products/skate-dept-tee-front.svg',
      imageBack: 'assets/images/products/skate-dept-tee-back.jpg',
      altFront: 'Skate Dept. Tee in Off Black, front — black tee with stacked Skate Dept. chest print',
      altBack: 'Skate Dept. Tee in Off Black, back — oversized velora back print on the supplied sample photo',
      description: 'Built for long sessions and longer commutes. A washed off-black tee with a stacked Skate Dept. chest hit and our oversized velora wordmark across the back. Worn-in from day one, holds its shape after fifty washes.',
      specs: [
        '260 GSM ring-spun cotton jersey',
        'Boxy fit with a wider body and straight hem',
        'Off-black garment dye with a matte, non-shine finish',
        'Skate Dept. chest print + oversized back wordmark'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'tee',
      chartRows: [['S', '20.5', '27'], ['M', '21.5', '28'], ['L', '22.5', '29'], ['XL', '23.5', '30']],
      searchTerms: 'black tee t-shirt skate dept skateboard off black graphic back print'
    },
    {
      id: 'grid-tee-bone',
      title: 'GRID TEE — STUDIO BONE',
      category: 'tees',
      categoryLabel: 'TEES',
      price: 1250,
      tag: null,
      soldOut: false,
      sku: 'VL-T04',
      imageFront: 'assets/images/products/grid-tee-bone-front.svg',
      imageBack: 'assets/images/products/grid-tee-bone-back.svg',
      altFront: 'Grid Tee in Studio Bone, front — bone white tee with small Velora heavyweight goods print',
      altBack: 'Grid Tee in Studio Bone, back — oversized boxed VELORA grid graphic',
      description: 'A clean bone-white staple with a boxed VELORA grid print on the back and a minimal chest mark. 240 GSM cotton that breathes in Manila heat while keeping its structure.',
      specs: [
        '240 GSM combed cotton jersey',
        'Relaxed boxy fit — true to size',
        'Undyed studio bone shade, pre-shrunk',
        'Boxed VELORA grid back print + small chest mark'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'tee',
      chartRows: [['S', '20', '27'], ['M', '21', '28'], ['L', '22', '29'], ['XL', '23', '30']],
      searchTerms: 'white bone cream tee t-shirt grid studio heavyweight minimal back print'
    },
    {
      id: 'studio-zip-hoodie',
      title: 'STUDIO ZIP HOODIE — WASHED GREY',
      category: 'outerwear',
      categoryLabel: 'OUTERWEAR',
      price: 3250,
      tag: 'SOLD OUT',
      soldOut: true,
      sku: 'VL-O01',
      imageFront: 'assets/images/products/studio-zip-hoodie-front.svg',
      imageBack: 'assets/images/products/studio-zip-hoodie-back.svg',
      altFront: 'Studio Zip Hoodie in Washed Grey, front — full-zip grey hoodie with chest logo and kangaroo pockets',
      altBack: 'Studio Zip Hoodie in Washed Grey, back — large Velora Studio Series print below the hood',
      description: 'Our heaviest fleece yet. A 420 GSM brushed-back zip hoodie, garment-washed to a faded graphite grey with a broken-in feel. Double-lined hood, metal zip hardware and a boxed Studio Series back print.',
      specs: [
        '420 GSM brushed-back cotton fleece',
        'Relaxed fit — size up for a fuller oversized hoodie',
        'Full-zip front with metal pull and split kangaroo pockets',
        'Washed grey garment dye + Studio Series back print'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'fleece',
      chartRows: [['S', '22', '27'], ['M', '23', '28'], ['L', '24', '29'], ['XL', '25', '30']],
      searchTerms: 'hoodie zip hooded sweatshirt grey gray studio fleece outerwear jacket'
    },
    {
      id: 'terra-shell-jacket',
      title: 'TERRA SHELL JACKET — TAR BLACK',
      category: 'outerwear',
      categoryLabel: 'OUTERWEAR',
      price: 3990,
      tag: null,
      soldOut: false,
      sku: 'VL-O02',
      imageFront: 'assets/images/products/terra-shell-jacket-front.svg',
      imageBack: 'assets/images/products/terra-shell-jacket-back.svg',
      altFront: 'Terra Shell Jacket in Tar Black, front — black hooded shell jacket with Terra chest badge and zip pockets',
      altBack: 'Terra Shell Jacket in Tar Black, back — large VELORA Terra Shell 001 back print',
      description: 'A lightweight shell built for sudden downpours and late-night rides. Water-repellent ripstop with a drawcord hood, zip pockets, elastic cuffs and a bungee hem you can cinch against the wind.',
      specs: [
        '3-layer water-repellent ripstop shell (10K / 5K)',
        'Drawcord hood with structured brim and adjustable bungee hem',
        'Two zip hand pockets + internal media pocket',
        'Reflective Terra Shell back print and elastic cuffs'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'shell',
      chartRows: [['S', '22.5', '28'], ['M', '23.5', '29'], ['L', '24.5', '30'], ['XL', '25.5', '31']],
      searchTerms: 'shell jacket windbreaker rain jacket water repellent black hooded outerwear terra'
    },
    {
      id: 'arch-logo-cap',
      title: 'ARCH LOGO CAP — WASHED BLACK',
      category: 'headwear',
      categoryLabel: 'HEADWEAR',
      price: 1250,
      tag: null,
      soldOut: false,
      sku: 'VL-H01',
      imageFront: 'assets/images/products/arch-logo-cap-front.svg',
      imageBack: 'assets/images/products/arch-logo-cap-back.svg',
      altFront: 'Arch Logo Cap in Washed Black, front — six-panel black cap with arched Velora embroidery',
      altBack: 'Arch Logo Cap in Washed Black, back — velora embroidery above adjustable metal clasp',
      description: 'A six-panel dad cap in washed black cotton twill. Structured front panels, a pre-curved brim and raised arch embroidery — plus our velora wordmark above an adjustable metal clasp at the back.',
      specs: [
        'Six-panel washed cotton twill, unstructured crown',
        'Pre-curved brim with tonal top-stitching',
        'Raised VELORA arch embroidery + back wordmark',
        'Adjustable metal clasp with woven tuck strap'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'headwear',
      chartRows: [['S', '6.9', '4.4'], ['M', '7.1', '4.5'], ['L', '7.3', '4.6'], ['XL', '7.5', '4.7']],
      searchTerms: 'cap hat baseball dad cap black arch logo headwear adjustable'
    },
    {
      id: 'utility-camp-cap',
      title: 'UTILITY CAMP CAP — SAND',
      category: 'headwear',
      categoryLabel: 'HEADWEAR',
      price: 1150,
      tag: 'NEW',
      soldOut: false,
      sku: 'VL-H02',
      imageFront: 'assets/images/products/utility-camp-cap-front.svg',
      imageBack: 'assets/images/products/utility-camp-cap-back.svg',
      altFront: 'Utility Camp Cap in Sand, front — five-panel sand cap with black Velora Utility Division label',
      altBack: 'Utility Camp Cap in Sand, back — velora embroidery and adjustable strap',
      description: 'A low-profile five-panel camp cap in sand cotton-nylon. Lightweight, quick-drying and easy to pack — finished with a woven Utility Division label, back embroidery and a webbing strap with metal buckle.',
      specs: [
        'Five-panel cotton-nylon blend, quick-drying',
        'Low-profile crown with soft brim',
        'Woven VELORA Utility Division front label',
        'Adjustable webbing strap with metal buckle'
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      chart: 'headwear',
      chartRows: [['S', '6.8', '4.1'], ['M', '7.0', '4.2'], ['L', '7.2', '4.3'], ['XL', '7.4', '4.4']],
      searchTerms: 'cap hat camp cap five panel sand beige utility headwear adjustable'
    }
  ];

  var PRODUCT_BY_ID = {};
  PRODUCTS.forEach(function (p) { PRODUCT_BY_ID[p.id] = p; });

  var TRENDING_IDS = ['box-tee', 'chrome-flowers-tee', 'terra-shell-jacket', 'arch-logo-cap'];
  var FREE_SHIPPING_THRESHOLD = 2500;
  var CART_KEY = 'velora-concept-cart-v1';

  var LOOKBOOK = [
    {
      src: 'assets/images/lookbook-01.jpg',
      alt: 'Close-up of the faded pink Chrome Flowers tee showing the oversized back print',
      title: 'CHROME FLOWERS',
      desc: 'Faded pink, oversized and shot up close. The Chrome Flowers back print is pulled by hand in small runs of 60 — front emblem, full-back graphic, nothing louder than it needs to be.'
    },
    {
      src: 'assets/images/lookbook-02.jpg',
      alt: 'Black heavyweight tee with large white Comfort Zones Are Overrated back print',
      title: 'COMFORT ZONES ARE OVERRATED',
      desc: 'An archive graphic from the first VELORA sample run. Heavyweight black jersey, bold white type and a reminder we still keep on the studio wall.',
      note: ''
    },
    {
      src: 'assets/images/lookbook-03.jpg',
      alt: 'Model in a black graphic tee and grey joggers seated against a graffiti wall',
      title: 'STREET PROTOCOL',
      desc: 'Shot on a quiet Saturday along P. Tuazon. Graphic tee, grey joggers and white sneakers — the everyday uniform, worn in and never ironed.'
    }
  ];

  /* Customer care content used by the footer info modal */
  var INFO_CONTENT = {
    sizing: {
      eyebrow: 'CUSTOMER CARE — FIT',
      title: 'SIZING CHART',
      html:
        '<p>VELORA® pieces are cut boxy and true to size. Measure your favourite tee flat from armpit to armpit (width) and from the collar seam to the hem (length), then match it to the chart below.</p>' +
        '<h3>APPAREL — TEES, HOODIES &amp; SHELLS</h3>' +
        '<div class="info-table-wrap"><table class="info-table"><thead><tr><th>Size</th><th>Width (in)</th><th>Length (in)</th><th>Fits chest (in)</th></tr></thead><tbody>' +
        '<tr><td>S</td><td>20–22</td><td>27–28</td><td>36–39</td></tr>' +
        '<tr><td>M</td><td>21–23</td><td>28–29</td><td>39–42</td></tr>' +
        '<tr><td>L</td><td>22–24</td><td>29–30</td><td>42–45</td></tr>' +
        '<tr><td>XL</td><td>23–25</td><td>30–31</td><td>45–48</td></tr>' +
        '</tbody></table></div>' +
        '<h3>HEADWEAR</h3>' +
        '<div class="info-table-wrap"><table class="info-table"><thead><tr><th>Size</th><th>Width (in)</th><th>Length (in)</th><th>Adjustable fit (in)</th></tr></thead><tbody>' +
        '<tr><td>S</td><td>6.8–6.9</td><td>4.1–4.4</td><td>21.5–22.5</td></tr>' +
        '<tr><td>M</td><td>7.0–7.1</td><td>4.2–4.5</td><td>22.0–23.0</td></tr>' +
        '<tr><td>L</td><td>7.2–7.3</td><td>4.3–4.6</td><td>22.5–23.5</td></tr>' +
        '<tr><td>XL</td><td>7.4–7.5</td><td>4.4–4.7</td><td>23.0–24.0</td></tr>' +
        '</tbody></table></div>' +
        '<p>Width = brim width, length = crown height. All caps adjust up to 1.2 in via the clasp or buckle strap.</p>' +
        '<p class="info-note">Between sizes? For a cleaner fit, size down on tees and hoodies. Every quick-view panel also includes a size chart for that exact garment.</p>'
    },
    shipping: {
      eyebrow: 'CUSTOMER CARE — DELIVERY',
      title: 'SHIPPING &amp; DELIVERY',
      html:
        '<p>Every order is picked, checked and packed by hand at our Quezon City studio. Dispatch happens within <strong>1–2 business days</strong> (Monday–Saturday), and you’ll receive a tracking link by email as soon as your parcel is handed to the courier.</p>' +
        '<h3>RATES &amp; TIMELINES</h3>' +
        '<ul>' +
        '<li><strong>Free nationwide shipping</strong> on orders over ₱2,500 — automatically applied in your bag.</li>' +
        '<li><strong>Metro Manila:</strong> 1–3 business days via J&amp;T or Flash.</li>' +
        '<li><strong>Rest of Luzon:</strong> 2–4 business days.</li>' +
        '<li><strong>Visayas &amp; Mindanao:</strong> 3–7 business days via LBC or J&amp;T.</li>' +
        '<li>Orders below ₱2,500 are charged actual courier rates at checkout.</li>' +
        '</ul>' +
        '<h3>CASH ON DELIVERY</h3>' +
        '<p>COD is available nationwide for orders up to ₱5,000. Please prepare exact change where possible; couriers may add a small handling fee for remote areas.</p>' +
        '<p class="info-note">Concept demo — live rates and tracking connect to Shopify Shipping, J&amp;T, LBC or Flash at launch.</p>'
    },
    returns: {
      eyebrow: 'CUSTOMER CARE — AFTERCARE',
      title: 'RETURNS &amp; EXCHANGES',
      html:
        '<p>If the fit isn’t right, you have <strong>7 days from delivery</strong> to request a return or exchange. Pieces must be unworn, unwashed and unaltered with all original tags attached.</p>' +
        '<h3>HOW IT WORKS</h3>' +
        '<ul>' +
        '<li>Email your order number and reason for return to <a href="mailto:hello@velora.ph">hello@velora.ph</a> within 7 days of delivery.</li>' +
        '<li>We’ll confirm the return address and book a pickup with our partner courier.</li>' +
        '<li>Exchanges for another size ship free once the original piece passes inspection.</li>' +
        '<li>Refunds are issued to your original payment method within 5–7 banking days after inspection.</li>' +
        '</ul>' +
        '<h3>FINAL SALE</h3>' +
        '<p>Archive drops marked SOLD OUT, sample sale pieces and any item returned without tags cannot be refunded or exchanged. If you receive a damaged or incorrect piece, message us within 48 hours and we’ll make it right.</p>' +
        '<p class="info-note">Concept demo — returns are processed manually until a helpdesk integration is connected.</p>'
    },
    faqs: {
      eyebrow: 'CUSTOMER CARE — HELP',
      title: 'FAQS',
      html:
        '<h3>DO YOUR PIECES SHRINK?</h3>' +
        '<p>All cotton styles are pre-shrunk. Expect at most 2–3% shrinkage after the first cold wash. Wash inside out, turn the print away from heat and hang dry to keep the fit boxy.</p>' +
        '<h3>HOW DOES VELORA FIT?</h3>' +
        '<p>Boxy and true to size. Tees and hoodies have a roomy chest with a slightly cropped body; shells are relaxed to layer over fleece. Size down for a cleaner fit, size up for an oversized drape.</p>' +
        '<h3>WILL SOLD-OUT PIECES RESTOCK?</h3>' +
        '<p>Drops are small-batch (40–80 pieces per colourway). Core blacks and bone may return in a future drop, but archive graphics are usually one run only. Join the list for restock alerts.</p>' +
        '<h3>WHICH PAYMENT METHODS DO YOU ACCEPT?</h3>' +
        '<p>GCash, Maya, QR Ph, Visa / Mastercard and Cash on Delivery. All online payments are processed through a PCI-DSS compliant gateway.</p>' +
        '<h3>DO YOU SHIP NATIONWIDE?</h3>' +
        '<p>Yes — free over ₱2,500. See <button type="button" class="info-inline-link" data-info="shipping">Shipping &amp; Delivery</button> for timelines.</p>' +
        '<h3>HOW DO I CONTACT THE STUDIO?</h3>' +
        '<p>Email <a href="mailto:hello@velora.ph">hello@velora.ph</a> or use the Chat pill at the bottom-right of this page. We reply Monday–Saturday, 10am–7pm PHT.</p>' +
        '<p class="info-note">Concept demo — these answers are sample copy for the storefront preview.</p>'
    },
    contact: {
      eyebrow: 'CUSTOMER CARE — STUDIO',
      title: 'CONTACT US',
      html:
        '<p>Questions about a drop, an order or a fit? The studio team answers every message — no bots, no ticket queues.</p>' +
        '<h3>STUDIO DETAILS</h3>' +
        '<ul>' +
        '<li><strong>Email:</strong> <a href="mailto:hello@velora.ph">hello@velora.ph</a> (demo address)</li>' +
        '<li><strong>Instagram:</strong> @velora.manila</li>' +
        '<li><strong>Studio hours:</strong> Monday–Saturday, 10:00am–7:00pm PHT</li>' +
        '<li><strong>Pick-up:</strong> By appointment only — Scout Area, Quezon City, Metro Manila</li>' +
        '<li><strong>Order concerns:</strong> Include your order number and a photo if an item arrived damaged.</li>' +
        '</ul>' +
        '<p>Need a quick answer? Open the <strong>Chat</strong> pill at the bottom-right for sizing, shipping and payment quick replies.</p>' +
        '<p class="info-note">Concept demo — contact details are placeholders for the preview and will be replaced with live studio information.</p>'
    },
    privacy: {
      eyebrow: 'LEGAL — PRIVACY',
      title: 'PRIVACY POLICY',
      html:
        '<p>VELORA® only collects the information needed to fulfil your order and improve your storefront experience — your name, delivery address, email, and payment confirmation from our payment partner. We never store full card numbers on our servers.</p>' +
        '<h3>WHAT WE USE YOUR DATA FOR</h3>' +
        '<ul><li>Processing orders, deliveries, returns and exchanges.</li><li>Drop alerts and restock notes when you opt in to the newsletter (unsubscribe anytime).</li><li>Fraud prevention and website analytics in aggregate.</li></ul>' +
        '<h3>YOUR CHOICES</h3>' +
        '<p>You may request a copy or deletion of your personal data at any time by emailing <a href="mailto:hello@velora.ph">hello@velora.ph</a>. We comply with the Philippine Data Privacy Act of 2012 (RA 10173).</p>' +
        '<p class="info-note">Concept demo — this is sample policy copy for preview purposes and is not legal advice.</p>'
    },
    terms: {
      eyebrow: 'LEGAL — TERMS',
      title: 'TERMS OF SERVICE',
      html:
        '<p>By using this VELORA® concept storefront you agree that it is a demonstration interface. Prices are shown in Philippine Pesos (₱) and include VAT where applicable; shipping is calculated at checkout on the live store.</p>' +
        '<h3>ORDERS &amp; PRICING</h3>' +
        '<ul><li>All drops are limited-run and available while supplies last.</li><li>We reserve the right to cancel orders affected by pricing errors, suspected fraud or stock oversell.</li><li>Colours may vary slightly between screen displays and garment-dyed batches.</li></ul>' +
        '<h3>INTELLECTUAL PROPERTY</h3>' +
        '<p>All VELORA® wordmarks, graphics, product imagery and copy are owned by the brand. You may not reproduce them without written permission.</p>' +
        '<p class="info-note">Concept demo — this is sample copy for the preview and is not legal advice.</p>'
    }
  };

  /* ------------------------------------------------------------------------
     2. Helpers + DOM references
     ------------------------------------------------------------------------ */
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function peso(n) {
    var value = Number(n) || 0;
    return '₱' + value.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function prefersReduced() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function scrollToEl(el, block) {
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: block || 'start' });
  }
  var FALLBACK_IMG = "this.onerror=null;this.src='assets/images/fallback-product.svg'";
  var FALLBACK_EDITORIAL = "this.onerror=null;this.src='assets/images/fallback-editorial.svg'";

  var body = document.body;
  var header = qs('[data-header]');
  var grid = qs('[data-product-grid]');
  var toastEl = qs('[data-toast]');
  var toastTextEl = qs('[data-toast-text]');
  var toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-visible'); }, 3200);
  }

  /* ------------------------------------------------------------------------
     3. Header scroll state + overlay controller
     ------------------------------------------------------------------------ */
  var activeOverlay = null;
  var openUtilityName = null;

  var overlayDefs = {
    menu: { el: qs('[data-menu]'), dialog: function () { return qs('.mobile-menu', overlayDefs.menu.el); } },
    search: { el: qs('[data-search]'), dialog: function () { return qs('.search-panel', overlayDefs.search.el); } },
    cart: {
      el: qs('[data-cart]'),
      dialog: function () { return qs('.cart-drawer', overlayDefs.cart.el); },
      onClose: function () { hideCheckoutNotice(); }
    },
    quickview: {
      el: qs('[data-quick-view-modal]'),
      dialog: function () { return qs('.quick-view', overlayDefs.quickview.el); },
      onClose: function () { qvState = null; }
    },
    info: { el: qs('[data-info-modal]'), dialog: function () { return qs('.modal', overlayDefs.info.el); } },
    account: { el: qs('[data-account-modal]'), dialog: function () { return qs('.modal', overlayDefs.account.el); } },
    lookbook: { el: qs('[data-lookbook-modal]'), dialog: function () { return qs('.modal', overlayDefs.lookbook.el); } }
  };

  function syncTriggers() {
    var name = activeOverlay ? activeOverlay.name : '';
    qsa('[data-menu-open]').forEach(function (b) { b.setAttribute('aria-expanded', String(name === 'menu')); });
    qsa('[data-search-open]').forEach(function (b) { b.setAttribute('aria-expanded', String(name === 'search')); });
    qsa('[data-cart-open]').forEach(function (b) { b.setAttribute('aria-expanded', String(name === 'cart')); });
    qsa('[data-account-open]').forEach(function (b) { b.setAttribute('aria-expanded', String(name === 'account')); });
  }

  function isFocusable(el) {
    if (!el || el.disabled) return false;
    if (el.hasAttribute('hidden')) return false;
    if (el.closest('[hidden]')) return false;
    return el.getClientRects().length > 0;
  }

  function openOverlay(name, trigger, opts) {
    opts = opts || {};
    var def = overlayDefs[name];
    if (!def || !def.el) return;
    if (activeOverlay && activeOverlay.name === name) {
      if (opts.focus) opts.focus.focus({ preventScroll: true });
      return;
    }

    var focusReturn;
    if (activeOverlay) {
      focusReturn = activeOverlay.focusReturn || trigger || null;
      closeOverlay(activeOverlay.name, { restore: false });
    } else {
      focusReturn = trigger || document.activeElement || null;
    }

    closeUtility(null, false);
    closeQuickAdd();

    var dialog = def.dialog();
    activeOverlay = { name: name, el: def.el, dialog: dialog, focusReturn: focusReturn };
    def.el.classList.add('is-open');
    def.el.setAttribute('aria-hidden', 'false');
    body.classList.add('has-overlay');
    syncTriggers();

    window.requestAnimationFrame(function () {
      if (!activeOverlay || activeOverlay.name !== name) return;
      var target = opts.focus || dialog;
      if (target && typeof target.focus === 'function') {
        try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
      }
    });
  }

  function closeOverlay(name, opts) {
    opts = opts || {};
    if (!activeOverlay) return;
    if (name && activeOverlay.name !== name) return;
    var current = activeOverlay;
    var def = overlayDefs[current.name];
    activeOverlay = null;
    current.el.classList.remove('is-open');
    current.el.setAttribute('aria-hidden', 'true');
    body.classList.remove('has-overlay');
    syncTriggers();
    scheduleCollisionGuard();
    if (def && typeof def.onClose === 'function') def.onClose();

    if (opts.restore !== false) {
      var target = current.focusReturn;
      window.requestAnimationFrame(function () {
        if (target && document.contains(target) && !target.disabled && typeof target.focus === 'function') {
          try { target.focus({ preventScroll: true }); } catch (err) { /* noop */ }
        }
      });
    }
    if (typeof opts.after === 'function') opts.after();
  }

  function trapFocus(event) {
    if (!activeOverlay || !activeOverlay.dialog) return;
    var dialog = activeOverlay.dialog;
    var nodes = qsa('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', dialog).filter(isFocusable);
    if (!nodes.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    var first = nodes[0];
    var last = nodes[nodes.length - 1];
    var active = document.activeElement;
    if (event.shiftKey) {
      if (active === first || active === dialog || !dialog.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !dialog.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     4. Hero editorial slider
     ------------------------------------------------------------------------ */
  var hero = qs('[data-hero]');
  if (hero) {
    (function initHero() {
      var slides = qsa('.hero__slide', hero);
      var dots = qsa('[data-hero-dot]', hero);
      var currentEl = qs('[data-hero-current]', hero);
      var prevBtn = qs('[data-hero-prev]', hero);
      var nextBtn = qs('[data-hero-next]', hero);
      var index = 0;
      var paused = false;
      var timer = null;
      var reduced = prefersReduced();
      var token = parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue('--duration-hero'));
      var duration = isFinite(token) && token > 0 ? token : 6800;
      var touchStart = null;
      if (!slides.length) return;

      function refreshBar() {
        dots.forEach(function (dot, i) {
          dot.classList.remove('is-active');
          dot.setAttribute('aria-selected', String(i === index));
          dot.tabIndex = i === index ? 0 : -1;
          if (i === index) {
            void dot.offsetWidth; // restart the progress animation
            dot.classList.add('is-active');
          }
        });
      }

      function startAutoplay() {
        window.clearTimeout(timer);
        if (reduced || paused) return;
        timer = window.setTimeout(function () { goTo(index + 1); }, duration);
      }

      function goTo(next) {
        var total = slides.length;
        var target = ((next % total) + total) % total;
        if (target !== index) {
          slides[index].classList.remove('is-active');
          slides[index].setAttribute('aria-hidden', 'true');
          slides[target].classList.add('is-active');
          slides[target].setAttribute('aria-hidden', 'false');
          index = target;
          if (currentEl) currentEl.textContent = pad2(index + 1);
        }
        refreshBar();
        startAutoplay();
      }

      function pause() {
        if (paused) return;
        paused = true;
        window.clearTimeout(timer);
        hero.classList.add('is-paused');
      }

      function resume() {
        if (!paused) return;
        paused = false;
        hero.classList.remove('is-paused');
        refreshBar();
        startAutoplay();
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });

      dots.forEach(function (dot) {
        dot.addEventListener('click', function () { goTo(Number(dot.getAttribute('data-hero-dot')) || 0); });
      });
      var dotsWrap = qs('.hero__bars', hero);
      if (dotsWrap) {
        dotsWrap.addEventListener('keydown', function (event) {
          if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
          event.preventDefault();
          var dir = event.key === 'ArrowRight' ? 1 : -1;
          goTo(index + dir);
          if (dots[index]) dots[index].focus();
        });
      }

      hero.addEventListener('mouseenter', pause);
      hero.addEventListener('mouseleave', resume);
      hero.addEventListener('focusin', function () {
        window.setTimeout(function () {
          var active = document.activeElement;
          if (!active || !hero.contains(active)) return;
          var keyboardFocus = false;
          try { keyboardFocus = active.matches(':focus-visible'); } catch (err) { keyboardFocus = true; }
          if (keyboardFocus) pause();
        }, 0);
      });
      hero.addEventListener('focusout', function (event) {
        if (!event.relatedTarget || !hero.contains(event.relatedTarget)) resume();
      });

      hero.addEventListener('touchstart', function (event) {
        if (event.target.closest('a, button')) { touchStart = null; return; }
        var t = event.changedTouches[0];
        touchStart = { x: t.clientX, y: t.clientY };
      }, { passive: true });
      hero.addEventListener('touchend', function (event) {
        if (!touchStart) return;
        var t = event.changedTouches[0];
        var dx = t.clientX - touchStart.x;
        var dy = t.clientY - touchStart.y;
        touchStart = null;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) goTo(index + (dx < 0 ? 1 : -1));
      }, { passive: true });

      refreshBar();
      startAutoplay();
    })();
  }

  /* ------------------------------------------------------------------------
     5. Catalog filters + quick add trays
     ------------------------------------------------------------------------ */
  var filterButtons = qsa('[data-filter]');
  var catalogCards = grid ? qsa('.product-card', grid) : [];
  var countEl = qs('[data-catalog-count]');
  var catalogEmpty = qs('[data-catalog-empty]');
  var activeFilter = 'all';

  function setFilter(filter, opts) {
    opts = opts || {};
    var allowed = ['all', 'tees', 'outerwear', 'headwear'];
    if (allowed.indexOf(filter) === -1) filter = 'all';
    activeFilter = filter;
    filterButtons.forEach(function (btn) {
      var on = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    var visible = 0;
    catalogCards.forEach(function (card) {
      var show = filter === 'all' || card.getAttribute('data-category') === filter;
      card.hidden = !show;
      if (show) {
        visible += 1;
        if (opts.animate) {
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = '';
        }
      }
    });
    if (countEl) countEl.textContent = 'SHOWING ' + pad2(visible) + ' OF ' + pad2(catalogCards.length) + ' PIECES';
    if (catalogEmpty) catalogEmpty.hidden = visible !== 0;
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeQuickAdd();
      setFilter(btn.getAttribute('data-filter') || 'all', { animate: true });
    });
  });

  qsa('[data-filter-link]').forEach(function (link) {
    link.addEventListener('click', function (event) {
      event.preventDefault();
      var filter = link.getAttribute('data-filter-link') || 'all';
      if (activeOverlay && activeOverlay.name === 'menu') closeOverlay('menu', { restore: false });
      closeQuickAdd();
      setFilter(filter, { animate: true });
      scrollToEl(document.getElementById('new-arrivals'), 'start');
    });
  });

  function buildQuickAddTrays() {
    catalogCards.forEach(function (card) {
      var product = PRODUCT_BY_ID[card.getAttribute('data-product-id')];
      var tray = qs('[data-quick-add-tray]', card);
      if (!product || !tray) return;
      tray.innerHTML = product.sizes.map(function (size) {
        return '<button class="quick-add__size" type="button" data-quick-add-size="' + size +
          '" aria-label="Add ' + esc(product.title) + ' in size ' + size + '">' + size + '</button>';
      }).join('');
    });
  }
  buildQuickAddTrays();

  function closeQuickAdd(except) {
    qsa('.quick-add__toggle[aria-expanded="true"]').forEach(function (btn) {
      if (btn === except) return;
      btn.setAttribute('aria-expanded', 'false');
      var tray = document.getElementById(btn.getAttribute('aria-controls'));
      if (tray) tray.hidden = true;
    });
  }

  function toggleQuickAdd(btn) {
    var wrap = btn.closest('.quick-add');
    if (!wrap) return;
    var tray = qs('[data-quick-add-tray]', wrap);
    if (!tray) return;
    var willOpen = btn.getAttribute('aria-expanded') !== 'true';
    closeQuickAdd(btn);
    btn.setAttribute('aria-expanded', String(willOpen));
    tray.hidden = !willOpen;
    if (willOpen) {
      var first = qs('.quick-add__size', tray);
      if (first) first.focus({ preventScroll: true });
    }
  }

  if (grid) {
    grid.addEventListener('click', function (event) {
      var viewBtn = event.target.closest('[data-quick-view]');
      if (viewBtn) {
        var card = viewBtn.closest('.product-card');
        if (card) openQuickView(card.getAttribute('data-product-id'), viewBtn);
        return;
      }
      var toggle = event.target.closest('[data-quick-add]');
      if (toggle) {
        if (!toggle.disabled) toggleQuickAdd(toggle);
        return;
      }
      var sizeBtn = event.target.closest('[data-quick-add-size]');
      if (sizeBtn) {
        var sizeCard = sizeBtn.closest('.product-card');
        var tray = sizeBtn.closest('.quick-add');
        var toggleBtn = tray ? qs('[data-quick-add]', tray) : null;
        closeQuickAdd();
        if (sizeCard) addToCart(sizeCard.getAttribute('data-product-id'), sizeBtn.getAttribute('data-quick-add-size'), toggleBtn);
      }
    });
  }

  document.addEventListener('click', function (event) {
    if (!event.target.closest('.quick-add')) closeQuickAdd();
  });

  /* ------------------------------------------------------------------------
     6. Quick view modal
     ------------------------------------------------------------------------ */
  var qvState = null;
  var qvModal = qs('[data-quick-view-modal]');
  var qvContent = qs('[data-quick-view-content]');

  function chartMarkup(product) {
    var chart = SIZE_CHARTS[product.chart] || SIZE_CHARTS.tee;
    var rows = product.chartRows.map(function (row) {
      return '<tr><td>' + esc(row[0]) + '</td><td>' + esc(row[1]) + '</td><td>' + esc(row[2]) + '</td></tr>';
    }).join('');
    return '' +
      '<div class="size-chart" id="qv-size-chart" data-qv-size-chart hidden>' +
        '<div class="size-chart__head"><strong>' + chart.title + '</strong><span>' + esc(product.categoryLabel) + ' / FLAT MEASURE</span></div>' +
        '<table><caption class="visually-hidden">Size chart for ' + esc(product.title) + ' in inches</caption>' +
          '<thead><tr><th scope="col">Size</th><th scope="col">Width (in)</th><th scope="col">Length (in)</th></tr></thead>' +
          '<tbody>' + rows + '</tbody>' +
        '</table>' +
        '<p class="size-chart__note">' + chart.note + '</p>' +
      '</div>';
  }

  function renderQuickView(product) {
    if (!qvContent) return;
    var badge = product.tag
      ? '<span class="quick-view__badge tag ' + (product.soldOut ? 'tag--sold-out' : 'tag--new') + '">' + esc(product.tag) + '</span>'
      : '';
    var specs = product.specs.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    var sizes = product.sizes.map(function (size) {
      return '<button class="size-option" type="button" data-size="' + size + '" aria-pressed="false" aria-label="Size ' + size +
        (product.soldOut ? ', sold out' : '') + '"' + (product.soldOut ? ' disabled' : '') + '>' + size + '</button>';
    }).join('');
    var addBtn = product.soldOut
      ? '<button class="btn btn--dark btn--block quick-view__add" type="button" data-qv-add disabled><span>SOLD OUT</span></button>'
      : '<button class="btn btn--dark btn--block quick-view__add" type="button" data-qv-add><span>ADD TO CART</span><svg class="icon icon--sm" aria-hidden="true"><use href="#i-bag"></use></svg></button>';
    var afterAdd = product.soldOut
      ? '<p class="quick-view__soldout-note">This piece has sold out and won’t be restocked in this colourway. Join the VELORA Circle list for first access to the next release.</p>'
      : '<p class="quick-view__note"><svg class="icon" aria-hidden="true"><use href="#i-truck"></use></svg><span>Free nationwide shipping over ₱2,500 · Dispatched in 1–2 business days from Quezon City.</span></p>';

    qvContent.innerHTML = '' +
      '<button class="icon-btn modal__close" type="button" data-quick-view-close aria-label="Close quick view">' +
        '<svg class="icon" aria-hidden="true"><use href="#i-close"></use></svg>' +
      '</button>' +
      '<div class="quick-view__media">' +
        badge +
        '<img class="quick-view__img" data-qv-image src="' + product.imageFront + '" alt="' + esc(product.altFront) + '" width="800" height="1000" onerror="' + FALLBACK_IMG + '">' +
        '<div class="quick-view__toggle" role="group" aria-label="Product image view">' +
          '<button class="qv-view-btn is-active" type="button" data-qv-view="front" aria-pressed="true">FRONT</button>' +
          '<button class="qv-view-btn" type="button" data-qv-view="back" aria-pressed="false">BACK</button>' +
        '</div>' +
      '</div>' +
      '<div class="quick-view__details">' +
        '<p class="eyebrow quick-view__eyebrow"><span>' + esc(product.categoryLabel) + '</span><span class="eyebrow__rule" aria-hidden="true"></span><span>' + esc(product.sku) + ' / DROP 04</span></p>' +
        '<h2 class="quick-view__title" id="qv-title">' + esc(product.title) + '</h2>' +
        '<p class="quick-view__price">' + peso(product.price) + '</p>' +
        '<p class="quick-view__desc">' + esc(product.description) + '</p>' +
        '<ul class="quick-view__specs">' + specs + '</ul>' +
        '<div class="quick-view__sizes">' +
          '<div class="quick-view__sizes-head">' +
            '<span class="quick-view__sizes-label">SELECT SIZE</span>' +
            '<span class="quick-view__selected" data-qv-selected>' + (product.soldOut ? 'Sold out' : 'Choose a size') + '</span>' +
            '<button class="quick-view__guide" type="button" data-qv-size-guide aria-expanded="false" aria-controls="qv-size-chart"><span>Size chart</span><svg class="icon" aria-hidden="true"><use href="#i-plus"></use></svg></button>' +
          '</div>' +
          '<div class="size-options" data-qv-size-options role="group" aria-label="Select a size">' + sizes + '</div>' +
          '<p class="quick-view__error" data-qv-error role="alert" hidden>Please select a size to continue.</p>' +
        '</div>' +
        chartMarkup(product) +
        addBtn +
        afterAdd +
      '</div>';
  }

  function openQuickView(id, trigger) {
    var product = PRODUCT_BY_ID[id];
    if (!product) return;
    qvState = { productId: id, view: 'front', size: null };
    renderQuickView(product);
    openOverlay('quickview', trigger);
  }

  function setQuickViewImage(view) {
    if (!qvState) return;
    var product = PRODUCT_BY_ID[qvState.productId];
    var img = qs('[data-qv-image]', qvContent);
    if (!product || !img) return;
    qvState.view = view === 'back' ? 'back' : 'front';
    img.src = qvState.view === 'back' ? product.imageBack : product.imageFront;
    img.alt = qvState.view === 'back' ? product.altBack : product.altFront;
    qsa('[data-qv-view]', qvContent).forEach(function (btn) {
      var on = btn.getAttribute('data-qv-view') === qvState.view;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
  }

  function selectQuickViewSize(btn) {
    if (!qvState || !btn || btn.disabled) return;
    qvState.size = btn.getAttribute('data-size');
    qsa('.size-option', qvContent).forEach(function (b) {
      var on = b === btn;
      b.classList.toggle('is-selected', on);
      b.setAttribute('aria-pressed', String(on));
    });
    var selected = qs('[data-qv-selected]', qvContent);
    if (selected) selected.textContent = 'SIZE ' + qvState.size + ' SELECTED';
    var error = qs('[data-qv-error]', qvContent);
    if (error) error.hidden = true;
    var options = qs('[data-qv-size-options]', qvContent);
    if (options) options.classList.remove('is-shaking');
  }

  function handleQuickViewAdd() {
    if (!qvState) return;
    var product = PRODUCT_BY_ID[qvState.productId];
    if (!product || product.soldOut) return;
    if (!qvState.size) {
      var error = qs('[data-qv-error]', qvContent);
      var options = qs('[data-qv-size-options]', qvContent);
      if (error) error.hidden = false;
      if (options) {
        options.classList.remove('is-shaking');
        void options.offsetWidth;
        options.classList.add('is-shaking');
        var first = qs('.size-option:not([disabled])', options);
        if (first) first.focus({ preventScroll: true });
      }
      return;
    }
    addToCart(product.id, qvState.size);
  }

  if (qvContent) {
    qvContent.addEventListener('click', function (event) {
      var viewBtn = event.target.closest('[data-qv-view]');
      if (viewBtn) { setQuickViewImage(viewBtn.getAttribute('data-qv-view')); return; }

      var sizeBtn = event.target.closest('.size-option');
      if (sizeBtn) { selectQuickViewSize(sizeBtn); return; }

      var guide = event.target.closest('[data-qv-size-guide]');
      if (guide) {
        var chart = qs('[data-qv-size-chart]', qvContent);
        if (!chart) return;
        var willOpen = chart.hidden;
        chart.hidden = !willOpen;
        guide.setAttribute('aria-expanded', String(willOpen));
        if (willOpen) {
          window.requestAnimationFrame(function () { chart.scrollIntoView({ block: 'nearest', behavior: prefersReduced() ? 'auto' : 'smooth' }); });
        }
        return;
      }

      if (event.target.closest('[data-qv-add]')) handleQuickViewAdd();
    });
  }

  /* ------------------------------------------------------------------------
     7. Live product search
     ------------------------------------------------------------------------ */
  var searchOverlay = overlayDefs.search.el;
  var searchInput = qs('[data-search-input]');
  var searchForm = qs('[data-search-form]');
  var searchResults = qs('[data-search-results]');
  var searchSuggest = qs('[data-search-suggest]');
  var searchEmpty = qs('[data-search-empty]');
  var searchTerm = qs('[data-search-term]');
  var searchMeta = qs('[data-search-meta]');
  var searchClear = qs('[data-search-clear]');
  var searchPanel = searchOverlay ? qs('.search-panel', searchOverlay) : null;

  function searchHaystack(product) {
    return [product.title, product.categoryLabel, product.sku, product.searchTerms].join(' ').toLowerCase();
  }

  function searchResultMarkup(product) {
    var price = product.soldOut ? 'SOLD OUT' : peso(product.price);
    return '' +
      '<button class="search-result" type="button" data-search-id="' + product.id + '" aria-label="Open ' + esc(product.title) + '">' +
        '<img class="search-result__thumb" src="' + product.imageFront + '" alt="" width="54" height="68" loading="lazy" onerror="' + FALLBACK_IMG + '">' +
        '<span class="search-result__info">' +
          '<span class="search-result__title">' + esc(product.title) + '</span>' +
          '<span class="search-result__meta">' + esc(product.categoryLabel) + ' · ' + esc(product.tag || product.sku) + '</span>' +
        '</span>' +
        '<span class="search-result__price' + (product.soldOut ? ' is-sold-out' : '') + '">' + price + '</span>' +
      '</button>';
  }

  function renderSearch(raw) {
    if (!searchResults) return;
    var query = String(raw == null ? '' : raw).trim();
    var hasQuery = query.length > 0;
    var list = [];
    if (!hasQuery) {
      list = TRENDING_IDS.map(function (id) { return PRODUCT_BY_ID[id]; }).filter(Boolean);
      if (searchSuggest) searchSuggest.hidden = false;
      if (searchMeta) searchMeta.textContent = 'TRENDING — ' + list.length + ' OF ' + PRODUCTS.length + ' PIECES';
    } else {
      var tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
      list = PRODUCTS.filter(function (product) {
        var hay = searchHaystack(product);
        return tokens.every(function (token) { return hay.indexOf(token) !== -1; });
      });
      if (searchSuggest) searchSuggest.hidden = true;
      if (searchMeta) searchMeta.textContent = list.length + ' ' + (list.length === 1 ? 'PIECE' : 'PIECES') + ' FOUND';
    }
    searchResults.innerHTML = list.map(searchResultMarkup).join('');
    searchResults.hidden = list.length === 0;
    if (searchEmpty) searchEmpty.hidden = !(hasQuery && list.length === 0);
    if (searchTerm) searchTerm.textContent = query;
    if (searchClear) searchClear.hidden = !hasQuery;
  }

  function openSearch(trigger) {
    if (searchInput) searchInput.value = '';
    renderSearch('');
    openOverlay('search', trigger, { focus: searchInput });
    if (searchPanel) searchPanel.scrollTop = 0;
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () { renderSearch(searchInput.value); });
    searchInput.addEventListener('search', function () { renderSearch(searchInput.value); });
    searchInput.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowDown' || !searchResults) return;
      var first = qs('[data-search-id]', searchResults);
      if (first) { event.preventDefault(); first.focus(); }
    });
  }
  if (searchForm) {
    searchForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var first = searchResults ? qs('[data-search-id]', searchResults) : null;
      if (first) openQuickView(first.getAttribute('data-search-id'), first);
    });
  }
  if (searchResults) {
    searchResults.addEventListener('click', function (event) {
      var result = event.target.closest('[data-search-id]');
      if (result) openQuickView(result.getAttribute('data-search-id'), result);
    });
    searchResults.addEventListener('keydown', function (event) {
      if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
      var items = qsa('[data-search-id]', searchResults);
      var at = items.indexOf(document.activeElement);
      if (at === -1) return;
      event.preventDefault();
      if (event.key === 'ArrowDown') {
        if (at < items.length - 1) items[at + 1].focus();
      } else if (at === 0) {
        if (searchInput) searchInput.focus();
      } else {
        items[at - 1].focus();
      }
    });
  }
  qsa('[data-search-chip]').forEach(function (chip) {
    chip.addEventListener('click', function () {
      if (!searchInput) return;
      searchInput.value = chip.getAttribute('data-search-chip') || '';
      renderSearch(searchInput.value);
      searchInput.focus();
      if (searchPanel) searchPanel.scrollTop = 0;
    });
  });
  if (searchClear) {
    searchClear.addEventListener('click', function () {
      if (!searchInput) return;
      searchInput.value = '';
      renderSearch('');
      searchInput.focus();
    });
  }
  var searchBrowse = qs('[data-search-browse]');
  if (searchBrowse) {
    searchBrowse.addEventListener('click', function () {
      closeOverlay('search', { restore: false });
      setFilter('all', { animate: true });
      window.setTimeout(function () { scrollToEl(document.getElementById('new-arrivals')); }, 80);
    });
  }

  /* ------------------------------------------------------------------------
     8. Cart drawer (localStorage persisted)
     ------------------------------------------------------------------------ */
  var cartEl = overlayDefs.cart.el;
  var cartItemsEl = qs('[data-cart-items]');
  var cartEmpty = qs('[data-cart-empty]');
  var cartFoot = qs('[data-cart-foot]');
  var cartSubtotalEl = qs('[data-cart-subtotal]');
  var cartCountEls = qsa('[data-cart-count]');
  var cartDrawerCount = qs('[data-cart-drawer-count]');
  var cartShipping = qs('[data-cart-shipping]');
  var shippingMsg = qs('[data-shipping-msg]');
  var shippingBar = qs('[data-shipping-bar]');
  var shippingFill = qs('[data-shipping-fill]');
  var checkoutBtn = qs('[data-checkout]');
  var checkoutNotice = qs('[data-checkout-notice]');
  var cartOpenBtn = qs('[data-cart-open]');
  var cartBodyEl = qs('[data-cart-body]');

  function loadCart() {
    try {
      var raw = window.localStorage.getItem(CART_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      var clean = [];
      parsed.forEach(function (entry) {
        if (!entry || typeof entry !== 'object') return;
        var product = PRODUCT_BY_ID[entry.id];
        if (!product || product.soldOut) return;
        var size = String(entry.size || '');
        if (product.sizes.indexOf(size) === -1) return;
        var qty = Math.floor(Number(entry.qty));
        if (!isFinite(qty) || qty < 1) return;
        qty = Math.min(99, qty);
        var existing = null;
        for (var i = 0; i < clean.length; i++) {
          if (clean[i].id === product.id && clean[i].size === size) { existing = clean[i]; break; }
        }
        if (existing) existing.qty = Math.min(99, existing.qty + qty);
        else clean.push({ id: product.id, size: size, qty: qty });
      });
      return clean;
    } catch (err) {
      return [];
    }
  }

  function saveCart() {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (err) { /* storage may be blocked */ }
  }

  var cart = loadCart();

  function cartCount() {
    return cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }
  function cartSubtotal() {
    return cart.reduce(function (sum, item) {
      var product = PRODUCT_BY_ID[item.id];
      return sum + (product ? product.price * item.qty : 0);
    }, 0);
  }

  function hideCheckoutNotice() {
    if (checkoutNotice) checkoutNotice.hidden = true;
  }

  function cartItemMarkup(item) {
    var product = PRODUCT_BY_ID[item.id];
    if (!product) return '';
    var key = item.id + '::' + item.size;
    var lineTotal = peso(product.price * item.qty);
    return '' +
      '<li class="cart-item" data-cart-key="' + key + '">' +
        '<div class="cart-item__media">' +
          '<img src="' + product.imageFront + '" alt="' + esc(product.altFront) + '" width="82" height="102" loading="lazy" onerror="' + FALLBACK_IMG + '">' +
        '</div>' +
        '<div class="cart-item__content">' +
          '<div class="cart-item__top">' +
            '<button class="cart-item__title" type="button" data-cart-item-view aria-label="View ' + esc(product.title) + '">' + esc(product.title) + '</button>' +
            '<span class="cart-item__price">' + lineTotal + '</span>' +
          '</div>' +
          '<div class="cart-item__variant">' +
            '<span>SIZE</span><span class="cart-item__size">' + esc(item.size) + '</span>' +
            '<span aria-hidden="true">·</span><span>' + esc(product.categoryLabel) + '</span>' +
          '</div>' +
          '<div class="cart-item__unit">' + peso(product.price) + ' EACH</div>' +
          '<div class="cart-item__controls">' +
            '<div class="qty" role="group" aria-label="Quantity for ' + esc(product.title) + ', size ' + esc(item.size) + '">' +
              '<button class="qty__btn" type="button" data-qty="-1" aria-label="Decrease quantity"' + (item.qty <= 1 ? ' disabled' : '') + '><svg class="icon icon--sm" aria-hidden="true"><use href="#i-minus"></use></svg></button>' +
              '<span class="qty__value" aria-live="polite">' + item.qty + '</span>' +
              '<button class="qty__btn" type="button" data-qty="1" aria-label="Increase quantity"' + (item.qty >= 99 ? ' disabled' : '') + '><svg class="icon icon--sm" aria-hidden="true"><use href="#i-plus"></use></svg></button>' +
            '</div>' +
            '<button class="cart-item__remove" type="button" data-cart-remove aria-label="Remove ' + esc(product.title) + ', size ' + esc(item.size) + '">REMOVE</button>' +
          '</div>' +
        '</div>' +
      '</li>';
  }

  function renderCart() {
    var count = cartCount();
    var subtotal = cartSubtotal();
    var remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    var progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

    cartCountEls.forEach(function (el) {
      el.textContent = String(count);
      el.setAttribute('aria-hidden', 'true');
    });
    if (cartDrawerCount) cartDrawerCount.textContent = '(' + count + ')';
    if (cartOpenBtn) cartOpenBtn.setAttribute('aria-label', 'Open shopping bag, ' + count + (count === 1 ? ' item' : ' items'));

    if (shippingMsg) {
      shippingMsg.textContent = remaining > 0
        ? 'ADD ' + peso(remaining) + ' MORE FOR FREE NATIONWIDE SHIPPING'
        : 'YOU’VE UNLOCKED FREE NATIONWIDE SHIPPING';
    }
    if (cartShipping) cartShipping.classList.toggle('is-unlocked', remaining === 0 && subtotal > 0);
    if (shippingFill) shippingFill.style.width = progress + '%';
    if (shippingBar) {
      shippingBar.setAttribute('aria-valuenow', String(Math.round(Math.min(subtotal, FREE_SHIPPING_THRESHOLD))));
      shippingBar.setAttribute('aria-valuetext', remaining > 0
        ? peso(subtotal) + ' of ' + peso(FREE_SHIPPING_THRESHOLD) + ' — add ' + peso(remaining) + ' more for free shipping'
        : peso(subtotal) + ' — free nationwide shipping unlocked');
    }
    if (cartSubtotalEl) cartSubtotalEl.textContent = peso(subtotal);

    if (cartItemsEl) {
      cartItemsEl.innerHTML = cart.map(cartItemMarkup).join('');
      cartItemsEl.hidden = cart.length === 0;
    }
    if (cartEmpty) cartEmpty.hidden = cart.length !== 0;
    if (cartFoot) cartFoot.hidden = cart.length === 0;
    if (cartItemsEl) cartItemsEl.setAttribute('aria-label', 'Items in your bag: ' + count);
  }

  function addToCart(id, size, trigger) {
    var product = PRODUCT_BY_ID[id];
    if (!product || product.soldOut || product.sizes.indexOf(size) === -1) return;
    var existing = null;
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id === id && cart[i].size === size) { existing = cart[i]; break; }
    }
    if (existing) existing.qty = Math.min(99, existing.qty + 1);
    else cart.push({ id: id, size: size, qty: 1 });
    saveCart();
    hideCheckoutNotice();
    renderCart();
    closeQuickAdd();
    if (cartBodyEl) cartBodyEl.scrollTop = 0;
    openOverlay('cart', trigger || document.activeElement);
  }

  function updateQty(key, delta) {
    for (var i = 0; i < cart.length; i++) {
      if (cart[i].id + '::' + cart[i].size === key) {
        cart[i].qty = Math.min(99, Math.max(1, cart[i].qty + delta));
        break;
      }
    }
    saveCart();
    hideCheckoutNotice();
    renderCart();
  }

  function removeCartItem(key) {
    cart = cart.filter(function (item) { return item.id + '::' + item.size !== key; });
    saveCart();
    hideCheckoutNotice();
    renderCart();
  }

  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', function (event) {
      var row = event.target.closest('.cart-item');
      if (!row) return;
      var key = row.getAttribute('data-cart-key') || '';
      var viewBtn = event.target.closest('[data-cart-item-view]');
      if (viewBtn) {
        openQuickView(key.split('::')[0], viewBtn);
        return;
      }
      var qtyBtn = event.target.closest('[data-qty]');
      if (qtyBtn) {
        if (qtyBtn.disabled) return;
        var delta = parseInt(qtyBtn.getAttribute('data-qty'), 10) || 0;
        updateQty(key, delta);
        var newRow = qs('.cart-item[data-cart-key="' + key + '"]', cartItemsEl);
        var focusBtn = newRow ? qs('[data-qty="' + delta + '"]:not([disabled])', newRow) : null;
        if (!focusBtn && newRow) focusBtn = qs('[data-qty]:not([disabled])', newRow);
        if (focusBtn) focusBtn.focus({ preventScroll: true });
        return;
      }
      var removeBtn = event.target.closest('[data-cart-remove]');
      if (removeBtn) {
        removeCartItem(key);
        var nextTarget = cartItemsEl.querySelector('.cart-item__title') || cartItemsEl.querySelector('[data-qty]:not([disabled])');
        if (nextTarget) nextTarget.focus({ preventScroll: true });
        else if (overlayDefs.cart.dialog()) overlayDefs.cart.dialog().focus({ preventScroll: true });
      }
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', function () {
      if (!cart.length || !checkoutNotice) return;
      checkoutNotice.hidden = false;
      checkoutNotice.scrollIntoView({ block: 'nearest', behavior: prefersReduced() ? 'auto' : 'smooth' });
      checkoutNotice.focus({ preventScroll: true });
    });
  }

  var cartShopBtn = qs('[data-cart-shop]');
  if (cartShopBtn) {
    cartShopBtn.addEventListener('click', function () {
      closeOverlay('cart', { restore: false });
      setFilter('all', { animate: true });
      window.setTimeout(function () { scrollToEl(document.getElementById('new-arrivals')); }, 90);
    });
  }

  window.addEventListener('storage', function (event) {
    if (event.key === CART_KEY) {
      cart = loadCart();
      renderCart();
    }
  });

  renderCart();

  /* ------------------------------------------------------------------------
     9. Info modal (customer care / legal content)
     ------------------------------------------------------------------------ */
  var infoContent = qs('[data-info-content]');
  var infoModalEl = overlayDefs.info.dialog();

  function renderInfo(key) {
    if (!infoContent) return;
    var entry = INFO_CONTENT[key] || INFO_CONTENT.faqs;
    infoContent.innerHTML =
      '<p class=\"eyebrow\"><span>' + entry.eyebrow + '</span><span class=\"eyebrow__rule\" aria-hidden=\"true\"></span><span>VELORA®</span></p>' +
      '<h2 id=\"info-title\" tabindex=\"-1\">' + entry.title + '</h2>' +
      entry.html;
  }

  function openInfo(key, trigger) {
    renderInfo(key);
    openOverlay('info', trigger);
    if (infoModalEl) infoModalEl.scrollTop = 0;
  }

  /* ------------------------------------------------------------------------
     10. Newsletter + account forms
     ------------------------------------------------------------------------ */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFormMessage(el, message, state) {
    if (!el) return;
    el.textContent = message;
    el.classList.toggle('is-error', state === 'error');
    el.classList.toggle('is-success', state === 'success');
  }

  var newsletterForm = qs('[data-newsletter]');
  var newsletterMsg = qs('[data-newsletter-msg]');
  var newsletterInput = newsletterForm ? qs('input[type=\"email\"]', newsletterForm) : null;
  var NEWSLETTER_DEFAULT = 'Drop alerts and restock notes only. Unsubscribe anytime.';
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!newsletterInput) return;
      var email = newsletterInput.value.trim();
      if (!EMAIL_RE.test(email)) {
        newsletterInput.setAttribute('aria-invalid', 'true');
        setFormMessage(newsletterMsg, 'Please enter a valid email address — e.g. you@email.com.', 'error');
        newsletterInput.focus();
        return;
      }
      newsletterInput.removeAttribute('aria-invalid');
      setFormMessage(newsletterMsg, 'You’re on the list — ₱100 off your first order over ₱1,500. Welcome to VELORA Circle.', 'success');
      newsletterForm.reset();
      showToast('Joined the VELORA Circle list — welcome in.');
    });
    if (newsletterInput) {
      newsletterInput.addEventListener('input', function () {
        if (newsletterInput.getAttribute('aria-invalid') === 'true' && EMAIL_RE.test(newsletterInput.value.trim())) {
          newsletterInput.removeAttribute('aria-invalid');
          setFormMessage(newsletterMsg, NEWSLETTER_DEFAULT, 'idle');
        }
      });
    }
  }

  var accountForm = qs('[data-account-form]');
  var accountEmail = qs('[data-account-email]');
  var accountMsg = qs('[data-account-msg]');
  var ACCOUNT_DEFAULT = 'We’ll send a secure sign-in link. No password to remember.';
  if (accountForm && accountEmail) {
    accountForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var email = accountEmail.value.trim();
      if (!EMAIL_RE.test(email)) {
        accountEmail.setAttribute('aria-invalid', 'true');
        setFormMessage(accountMsg, 'Enter a valid email address to receive your sign-in link.', 'error');
        accountEmail.focus();
        return;
      }
      accountEmail.removeAttribute('aria-invalid');
      setFormMessage(accountMsg, 'Concept demo — a sign-in link would be sent to ' + email + '. No account was created.', 'success');
      showToast('Demo — sign-in link not actually sent.');
    });
    accountEmail.addEventListener('input', function () {
      if (accountEmail.getAttribute('aria-invalid') === 'true') {
        accountEmail.removeAttribute('aria-invalid');
        setFormMessage(accountMsg, ACCOUNT_DEFAULT, 'idle');
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Lookbook gallery modal
     ------------------------------------------------------------------------ */
  var lookbookIndex = 0;
  var lbImg = qs('[data-lookbook-img]');
  var lbTitle = qs('[data-lookbook-title]');
  var lbDesc = qs('[data-lookbook-desc]');
  var lbCount = qs('[data-lookbook-count]');

  function renderLookbook() {
    var entry = LOOKBOOK[lookbookIndex];
    if (!entry) return;
    if (lbImg) {
      lbImg.src = entry.src;
      lbImg.alt = entry.alt;
    }
    if (lbTitle) lbTitle.textContent = entry.title;
    if (lbDesc) lbDesc.textContent = entry.desc;
    if (lbCount) lbCount.textContent = pad2(lookbookIndex + 1) + ' / ' + pad2(LOOKBOOK.length);
  }

  function openLookbook(index, trigger) {
    var n = Number(index);
    lookbookIndex = (isFinite(n) && LOOKBOOK[n]) ? n : 0;
    renderLookbook();
    openOverlay('lookbook', trigger);
  }

  function stepLookbook(delta) {
    lookbookIndex = ((lookbookIndex + delta) % LOOKBOOK.length + LOOKBOOK.length) % LOOKBOOK.length;
    renderLookbook();
  }

  /* ------------------------------------------------------------------------
     12. Floating utility pills — Rewards + Chat
     ------------------------------------------------------------------------ */
  var utilityToggles = qsa('[data-utility-toggle]');
  var rewardsPanel = qs('[data-rewards-panel]');
  var chatPanel = qs('[data-chat-panel]');
  var utilityEls = { rewards: rewardsPanel, chat: chatPanel };

  function setUtility(name, open) {
    var panel = utilityEls[name];
    if (!panel) return;
    panel.hidden = !open;
    qsa('[data-utility-toggle=\"' + name + '\"]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', String(open));
    });
    if (open) openUtilityName = name;
    else if (openUtilityName === name) openUtilityName = null;
  }

  function closeUtility(restoreFocus) {
    if (!openUtilityName) return;
    var name = openUtilityName;
    setUtility(name, false);
    if (restoreFocus) {
      var btn = qs('[data-utility-toggle=\"' + name + '\"]');
      if (btn) btn.focus({ preventScroll: true });
    }
  }

  function toggleUtility(name, btn) {
    if (openUtilityName === name) {
      setUtility(name, false);
      return;
    }
    if (openUtilityName) setUtility(openUtilityName, false);
    setUtility(name, true);
    if (name === 'chat') {
      var log = qs('[data-chat-log]');
      if (log) log.scrollTop = log.scrollHeight;
    }
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  var rewardsJoin = qs('[data-rewards-join]');
  if (rewardsJoin) {
    rewardsJoin.addEventListener('click', function () {
      closeUtility(false);
      window.setTimeout(function () {
        scrollToEl(newsletterForm, 'center');
        if (newsletterInput) {
          try { newsletterInput.focus({ preventScroll: true }); } catch (err) { newsletterInput.focus(); }
        }
        showToast('Join the list for ₱100 off your first order over ₱1,500.');
      }, 420);
    });
  }

  /* Chat */
  var chatLog = qs('[data-chat-log]');
  var chatForm = qs('[data-chat-form]');
  var chatInput = qs('[data-chat-input]');

  function appendChat(role, text) {
    if (!chatLog) return;
    var bubble = document.createElement('div');
    bubble.className = 'chat-msg chat-msg--' + role;
    var p = document.createElement('p');
    p.textContent = text;
    bubble.appendChild(p);
    chatLog.appendChild(bubble);
    chatLog.scrollTop = chatLog.scrollHeight;
  }

  function chatBotReply(message) {
    var text = message.toLowerCase();
    if (/track|order status|where.*order|parcel|delivery status|my order/.test(text)) {
      return 'To track an order, reply with your order number (e.g. VL-10482) and the email used at checkout. Live courier tracking connects at launch — in this preview we can only confirm that orders dispatch from our QC studio in 1–2 business days.';
    }
    if (/ship|deliver|courier|lbc|j&t|flash|arrive|nationwide/.test(text)) {
      return 'We ship nationwide from Quezon City, usually within 1–2 business days. Metro Manila takes 1–3 days, the rest of Luzon 2–4 days, and Visayas/Mindanao 3–7 days. Shipping is FREE on orders over ₱2,500.00 — your bag shows how close you are.';
    }
    if (/size|sizing|fit|chart|small|medium|large|xl|oversized|true to|measure/.test(text)) {
      return 'Our tees and hoodies fit boxy and true to size. Tee width runs 20–23 in (S–XL) and length 27–30 in; hoodies run 22–25 in wide. Size down for a cleaner fit, size up for an oversized drape. Tap “Size chart” inside any product’s quick view for exact flat measurements.';
    }
    if (/return|exchange|refund|swap|wrong size/.test(text)) {
      return 'You have 7 days from delivery to request a return or exchange — unworn, unwashed and with tags attached. Email your order number to hello@velora.ph and we’ll arrange a courier pickup. Size exchanges ship free once the piece passes inspection.';
    }
    if (/pay|gcash|maya|qr|cod|cash|card|visa|master|checkout/.test(text)) {
      return 'We accept GCash, Maya, QR Ph, Visa / Mastercard and Cash on Delivery (orders up to ₱5,000.00). Online payments are encrypted and processed by a PCI-DSS compliant gateway. Checkout in this preview is a demo — no payment is taken.';
    }
    if (/price|how much|cost|₱|piso|hoodie|tee|shell|cap|jacket|restock|sold out|available/.test(text)) {
      return 'Drop 04 has 8 pieces from ₱1,150.00 (Utility Camp Cap) to ₱3,990.00 (Terra Shell Jacket). Most tees are ₱1,250–₱1,450. The Studio Zip Hoodie is sold out, but everything else is live — tap the search icon to browse, or join the list for restock alerts.';
    }
    if (/hi|hello|hey|kumusta|good (morning|afternoon|evening)/.test(text)) {
      return 'Hi! Thanks for dropping by VELORA®. Ask us about sizing, shipping, payments, returns or a specific piece in Drop 04.';
    }
    return 'Thanks for the message! A studio team member usually replies within a few minutes (Mon–Sat, 10am–7pm PHT). For order concerns you can also email hello@velora.ph — this is a concept demo, so replies here are preview answers only.';
  }

  function sendChat(raw) {
    var message = String(raw == null ? '' : raw).trim();
    if (!message) return;
    appendChat('user', message);
    window.setTimeout(function () {
      if (!chatLog) return;
      appendChat('bot', chatBotReply(message));
    }, 560);
  }

  if (chatForm && chatInput) {
    chatForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = chatInput.value.trim();
      if (!value) { chatInput.focus(); return; }
      sendChat(value);
      chatInput.value = '';
      chatInput.focus();
    });
  }

  /* ------------------------------------------------------------------------
     13. Global event delegation + keyboard support
     ------------------------------------------------------------------------ */
  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var el;
    if ((el = target.closest('[data-menu-open]'))) { openOverlay('menu', el); return; }
    if (target.closest('[data-menu-close]')) { closeOverlay('menu'); return; }
    if ((el = target.closest('[data-menu-link]'))) {
      closeOverlay('menu', { restore: false });
      return; // allow default anchor navigation after the overlay releases the scroll lock
    }
    if ((el = target.closest('[data-search-open]'))) { openSearch(el); return; }
    if (target.closest('[data-search-close]')) { closeOverlay('search'); return; }
    if ((el = target.closest('[data-cart-open]'))) { openOverlay('cart', el); return; }
    if (target.closest('[data-cart-close]')) { closeOverlay('cart'); return; }
    if ((el = target.closest('[data-account-open]'))) { openOverlay('account', el); return; }
    if (target.closest('[data-account-close]')) { closeOverlay('account'); return; }
    if (target.closest('[data-quick-view-close]')) { closeOverlay('quickview'); return; }
    if (target.closest('[data-info-close]')) { closeOverlay('info'); return; }
    if ((el = target.closest('[data-info]'))) {
      var key = el.getAttribute('data-info') || 'faqs';
      if (activeOverlay && activeOverlay.name === 'info') {
        renderInfo(key);
        if (infoModalEl) infoModalEl.scrollTop = 0;
        var heading = qs('#info-title', infoContent);
        if (heading) heading.focus && heading.focus();
      } else {
        openInfo(key, el);
      }
      return;
    }
    if ((el = target.closest('[data-lookbook-open]'))) { openLookbook(el.getAttribute('data-lookbook-open'), el); return; }
    if (target.closest('[data-lookbook-close]')) { closeOverlay('lookbook'); return; }
    if (target.closest('[data-lookbook-prev]')) { stepLookbook(-1); return; }
    if (target.closest('[data-lookbook-next]')) { stepLookbook(1); return; }

    if ((el = target.closest('[data-utility-toggle]'))) { toggleUtility(el.getAttribute('data-utility-toggle'), el); return; }
    if (target.closest('[data-utility-close]')) { closeUtility(true); return; }
    if ((el = target.closest('[data-chat-reply]'))) {
      sendChat(el.getAttribute('data-chat-reply') || '');
      if (chatInput) chatInput.focus();
      return;
    }

    if (openUtilityName && !target.closest('.utility')) closeUtility(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' || event.key === 'Esc') {
      if (activeOverlay) {
        event.preventDefault();
        closeOverlay(activeOverlay.name);
      } else if (openUtilityName) {
        event.preventDefault();
        closeUtility(true);
      } else {
        var openTray = qs('.quick-add__toggle[aria-expanded=\"true\"]');
        if (openTray) {
          closeQuickAdd();
          openTray.focus({ preventScroll: true });
        }
      }
      return;
    }

    if (activeOverlay && activeOverlay.name === 'lookbook' && !event.altKey && !event.ctrlKey && !event.metaKey) {
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepLookbook(-1); return; }
      if (event.key === 'ArrowRight') { event.preventDefault(); stepLookbook(1); return; }
    }

    if (event.key === 'Tab' && activeOverlay) { trapFocus(event); return; }

    // Quick search shortcuts: “/” or Ctrl/Cmd+K
    var typing = false;
    var a = document.activeElement;
    if (a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.tagName === 'SELECT' || a.isContentEditable)) typing = true;
    if (!typing && !activeOverlay && !event.altKey) {
      var slash = event.key === '/' && !event.ctrlKey && !event.metaKey;
      var cmdK = (event.key === 'k' || event.key === 'K') && (event.ctrlKey || event.metaKey);
      if (slash || cmdK) {
        event.preventDefault();
        if (openUtilityName) closeUtility(false);
        openSearch(qs('.site-header [data-search-open]'));
      }
    }
  });

  /* ------------------------------------------------------------------------
     14. Utility collision guard — tuck pills near prices / guarded buttons
     ------------------------------------------------------------------------ */
  var collisionQueued = false;

  function intersects(a, b) {
    return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
  }

  function runCollisionGuard() {
    collisionQueued = false;
    var dock = qs('[data-utility-dock]');
    if (!dock || body.classList.contains('has-overlay')) return;
    var guards = qsa('.product-card:not([hidden]) .product-card__info, [data-collision-guard]').filter(function (node) {
      if (node.closest('[hidden]')) return false;
      var r = node.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    });

    // Measure each pill at its resting dock position (not its tucked transform),
    // otherwise a tucked pill would "miss" the guard on the next scroll and un-tuck.
    var dockRect = dock.getBoundingClientRect();
    var dockPadBottom = parseFloat(window.getComputedStyle(dock).paddingBottom) || 0;
    var restingBottom = dockRect.bottom - dockPadBottom;

    qsa('.utility', dock).forEach(function (utility) {
      var name = utility.getAttribute('data-utility');
      var pill = qs('.utility__pill', utility);
      if (!pill) return;
      if (openUtilityName === name) {
        utility.classList.remove('is-tucked');
        return;
      }
      var p = pill.getBoundingClientRect();
      var pillHeight = pill.offsetHeight || (p.bottom - p.top);
      var pad = 6;
      var zone = {
        left: p.left - pad,
        right: p.right + pad,
        top: restingBottom - pillHeight - pad,
        bottom: restingBottom + pad
      };
      var hit = false;
      for (var i = 0; i < guards.length; i++) {
        if (intersects(zone, guards[i].getBoundingClientRect())) { hit = true; break; }
      }
      utility.classList.toggle('is-tucked', hit);
    });
  }

  function scheduleCollisionGuard() {
    if (collisionQueued) return;
    collisionQueued = true;
    window.requestAnimationFrame(runCollisionGuard);
  }

  if (typeof ResizeObserver !== 'undefined') {
    var dockEl = qs('[data-utility-dock]');
    if (dockEl) {
      var ro = new ResizeObserver(scheduleCollisionGuard);
      ro.observe(dockEl);
    }
  }
  window.addEventListener('scroll', scheduleCollisionGuard, { passive: true });
  window.addEventListener('resize', scheduleCollisionGuard);
  window.setTimeout(runCollisionGuard, 120);

  /* ------------------------------------------------------------------------
     15. Footer year + boot
     ------------------------------------------------------------------------ */
  qsa('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  // Re-evaluate the utility pills after the initial layout and fonts settle.
  window.addEventListener('load', scheduleCollisionGuard);
  if (document.fonts && document.fonts.ready && document.fonts.ready.then) {
    document.fonts.ready.then(scheduleCollisionGuard);
  }
})();
