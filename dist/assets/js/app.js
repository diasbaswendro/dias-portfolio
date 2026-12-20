(function () {
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useMemo = React.useMemo;
  var useRef = React.useRef;

  var DATA = window.PORTFOLIO_DATA;
  var I = window.Icons;

  /* Fallback ikon Monitor agar tetap aman jika icons.js belum punya I.Monitor */
  function MonitorIcon(props) {
    var size = (props && props.size) || 15;
    return h(
      'svg',
      {
        xmlns: 'http://www.w3.org/2000/svg',
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.85,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': 'true'
      },
      h('rect', { width: '20', height: '14', x: '2', y: '3', rx: '2' }),
      h('line', { x1: '8', x2: '16', y1: '21', y2: '21' }),
      h('line', { x1: '12', x2: '12', y1: '17', y2: '21' })
    );
  }

  function getSystemDark() {
    return Boolean(
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    );
  }

  function SiteHeader(props) {
    var lang = props.lang;
    var setLang = props.setLang;
    var themeMode = props.themeMode;
    var setThemeMode = props.setThemeMode;
    var t = props.t;
    var meta = props.meta;
    var onScrollTo = props.onScrollTo;
    var activeSection = props.activeSection;
    var mobileOpen = props.mobileOpen;
    var setMobileOpen = props.setMobileOpen;

    var _hidden = useState(false);
    var isHidden = _hidden[0];
    var setIsHidden = _hidden[1];

    var _scrolled = useState(false);
    var isScrolled = _scrolled[0];
    var setIsScrolled = _scrolled[1];

    var _progress = useState(0);
    var progress = _progress[0];
    var setProgress = _progress[1];

    var lastYRef = useRef(0);
    var mobileOpenRef = useRef(mobileOpen);
    mobileOpenRef.current = mobileOpen;

    /* Autohide header on scroll down, reappear immediately on scroll up */
    useEffect(function () {
      var ticking = false;

      function update() {
        var y = window.scrollY || window.pageYOffset || 0;
        var docH = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);
        setIsScrolled(y > 24);

        if (mobileOpenRef.current || y <= 76) {
          setIsHidden(false);
        } else {
          var delta = y - lastYRef.current;
          if (delta > 6) {
            setIsHidden(true);
          } else if (delta < -5) {
            setIsHidden(false);
          }
        }
        lastYRef.current = y;
        ticking = false;
      }

      function onScroll() {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      }

      lastYRef.current = window.scrollY || 0;
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      return function () { window.removeEventListener('scroll', onScroll); };
    }, []);

    useEffect(function () {
      if (mobileOpen) setIsHidden(false);
    }, [mobileOpen]);

    var links = [
      ['about', t.nav.about],
      ['atlas', t.nav.atlas],
      ['projects', t.nav.projects],
      ['experience', t.nav.experience],
      ['skills', t.nav.skills],
      ['contact', t.nav.contact]
    ];

    var nextTheme = themeMode === 'system'
      ? 'light'
      : (themeMode === 'light' ? 'dark' : 'system');

    var themeLabels = {
      system: lang === 'id'
        ? 'Tema: Ikut sistem (klik untuk Terang)'
        : 'Theme: System (click for Light)',
      light: lang === 'id'
        ? 'Tema: Terang (klik untuk Gelap)'
        : 'Theme: Light (click for Dark)',
      dark: lang === 'id'
        ? 'Tema: Gelap (klik untuk Sistem)'
        : 'Theme: Dark (click for System)'
    };

    var themeIcon = themeMode === 'system'
      ? (I.Monitor ? h(I.Monitor, { size: 15 }) : h(MonitorIcon, { size: 15 }))
      : (themeMode === 'light' ? h(I.Sun, { size: 15 }) : h(I.Moon, { size: 15 }));

    var cls = 'site-header' + (isScrolled ? ' is-scrolled' : '') + (isHidden ? ' is-hidden' : '');

    return h(
      'header',
      { className: cls },
      h(
        'div',
        { className: 'container header-inner' },
        h(
          'button',
          { type: 'button', className: 'brand-btn', onClick: function () { onScrollTo('about'); }, 'aria-label': meta.name },
          h(
            'span',
            { className: 'brand-mark brand-mark--logo', 'aria-hidden': 'true' },
            h('img', {
              src: './assets/img/brand-logo.png',
              alt: '',
              width: 28,
              height: 28
            })
          ),
          h(
            'span',
            { className: 'brand-text' },
            h('span', { className: 'brand-name' }, meta.shortBrand),
            h('span', { className: 'brand-sub' }, meta.locationCoordLabel)
          )
        ),

        h(
          'nav',
          { className: 'header-nav', 'aria-label': 'Primary' },
          links.map(function (pair) {
            return h(
              'button',
              {
                key: pair[0],
                type: 'button',
                className: 'nav-link' + (activeSection === pair[0] ? ' is-active' : ''),
                onClick: function () { onScrollTo(pair[0]); }
              },
              pair[1]
            );
          })
        ),

        h(
          'div',
          { className: 'header-actions' },
          h(
            'button',
            {
              type: 'button',
              className: 'icon-chip',
              onClick: function () { setLang(lang === 'id' ? 'en' : 'id'); },
              title: 'Switch language / Ganti bahasa'
            },
            h(I.Globe, { size: 13 }),
            h('span', { className: lang === 'id' ? 'lang-active' : 'lang-dim' }, 'ID'),
            h('span', { className: 'lang-dim' }, '/'),
            h('span', { className: lang === 'en' ? 'lang-active' : 'lang-dim' }, 'EN')
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'icon-chip icon-chip--square',
              onClick: function () { setThemeMode(nextTheme); },
              title: themeLabels[themeMode],
              'aria-label': themeLabels[themeMode]
            },
            themeIcon
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'header-cta',
              onClick: function () { onScrollTo('contact'); }
            },
            h('span', null, t.nav.cta),
            h(I.ArrowUpRight, { size: 13 })
          ),
          h(
            'button',
            {
              type: 'button',
              className: 'mobile-toggle',
              onClick: function () { setMobileOpen(!mobileOpen); },
              'aria-label': 'Toggle navigation menu',
              'aria-expanded': mobileOpen ? 'true' : 'false'
            },
            mobileOpen ? h(I.X, { size: 16 }) : h(I.Menu, { size: 16 })
          )
        )
      ),

      mobileOpen
        ? h(
            'nav',
            { className: 'mobile-drawer', 'aria-label': 'Mobile navigation' },
            links.map(function (pair) {
              return h(
                'button',
                {
                  key: pair[0],
                  type: 'button',
                  className: 'mobile-nav-link',
                  onClick: function () { onScrollTo(pair[0]); }
                },
                pair[1]
              );
            })
          )
        : null,

      h(
        'div',
        { className: 'scroll-progress-track', 'aria-hidden': 'true' },
        h('div', { className: 'scroll-progress-bar', style: { width: progress + '%' } })
      )
    );
  }

  function App() {
    /* 3-mode tema: system -> light -> dark */
    var _themeMode = useState(function () {
      try {
        var saved = localStorage.getItem('db_theme_mode');
        return (saved === 'light' || saved === 'dark') ? saved : 'system';
      } catch (e) { return 'system'; }
    });
    var themeMode = _themeMode[0];
    var setThemeMode = _themeMode[1];

    var _sysDark = useState(getSystemDark);
    var sysDark = _sysDark[0];
    var setSysDark = _sysDark[1];

    var dark = themeMode === 'system' ? sysDark : themeMode === 'dark';

    /* Default bahasa EN */
    var _lang = useState(function () {
      try {
        var saved = localStorage.getItem('db_lang');
        return saved === 'id' ? 'id' : 'en';
      } catch (e) { return 'en'; }
    });
    var lang = _lang[0];
    var setLang = _lang[1];

    var _filter = useState(0);
    var activeFilter = _filter[0];
    var setActiveFilter = _filter[1];

    var _modal = useState(null);
    var selectedProject = _modal[0];
    var setSelectedProject = _modal[1];

    var _openExp = useState('terralink');
    var openExpId = _openExp[0];
    var setOpenExpId = _openExp[1];

    var _expSort = useState('newest');
    var expSort = _expSort[0];
    var setExpSort = _expSort[1];

    var _mobile = useState(false);
    var mobileOpen = _mobile[0];
    var setMobileOpen = _mobile[1];

    var _activeSec = useState('about');
    var activeSection = _activeSec[0];
    var setActiveSection = _activeSec[1];

    var _toast = useState('');
    var toastMsg = _toast[0];
    var setToastMsg = _toast[1];

    var _name = useState('');
    var msgName = _name[0];
    var setMsgName = _name[1];

    var _email = useState('');
    var msgEmail = _email[0];
    var setMsgEmail = _email[1];

    var _subject = useState('');
    var msgSubject = _subject[0];
    var setMsgSubject = _subject[1];

    var _body = useState('');
    var msgBody = _body[0];
    var setMsgBody = _body[1];

    var _sending = useState(false);
    var isSending = _sending[0];
    var setIsSending = _sending[1];

    var _formStatus = useState('');
    var formStatus = _formStatus[0];
    var setFormStatus = _formStatus[1];

    var t = DATA.content[lang];
    var meta = DATA.meta;

    /* Dengarkan perubahan preferensi dark/light sistem operasi */
    useEffect(function () {
      if (!window.matchMedia) return;
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var handler = function (ev) { setSysDark(ev.matches); };
      if (mq.addEventListener) mq.addEventListener('change', handler);
      else if (mq.addListener) mq.addListener(handler);
      return function () {
        if (mq.removeEventListener) mq.removeEventListener('change', handler);
        else if (mq.removeListener) mq.removeListener(handler);
      };
    }, []);

    /* Terapkan atribut data-theme, warna address bar browser & simpan pilihan */
    useEffect(function () {
      document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
      var metaTag = document.getElementById('meta-theme-color');
      if (metaTag) metaTag.setAttribute('content', dark ? '#041421' : '#E6F4F7');
      try { localStorage.setItem('db_theme_mode', themeMode); } catch (e) {}
    }, [dark, themeMode]);

    useEffect(function () {
      document.documentElement.setAttribute('lang', lang);
      try { localStorage.setItem('db_lang', lang); } catch (e) {}
    }, [lang]);

    /* Escape closes modal & mobile drawer */
    useEffect(function () {
      function onKey(e) {
        if (e.key === 'Escape') {
          setSelectedProject(null);
          setMobileOpen(false);
        }
      }
      window.addEventListener('keydown', onKey);
      return function () { window.removeEventListener('keydown', onKey); };
    }, []);

    /* Lock body scroll while case study modal open */
    useEffect(function () {
      document.body.style.overflow = selectedProject ? 'hidden' : '';
      return function () { document.body.style.overflow = ''; };
    }, [selectedProject]);

    /* Active nav highlight via IntersectionObserver */
    useEffect(function () {
      var ids = ['about', 'atlas', 'projects', 'experience', 'skills', 'contact'];
      if (!('IntersectionObserver' in window)) return;
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        { rootMargin: '-32% 0px -56% 0px', threshold: 0.05 }
      );
      ids.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) observer.observe(el);
      });
      return function () { observer.disconnect(); };
    }, []);

    function showToast(msg) {
      setToastMsg(msg);
      setTimeout(function () { setToastMsg(''); }, 2800);
    }

    function scrollTo(id) {
      setMobileOpen(false);
      var el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    function handleCopyEmail() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(meta.email).catch(function () {});
      }
      showToast(t.contact.copied);
    }

    function openMailtoFallback() {
      var subj = encodeURIComponent(msgSubject || 'Diskusi Geospatial & Data Engineering');
      var greeting = lang === 'id' ? 'Halo Dias,' : 'Hi Dias,';
      var closing = lang === 'id' ? 'Salam,' : 'Best regards,';
      var text = encodeURIComponent(
        greeting + '\n\n' + (msgBody || '...') + '\n\n' + closing + '\n' + (msgName || '')
      );
      window.location.href = 'mailto:' + meta.email + '?subject=' + subj + '&body=' + text;
    }

    function handleContactSubmit(e) {
      e.preventDefault();
      if (!msgBody.trim()) return;
      setIsSending(true);
      setFormStatus('');

      /* Attempts Flask /api/contact or Cloudflare Pages Function first, falls back cleanly to mailto: */
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: msgName,
          email: msgEmail,
          subject: msgSubject,
          message: msgBody
        })
      })
        .then(function (resp) {
          if (resp.ok) {
            setFormStatus(t.contact.sentApi);
            showToast(t.contact.sentApi);
            setMsgName('');
            setMsgEmail('');
            setMsgSubject('');
            setMsgBody('');
          } else {
            throw new Error('fallback');
          }
        })
        .catch(function () {
          setFormStatus(t.contact.sentMailto);
          openMailtoFallback();
        })
        .finally(function () {
          setIsSending(false);
        });
    }

    var filterLabel = t.projectsSection.filters[activeFilter] || t.projectsSection.filters[0];
    var filteredProjects = useMemo(function () {
      if (activeFilter === 0) return t.projects;
      return t.projects.filter(function (p) { return p.category === filterLabel; });
    }, [activeFilter, filterLabel, t.projects]);

    var orderedExperiences = useMemo(function () {
      var list = t.experiences.slice();
      list.sort(function (a, b) {
        return expSort === 'oldest' ? a.order - b.order : b.order - a.order;
      });
      return list;
    }, [t.experiences, expSort]);

    function renderSkillIcon(name) {
      if (name === 'layers') return h(I.Layers, { size: 17 });
      if (name === 'database') return h(I.Database, { size: 17 });
      if (name === 'cpu') return h(I.Cpu, { size: 17 });
      return h(I.Compass, { size: 17 });
    }

    function renderProjectLinkIcon(iconName) {
      if (iconName === 'youtube' && I.Youtube) return h(I.Youtube, { size: 13 });
      if (iconName === 'tiktok' && I.Tiktok) return h(I.Tiktok, { size: 13 });
      if (iconName === 'instagram' && I.Instagram) return h(I.Instagram, { size: 13 });
      if (iconName === 'lynk' && I.ShoppingBag) return h(I.ShoppingBag, { size: 13 });
      return h(I.ExternalLink, { size: 12 });
    }

    function renderProjectLinks(links, inModal) {
      if (!links || !links.length) return null;
      return h(
        'div',
        { className: 'project-links-row' + (inModal ? ' is-modal' : '') },
        links.map(function (lnk) {
          return h(
            'a',
            {
              key: lnk.url,
              href: lnk.url,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'project-ext-link',
              onClick: function (e) { e.stopPropagation(); }
            },
            renderProjectLinkIcon(lnk.icon),
            h('span', null, lnk.label),
            h(I.ArrowUpRight, { size: 11 })
          );
        })
      );
    }

    return h(
      'div',
      null,
      /* RIVER CONTOUR PARALLAX BACKDROP (HULU -> HILIR) */
      window.RiverContourBackdrop
        ? h(window.RiverContourBackdrop, { dark: dark, lang: lang })
        : null,

      /* AUTOHIDE STICKY HEADER */
      h(SiteHeader, {
        lang: lang,
        setLang: setLang,
        dark: dark,
        themeMode: themeMode,
        setThemeMode: setThemeMode,
        t: t,
        meta: meta,
        onScrollTo: scrollTo,
        activeSection: activeSection,
        mobileOpen: mobileOpen,
        setMobileOpen: setMobileOpen
      }),

      h(
        'main',
        { className: 'main-content' },

        /* HERO SECTION */
        h(
          'section',
          { id: 'about', className: 'hero' },
          h(
            'svg',
            { className: 'hero-bg-svg', viewBox: '0 0 1440 540', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
            h(
              'defs',
              null,
              h(
                'pattern',
                { id: 'heroGrid', width: 72, height: 72, patternUnits: 'userSpaceOnUse' },
                h('path', { d: 'M 72 0 L 0 0 0 72', fill: 'none', stroke: 'var(--grid-line)', strokeWidth: 1 })
              )
            ),
            h('rect', { width: '100%', height: '100%', fill: 'url(#heroGrid)' }),
            h(
              'g',
              { fill: 'none', stroke: 'var(--contour-line)', strokeWidth: 1.2 },
              h('path', { d: 'M-60,180 C240,70 520,260 840,140 C1120,30 1280,200 1510,120' }),
              h('path', { d: 'M-60,255 C280,150 560,330 890,210 C1170,110 1320,275 1510,198' }),
              h('path', { d: 'M-60,340 C310,235 600,400 940,285 C1210,195 1350,350 1510,280' }),
              h('path', { d: 'M-60,425 C340,320 630,475 980,365 C1240,280 1370,425 1510,365' })
            )
          ),
          h(
            'div',
            { className: 'container hero-inner' },
            h(
              'div',
              null,
              h('div', { className: 'hero-kicker' }, t.hero.kicker),
              h(
                'h1',
                { className: 'hero-title' },
                t.hero.headlineStart + ' ',
                h('span', { className: 'serif-italic' }, t.hero.headlineItalic)
              ),
              h('p', { className: 'hero-desc' }, t.hero.subheadline),
              h(
                'div',
                { className: 'hero-actions' },
                h(
                  'button',
                  { type: 'button', className: 'btn btn-primary', onClick: function () { scrollTo('atlas'); } },
                  h(I.MapPin, { size: 15 }),
                  h('span', null, t.hero.primaryCta)
                ),
                h(
                  'button',
                  { type: 'button', className: 'btn btn-secondary', onClick: function () { scrollTo('projects'); } },
                  h('span', null, t.hero.secondaryCta),
                  h(I.ArrowUpRight, { size: 15 })
                )
              ),
              h(
                'div',
                { className: 'hero-links' },
                h(
                  'a',
                  { href: meta.linkedin, target: '_blank', rel: 'noopener noreferrer', className: 'text-link' },
                  h(I.Linkedin, { size: 15 }),
                  h('span', null, t.hero.linkedin)
                ),
                h(
                  'a',
                  { href: 'mailto:' + meta.email, className: 'text-link' },
                  h(I.Mail, { size: 15 }),
                  h('span', { className: 'mono' }, meta.email)
                )
              )
            ),

            h(
              'div',
              { className: 'hero-aside' },
              h(
                'figure',
                { className: 'hero-portrait' },
                h(
                  'div',
                  { className: 'hero-portrait-ring' },
                  h('img', {
                    src: './assets/img/profile-dias.png',
                    alt: meta.name + ' — GIS Senior Engineer',
                    width: 512,
                    height: 512,
                    loading: 'eager',
                    decoding: 'async'
                  })
                ),
                h('figcaption', { className: 'hero-portrait-caption' }, meta.name)
              ),

              h(
                'aside',
                { className: 'hero-ledger' },
                h('div', { className: 'hero-ledger-title' }, t.hero.noteTitle),
                h(
                  'div',
                  { className: 'hero-ledger-list' },
                  t.hero.noteItems.map(function (item) {
                    return h(
                      'div',
                      { key: item.k, className: 'hero-ledger-row' },
                      h('span', { className: 'ledger-k' }, item.k),
                      h('span', { className: 'ledger-v' }, item.v)
                    );
                  })
                )
              )
            )
          )
        ),

        /* TRUSTED ORGS & IMPACT METRICS */
        h(
          'section',
          { className: 'stats-band' },
          h(
            'div',
            { className: 'container' },
            h(
              'div',
              { className: 'orgs-strip' },
              h('span', { className: 'orgs-label' }, t.trusted),
              h(
                'div',
                { className: 'orgs-list' },
                DATA.organizations.map(function (org) {
                  return h('span', { key: org, className: 'org-item' }, org);
                })
              )
            ),
            h(
              'div',
              { className: 'metrics-grid' },
              t.metrics.map(function (m, idx) {
                return h(
                  'div',
                  { key: idx, className: 'metric-cell' },
                  h('div', { className: 'metric-value ' + m.accent }, m.value),
                  h('div', { className: 'metric-label' }, m.label),
                  h('div', { className: 'metric-desc' }, m.desc)
                );
              })
            )
          )
        ),

        /* 01 — OPENFREEMAP CAREER TIMELINE ATLAS */
        h(window.CareerMapSection, {
          locations: DATA.careerMapLocations,
          lang: lang,
          t: t.atlasSection,
          dark: dark,
          openFreeMapUrl: meta.openFreeMapUrl
        }),

        /* 02 — CASE STUDIES */
        h(
          'section',
          { id: 'projects', className: 'section' },
          h(
            'div',
            { className: 'container' },
            h(
              'div',
              { className: 'section-header section-header--split' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'section-eyebrow' },
                  h('span', { className: 'section-index' }, t.projectsSection.index),
                  h('span', null, '/'),
                  h('span', null, t.projectsSection.eyebrow)
                ),
                h('h2', { className: 'section-title' }, t.projectsSection.title),
                h('p', { className: 'section-subtitle' }, t.projectsSection.subtitle)
              ),
              h(
                'div',
                { className: 'filter-tabs', role: 'tablist' },
                t.projectsSection.filters.map(function (f, idx) {
                  return h(
                    'button',
                    {
                      key: f,
                      type: 'button',
                      role: 'tab',
                      'aria-selected': activeFilter === idx ? 'true' : 'false',
                      className: 'filter-tab' + (activeFilter === idx ? ' is-active' : ''),
                      onClick: function () { setActiveFilter(idx); }
                    },
                    f
                  );
                })
              )
            ),

            h(
              'div',
              { className: 'projects-grid' },
              filteredProjects.map(function (proj, idx) {
                var isFlagship = proj.featured && activeFilter === 0 && idx === 0;
                var isWide = proj.layout === 'wide' && activeFilter === 0;
                var cardCls = 'project-card'
                  + (isFlagship ? ' is-flagship' : '')
                  + (isWide ? ' is-wide' : '');
                return h(
                  'article',
                  {
                    key: proj.id,
                    role: 'button',
                    tabIndex: 0,
                    className: cardCls,
                    onClick: function () { setSelectedProject(proj); },
                    onKeyDown: function (e) {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(proj);
                      }
                    }
                  },
                  h(
                    'div',
                    { className: 'project-visual-wrap' },
                    h(window.ProjectVisual, { type: proj.visualType, dark: dark })
                  ),
                  h(
                    'div',
                    { className: 'project-card-content' },
                    h(
                      'div',
                      { className: 'project-body' },
                      h(
                        'div',
                        { className: 'project-meta' },
                        h('span', { className: 'tag-cat' }, proj.category),
                        h('span', { className: 'tag-badge' }, proj.badge)
                      ),
                      h('h3', { className: 'project-title' }, proj.title),
                      h('p', { className: 'project-summary' }, proj.summary),
                      renderProjectLinks(proj.links, false)
                    ),
                    h(
                      'div',
                      { className: 'project-footer' },
                      h(
                        'div',
                        { className: 'stack-row' },
                        proj.stack.slice(0, (isFlagship || isWide) ? 6 : 3).map(function (tech) {
                          return h('span', { key: tech, className: 'stack-chip' }, tech);
                        })
                      ),
                      h(
                        'span',
                        { className: 'project-cta' },
                        h('span', null, t.projectsSection.viewDetail),
                        h(I.ArrowUpRight, { size: 13 })
                      )
                    )
                  )
                );
              })
            ),

            /* Editorial AngelHack Highlight */
            h(
              'div',
              { className: 'spotlight-band' },
              h('div', { className: 'spotlight-icon' }, h(I.Award, { size: 20 })),
              h(
                'div',
                null,
                h('div', { className: 'spotlight-kicker' }, t.spotlight.badge),
                h('h3', { className: 'spotlight-title' }, t.spotlight.title),
                h('p', { className: 'spotlight-desc' }, t.spotlight.desc)
              )
            )
          )
        ),

        /* 03 — EXPERIENCE & EDUCATION */
        h(
          'section',
          { id: 'experience', className: 'section' },
          h(
            'div',
            { className: 'container' },
            h(
              'div',
              { className: 'section-header section-header--split' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'section-eyebrow' },
                  h('span', { className: 'section-index' }, t.experienceSection.index),
                  h('span', null, '/'),
                  h('span', null, t.experienceSection.eyebrow)
                ),
                h('h2', { className: 'section-title' }, t.experienceSection.title),
                h('p', { className: 'section-subtitle' }, t.experienceSection.subtitle)
              ),
              h(
                'div',
                { className: 'sort-toggle', role: 'group', 'aria-label': 'Sort career history' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'sort-btn' + (expSort === 'newest' ? ' is-active' : ''),
                    onClick: function () { setExpSort('newest'); }
                  },
                  t.experienceSection.sortNewest
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'sort-btn' + (expSort === 'oldest' ? ' is-active' : ''),
                    onClick: function () { setExpSort('oldest'); }
                  },
                  t.experienceSection.sortOldest
                )
              )
            ),

            h(
              'div',
              { className: 'exp-layout' },
              h(
                'div',
                { className: 'exp-list' },
                orderedExperiences.map(function (exp) {
                  var isOpen = openExpId === exp.id;
                  return h(
                    'div',
                    { key: exp.id, className: 'exp-item' },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'exp-trigger',
                        'aria-expanded': isOpen ? 'true' : 'false',
                        onClick: function () { setOpenExpId(isOpen ? '' : exp.id); }
                      },
                      h(
                        'div',
                        null,
                        h(
                          'div',
                          { className: 'exp-role-row' },
                          h('span', { className: 'exp-role' }, exp.role),
                          exp.current
                            ? h('span', { className: 'exp-badge-current' }, t.experienceSection.currentBadge)
                            : null
                        ),
                        h('div', { className: 'exp-company' }, exp.company),
                        h('div', { className: 'exp-meta' }, exp.period + ' · ' + exp.location)
                      ),
                      h(
                        'span',
                        { className: 'exp-chevron' },
                        isOpen ? h(I.ChevronUp, { size: 15 }) : h(I.ChevronDown, { size: 15 })
                      )
                    ),
                    isOpen
                      ? h(
                          'div',
                          { className: 'exp-panel' },
                          h(
                            'ul',
                            { className: 'exp-bullets' },
                            exp.bullets.map(function (b, bi) {
                              return h('li', { key: bi }, b);
                            })
                          )
                        )
                      : null
                  );
                })
              ),

              h(
                'aside',
                { className: 'edu-card' },
                h(
                  'div',
                  { className: 'edu-header' },
                  h('div', { className: 'edu-icon' }, h(I.GraduationCap, { size: 20 })),
                  h(
                    'div',
                    null,
                    h('div', { className: 'edu-label' }, t.experienceSection.educationTitle),
                    h('h3', { className: 'edu-school' }, t.experienceSection.eduSchool)
                  )
                ),
                h('div', { className: 'edu-degree' }, t.experienceSection.eduDegree),
                h('div', { className: 'edu-meta' }, t.experienceSection.eduLocation),
                h('div', { className: 'edu-year' }, t.experienceSection.eduYear)
              )
            )
          )
        ),

        /* 04 — SKILLS MATRIX */
        h(
          'section',
          { id: 'skills', className: 'section' },
          h(
            'div',
            { className: 'container' },
            h(
              'div',
              { className: 'section-header' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'section-eyebrow' },
                  h('span', { className: 'section-index' }, t.skillsSection.index),
                  h('span', null, '/'),
                  h('span', null, t.skillsSection.eyebrow)
                ),
                h('h2', { className: 'section-title' }, t.skillsSection.title),
                h('p', { className: 'section-subtitle' }, t.skillsSection.subtitle)
              )
            ),

            h(
              'div',
              { className: 'skills-grid' },
              t.skillGroups.map(function (group) {
                return h(
                  'div',
                  { key: group.title, className: 'skill-cell' },
                  h(
                    'div',
                    { className: 'skill-cell-head' },
                    h('span', { className: 'skill-icon' }, renderSkillIcon(group.icon)),
                    h('h3', { className: 'skill-group-title' }, group.title)
                  ),
                  h(
                    'div',
                    { className: 'skill-tags' },
                    group.items.map(function (it) {
                      return h(
                        'span',
                        { key: it.name, className: 'skill-tag' },
                        h('span', null, it.name),
                        it.level ? h('span', { className: 'skill-level' }, it.level) : null
                      );
                    })
                  )
                );
              })
            )
          )
        ),

        /* 05 — CONTACT */
        h(
          'section',
          { id: 'contact', className: 'contact-section' },
          h(
            'div',
            { className: 'container' },
            h(
              'div',
              { className: 'contact-grid' },
              h(
                'div',
                null,
                h(
                  'div',
                  { className: 'section-eyebrow' },
                  h('span', { className: 'section-index' }, t.contact.index),
                  h('span', null, '/'),
                  h('span', null, t.contact.eyebrow)
                ),
                h('h2', { className: 'contact-title' }, t.contact.title),
                h('p', { className: 'contact-desc' }, t.contact.subtitle),
                h(
                  'div',
                  { className: 'contact-buttons' },
                  h(
                    'button',
                    { type: 'button', className: 'btn btn-primary', onClick: handleCopyEmail },
                    h(I.Copy, { size: 15 }),
                    h('span', null, t.contact.copyEmail + ' (' + meta.email + ')')
                  ),
                  h(
                    'a',
                    { href: meta.linkedin, target: '_blank', rel: 'noopener noreferrer', className: 'btn btn-secondary' },
                    h(I.Linkedin, { size: 15 }),
                    h('span', null, t.contact.openLinkedin)
                  )
                ),
                h('p', { className: 'contact-note' }, t.contact.referenceNote)
              ),

              h(
                'form',
                { className: 'contact-form', onSubmit: handleContactSubmit },
                h('h3', { className: 'form-title' }, t.contact.formTitle),
                h('input', {
                  type: 'text',
                  className: 'form-input',
                  value: msgName,
                  onChange: function (e) { setMsgName(e.target.value); },
                  placeholder: t.contact.namePlaceholder
                }),
                h('input', {
                  type: 'email',
                  className: 'form-input',
                  value: msgEmail,
                  onChange: function (e) { setMsgEmail(e.target.value); },
                  placeholder: t.contact.emailPlaceholder
                }),
                h('input', {
                  type: 'text',
                  className: 'form-input',
                  value: msgSubject,
                  onChange: function (e) { setMsgSubject(e.target.value); },
                  placeholder: t.contact.subjectPlaceholder
                }),
                h('textarea', {
                  className: 'form-textarea',
                  value: msgBody,
                  onChange: function (e) { setMsgBody(e.target.value); },
                  placeholder: t.contact.messagePlaceholder,
                  required: true
                }),
                h(
                  'button',
                  { type: 'submit', className: 'btn btn-primary', disabled: isSending },
                  h(I.Send, { size: 14 }),
                  h('span', null, isSending ? t.contact.sending : t.contact.sendBtn)
                ),
                formStatus ? h('p', { className: 'form-status' }, formStatus) : null
              )
            )
          )
        )
      ),

      h(
        'footer',
        { className: 'site-footer' },
        h('div', { className: 'container' }, t.contact.footer)
      ),

      /* Toast */
      toastMsg
        ? h('div', { className: 'toast', role: 'status' }, h(I.Check, { size: 14 }), h('span', null, toastMsg))
        : null,

      /* Case Study Detail Modal */
      selectedProject
        ? h(
            'div',
            { className: 'modal-backdrop', onClick: function () { setSelectedProject(null); } },
            h(
              'div',
              {
                className: 'modal-panel',
                role: 'dialog',
                'aria-modal': 'true',
                onClick: function (e) { e.stopPropagation(); }
              },
              h(
                'button',
                {
                  type: 'button',
                  className: 'modal-close',
                  onClick: function () { setSelectedProject(null); },
                  'aria-label': t.projectsSection.modal.close
                },
                h(I.X, { size: 16 })
              ),
              h(
                'div',
                { className: 'project-meta' },
                h('span', { className: 'tag-cat' }, selectedProject.category),
                h('span', { className: 'tag-badge' }, selectedProject.badge)
              ),
              h('h3', { className: 'modal-title' }, selectedProject.title),
              h('p', { className: 'modal-text', style: { marginTop: '0.55rem' } }, selectedProject.summary),

              h(
                'div',
                { className: 'modal-block' },
                h('h4', { className: 'modal-label' }, t.projectsSection.modal.problem),
                h('p', { className: 'modal-text' }, selectedProject.problem)
              ),
              h(
                'div',
                { className: 'modal-block' },
                h('h4', { className: 'modal-label pine' }, t.projectsSection.modal.architecture),
                h(
                  'div',
                  { className: 'flow-grid' },
                  selectedProject.flow.map(function (node) {
                    return h(
                      'div',
                      { key: node.step, className: 'flow-node' },
                      h('div', { className: 'flow-step' }, node.step),
                      h('div', { className: 'flow-name' }, node.label),
                      h('div', { className: 'flow-desc' }, node.desc)
                    );
                  })
                )
              ),
              h(
                'div',
                { className: 'modal-block' },
                h('h4', { className: 'modal-label pine' }, t.projectsSection.modal.impact),
                h('p', { className: 'modal-text' }, selectedProject.impact)
              ),
              selectedProject.links && selectedProject.links.length
                ? h(
                    'div',
                    { className: 'modal-block' },
                    h('h4', { className: 'modal-label pine' }, lang === 'id' ? 'Tautan' : 'Links'),
                    renderProjectLinks(selectedProject.links, true)
                  )
                : null,
              h(
                'div',
                { className: 'modal-block' },
                h('h4', { className: 'modal-label hydro' }, t.projectsSection.modal.stack),
                h(
                  'div',
                  { className: 'stack-row' },
                  selectedProject.stack.map(function (s) {
                    return h('span', { key: s, className: 'stack-chip' }, s);
                  })
                )
              )
            )
          )
        : null
    );
  }

  var rootEl = document.getElementById('root');
  if (rootEl && window.ReactDOM && window.ReactDOM.createRoot) {
    window.ReactDOM.createRoot(rootEl).render(h(App));
  }
})();