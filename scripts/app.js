(function () {
  'use strict';

  const CONFIG = window.ASHI_CONFIG;
  if (!CONFIG) {
    console.error('ASHI_CONFIG یافت نشد.');
    return;
  }

  const STORAGE_KEY = 'ashi_cabinet_demo_orders_v1';

  const CATEGORY_LABELS = {
    kitchen: 'کابینت آشپزخانه',
    wardrobe: 'کمد دیواری',
    tvwall: 'تی‌وی وال'
  };

  const BODY_LABELS = {
    frame: 'چهارچوب',
    fullbody: 'بدنه‌دار'
  };

  const DOOR_LABELS = {
    sliding: 'درب ریلی',
    hinged: 'درب بازشو (لولایی)'
  };

  const state = {
    heroSlideIndex: 0,
    activeShowcaseId: CONFIG.showcaseCategories[0].id,
    galleryFilter: 'all',
    lightboxItems: [],
    lightboxIndex: 0,
    previewColorId: 'sevenoak-barraq',
    step: 1,
    selectedModel: null,
    category: 'kitchen',
    material: 'highgloss',
    wardrobeBody: 'frame',
    wardrobeDoor: 'sliding',
    colorId: 'sefid-barraq',
    customColorText: '',
    hinge: 'آرام‌بند',
    handle: 'مخفی (بدون دستگیره)',
    backsplash: 'ماربل شیت',
    countertop: '۵ سانت',
    sinkUnit: 'PVC ضدآب',
    upperCabinet: 'پلکانی (مدرن)',
    island: 'ندارد',
    hood: 'مخفی',
    stove: 'صفحه‌ای',
    sink: 'توکار',
    samovar: 'معمولی',
    fridge: 'ساید',
    appliances: ['ماشین لباسشویی'],
    dimension: 10
  };

  // تبدیل اعداد فارسی/عربی به انگلیسی برای محاسبه و اعتبارسنجی
  function toEnDigits(str) {
    return String(str)
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  }

  function toFaDigits(value) {
    return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  }

  function formatToman(amount) {
    if (amount === null || amount === undefined || Number.isNaN(amount)) {
      return '';
    }
    const rounded = Math.round(amount);
    return toFaDigits(rounded.toLocaleString('en-US')) + ' تومان';
  }

  function formatMillionHint(amount) {
    if (!amount) return 'استعلام پس از بازدید';
    return toFaDigits(Math.round(amount / 1000000)) + ' میلیون تومان';
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3000);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(
        () => showToast(successMsg),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('کپی خودکار پشتیبانی نشد؛ لطفاً متن را دستی انتخاب کنید.');
    }
    document.body.removeChild(ta);
  }

  // ۰. اسلایدر عمودی صفحه Hero به سبک Dark Interior
  let heroTimer = null;

  function renderHeroSlide(index) {
    const slides = CONFIG.heroSlides || [];
    if (!slides.length) return;

    state.heroSlideIndex = ((index % slides.length) + slides.length) % slides.length;
    const slide = slides[state.heroSlideIndex];

    const titleEl = document.getElementById('hero-slide-title');
    const descEl = document.getElementById('hero-slide-desc');
    const counterEl = document.getElementById('hero-counter');
    const stripEl = document.getElementById('hero-visual-strip');
    const dotsEl = document.getElementById('hero-dots');

    if (titleEl) {
      titleEl.innerHTML = `${escapeHtml(slide.titleTop)}<span class="hero-title-light">${escapeHtml(slide.titleLight)}</span>`;
    }
    if (descEl) descEl.textContent = slide.desc;
    if (counterEl) counterEl.textContent = `${slide.index} / ${toFaDigits(String(slides.length).padStart(2, '0'))}`;

    if (stripEl) {
      stripEl.innerHTML = slide.frames
        .map(
          (frame, idx) => `
          <div class="hero-frame ${idx === 2 ? 'peeking' : ''}" data-hero-portfolio="${escapeHtml(frame.portfolioId)}" role="button" tabindex="0" aria-label="مشاهده ${escapeHtml(frame.label)}">
            <img src="${frame.image}" alt="${escapeHtml(frame.label)}">
            <div class="hero-frame-scrim"></div>
            <span class="hero-frame-label">${escapeHtml(frame.label)}</span>
          </div>
        `
        )
        .join('');

      stripEl.querySelectorAll('.hero-frame').forEach((frameEl) => {
        const openFrame = () => {
          const pid = frameEl.dataset.heroPortfolio;
          setGalleryFilter('all');
          const pIdx = CONFIG.portfolio.findIndex((p) => p.id === pid);
          openLightbox(pIdx >= 0 ? pIdx : 0);
        };
        frameEl.addEventListener('click', openFrame);
        frameEl.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFrame();
          }
        });
      });
    }

    if (dotsEl) {
      dotsEl.innerHTML = slides
        .map(
          (s, idx) => `
          <button type="button" class="hero-dot ${idx === state.heroSlideIndex ? 'active' : ''}" data-hero-dot="${idx}" aria-label="اسلاید ${s.index}"></button>
        `
        )
        .join('');

      dotsEl.querySelectorAll('.hero-dot').forEach((dot) => {
        dot.addEventListener('click', () => {
          renderHeroSlide(Number(dot.dataset.heroDot));
          restartHeroAuto();
        });
      });
    }
  }

  function restartHeroAuto() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      renderHeroSlide(state.heroSlideIndex + 1);
    }, 6500);
  }

  function initHeroShowcase() {
    if (!CONFIG.heroSlides || !CONFIG.heroSlides.length) return;
    renderHeroSlide(0);
    restartHeroAuto();

    const nextBtn = document.getElementById('hero-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        renderHeroSlide(state.heroSlideIndex + 1);
        restartHeroAuto();
      });
    }

    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.addEventListener('mouseenter', () => clearInterval(heroTimer));
      heroSection.addEventListener('mouseleave', restartHeroAuto);
    }
  }

  // ۱. منوی موبایل
  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggleBtn || !drawer) return;

    toggleBtn.addEventListener('click', () => {
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.hidden = true;
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ۲. کشوی عمودی مدرن (Vertical Accordion Showcase)
  function renderShowcase() {
    const container = document.getElementById('accordion-showcase');
    if (!container) return;

    container.innerHTML = CONFIG.showcaseCategories
      .map((item) => {
        const isActive = item.id === state.activeShowcaseId;
        return `
          <article class="accordion-panel ${isActive ? 'active' : ''}" data-showcase-id="${item.id}" role="listitem" tabindex="0">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" class="accordion-bg" loading="lazy">
            <div class="accordion-scrim"></div>
            <div class="accordion-collapsed-label">
              <span class="collapsed-num">${item.number}</span>
              <span class="collapsed-title">${escapeHtml(item.title)}</span>
            </div>
            <div class="accordion-expanded-body">
              <div class="expanded-meta">
                <span class="expanded-num">${item.number}</span>
                <span class="expanded-sub">${escapeHtml(item.subtitle)}</span>
              </div>
              <h3 class="expanded-title">${escapeHtml(item.title)}</h3>
              <p class="expanded-desc">${escapeHtml(item.description)}</p>
              <div class="expanded-actions">
                <button type="button" class="btn btn-primary btn-sm" data-showcase-order="${item.id}">
                  ${escapeHtml(item.ctaText)}
                </button>
                <button type="button" class="btn btn-outline-light btn-sm" data-showcase-gallery="${item.id}">
                  دیدن عکس‌های این بخش
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const panels = container.querySelectorAll('.accordion-panel');
    panels.forEach((panel) => {
      const id = panel.dataset.showcaseId;

      panel.addEventListener('mouseenter', () => {
        if (window.innerWidth >= 960) {
          setActiveShowcase(id);
        }
      });

      panel.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        setActiveShowcase(id);
      });

      panel.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (!e.target.closest('button')) {
            e.preventDefault();
            setActiveShowcase(id);
          }
        }
      });
    });

    container.querySelectorAll('[data-showcase-order]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = CONFIG.showcaseCategories.find((c) => c.id === btn.dataset.showcaseOrder);
        if (!item) return;
        if (item.presetCategory) {
          setCategory(item.presetCategory);
          goToStep(1);
          document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
        } else {
          document.getElementById(item.targetSection).scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    container.querySelectorAll('[data-showcase-gallery]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const catId = btn.dataset.showcaseGallery;
        setGalleryFilter(catId);
        document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  function setActiveShowcase(id) {
    state.activeShowcaseId = id;
    document.querySelectorAll('.accordion-panel').forEach((p) => {
      p.classList.toggle('active', p.dataset.showcaseId === id);
    });
  }

  // ۳. گالری نمونه‌کارها و لایت‌باکس نمایشگاه تمام‌صفحه
  function getFilteredPortfolio() {
    if (state.galleryFilter === 'all') {
      return CONFIG.portfolio;
    }
    return CONFIG.portfolio.filter((item) => item.category === state.galleryFilter);
  }

  function setGalleryFilter(filter) {
    state.galleryFilter = filter;
    document.querySelectorAll('#gallery-filters .filter-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    renderPortfolio();
  }

  function renderPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

    const items = getFilteredPortfolio();
    grid.innerHTML = items
      .map(
        (item, index) => `
        <article class="portfolio-card">
          <div class="portfolio-thumb" data-open-lightbox="${index}" role="button" tabindex="0" aria-label="بزرگنمایی ${escapeHtml(item.title)}">
            <img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy">
            <span class="portfolio-cat-pill">${escapeHtml(item.categoryLabel)}</span>
          </div>
          <div class="portfolio-body">
            <h3 class="portfolio-title">${escapeHtml(item.title)}</h3>
            <p class="portfolio-specs">${escapeHtml(item.specs)}</p>
            <div class="portfolio-tags">
              <span class="tag-chip">${escapeHtml(item.materialLabel)}</span>
              <span class="tag-chip">${escapeHtml(item.colorLabel)}</span>
            </div>
            <div class="portfolio-actions">
              <button type="button" class="btn btn-primary btn-sm" data-select-model="${item.id}">
                سفارش شبیه این مدل
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-open-lightbox="${index}">
                بزرگنمایی
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join('');

    grid.querySelectorAll('[data-open-lightbox]').forEach((el) => {
      const openHandler = () => openLightbox(Number(el.dataset.openLightbox));
      el.addEventListener('click', openHandler);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });

    grid.querySelectorAll('[data-select-model]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const model = CONFIG.portfolio.find((p) => p.id === btn.dataset.selectModel);
        if (model) applyPortfolioModelToOrder(model);
      });
    });
  }

  function initGalleryEvents() {
    document.querySelectorAll('#gallery-filters .filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => setGalleryFilter(btn.dataset.filter));
    });

    const openShowroom = () => openLightbox(0);
    const openBtn = document.getElementById('open-showroom-btn');
    const heroBtn = document.getElementById('hero-showroom-btn');
    if (openBtn) openBtn.addEventListener('click', openShowroom);
    if (heroBtn) heroBtn.addEventListener('click', openShowroom);
  }

  function openLightbox(index) {
    const items = getFilteredPortfolio();
    state.lightboxItems = items.length ? items : CONFIG.portfolio;
    state.lightboxIndex = Math.max(0, Math.min(index, state.lightboxItems.length - 1));
    updateLightboxView();
    document.getElementById('lightbox-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox-modal').hidden = true;
    document.body.style.overflow = '';
  }

  function updateLightboxView() {
    const items = state.lightboxItems;
    const item = items[state.lightboxIndex];
    if (!item) return;

    const img = document.getElementById('lightbox-img');
    img.src = item.image;
    img.alt = item.title;
    document.getElementById('lightbox-category').textContent = item.categoryLabel;
    document.getElementById('lightbox-counter').textContent = `${toFaDigits(state.lightboxIndex + 1)} / ${toFaDigits(items.length)}`;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-specs').textContent = item.specs;
    document.getElementById('lightbox-material').textContent = `متریال: ${item.materialLabel}`;
    document.getElementById('lightbox-color').textContent = `رنگ: ${item.colorLabel}`;
  }

  function initLightboxEvents() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;

    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.getElementById('lightbox-close-secondary').addEventListener('click', closeLightbox);

    document.getElementById('lightbox-prev').addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
      updateLightboxView();
    });

    document.getElementById('lightbox-next').addEventListener('click', () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
      updateLightboxView();
    });

    document.getElementById('lightbox-order-btn').addEventListener('click', () => {
      const item = state.lightboxItems[state.lightboxIndex];
      closeLightbox();
      if (item) applyPortfolioModelToOrder(item);
    });

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLightbox();
    });

    // سوایپ لمسی برای موبایل در حالت نمایشگاه
    let touchStartX = 0;
    const stage = modal.querySelector('.lightbox-stage');
    if (stage) {
      stage.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        const diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          if (diff > 0) {
            state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
          } else {
            state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
          }
          updateLightboxView();
        }
      }, { passive: true });
    }
  }

  function applyPortfolioModelToOrder(model) {
    state.selectedModel = { id: model.id, title: model.title };

    if (CATEGORY_LABELS[model.category]) {
      setCategory(model.category);
    }

    if (CONFIG.materials.some((m) => m.id === model.materialId)) {
      state.material = model.materialId;
    }

    if (model.wardrobeBody) state.wardrobeBody = model.wardrobeBody;
    if (model.wardrobeDoor) state.wardrobeDoor = model.wardrobeDoor;
    if (CONFIG.colors.some((c) => c.id === model.colorId)) {
      state.colorId = model.colorId;
    }

    syncFormControlsWithState();
    renderMaterialChoices();
    updateSummary();
    goToStep(1);

    document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
    showToast(`الگوی «${model.title}» به سفارش شما اضافه شد.`);
  }

  // ۴. بخش نمونه رنگ‌ها
  function renderColorsExplorer() {
    const grid = document.getElementById('colors-explorer-grid');
    if (!grid) return;

    grid.innerHTML = CONFIG.colors
      .map(
        (c) => `
        <button type="button" class="swatch-card ${c.isCustom ? 'is-custom' : ''} ${c.id === state.previewColorId ? 'active' : ''}" data-preview-color="${c.id}">
          <span class="swatch-circle ${c.glossy ? 'glossy' : ''}" style="background: ${c.swatchStyle};"></span>
          <span class="swatch-info">
            <strong>${escapeHtml(c.name)}</strong>
            <span>${escapeHtml(c.finish)}</span>
          </span>
        </button>
      `
      )
      .join('');

    grid.querySelectorAll('[data-preview-color]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.previewColorId = btn.dataset.previewColor;
        updateColorPreviewPanel();
        grid.querySelectorAll('.swatch-card').forEach((card) => {
          card.classList.toggle('active', card.dataset.previewColor === state.previewColorId);
        });
      });
    });

    document.getElementById('use-preview-color-btn').addEventListener('click', () => {
      state.colorId = state.previewColorId;
      syncFormControlsWithState();
      updateSummary();
      goToStep(2);
      document.getElementById('configurator').scrollIntoView({ behavior: 'smooth' });
      const chosen = CONFIG.colors.find((c) => c.id === state.colorId);
      if (chosen) showToast(`رنگ «${chosen.name}» برای سفارش انتخاب شد.`);
    });

    updateColorPreviewPanel();
  }

  function updateColorPreviewPanel() {
    const color = CONFIG.colors.find((c) => c.id === state.previewColorId) || CONFIG.colors[0];
    document.getElementById('color-preview-slab').style.background = color.swatchStyle;
    document.getElementById('preview-color-group').textContent = color.group;
    document.getElementById('preview-color-name').textContent = color.name;
    document.getElementById('preview-color-finish').textContent = `نوع پرداخت: ${color.finish} • قابل سفارش برای کابینت، کمد دیواری و تی‌وی وال`;
  }

  // ۵. بخش یراق‌آلات
  function renderHardwareHighlights() {
    const grid = document.getElementById('hardware-grid');
    if (!grid) return;

    grid.innerHTML = CONFIG.hardwareHighlights
      .map(
        (h) => `
        <article class="hardware-card">
          <span class="hardware-badge">${escapeHtml(h.badge)}</span>
          <h3>${escapeHtml(h.title)}</h3>
          <p>${escapeHtml(h.desc)}</p>
        </article>
      `
      )
      .join('');
  }

  // ۶. پیکربندی فرم مرحله‌ای و محاسبه‌گر قیمت
  function renderMaterialChoices() {
    const container = document.getElementById('material-choices');
    if (!container) return;

    container.innerHTML = CONFIG.materials
      .map((mat) => {
        const isSelected = mat.id === state.material;
        let rateLabel = 'قیمت توافقی';

        if (state.category === 'kitchen') {
          const rate = CONFIG.pricing.kitchen.rates[mat.id];
          rateLabel = `هر متر: ${formatMillionHint(rate)}`;
        } else if (state.category === 'wardrobe') {
          const matRates = CONFIG.pricing.wardrobe.rates[mat.id];
          if (matRates) {
            const rate = matRates[state.wardrobeBody];
            rateLabel = `هر متر مربع (${BODY_LABELS[state.wardrobeBody]}): ${formatMillionHint(rate)}`;
          } else {
            rateLabel = 'استعلام قیمت پس از اندازه‌گیری';
          }
        } else {
          rateLabel = 'برآورد توافقی بر اساس طرح';
        }

        return `
          <label class="choice-card ${isSelected ? 'active' : ''}">
            <input type="radio" name="material" value="${mat.id}" ${isSelected ? 'checked' : ''}>
            <span class="choice-title">${escapeHtml(mat.name)}</span>
            <span class="choice-meta">${escapeHtml(mat.note)}</span>
            <span class="choice-rate">${escapeHtml(rateLabel)}</span>
          </label>
        `;
      })
      .join('');

    container.querySelectorAll('input[name="material"]').forEach((input) => {
      input.addEventListener('change', () => {
        state.material = input.value;
        container.querySelectorAll('.choice-card').forEach((c) => c.classList.remove('active'));
        input.closest('.choice-card').classList.add('active');
        updateSummary();
      });
    });
  }

  function renderFormColors() {
    const grid = document.getElementById('form-color-grid');
    if (!grid) return;

    grid.innerHTML = CONFIG.colors
      .map(
        (c) => `
        <label class="form-color-option ${c.isCustom ? 'is-custom' : ''} ${c.id === state.colorId ? 'active' : ''}">
          <input type="radio" name="colorId" value="${c.id}" ${c.id === state.colorId ? 'checked' : ''}>
          <span class="form-color-dot" style="background: ${c.swatchStyle};"></span>
          <span class="form-color-text">
            <strong>${escapeHtml(c.name)}</strong>
            <span>${escapeHtml(c.finish)}</span>
          </span>
        </label>
      `
      )
      .join('');

    grid.querySelectorAll('input[name="colorId"]').forEach((input) => {
      input.addEventListener('change', () => {
        state.colorId = input.value;
        syncFormControlsWithState();
        updateSummary();
      });
    });
  }

  function setCategory(category) {
    state.category = category;

    // به‌روزرسانی ظاهر کارت‌های دسته
    document.querySelectorAll('#category-choices input[name="category"]').forEach((inp) => {
      const matched = inp.value === category;
      inp.checked = matched;
      inp.closest('.choice-card').classList.toggle('active', matched);
    });

    const wardrobeBlock = document.getElementById('wardrobe-specifics');
    const kitchenDetails = document.getElementById('kitchen-details-block');
    const nonKitchenNote = document.getElementById('non-kitchen-note');
    const dimTitle = document.getElementById('dimension-block-title');
    const dimHint = document.getElementById('dimension-block-hint');
    const dimUnit = document.getElementById('dimension-unit');

    wardrobeBlock.hidden = category !== 'wardrobe';
    kitchenDetails.hidden = category !== 'kitchen';
    nonKitchenNote.hidden = category === 'kitchen';

    if (category === 'kitchen') {
      dimTitle.textContent = 'محیط تقریبی آشپزخانه (به متر)';
      dimHint.textContent = 'مجموع طول دیوارهایی که کابینت اجرا می‌شود را وارد کنید تا برآورد حدودی بر اساس استاندارد کارگاهی محاسبه شود.';
      dimUnit.textContent = 'متر';
    } else if (category === 'wardrobe') {
      dimTitle.textContent = 'متراژ تقریبی کمد دیواری (به متر مربع)';
      dimHint.textContent = 'عرض ضربدر ارتفاع کمد دیواری را به متر مربع وارد کنید (مثال: کمد ۳ در ۲.۸ متر = حدود ۸.۵ متر مربع).';
      dimUnit.textContent = 'متر مربع';
    } else {
      dimTitle.textContent = 'عرض تقریبی دیوار تی‌وی وال (به متر - اختیاری)';
      dimHint.textContent = 'ابعاد دیوار یا فضا را وارد کنید تا در پیش‌فاکتور آقای راسخی ثبت شود.';
      dimUnit.textContent = 'متر';
    }

    renderMaterialChoices();
    updateSummary();
  }

  function goToStep(stepNumber) {
    state.step = Math.max(1, Math.min(4, stepNumber));

    document.querySelectorAll('.wizard-panel').forEach((panel) => {
      panel.classList.toggle('active', Number(panel.dataset.stepPanel) === state.step);
    });

    document.querySelectorAll('#wizard-steps .step-pill').forEach((pill) => {
      const s = Number(pill.dataset.step);
      pill.classList.toggle('active', s === state.step);
      pill.classList.toggle('completed', s < state.step);
    });

    document.getElementById('prev-step-btn').hidden = state.step === 1;
    document.getElementById('next-step-btn').hidden = state.step === 4;
    document.getElementById('submit-order-btn').hidden = state.step !== 4;
  }

  function calculateEstimate() {
    const dim = Number(state.dimension) || 0;

    if (state.category === 'kitchen') {
      const rate = CONFIG.pricing.kitchen.rates[state.material];
      const matObj = CONFIG.materials.find((m) => m.id === state.material);
      const effectiveMeters = Math.round(dim * CONFIG.pricing.kitchen.multiplier * 100) / 100;
      const total = effectiveMeters * rate;
      return {
        hasPrice: dim > 0,
        amount: total,
        formatted: formatToman(total),
        formula: dim > 0
          ? `برآورد استاندارد کارگاهی برای ${toFaDigits(dim)} متر محیط آشپزخانه (${matObj ? matObj.name : state.material})`
          : 'برای محاسبه حدود قیمت، محیط آشپزخانه را وارد کنید'
      };
    }

    if (state.category === 'wardrobe') {
      const matRates = CONFIG.pricing.wardrobe.rates[state.material];
      if (!matRates) {
        return {
          hasPrice: false,
          amount: null,
          formatted: 'نیازمند استعلام حضوری',
          formula: 'طبق استاندارد کارگاه، قیمت کمد دیواری انزو و پلی‌اورتان پس از اندازه‌گیری و بررسی طرح اعلام می‌شود.'
        };
      }
      const rate = matRates[state.wardrobeBody];
      const total = dim * rate;
      return {
        hasPrice: dim > 0,
        amount: total,
        formatted: formatToman(total),
        formula: dim > 0
          ? `${toFaDigits(dim)} متر مربع (${BODY_LABELS[state.wardrobeBody]}) × ${formatMillionHint(rate)}`
          : 'برای محاسبه حدود قیمت، متراژ کمد را وارد کنید'
      };
    }

    return {
      hasPrice: false,
      amount: null,
      formatted: 'قیمت توافقی (استعلام دقیق)',
      formula: 'قیمت تی‌وی وال بر اساس طرح انتخابی، متراژ ماربل شیت، ترمووال و نورپردازی مشخص می‌شود.'
    };
  }

  function syncFormControlsWithState() {
    // مدل انتخاب‌شده از گالری
    const banner = document.getElementById('selected-model-banner');
    if (state.selectedModel) {
      banner.hidden = false;
      document.getElementById('selected-model-name').textContent = state.selectedModel.title;
    } else {
      banner.hidden = true;
    }

    // ساختار و درب کمد دیواری
    document.querySelectorAll('input[name="wardrobeBody"]').forEach((inp) => {
      const match = inp.value === state.wardrobeBody;
      inp.checked = match;
      inp.closest('.choice-card').classList.toggle('active', match);
    });
    document.querySelectorAll('input[name="wardrobeDoor"]').forEach((inp) => {
      const match = inp.value === state.wardrobeDoor;
      inp.checked = match;
      inp.closest('.choice-card').classList.toggle('active', match);
    });

    // رنگ
    document.querySelectorAll('#form-color-grid input[name="colorId"]').forEach((inp) => {
      const match = inp.value === state.colorId;
      inp.checked = match;
      inp.closest('.form-color-option').classList.toggle('active', match);
    });
    const customBox = document.getElementById('custom-color-box');
    customBox.hidden = state.colorId !== 'custom';
  }

  function updateSummary() {
    const estimate = calculateEstimate();
    const matObj = CONFIG.materials.find((m) => m.id === state.material);
    const colorObj = CONFIG.colors.find((c) => c.id === state.colorId);
    const colorDisplay = state.colorId === 'custom'
      ? (state.customColorText.trim() ? `دلخواه: ${state.customColorText.trim()}` : 'رنگ دلخواه (توضیح نشده)')
      : (colorObj ? colorObj.name : '-');

    // باکس قیمت داخل خلاصه کناری
    const summaryPriceBox = document.getElementById('summary-price-box');
    summaryPriceBox.innerHTML = `
      <span class="price-box-label">برآورد حدودی هزینه</span>
      <strong class="price-box-value">${escapeHtml(estimate.formatted)}</strong>
      <span class="price-box-calc">${escapeHtml(estimate.formula)}</span>
    `;

    // باکس قیمت درون مرحله ۴
    const inlineBanner = document.getElementById('inline-price-banner');
    if (inlineBanner) {
      inlineBanner.innerHTML = `
        <div>
          <span class="inline-price-formula">${escapeHtml(estimate.formula)}</span>
        </div>
        <strong>${escapeHtml(estimate.formatted)}</strong>
      `;
    }

    // ردیف‌های خلاصه
    const rows = [
      ['نوع پروژه', CATEGORY_LABELS[state.category]],
      ['جنس متریال', matObj ? matObj.name : state.material]
    ];

    if (state.selectedModel) {
      rows.unshift(['مدل مرجع', state.selectedModel.title]);
    }

    if (state.category === 'wardrobe') {
      rows.push(['ساختار کمد', BODY_LABELS[state.wardrobeBody]]);
      rows.push(['نوع درب', DOOR_LABELS[state.wardrobeDoor]]);
    }

    rows.push(['رنگ و روکش', colorDisplay]);
    rows.push(['لولا / دستگیره', `${state.hinge} | ${state.handle}`]);

    if (state.category === 'kitchen') {
      rows.push(['مابین و رویه', `${state.backsplash} | صفحه ${state.countertop}`]);
      rows.push(['زیر سینک / هوایی', `${state.sinkUnit} | ${state.upperCabinet}`]);
      rows.push(['جزیره', state.island]);
      rows.push(['هود / گاز / سینک', `${state.hood} | ${state.stove} | ${state.sink}`]);
      rows.push(['یخچال / سماور', `${state.fridge} | سماور ${state.samovar}`]);
      rows.push(['تجهیزات جانبی', state.appliances.length ? state.appliances.join('، ') : 'انتخاب نشده']);
    }

    const dimUnit = state.category === 'wardrobe' ? 'متر مربع' : 'متر';
    rows.push([
      state.category === 'kitchen' ? 'محیط آشپزخانه' : state.category === 'wardrobe' ? 'متراژ کمد' : 'عرض دیوار',
      state.dimension > 0 ? `${toFaDigits(state.dimension)} ${dimUnit}` : 'ثبت نشده'
    ]);

    document.getElementById('summary-list').innerHTML = rows
      .map(
        ([label, val]) => `
        <div class="summary-row">
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(val)}</dd>
        </div>
      `
      )
      .join('');
  }

  function initConfiguratorEvents() {
    renderMaterialChoices();
    renderFormColors();

    // رادیو دسته اصلی
    document.querySelectorAll('#category-choices input[name="category"]').forEach((inp) => {
      inp.addEventListener('change', () => setCategory(inp.value));
    });

    // رادیو ساختار و درب کمد دیواری
    document.querySelectorAll('input[name="wardrobeBody"]').forEach((inp) => {
      inp.addEventListener('change', () => {
        state.wardrobeBody = inp.value;
        syncFormControlsWithState();
        renderMaterialChoices();
        updateSummary();
      });
    });
    document.querySelectorAll('input[name="wardrobeDoor"]').forEach((inp) => {
      inp.addEventListener('change', () => {
        state.wardrobeDoor = inp.value;
        syncFormControlsWithState();
        updateSummary();
      });
    });

    // حذف مدل مرجع گالری
    document.getElementById('clear-selected-model').addEventListener('click', () => {
      state.selectedModel = null;
      syncFormControlsWithState();
      updateSummary();
    });

    // رنگ دلخواه
    document.getElementById('custom-color-input').addEventListener('input', (e) => {
      state.customColorText = e.target.value;
      updateSummary();
    });

    // کنترل‌های بخش‌بندی‌شده (Segmented controls)
    const segFields = [
      'hinge', 'handle', 'backsplash', 'countertop', 'sinkUnit',
      'upperCabinet', 'island', 'hood', 'stove', 'sink', 'samovar', 'fridge'
    ];
    segFields.forEach((fieldName) => {
      document.querySelectorAll(`input[name="${fieldName}"]`).forEach((inp) => {
        inp.addEventListener('change', () => {
          state[fieldName] = inp.value;
          inp.closest('.segmented-control').querySelectorAll('.seg-item').forEach((s) => s.classList.remove('active'));
          inp.closest('.seg-item').classList.add('active');
          updateSummary();
        });
      });
    });

    // چک‌باکس‌های تجهیزات آشپزخانه
    const applianceCheckboxes = document.querySelectorAll('input[name="appliances"]');
    const syncAppliances = () => {
      state.appliances = Array.from(applianceCheckboxes)
        .filter((cb) => {
          cb.closest('.check-chip').classList.toggle('active', cb.checked);
          return cb.checked;
        })
        .map((cb) => cb.value);
      updateSummary();
    };
    applianceCheckboxes.forEach((cb) => cb.addEventListener('change', syncAppliances));
    syncAppliances();

    // ورودی متراژ، دکمه‌های افزایش/کاهش مدرن و پریست‌ها
    const dimInput = document.getElementById('dimension-input');
    const dimIncBtn = document.getElementById('dim-inc-btn');
    const dimDecBtn = document.getElementById('dim-dec-btn');
    const presetButtons = document.querySelectorAll('#dimension-presets .preset-chip');

    const syncPresetChips = () => {
      presetButtons.forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.val) === Number(state.dimension));
      });
    };

    const stepDimension = (delta) => {
      const current = parseFloat(toEnDigits(dimInput.value));
      const base = Number.isFinite(current) ? current : (Number(state.dimension) || 10);
      const next = Math.min(200, Math.max(1, Math.round((base + delta) * 10) / 10));
      dimInput.value = next;
      state.dimension = next;
      syncPresetChips();
      updateSummary();
    };

    dimInput.addEventListener('input', () => {
      const normalized = toEnDigits(dimInput.value);
      state.dimension = Math.max(0, parseFloat(normalized) || 0);
      syncPresetChips();
      updateSummary();
    });

    if (dimIncBtn) dimIncBtn.addEventListener('click', () => stepDimension(0.5));
    if (dimDecBtn) dimDecBtn.addEventListener('click', () => stepDimension(-0.5));

    presetButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = Number(btn.dataset.val);
        dimInput.value = val;
        state.dimension = val;
        syncPresetChips();
        updateSummary();
      });
    });

    syncPresetChips();

    // ناوبری مراحل
    document.querySelectorAll('#wizard-steps .step-pill').forEach((pill) => {
      pill.addEventListener('click', () => goToStep(Number(pill.dataset.step)));
    });
    document.getElementById('prev-step-btn').addEventListener('click', () => goToStep(state.step - 1));
    document.getElementById('next-step-btn').addEventListener('click', () => {
      if (state.step === 2 && state.colorId === 'custom' && !state.customColorText.trim()) {
        showToast('لطفاً نام یا کد رنگ دلخواه خود را بنویسید.');
        document.getElementById('custom-color-input').focus();
        return;
      }
      goToStep(state.step + 1);
    });

    // ثبت نهایی فرم
    document.getElementById('order-form').addEventListener('submit', handleOrderSubmit);

    setCategory('kitchen');
    syncFormControlsWithState();
    updateSummary();
  }

  function handleOrderSubmit(e) {
    e.preventDefault();
    const errEl = document.getElementById('form-error-msg');
    errEl.hidden = true;

    const name = document.getElementById('customer-name').value.trim();
    const rawPhone = toEnDigits(document.getElementById('customer-phone').value.trim()).replace(/[\s-]/g, '');
    const district = document.getElementById('customer-district').value.trim();
    const notes = document.getElementById('customer-notes').value.trim();

    if (name.length < 2) {
      errEl.textContent = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
      errEl.hidden = false;
      document.getElementById('customer-name').focus();
      return;
    }

    if (!/^09\d{9}$/.test(rawPhone)) {
      errEl.textContent = 'لطفاً یک شماره موبایل معتبر ۱۱ رقمی (شروع با ۰۹) وارد کنید.';
      errEl.hidden = false;
      document.getElementById('customer-phone').focus();
      return;
    }

    if (district.length < 2) {
      errEl.textContent = 'لطفاً محله یا محدوده خود در تبریز را وارد کنید.';
      errEl.hidden = false;
      document.getElementById('customer-district').focus();
      return;
    }

    const estimate = calculateEstimate();
    const matObj = CONFIG.materials.find((m) => m.id === state.material);
    const colorObj = CONFIG.colors.find((c) => c.id === state.colorId);
    const colorText = state.colorId === 'custom'
      ? `رنگ دلخواه (${state.customColorText.trim() || 'ذکر در تماس'})`
      : (colorObj ? colorObj.name : '-');

    const orderCode = 'AC-' + Math.floor(1000 + Math.random() * 9000);
    const createdAt = new Date().toLocaleString('fa-IR');

    const orderRecord = {
      code: orderCode,
      createdAt,
      customerName: name,
      customerPhone: rawPhone,
      customerDistrict: district,
      notes,
      selectedModel: state.selectedModel ? state.selectedModel.title : null,
      category: CATEGORY_LABELS[state.category],
      material: matObj ? matObj.name : state.material,
      wardrobeInfo: state.category === 'wardrobe'
        ? `${BODY_LABELS[state.wardrobeBody]} | ${DOOR_LABELS[state.wardrobeDoor]}`
        : null,
      color: colorText,
      hinge: state.hinge,
      handle: state.handle,
      kitchenSpecs: state.category === 'kitchen'
        ? {
            backsplash: state.backsplash,
            countertop: state.countertop,
            sinkUnit: state.sinkUnit,
            upperCabinet: state.upperCabinet,
            island: state.island,
            hood: state.hood,
            stove: state.stove,
            sink: state.sink,
            fridge: state.fridge,
            samovar: state.samovar,
            appliances: state.appliances
          }
        : null,
      dimensionText: state.dimension > 0
        ? `${toFaDigits(state.dimension)} ${state.category === 'wardrobe' ? 'متر مربع' : 'متر'}`
        : 'ثبت نشده',
      priceText: estimate.formatted,
      formulaText: estimate.formula
    };

    saveOrderToStorage(orderRecord);
    sendWebhookIfConfigured(orderRecord);
    openInvoiceModal(orderRecord);
  }

  function buildOrderPlainText(order) {
    const lines = [
      `سفارش جدید از سایت صنایع چوبی اشی کابین (${order.code})`,
      `نام مشتری: ${order.customerName}`,
      `شماره تماس: ${order.customerPhone}`,
      `محدوده در تبریز: ${order.customerDistrict}`,
      `---------------------------`,
      order.selectedModel ? `مدل مرجع گالری: ${order.selectedModel}` : null,
      `نوع کار: ${order.category}`,
      `متریال: ${order.material}`,
      order.wardrobeInfo ? `مشخصات کمد: ${order.wardrobeInfo}` : null,
      `رنگ و روکش: ${order.color}`,
      `لولا و دستگیره: ${order.hinge} / ${order.handle}`,
      order.kitchenSpecs ? `مابین کابینت: ${order.kitchenSpecs.backsplash} | رویه: ${order.kitchenSpecs.countertop}` : null,
      order.kitchenSpecs ? `زیر سینک: ${order.kitchenSpecs.sinkUnit} | هوایی: ${order.kitchenSpecs.upperCabinet} | جزیره: ${order.kitchenSpecs.island}` : null,
      order.kitchenSpecs ? `هود: ${order.kitchenSpecs.hood} | گاز: ${order.kitchenSpecs.stove} | سینک: ${order.kitchenSpecs.sink}` : null,
      order.kitchenSpecs ? `یخچال: ${order.kitchenSpecs.fridge} | جای سماور: ${order.kitchenSpecs.samovar}` : null,
      order.kitchenSpecs ? `تجهیزات: ${order.kitchenSpecs.appliances.length ? order.kitchenSpecs.appliances.join('، ') : 'ندارد'}` : null,
      `ابعاد/متراژ: ${order.dimensionText}`,
      `برآورد حدودی: ${order.priceText}`,
      `(${order.formulaText})`,
      order.notes ? `توضیحات مشتری: ${order.notes}` : null
    ];
    return lines.filter(Boolean).join('\n');
  }

  function openInvoiceModal(order) {
    document.getElementById('invoice-code').textContent = order.code;

    const tableRows = [
      ['نام و نام خانوادگی', order.customerName],
      ['شماره موبایل', toFaDigits(order.customerPhone)],
      ['محله / محدوده', order.customerDistrict],
      order.selectedModel ? ['مدل مرجع انتخابی', order.selectedModel] : null,
      ['نوع پروژه و متریال', `${order.category} (${order.material})`],
      order.wardrobeInfo ? ['ساختار و درب کمد', order.wardrobeInfo] : null,
      ['رنگ و روکش', order.color],
      ['لولا و دستگیره', `${order.hinge} / ${order.handle}`],
      order.kitchenSpecs ? ['جزئیات کابینت', `مابین ${order.kitchenSpecs.backsplash}، صفحه ${order.kitchenSpecs.countertop}، زیر سینک ${order.kitchenSpecs.sinkUnit}، هوایی ${order.kitchenSpecs.upperCabinet}، جزیره ${order.kitchenSpecs.island}`] : null,
      order.kitchenSpecs ? ['لوازم آشپزخانه', `هود ${order.kitchenSpecs.hood}، گاز ${order.kitchenSpecs.stove}، سینک ${order.kitchenSpecs.sink}، یخچال ${order.kitchenSpecs.fridge}، سماور ${order.kitchenSpecs.samovar}${order.kitchenSpecs.appliances.length ? '، ' + order.kitchenSpecs.appliances.join('، ') : ''}`] : null,
      ['ابعاد واردشده', order.dimensionText],
      order.notes ? ['توضیحات مشتری', order.notes] : null
    ].filter(Boolean);

    document.getElementById('invoice-body').innerHTML = `
      <table class="invoice-table">
        <tbody>
          ${tableRows.map(([k, v]) => `<tr><th>${escapeHtml(k)}</th><td>${escapeHtml(v)}</td></tr>`).join('')}
        </tbody>
      </table>
      <div class="invoice-price-highlight">
        <div>
          <span>برآورد حدودی پروژه</span>
          <small style="display:block; opacity:0.75; font-size:0.76rem;">${escapeHtml(order.formulaText)}</small>
        </div>
        <strong>${escapeHtml(order.priceText)}</strong>
      </div>
    `;

    const plainText = buildOrderPlainText(order);
    const whatsappHref = `https://wa.me/${CONFIG.brand.whatsappInternational}?text=${encodeURIComponent(plainText)}`;
    document.getElementById('send-whatsapp-btn').href = whatsappHref;

    const copyBtn = document.getElementById('copy-order-btn');
    copyBtn.onclick = () => copyText(plainText, 'متن کامل سفارش کپی شد؛ می‌توانید در روبیکا یا تلگرام ارسال کنید.');

    document.getElementById('order-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeInvoiceModal() {
    document.getElementById('order-modal').hidden = true;
    document.body.style.overflow = '';
  }

  // ذخیره در localStorage برای تست دمو
  function getSavedOrders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveOrderToStorage(order) {
    const orders = getSavedOrders();
    orders.unshift(order);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders.slice(0, 25)));
    } catch (e) {
      // نادیده گرفتن محدودیت ذخیره‌سازی
    }
    updateSavedOrdersBadge();
  }

  function updateSavedOrdersBadge() {
    const countEl = document.getElementById('saved-orders-count');
    if (countEl) {
      countEl.textContent = toFaDigits(getSavedOrders().length);
    }
  }

  function sendWebhookIfConfigured(order) {
    if (!CONFIG.brand.orderWebhookUrl) return;
    try {
      fetch(CONFIG.brand.orderWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order)
      }).catch(() => {});
    } catch (e) {
      // بی‌اثر در نسخه استاتیک
    }
  }

  function renderHistoryModal() {
    const orders = getSavedOrders();
    const listEl = document.getElementById('history-list');
    if (!orders.length) {
      listEl.innerHTML = '<p style="color: var(--ink-muted); margin: 0;">هنوز سفارشی در این مرورگر ثبت نشده است.</p>';
      return;
    }

    listEl.innerHTML = orders
      .map(
        (o) => `
        <div class="history-item">
          <div class="history-item-top">
            <strong>${escapeHtml(o.customerName)} (${escapeHtml(o.code)})</strong>
            <span>${escapeHtml(o.createdAt)}</span>
          </div>
          <div>${escapeHtml(o.category)} (${escapeHtml(o.material)}) &bull; ${escapeHtml(o.color)} &bull; ${escapeHtml(o.dimensionText)}</div>
          <div style="margin-top:0.25rem; color: var(--accent-brass-dark); font-weight:700;">${escapeHtml(o.priceText)}</div>
        </div>
      `
      )
      .join('');
  }

  function initModalsAndActions() {
    const demoModal = document.getElementById('demo-notice-modal');
    const closeDemoNotice = () => {
      if (!demoModal) return;
      demoModal.hidden = true;
      document.body.style.overflow = '';
    };
    if (demoModal && !demoModal.hidden) {
      document.body.style.overflow = 'hidden';
      const demoCloseBtn = document.getElementById('demo-notice-close');
      const demoAcceptBtn = document.getElementById('demo-notice-accept');
      if (demoCloseBtn) demoCloseBtn.addEventListener('click', closeDemoNotice);
      if (demoAcceptBtn) demoAcceptBtn.addEventListener('click', closeDemoNotice);
      demoModal.addEventListener('click', (e) => {
        if (e.target === demoModal) closeDemoNotice();
      });
    }

    const orderModal = document.getElementById('order-modal');
    document.getElementById('order-modal-close').addEventListener('click', closeInvoiceModal);
    orderModal.addEventListener('click', (e) => {
      if (e.target === orderModal) closeInvoiceModal();
    });
    document.getElementById('print-invoice-btn').addEventListener('click', () => window.print());

    const historyModal = document.getElementById('history-modal');
    document.getElementById('open-saved-orders-btn').addEventListener('click', () => {
      renderHistoryModal();
      historyModal.hidden = false;
      document.body.style.overflow = 'hidden';
    });
    document.getElementById('history-modal-close').addEventListener('click', () => {
      historyModal.hidden = true;
      document.body.style.overflow = '';
    });
    historyModal.addEventListener('click', (e) => {
      if (e.target === historyModal) {
        historyModal.hidden = true;
        document.body.style.overflow = '';
      }
    });
    document.getElementById('clear-history-btn').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      updateSavedOrdersBadge();
      renderHistoryModal();
      showToast('تاریخچه سفارش‌های آزمایشی پاک شد.');
    });

    document.getElementById('copy-address-btn').addEventListener('click', () => {
      copyText(CONFIG.brand.address, 'آدرس کارگاه اشی کابین کپی شد.');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (demoModal && !demoModal.hidden) closeDemoNotice();
        if (!document.getElementById('lightbox-modal').hidden) closeLightbox();
        if (!orderModal.hidden) closeInvoiceModal();
        if (!historyModal.hidden) {
          historyModal.hidden = true;
          document.body.style.overflow = '';
        }
      } else if (!document.getElementById('lightbox-modal').hidden) {
        if (e.key === 'ArrowLeft') {
          state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
          updateLightboxView();
        } else if (e.key === 'ArrowRight') {
          state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
          updateLightboxView();
        }
      }
    });
  }

  // ۷. پس‌زمینه نقطه‌ای واکنش‌گرا به حرکت ماوس (HiDPI Canvas)
  function initInteractiveDots() {
    const canvas = document.getElementById('ambient-dots-canvas');
    if (!canvas || !canvas.getContext) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    const spacing = 36;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      normX: 0,
      normY: 0,
      easeX: 0,
      easeY: 0,
      active: false
    };

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('mousemove', (e) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.normX = (e.clientX / (width || 1) - 0.5) * 2;
      pointer.normY = (e.clientY / (height || 1) - 0.5) * 2;
      pointer.active = true;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
      pointer.active = false;
      pointer.targetX = -9999;
      pointer.targetY = -9999;
    }, { passive: true });

    let time = 0;
    function draw() {
      if (!document.hidden) {
        time += 0.014;
        pointer.x += (pointer.targetX - pointer.x) * 0.12;
        pointer.y += (pointer.targetY - pointer.y) * 0.12;
        pointer.easeX += (pointer.normX * 16 - pointer.easeX) * 0.06;
        pointer.easeY += (pointer.normY * 16 - pointer.easeY) * 0.06;

        ctx.clearRect(0, 0, width, height);

        const cols = Math.ceil(width / spacing) + 2;
        const rows = Math.ceil(height / spacing) + 2;
        const offsetX = pointer.easeX + Math.sin(time * 0.6) * 4;
        const offsetY = pointer.easeY + Math.cos(time * 0.5) * 4;
        const radius = 190;

        for (let r = -1; r < rows; r++) {
          for (let c = -1; c < cols; c++) {
            let x = c * spacing + offsetX;
            let y = r * spacing + offsetY;
            let alpha = 0.18;
            let dotSize = 1.15;

            if (pointer.x > -1000) {
              const dx = x - pointer.x;
              const dy = y - pointer.y;
              const dist = Math.hypot(dx, dy);
              if (dist < radius && dist > 0.1) {
                const force = Math.pow(1 - dist / radius, 2);
                x += (dx / dist) * force * 14;
                y += (dy / dist) * force * 14;
                alpha = 0.18 + force * 0.52;
                dotSize = 1.15 + force * 1.1;
              }
            }

            ctx.fillStyle = `rgba(223, 157, 96, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, dotSize, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
  }

  // ۸. کنترل موسیقی ملایم پس‌زمینه (پخش خودکار در اولین تعامل + دکمه قطع/وصل)
  function initAmbientMusic() {
    const audio = document.getElementById('bg-music');
    const toggleBtn = document.getElementById('music-toggle-btn');
    const labelEl = document.getElementById('music-toggle-label');
    if (!audio || !toggleBtn || !labelEl) return;

    const MUSIC_PREF_KEY = 'ashi_music_muted_v1';
    const TARGET_VOL = 0.22;
    let userMuted = localStorage.getItem(MUSIC_PREF_KEY) === '1';
    let isPlaying = false;
    let fadeInterval = null;

    audio.volume = 0;
    audio.loop = true;

    // اطمینان از تکرار پیوسته حتی در مرورگرهایی که گاهی رویداد ended را ارسال می‌کنند
    audio.addEventListener('ended', () => {
      if (isPlaying && !userMuted) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
    });

    function updateMusicUI(playing) {
      toggleBtn.classList.toggle('is-playing', playing);
      toggleBtn.setAttribute('aria-pressed', String(playing));
      labelEl.textContent = playing ? 'موسیقی: روشن' : 'موسیقی: خاموش';
    }

    function fadeVolume(target) {
      clearInterval(fadeInterval);
      fadeInterval = setInterval(() => {
        const diff = target - audio.volume;
        if (Math.abs(diff) <= 0.025) {
          audio.volume = target;
          clearInterval(fadeInterval);
          if (target === 0 && !isPlaying) audio.pause();
        } else {
          audio.volume = Math.max(0, Math.min(1, audio.volume + Math.sign(diff) * 0.03));
        }
      }, 30);
    }

    function startMusic() {
      if (userMuted) return;
      clearInterval(fadeInterval);
      isPlaying = true;
      updateMusicUI(true);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.then(() => {
          if (isPlaying && !userMuted) {
            fadeVolume(TARGET_VOL);
          }
        }).catch(() => {
          isPlaying = false;
          updateMusicUI(false);
        });
      } else {
        fadeVolume(TARGET_VOL);
      }
    }

    function stopMusic() {
      isPlaying = false;
      updateMusicUI(false);
      fadeVolume(0);
    }

    if (!userMuted) {
      startMusic();
    } else {
      updateMusicUI(false);
    }

    // شروع خودکار روی اولین کلیک یا تعامل صفحه (سازگار با دسکتاپ و iOS/موبایل)
    const unlockOnFirstGesture = (e) => {
      if (e.target && e.target.closest('#music-toggle-btn')) {
        document.removeEventListener('click', unlockOnFirstGesture);
        document.removeEventListener('keydown', unlockOnFirstGesture);
        return;
      }
      if (!userMuted && (!isPlaying || audio.paused)) {
        startMusic();
      }
      document.removeEventListener('click', unlockOnFirstGesture);
      document.removeEventListener('keydown', unlockOnFirstGesture);
    };
    document.addEventListener('click', unlockOnFirstGesture, { passive: true });
    document.addEventListener('keydown', unlockOnFirstGesture, { passive: true });

    toggleBtn.addEventListener('click', () => {
      if (!isPlaying || audio.paused) {
        userMuted = false;
        localStorage.setItem(MUSIC_PREF_KEY, '0');
        startMusic();
        showToast('موسیقی ملایم پس‌زمینه روشن شد.');
      } else {
        userMuted = true;
        localStorage.setItem(MUSIC_PREF_KEY, '1');
        stopMusic();
        showToast('موسیقی پس‌زمینه قطع شد.');
      }
    });
  }

  // ۹. انیمیشن ظاهر شدن تدریجی هنگام اسکرول
  function initScrollReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initHeroShowcase();
    initMobileMenu();
    renderShowcase();
    renderPortfolio();
    initGalleryEvents();
    initLightboxEvents();
    renderColorsExplorer();
    renderHardwareHighlights();
    initConfiguratorEvents();
    initModalsAndActions();
    updateSavedOrdersBadge();
    initInteractiveDots();
    initAmbientMusic();
    initScrollReveal();
  });
})();
