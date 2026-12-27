(() => {
  const mediaConfig = window.WATERR_MEDIA_CONFIG || {
    heroImage: 'assets/images/hero-bottle.jpg',
    campaignVideo: 'assets/video/campaign.mp4',
    campaignPoster: 'assets/images/campaign-poster.jpg',
    gallery: []
  };

  // Clone mutable state so creator local previews don't mutate defaults permanently
  const mediaState = {
    heroImage: mediaConfig.heroImage,
    campaignVideo: mediaConfig.campaignVideo,
    campaignPoster: mediaConfig.campaignPoster,
    gallery: mediaConfig.gallery.map(item => ({ ...item })),
    hasRealVideo: false
  };

  // Elements
  const heroBottleImg = document.getElementById('heroBottleImg');
  const cinemaPosterImg = document.getElementById('cinemaPosterImg');
  const campaignVideo = document.getElementById('campaignVideo');
  const cinemaOverlay = document.getElementById('cinemaOverlay');
  const videoStatusBadge = document.getElementById('videoStatusBadge');
  const galleryGrid = document.getElementById('galleryGrid');

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = !mobileDrawer.hidden;
      mobileDrawer.hidden = isOpen;
      mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
    });
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Bottle Format Switcher
  const editionTabs = document.querySelectorAll('.edition-tab');
  const editionNote = document.getElementById('editionNote');
  editionTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      editionTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      if (editionNote) editionNote.textContent = tab.dataset.note || '';
    });
  });

  // Alkaline Lab Interactive pH Selector
  const phBtns = document.querySelectorAll('.ph-btn');
  const labWaterName = document.getElementById('labWaterName');
  const labWaterFeel = document.getElementById('labWaterFeel');
  const labPhVal = document.getElementById('labPhVal');
  const labWaterDesc = document.getElementById('labWaterDesc');
  const labTdsBadge = document.getElementById('labTdsBadge');
  const spectrumMarker = document.getElementById('spectrumMarker');

  phBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      phBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const ph = parseFloat(btn.dataset.ph || '8.8');
      if (labWaterName) labWaterName.textContent = btn.dataset.name || '';
      if (labWaterFeel) labWaterFeel.textContent = btn.dataset.feel || '';
      if (labPhVal) labPhVal.textContent = ph.toFixed(1);
      if (labWaterDesc) labWaterDesc.textContent = btn.dataset.desc || '';
      if (labTdsBadge) labTdsBadge.textContent = `TDS ${btn.dataset.tds || '74 mg/L'}`;

      // Map pH 4.0..10.0 -> 5%..95%
      const pct = Math.max(5, Math.min(95, ((ph - 4.0) / 6.0) * 90 + 5));
      if (spectrumMarker) spectrumMarker.style.left = `${pct}%`;
    });
  });

  // Ritual Pairing Selector
  const ritualCopy = {
    morning: '<strong>07:00 AM · 6°C First Pour:</strong> Rehydrates cleanly before morning chai or filter coffee with crisp cucumber aroma and gentle pH 8.8+ balance.',
    studio: '<strong>02:30 PM · Afternoon Heat Reset:</strong> Crafted for warm Indian afternoons—faceted bottle clarity and light silica-mineral mouthfeel without sugar crashes.',
    evening: '<strong>06:15 PM · Golden Hour:</strong> Pairs effortlessly with fresh lime, coastal meals, or post-yoga &amp; gym recovery.'
  };
  const ritualPills = document.querySelectorAll('.ritual-pill');
  const ritualText = document.getElementById('ritualText');
  ritualPills.forEach(pill => {
    pill.addEventListener('click', () => {
      ritualPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      if (ritualText) ritualText.innerHTML = ritualCopy[pill.dataset.ritual] || ritualCopy.morning;
    });
  });

  // Render Gallery
  function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = '';
    mediaState.gallery.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'gallery-card';
      card.setAttribute('tabindex', '0');
      card.innerHTML = `
        <div class="gallery-media">
          <img src="${item.src}" alt="${item.title}" loading="lazy">
        </div>
        <div class="gallery-body">
          <span class="mono-tag">${item.tag}</span>
          <h3>${item.title}</h3>
          <p>${item.caption}</p>
        </div>
      `;
      card.addEventListener('click', () => openLightbox(index));
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });
      galleryGrid.appendChild(card);
    });
  }

  // Lightbox Modal
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  function openLightbox(index) {
    const item = mediaState.gallery[index];
    if (!item || !lightboxModal) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.title;
    lightboxTag.textContent = item.tag;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.caption;
    lightboxModal.hidden = false;
  }

  closeLightboxBtn?.addEventListener('click', () => { lightboxModal.hidden = true; });
  lightboxModal?.addEventListener('click', e => {
    if (e.target === lightboxModal) lightboxModal.hidden = true;
  });

  // Check if campaign.mp4 exists cleanly
  function probeCampaignVideo(src) {
    if (!campaignVideo) return;
    campaignVideo.src = src;
    campaignVideo.poster = mediaState.campaignPoster;
    campaignVideo.onloadedmetadata = () => {
      mediaState.hasRealVideo = true;
      if (videoStatusBadge) videoStatusBadge.textContent = 'CAMPAIGN FILM · READY';
    };
    campaignVideo.onerror = () => {
      mediaState.hasRealVideo = false;
      if (videoStatusBadge) videoStatusBadge.textContent = 'CAMPAIGN REEL · PREVIEW';
    };
  }

  // Storyboard Modal Fallback when campaign.mp4 is not yet uploaded
  const playCampaignBtn = document.getElementById('playCampaignBtn');
  const storyboardModal = document.getElementById('storyboardModal');
  const closeStoryboardBtn = document.getElementById('closeStoryboardBtn');
  const storyboardImg = document.getElementById('storyboardImg');
  const storyboardStepTag = document.getElementById('storyboardStepTag');
  const storyboardTitle = document.getElementById('storyboardTitle');
  const storyboardDesc = document.getElementById('storyboardDesc');
  const storyboardBar = document.getElementById('storyboardBar');
  const storyboardLoadVideoBtn = document.getElementById('storyboardLoadVideoBtn');

  let storyboardTimer = null;

  function startStoryboard() {
    if (!storyboardModal) return;
    const scenes = [
      {
        src: mediaState.campaignPoster,
        tag: 'SCENE 01 / 03 · SPRING SOURCE',
        title: 'Japanese Mountain-Spring Clarity',
        desc: 'Faceted crystal bottle resting inside cold spring ripples with morning amber refraction.'
      },
      {
        src: mediaState.heroImage,
        tag: 'SCENE 02 / 03 · BOTANICAL DISTILLATE',
        title: 'Cold-Pressed Cucumber Lift',
        desc: 'Zero-cloud botanical aroma captured at peak freshness, sealed in pH 8.8+ alkaline water.'
      },
      {
        src: mediaState.gallery[2]?.src || mediaState.campaignPoster,
        tag: 'SCENE 03 / 03 · DAILY RITUAL',
        title: 'Serve Chilled at 6°C',
        desc: 'Pure Japanese bottled craft meets restorative modern alkaline hydration.'
      }
    ];

    let step = 0;
    let tick = 0;
    const stepMs = 3500;
    const intervalMs = 100;

    function applyScene(idx) {
      const s = scenes[idx];
      storyboardImg.src = s.src;
      storyboardStepTag.textContent = s.tag;
      storyboardTitle.textContent = s.title;
      storyboardDesc.textContent = s.desc;
    }

    applyScene(0);
    storyboardBar.style.width = '0%';
    storyboardModal.hidden = false;

    clearInterval(storyboardTimer);
    storyboardTimer = setInterval(() => {
      tick += intervalMs;
      const total = stepMs * scenes.length;
      const progress = Math.min(100, (tick / total) * 100);
      storyboardBar.style.width = `${progress}%`;

      const nextStep = Math.floor(tick / stepMs) % scenes.length;
      if (nextStep !== step) {
        step = nextStep;
        applyScene(step);
      }
      if (tick >= total) {
        tick = 0;
      }
    }, intervalMs);
  }

  function stopStoryboard() {
    clearInterval(storyboardTimer);
    if (storyboardModal) storyboardModal.hidden = true;
  }

  playCampaignBtn?.addEventListener('click', () => {
    if (mediaState.hasRealVideo && campaignVideo && cinemaOverlay) {
      cinemaOverlay.hidden = true;
      campaignVideo.hidden = false;
      campaignVideo.play().catch(() => {});
    } else {
      startStoryboard();
    }
  });

  closeStoryboardBtn?.addEventListener('click', stopStoryboard);
  storyboardModal?.addEventListener('click', e => {
    if (e.target === storyboardModal) stopStoryboard();
  });

  // Creator Local Media Preview Modal
  const creatorModal = document.getElementById('creatorModal');
  const openCreatorPreviewBtn = document.getElementById('openCreatorPreviewBtn');
  const footerCreatorBtn = document.getElementById('footerCreatorBtn');
  const closeCreatorBtn = document.getElementById('closeCreatorBtn');
  const doneCreatorBtn = document.getElementById('doneCreatorBtn');
  const resetMediaBtn = document.getElementById('resetMediaBtn');

  function openCreatorModal() {
    if (creatorModal) creatorModal.hidden = false;
  }

  openCreatorPreviewBtn?.addEventListener('click', openCreatorModal);
  footerCreatorBtn?.addEventListener('click', openCreatorModal);
  storyboardLoadVideoBtn?.addEventListener('click', () => {
    stopStoryboard();
    openCreatorModal();
  });
  closeCreatorBtn?.addEventListener('click', () => { creatorModal.hidden = true; });
  doneCreatorBtn?.addEventListener('click', () => { creatorModal.hidden = true; });
  creatorModal?.addEventListener('click', e => {
    if (e.target === creatorModal) creatorModal.hidden = true;
  });

  // File Inputs for Live Preview
  document.getElementById('inputHeroImg')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    mediaState.heroImage = url;
    if (heroBottleImg) heroBottleImg.src = url;
    if (mediaState.gallery[0]) mediaState.gallery[0].src = url;
    renderGallery();
  });

  document.getElementById('inputPosterImg')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    mediaState.campaignPoster = url;
    if (cinemaPosterImg) cinemaPosterImg.src = url;
    if (campaignVideo) campaignVideo.poster = url;
    if (mediaState.gallery[1]) mediaState.gallery[1].src = url;
    renderGallery();
  });

  document.getElementById('inputLifestyleImg')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    if (mediaState.gallery[2]) mediaState.gallery[2].src = url;
    renderGallery();
  });

  document.getElementById('inputCampaignVideo')?.addEventListener('change', e => {
    const file = e.target.files?.[0];
    if (!file || !campaignVideo || !cinemaOverlay) return;
    const url = URL.createObjectURL(file);
    mediaState.campaignVideo = url;
    mediaState.hasRealVideo = true;
    campaignVideo.src = url;
    campaignVideo.hidden = false;
    cinemaOverlay.hidden = true;
    campaignVideo.play().catch(() => {});
    if (videoStatusBadge) videoStatusBadge.textContent = 'LOCAL VIDEO LOADED';
  });

  resetMediaBtn?.addEventListener('click', () => {
    mediaState.heroImage = mediaConfig.heroImage;
    mediaState.campaignPoster = mediaConfig.campaignPoster;
    mediaState.campaignVideo = mediaConfig.campaignVideo;
    mediaState.gallery = mediaConfig.gallery.map(item => ({ ...item }));
    if (heroBottleImg) heroBottleImg.src = mediaState.heroImage;
    if (cinemaPosterImg) cinemaPosterImg.src = mediaState.campaignPoster;
    if (campaignVideo) {
      campaignVideo.pause();
      campaignVideo.hidden = true;
    }
    if (cinemaOverlay) cinemaOverlay.hidden = false;
    probeCampaignVideo(mediaState.campaignVideo);
    renderGallery();
  });

  // Waitlist / Drop 01 Reservation Form
  const LEAD_API_URL = 'https://waterr-amber-backend.netlify.app/api/submit-lead';
  const waitlistForm = document.getElementById('waitlistForm');
  const waitlistSuccess = document.getElementById('waitlistSuccess');
  const successSummary = document.getElementById('successSummary');
  const formError = document.getElementById('formError');
  const submitLeadBtn = document.getElementById('submitLeadBtn');
  const copyInviteBtn = document.getElementById('copyInviteBtn');
  const resetFormBtn = document.getElementById('resetFormBtn');

  waitlistForm?.addEventListener('submit', async e => {
    e.preventDefault();
    if (formError) {
      formError.hidden = true;
      formError.textContent = '';
    }

    const name = document.getElementById('userName')?.value.trim() || '';
    const rawPhone = document.getElementById('userPhone')?.value.trim() || '';
    const email = document.getElementById('userEmail')?.value.trim() || '';
    const city = document.getElementById('userCity')?.value.trim() || '';
    const botField = document.getElementById('botField')?.value || '';
    const selectedPack = document.querySelector('input[name="pack"]:checked')?.value || 'Daily Ritual 6-Pack (6 × 500ml) — ₹799';

    if (submitLeadBtn) {
      submitLeadBtn.disabled = true;
      submitLeadBtn.textContent = 'Reserving Allocation...';
    }

    try {
      const response = await fetch(LEAD_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone: rawPhone,
          email,
          city,
          pack: selectedPack,
          source: 'waterr-amber-landing',
          botField
        })
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) {
        throw new Error(result.error || 'Could not submit reservation right now.');
      }

      const phone = rawPhone.startsWith('+') ? rawPhone : `+91 ${rawPhone}`;
      if (successSummary) {
        const contactParts = [phone, email].filter(Boolean).join(' · ');
        const citySuffix = city ? ` (${city})` : '';
        successSummary.innerHTML = `Thank you, <strong>${name}</strong>. Your early-access reservation for <strong>${selectedPack}</strong> has been saved for <strong>${contactParts}</strong>${citySuffix}.`;
      }
      waitlistForm.hidden = true;
      waitlistSuccess.hidden = false;
    } catch (err) {
      if (formError) {
        formError.textContent = err instanceof Error ? err.message : 'Unable to reach server. Please try again.';
        formError.hidden = false;
      }
    } finally {
      if (submitLeadBtn) {
        submitLeadBtn.disabled = false;
        submitLeadBtn.textContent = 'Claim Early Access Pass';
      }
    }
  });

  resetFormBtn?.addEventListener('click', () => {
    waitlistForm.reset();
    waitlistSuccess.hidden = true;
    waitlistForm.hidden = false;
  });

  copyInviteBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyInviteBtn.textContent = 'Link Copied ✓';
      setTimeout(() => { copyInviteBtn.textContent = 'Copy Campaign Link'; }, 2200);
    } catch {
      copyInviteBtn.textContent = 'Ready to Share';
    }
  });

  // Intersection Observer for Scroll Reveals
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  } else {
    reveals.forEach(el => el.classList.add('visible'));
  }

  // Open creator drawer automatically if ?preview=1
  if (new URLSearchParams(window.location.search).get('preview') === '1') {
    openCreatorModal();
  }

  // Initialize
  renderGallery();
  probeCampaignVideo(mediaState.campaignVideo);
})();
