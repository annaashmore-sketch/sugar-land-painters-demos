(function () {
  // Mobile Menu
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // One-thing-at-a-time Free Estimate Form (supports both modal and inline contact form)
  function initStepForm(prefix) {
    const step1 = document.getElementById(prefix + '-step-1');
    if (!step1) return null;
    const step2 = document.getElementById(prefix + '-step-2');
    const step3 = document.getElementById(prefix + '-step-3');
    const step4 = document.getElementById(prefix + '-step-4');
    const nameIn = document.getElementById(prefix + '-name');
    const phoneIn = document.getElementById(prefix + '-phone');
    const errName = document.getElementById(prefix + '-err-name');
    const errPhone = document.getElementById(prefix + '-err-phone');
    const summary = document.getElementById(prefix + '-summary');
    const p1 = document.getElementById(prefix + '-p1');
    const p2 = document.getElementById(prefix + '-p2');
    const p3 = document.getElementById(prefix + '-p3');

    function show(n) {
      [step1, step2, step3, step4].forEach((el, i) => {
        if (el) el.classList.toggle('active', i + 1 === n);
      });
      if (p1) p1.classList.toggle('on', n >= 1);
      if (p2) p2.classList.toggle('on', n >= 2);
      if (p3) p3.classList.toggle('on', n >= 3);
    }

    const next1 = document.getElementById(prefix + '-next-1');
    const next2 = document.getElementById(prefix + '-next-2');
    const c1 = document.getElementById(prefix + '-choice-book');
    const c2 = document.getElementById(prefix + '-choice-contact');
    const resetBtn = document.getElementById(prefix + '-reset');

    if (next1) next1.addEventListener('click', () => {
      if (!nameIn.value.trim()) { errName.classList.add('show'); nameIn.focus(); return; }
      errName.classList.remove('show');
      show(2);
      phoneIn.focus();
    });
    if (next2) next2.addEventListener('click', () => {
      if (!phoneIn.value.trim()) { errPhone.classList.add('show'); phoneIn.focus(); return; }
      errPhone.classList.remove('show');
      show(3);
    });
    function finish(choice) {
      summary.textContent = 'Thanks, ' + nameIn.value.trim() + '. You picked "' + choice + '" using ' + phoneIn.value.trim() + '.';
      show(4);
    }
    if (c1) c1.addEventListener('click', () => finish('Book My Free Estimate'));
    if (c2) c2.addEventListener('click', () => finish('Just Contact Me'));
    if (resetBtn) resetBtn.addEventListener('click', () => {
      nameIn.value = ''; phoneIn.value = '';
      errName.classList.remove('show'); errPhone.classList.remove('show');
      show(1);
    });
    return {
      reset: () => {
        nameIn.value = ''; phoneIn.value = '';
        errName.classList.remove('show'); errPhone.classList.remove('show');
        show(1);
      }
    };
  }

  const modalCtrl = initStepForm('modal');
  initStepForm('inline');

  const dlg = document.getElementById('estimate-dialog');
  document.querySelectorAll('[data-open-estimate]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (modalCtrl) modalCtrl.reset();
      if (dlg) dlg.showModal();
    });
  });
  const closeDlg = document.getElementById('modal-close');
  const doneDlg = document.getElementById('modal-done-close');
  if (closeDlg && dlg) closeDlg.addEventListener('click', () => dlg.close());
  if (doneDlg && dlg) doneDlg.addEventListener('click', () => dlg.close());

  // 4-Slide Homepage Story Carousel
  const slides = document.querySelectorAll('.story-slide');
  const dots = document.querySelectorAll('.slide-dot');
  const prevBtn = document.getElementById('slide-prev');
  const nextBtn = document.getElementById('slide-next');
  const pauseBtn = document.getElementById('slide-pause');
  let curSlide = 0;
  let slidesPaused = true; // Pause slide auto-advance while user explores Slide 1 interactive demo; toggleable with Play/Pause

  function goSlide(idx) {
    if (!slides.length) return;
    curSlide = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === curSlide));
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === curSlide);
      d.setAttribute('aria-selected', i === curSlide ? 'true' : 'false');
    });
  }
  dots.forEach((d, i) => d.addEventListener('click', () => goSlide(i)));
  if (prevBtn) prevBtn.addEventListener('click', () => goSlide(curSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goSlide(curSlide + 1));
  if (pauseBtn) {
    pauseBtn.textContent = 'Play Slides';
    pauseBtn.addEventListener('click', () => {
      slidesPaused = !slidesPaused;
      pauseBtn.textContent = slidesPaused ? 'Play Slides' : 'Pause Slides';
    });
  }
  if (slides.length) {
    setInterval(() => {
      if (!slidesPaused) goSlide(curSlide + 1);
    }, 6500);
  }

  // Slide 2: Service Tabs with Matching Real Verbatim Reviews
  const svcData = [{"name":"Interior Painting","short":"Crisp walls, ceilings, trim, and accent rooms using Sherwin-Williams and Benjamin Moore.","url":"service-interior-painting.html","photo":"../assets/living-room.jpg","author":"Kristen Manz","source":"Google Review · 5 Stars","text":"Rudy is a Great Painter and contractor.  I am a Realtor and I refer him to my clients to get their homes ready for market, and for my buyers to paint after closing.  He does Excellent work.  Rudy painted my home in Sweetwater and we were very pleased with the quality.  He keeps your home tidy and he is dependable and on-time.  I highly recommend Rudy Pro Painting!"},{"name":"Exterior Painting","short":"Power washing, caulking, priming, and weather-tough paint built for Texas sun and rain.","url":"service-exterior-painting.html","photo":"../assets/brick-home.jpg","author":"Carla Broomfield","source":"Website Customer Review","text":"Rudy was great to work with! I hired Rudy to paint a room in my home and I found him to be very professional, reliable and knowledgeable. He did a fantastic job and was able to match the paint perfectly. If you are looking for 'Top Notch' service, I would highly recommend Rudy Professional Painting."},{"name":"Cabinet Refinishing","short":"Smooth, factory-feel finishes that brighten kitchens and baths without ripping out boxes.","url":"service-cabinet-refinishing.html","photo":"../assets/kitchen-cabinets.jpg","author":"Penni Celestine","source":"Website Customer Review","text":"Rudy surely is such a nice person and it was a pleasure for him to work here. He does excellent work and has mastered his profession. He also gave me an excellent price for all the work he performed. You will be overwhelmingly satisfied with his work and also his customer service. He gets an A+!!!"},{"name":"Drywall & Wallpaper Removal","short":"Seamless drywall patching, texture matching, and clean wallpaper removal ready for paint.","url":"service-drywall-wallpaper.html","photo":"../assets/foyer-trim.jpg","author":"Lauren Barker","source":"Google Review · 5 Stars","text":"Rudy did a fantastic job repairing the wood on our fireplace and painting. He was flexible with us as we had to get chimney people out to look in the fireplace in the middle of the job. Highly recommend him and his attention to detail!"},{"name":"Kitchen & Bath Updates","short":"Coordinated tile, flooring, fixtures, and fresh paint for the rooms your family uses most.","url":"service-kitchen-bath.html","photo":"../assets/bathroom-remodel.jpg","author":"jorrie","source":"Google Review · 5 Stars","text":"We needed someone to do our new baby boys room. Rudy and his wife came early finished in the day. Did a great job! We will have to add the final touches to his room as we get closer but this big project is out of the way. Good pricing too! Would recommend whoever needs someone to paint and room in their home. We will be using them in the future projects!!"},{"name":"Fences, Power Washing & Epoxy","short":"Cedar fence staining, driveway and siding power washing, plus tough garage floor epoxy.","url":"service-fence-epoxy.html","photo":"../assets/fence-patio.jpg","author":"Diana Z","source":"Google Review · 5 Stars","text":"Rudy was very responsive and did a great job painting our home office. They also cleaned very well after painting. The price is very reasonable and  we are very pleased with the results! We will use them again for the future project!"}];
  const svcBtns = document.querySelectorAll('[data-slide2-svc]');
  const s2Photo = document.getElementById('slide2-photo');
  const s2Short = document.getElementById('slide2-short');
  const s2Quote = document.getElementById('slide2-quote');
  const s2Author = document.getElementById('slide2-author');
  const s2Link = document.getElementById('slide2-link');

  function pickSlide2Service(i) {
    const item = svcData[i];
    if (!item) return;
    svcBtns.forEach((b, idx) => b.classList.toggle('active', idx === i));
    if (s2Photo) { s2Photo.src = item.photo; s2Photo.alt = item.name; }
    if (s2Short) s2Short.textContent = item.short;
    if (s2Quote) s2Quote.textContent = '"' + item.text + '"';
    if (s2Author) s2Author.textContent = item.author + ' · ' + item.source;
    if (s2Link) { s2Link.href = item.url; s2Link.textContent = 'See ' + item.name; }
  }
  svcBtns.forEach((b, i) => b.addEventListener('click', () => pickSlide2Service(i)));

  function triggerRoller(id, color) {
    const r = document.getElementById(id);
    if (!r) return;
    r.style.background = color;
    r.classList.remove('sweeping');
    void r.offsetWidth;
    r.classList.add('sweeping');
  }

  // RUDY Interactive Paint Fan Deck (Auto-rotates until clicked)
  const rudyMain = document.getElementById('rudy-main-wall');
  if (rudyMain) {
    const rudyColors = [
      { hex: '#F5EFE4', name: 'Alabaster Cream', code: 'SW 7008' },
      { hex: '#3E5469', name: 'Hale Navy',       code: 'HC-154'  },
      { hex: '#7D8F7B', name: 'Evergreen Fog',   code: 'SW 9130' },
      { hex: '#C47A5E', name: 'Warm Clay',       code: 'SW 6340' },
      { hex: '#D8CBB8', name: 'Accessible Beige',code: 'SW 7036' },
      { hex: '#A83846', name: 'Rudy Crimson',    code: 'Custom'  }
    ];
    let rIdx = 1, rManual = false, rSide = false;
    const rSidePath = document.getElementById('rudy-side-wall');
    const rBtns = document.querySelectorAll('[data-rudy-chip]');
    const rPill = document.getElementById('rudy-auto-pill');
    const rName = document.getElementById('rudy-color-name');
    const rBadgeTxt = document.getElementById('rudy-badge-text');
    const rBadgeDot = document.getElementById('rudy-badge-dot');
    const rSideBtn = document.getElementById('rudy-side-toggle');

    function setRudy(idx, manual) {
      if (manual) { rManual = true; if (rPill) rPill.style.display = 'none'; }
      rIdx = idx;
      const c = rudyColors[idx];
      rudyMain.setAttribute('fill', c.hex);
      if (rSide && rSidePath) { rSidePath.setAttribute('fill', c.hex); rSidePath.setAttribute('fill-opacity', '0.9'); }
      if (rName) rName.textContent = c.name;
      if (rBadgeTxt) rBadgeTxt.textContent = c.name + ' (' + c.code + ')';
      if (rBadgeDot) rBadgeDot.style.background = c.hex;
      rBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      triggerRoller('rudy-roller', c.hex);
    }
    rBtns.forEach((b, i) => b.addEventListener('click', () => setRudy(i, true)));
    if (rSideBtn) rSideBtn.addEventListener('click', () => {
      rSide = !rSide;
      if (rSide) {
        rSidePath.setAttribute('fill', rudyColors[rIdx].hex);
        rSidePath.setAttribute('fill-opacity', '0.9');
        rSideBtn.textContent = 'Main Wall Only';
      } else {
        rSidePath.setAttribute('fill-opacity', '0');
        rSideBtn.textContent = 'Paint Side Wall Too';
      }
    });
    setInterval(() => {
      if (!rManual && curSlide === 0) setRudy((rIdx + 1) % rudyColors.length, false);
    }, 2600);
  }

  // CHAMBERS Interactive Roller Wipe + 6 Exterior House Colors (Auto-rotates until clicked)
  const chambersStage = document.getElementById('chambers-ba');
  if (chambersStage) {
    const chColors = [
      { hex: 'reset',   name: 'Warm White'    },
      { hex: '#E1D5C4', name: 'Sandstone'     },
      { hex: '#C6D4C2', name: 'Heritage Sage' },
      { hex: '#BFD0DF', name: 'Slate Blue'    },
      { hex: '#CFCBC4', name: 'Limestone'     },
      { hex: '#DDBFB0', name: 'Warm Brick'    }
    ];
    let cIdx = 0, cManual = false, dragging = false;
    const cMask = document.getElementById('chambers-house-paint');
    const cBtns = document.querySelectorAll('[data-chambers-chip]');
    const cPill = document.getElementById('chambers-auto-pill');
    const cName = document.getElementById('chambers-color-name');
    const cAfterLbl = document.getElementById('chambers-after-label');
    const beforeWrap = document.getElementById('chambers-before-wrap');
    const divider = document.getElementById('chambers-divider');
    const handle = document.getElementById('chambers-handle');
    const slider = document.getElementById('chambers-slider');
    const rollBtn = document.getElementById('chambers-roll-btn');

    function setChambersColor(idx, manual) {
      if (manual) { cManual = true; if (cPill) cPill.style.display = 'none'; }
      cIdx = idx;
      const c = chColors[idx];
      if (c.hex === 'reset') {
        cMask.setAttribute('fill-opacity', '0');
      } else {
        cMask.setAttribute('fill', c.hex);
        cMask.setAttribute('fill-opacity', '0.88');
      }
      if (cName) cName.textContent = c.name;
      if (cAfterLbl) cAfterLbl.textContent = c.name;
      cBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
    }
    function setWipe(pct) {
      const clamped = Math.max(5, Math.min(95, Number(pct)));
      beforeWrap.style.clipPath = 'inset(0 ' + (100 - clamped) + '% 0 0)';
      divider.style.left = clamped + '%';
      handle.style.left = clamped + '%';
      if (slider) slider.value = clamped;
    }
    function fromX(clientX) {
      const rect = chambersStage.getBoundingClientRect();
      setWipe(((clientX - rect.left) / rect.width) * 100);
    }
    chambersStage.addEventListener('pointerdown', e => { dragging = true; chambersStage.setPointerCapture(e.pointerId); fromX(e.clientX); });
    chambersStage.addEventListener('pointermove', e => { if (dragging) fromX(e.clientX); });
    chambersStage.addEventListener('pointerup', () => { dragging = false; });
    chambersStage.addEventListener('pointercancel', () => { dragging = false; });
    if (slider) slider.addEventListener('input', e => setWipe(e.target.value));
    if (rollBtn) rollBtn.addEventListener('click', () => {
      let cur = 90; setWipe(cur);
      const t = setInterval(() => { cur -= 3; if (cur <= 14) { setWipe(14); clearInterval(t); } else setWipe(cur); }, 20);
    });
    cBtns.forEach((b, i) => b.addEventListener('click', () => setChambersColor(i, true)));
    setInterval(() => {
      if (!cManual && curSlide === 0) setChambersColor((cIdx + 1) % chColors.length, false);
    }, 2600);
  }

  // TORO Interactive Bright Exterior House Painter (Auto-rotates until clicked)
  const toroMask = document.getElementById('toro-siding-mask');
  if (toroMask) {
    const sidingColors = [
      { hex: 'reset',   dot: '#EFECE3', name: 'Sugar Land Cream' },
      { hex: '#CFE2EE', dot: '#A6CBE3', name: 'Gulf Sky Blue'    },
      { hex: '#C8D6C5', dot: '#9FB79B', name: 'Texas Sage'       },
      { hex: '#D7CBB8', dot: '#C9B69A', name: 'Warm Sand'        },
      { hex: '#B8C3CE', dot: '#8E9FAF', name: 'Harbor Gray'      }
    ];
    const doorColors = [
      { hex: 'reset',   dot: '#1D3B5E', name: 'Classic Navy' },
      { hex: '#00A2FC', dot: '#00A2FC', name: 'Toro Blue'    },
      { hex: '#C92A2A', dot: '#C92A2A', name: 'Barn Red'     },
      { hex: '#F4B400', dot: '#F4B400', name: 'Sun Gold'     },
      { hex: '#2B6E4B', dot: '#2B6E4B', name: 'Pine Green'   }
    ];
    const shutterColors = [
      { hex: 'reset',   dot: '#262C34', name: 'Charcoal'    },
      { hex: '#0076BC', dot: '#0076BC', name: 'Cobalt Blue' },
      { hex: '#2D5A43', dot: '#2D5A43', name: 'Forest'      },
      { hex: '#7A3E2D', dot: '#7A3E2D', name: 'Cedar Brown' }
    ];
    let tSiding = 1, tManual = false, tWeathered = false;
    const tDoorMask = document.getElementById('toro-door-mask');
    const tShutGrp = document.getElementById('toro-shutters-group');
    const tPhoto = document.getElementById('toro-base-photo');
    const tPill = document.getElementById('toro-auto-pill');
    const tWeatherBtn = document.getElementById('toro-weather-btn');
    const sBtns = document.querySelectorAll('[data-toro-siding]');
    const dBtns = document.querySelectorAll('[data-toro-door]');
    const shBtns = document.querySelectorAll('[data-toro-shutter]');

    function stopAuto() { tManual = true; if (tPill) tPill.style.display = 'none'; }
    function setSiding(i, manual) {
      if (manual) stopAuto();
      tSiding = i;
      const c = sidingColors[i];
      if (c.hex === 'reset') toroMask.setAttribute('fill-opacity', '0');
      else { toroMask.setAttribute('fill', c.hex); toroMask.setAttribute('fill-opacity', '0.92'); }
      document.getElementById('toro-pill-siding').textContent = c.name;
      document.getElementById('toro-pill-siding-dot').style.background = c.dot;
      sBtns.forEach((b, idx) => b.classList.toggle('active', idx === i));
      triggerRoller('toro-roller', c.dot);
      if (tWeathered) toggleWeather();
    }
    function setDoor(i, manual) {
      if (manual) stopAuto();
      const c = doorColors[i];
      if (c.hex === 'reset') tDoorMask.setAttribute('fill-opacity', '0');
      else { tDoorMask.setAttribute('fill', c.hex); tDoorMask.setAttribute('fill-opacity', '0.95'); }
      document.getElementById('toro-pill-door').textContent = c.name;
      document.getElementById('toro-pill-door-dot').style.background = c.dot;
      dBtns.forEach((b, idx) => b.classList.toggle('active', idx === i));
    }
    function setShutters(i, manual) {
      if (manual) stopAuto();
      const c = shutterColors[i];
      if (c.hex === 'reset') tShutGrp.setAttribute('fill-opacity', '0');
      else { tShutGrp.setAttribute('fill', c.hex); tShutGrp.setAttribute('fill-opacity', '0.88'); }
      document.getElementById('toro-pill-shutter').textContent = c.name;
      document.getElementById('toro-pill-shutter-dot').style.background = c.dot;
      shBtns.forEach((b, idx) => b.classList.toggle('active', idx === i));
    }
    function toggleWeather() {
      stopAuto();
      tWeathered = !tWeathered;
      tPhoto.classList.toggle('toro-weathered', tWeathered);
      if (tWeatherBtn) tWeatherBtn.textContent = tWeathered ? 'Tap to Roll Fresh Paint Back On' : 'Compare: See Sun-Faded Before Look';
    }
    sBtns.forEach((b, i) => b.addEventListener('click', () => setSiding(i, true)));
    dBtns.forEach((b, i) => b.addEventListener('click', () => setDoor(i, true)));
    shBtns.forEach((b, i) => b.addEventListener('click', () => setShutters(i, true)));
    if (tWeatherBtn) tWeatherBtn.addEventListener('click', toggleWeather);
    setInterval(() => {
      if (!tManual && curSlide === 0) {
        const nxt = (tSiding + 1) % sidingColors.length;
        setSiding(nxt, false);
        setDoor(nxt % doorColors.length, false);
      }
    }, 2600);
  }

  // Gallery Filter on Our Work page
  const filterBtns = document.querySelectorAll('[data-work-filter]');
  const workCards = document.querySelectorAll('[data-work-cat]');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-work-filter');
        filterBtns.forEach(b => b.classList.toggle('active', b === btn));
        workCards.forEach(c => {
          const match = (cat === 'all' || c.getAttribute('data-work-cat') === cat);
          c.style.display = match ? '' : 'none';
        });
      });
    });
  }
})();