(function () {
  var h = React.createElement;
  var useEffect = React.useEffect;
  var useRef = React.useRef;
  var useState = React.useState;

  function RiverContourBackdrop(props) {
    var dark = props.dark;
    var lang = props.lang;
    var layerRef = useRef(null);
    var _p = useState(0);
    var progress = _p[0];
    var setProgress = _p[1];

    useEffect(function () {
      var ticking = false;
      function update() {
        var doc = document.documentElement;
        var maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        var ratio = Math.min(1, Math.max(0, (window.scrollY || 0) / maxScroll));
        if (layerRef.current) {
          /* Geser vertikal SVG (220vh) dari puncak Hulu (0%) ke muara Hilir (-54%) */
          var translatePct = -(ratio * 54);
          layerRef.current.style.transform = 'translate3d(0, ' + translatePct.toFixed(3) + '%, 0)';
        }
        setProgress(ratio);
        ticking = false;
      }
      function onScroll() {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(update);
        }
      }
      update();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      return function () {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    }, []);

    var elev = Math.round(1240 - (1240 - 8) * Math.pow(progress, 0.85));
    var stage = progress < 0.30
      ? (lang === 'id' ? 'HULU' : 'UPSTREAM · HULU')
      : (progress < 0.72 ? (lang === 'id' ? 'TENGAH' : 'MIDSTREAM') : (lang === 'id' ? 'HILIR' : 'ESTUARY · HILIR'));

    /* Palet Hydrographic Paper-Cut (Light) & Deep River Contour (Dark) */
    var p = dark ? {
      base: '#041421',
      t1: '#061D2F',
      t2: '#092A42',
      t3: '#0D3856',
      t4: '#12496B',
      channelOuter: '#175A80',
      channelMid: '#1F749B',
      channelCore: '#3298B8',
      contour: 'rgba(127, 213, 226, 0.22)',
      contourSoft: 'rgba(127, 213, 226, 0.11)',
      grid: 'rgba(127, 213, 226, 0.045)',
      label: 'rgba(134, 209, 230, 0.38)'
    } : {
      base: '#E6F4F7',
      t1: '#D6ECF1',
      t2: '#C0E1E9',
      t3: '#A5D4DF',
      t4: '#86C3D2',
      channelOuter: '#5BA9BE',
      channelMid: '#2D8CA5',
      channelCore: '#0F6C82',
      contour: 'rgba(15, 108, 130, 0.24)',
      contourSoft: 'rgba(15, 108, 130, 0.12)',
      grid: 'rgba(15, 108, 130, 0.055)',
      label: 'rgba(15, 108, 130, 0.44)'
    };

    var svgArt = h(
      'svg',
      {
        ref: layerRef,
        className: 'river-bg-layer',
        viewBox: '0 0 1440 2200',
        preserveAspectRatio: 'xMidYMid slice',
        xmlns: 'http://www.w3.org/2000/svg'
      },
      h(
        'defs',
        null,
        h(
          'pattern',
          { id: 'topoGrid', width: 120, height: 120, patternUnits: 'userSpaceOnUse' },
          h('path', { d: 'M 120 0 L 0 0 0 120', fill: 'none', stroke: p.grid, strokeWidth: 1 })
        ),
        h(
          'linearGradient',
          { id: 'riverBasinGrad', x1: '0', y1: '0', x2: '0', y2: '1' },
          h('stop', { offset: '0%', stopColor: p.base }),
          h('stop', { offset: '55%', stopColor: p.t1 }),
          h('stop', { offset: '100%', stopColor: p.t2 })
        )
      ),
      /* Base elevation fill + subtle cadastral grid */
      h('rect', { x: 0, y: 0, width: 1440, height: 2200, fill: 'url(#riverBasinGrad)' }),
      h('rect', { x: 0, y: 0, width: 1440, height: 2200, fill: 'url(#topoGrid)' }),

      /* Paper-cut highland terraces (LEFT bank — Hulu to Tengah) */
      h('path', {
        d: 'M0,0 L480,0 C430,190 540,340 440,560 C340,780 620,960 510,1220 C420,1440 260,1640 310,1880 C340,2020 220,2120 140,2200 L0,2200 Z',
        fill: p.t1
      }),
      h('path', {
        d: 'M0,0 L355,0 C320,185 420,360 330,570 C245,770 470,965 375,1215 C295,1430 165,1630 215,1875 C245,2020 150,2120 85,2200 L0,2200 Z',
        fill: p.t2
      }),
      h('path', {
        d: 'M0,0 L235,0 C210,180 285,355 210,555 C145,730 315,960 230,1210 C160,1415 80,1630 120,1890 C135,2005 90,2110 40,2200 L0,2200 Z',
        fill: p.t3
      }),
      h('path', {
        d: 'M0,0 L125,0 C110,160 175,310 115,500 C65,660 165,870 110,1110 C70,1290 25,1480 42,1720 L0,1760 Z',
        fill: p.t4
      }),

      /* Paper-cut highland terraces (RIGHT bank — Hulu to Tengah) */
      h('path', {
        d: 'M1440,0 L940,0 C1020,210 860,380 980,610 C1110,855 835,1030 960,1290 C1065,1510 1190,1680 1125,1930 C1085,2075 1170,2145 1265,2200 L1440,2200 Z',
        fill: p.t1
      }),
      h('path', {
        d: 'M1440,0 L1075,0 C1140,205 1005,395 1110,615 C1215,835 985,1035 1090,1290 C1175,1495 1285,1685 1230,1935 C1205,2055 1265,2135 1340,2200 L1440,2200 Z',
        fill: p.t2
      }),
      h('path', {
        d: 'M1440,0 L1200,0 C1245,200 1140,385 1230,605 C1310,800 1150,1045 1235,1300 C1295,1480 1370,1695 1325,1960 C1312,2050 1365,2130 1405,2200 L1440,2200 Z',
        fill: p.t3
      }),
      h('path', {
        d: 'M1440,0 L1320,0 C1345,180 1275,350 1340,560 C1390,720 1300,960 1355,1190 C1385,1320 1420,1470 1405,1670 L1440,1710 Z',
        fill: p.t4
      }),

      /* Closed highland elevation rings (Hulu peaks) */
      h('ellipse', { cx: 140, cy: 190, rx: 118, ry: 72, fill: 'none', stroke: p.contourSoft, strokeWidth: 1.2 }),
      h('ellipse', { cx: 140, cy: 190, rx: 72, ry: 42, fill: 'none', stroke: p.contour, strokeWidth: 1.4 }),
      h('ellipse', { cx: 1295, cy: 310, rx: 132, ry: 82, fill: 'none', stroke: p.contourSoft, strokeWidth: 1.2 }),
      h('ellipse', { cx: 1295, cy: 310, rx: 84, ry: 48, fill: 'none', stroke: p.contour, strokeWidth: 1.4 }),

      /* Fine contour index lines echoing valley walls */
      h('g', { fill: 'none', stroke: p.contour, strokeLinecap: 'round' },
        h('path', { d: 'M520,0 C470,195 590,340 485,565 C385,785 675,960 560,1225 C460,1455 305,1655 360,1900 C395,2055 290,2140 225,2200', strokeWidth: 1.25, opacity: 0.7 }),
        h('path', { d: 'M610,0 C555,215 675,355 570,585 C470,800 765,965 645,1235 C540,1475 405,1685 455,1920 C485,2060 400,2150 355,2200', strokeWidth: 0.9, strokeDasharray: '6 5', opacity: 0.55 }),
        h('path', { d: 'M895,0 C975,215 810,385 930,615 C1060,860 780,1035 905,1295 C1015,1520 1135,1695 1070,1945 C1030,2085 1110,2150 1190,2200', strokeWidth: 1.25, opacity: 0.7 }),
        h('path', { d: 'M815,0 C890,215 735,380 845,605 C965,845 705,1030 825,1290 C925,1505 1030,1685 975,1940 C945,2075 1015,2145 1075,2200', strokeWidth: 0.9, strokeDasharray: '6 5', opacity: 0.55 })
      ),

      /* Main River Floodplain & Meandering Channel (Hulu -> Tengah -> Hilir Estuary) */
      /* Wide outer riparian halo */
      h('path', {
        d: 'M718,-20 C675,180 795,310 685,510 C570,715 865,875 735,1130 C610,1375 835,1555 725,1815 C645,2005 565,2120 470,2240 L1020,2240 C925,2115 845,1985 835,1815 C825,1615 940,1415 835,1170 C745,955 925,755 815,525 C730,345 795,185 752,-20 Z',
        fill: p.channelOuter,
        opacity: dark ? 0.36 : 0.24
      }),
      /* Left & Right Hulu tributaries merging into main stem */
      h('path', {
        d: 'M430,-10 C475,140 585,205 698,290',
        fill: 'none',
        stroke: p.channelMid,
        strokeWidth: 6,
        strokeLinecap: 'round',
        opacity: dark ? 0.55 : 0.38
      }),
      h('path', {
        d: 'M1050,-10 C985,155 860,240 735,345',
        fill: 'none',
        stroke: p.channelMid,
        strokeWidth: 5,
        strokeLinecap: 'round',
        opacity: dark ? 0.50 : 0.34
      }),
      /* Primary main stem widening downstream (estuary) */
      h('path', {
        d: 'M732,-15 C695,175 790,320 708,520 C620,735 845,895 752,1145 C660,1390 830,1575 752,1825 C705,1975 660,2095 620,2230',
        fill: 'none',
        stroke: p.channelMid,
        strokeWidth: 26,
        strokeLinecap: 'round',
        opacity: dark ? 0.42 : 0.28
      }),
      h('path', {
        d: 'M732,-15 C695,175 790,320 708,520 C620,735 845,895 752,1145 C660,1390 830,1575 752,1825 C705,1975 660,2095 620,2230',
        fill: 'none',
        stroke: p.channelCore,
        strokeWidth: 9,
        strokeLinecap: 'round',
        opacity: dark ? 0.55 : 0.38
      }),
      /* Hilir braided estuary delta channels */
      h('path', {
        d: 'M755,1790 C845,1920 905,2045 935,2230',
        fill: 'none',
        stroke: p.channelMid,
        strokeWidth: 16,
        strokeLinecap: 'round',
        opacity: dark ? 0.38 : 0.25
      }),
      h('path', {
        d: 'M720,1880 C625,1990 540,2085 435,2230',
        fill: 'none',
        stroke: p.channelMid,
        strokeWidth: 11,
        strokeLinecap: 'round',
        opacity: dark ? 0.34 : 0.22
      }),

      /* Bathymetric coastal arcs at Hilir bottom */
      h('path', {
        d: 'M0,2030 Q360,1935 720,2010 T1440,1985',
        fill: 'none',
        stroke: p.contour,
        strokeWidth: 1.3,
        opacity: 0.7
      }),
      h('path', {
        d: 'M0,2110 Q360,2025 720,2090 T1440,2065',
        fill: 'none',
        stroke: p.contour,
        strokeWidth: 1.1,
        strokeDasharray: '8 6',
        opacity: 0.6
      }),

      /* Subtle Cartographic Elevation Labels */
      h('g', {
        fontFamily: 'IBM Plex Mono, monospace',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.12em',
        fill: p.label
      },
        h('text', { x: 62, y: 194 }, '+1,200 m'),
        h('text', { x: 1215, y: 314 }, '+980 m'),
        h('text', { x: 74, y: 1090 }, '+420 m'),
        h('text', { x: 1245, y: 1320 }, '+310 m'),
        h('text', { x: 62, y: 2005 }, '+15 m · ESTUARY'),
        h('text', { x: 1240, y: 1968 }, '+8 m · HILIR')
      )
    );

    return h(
      React.Fragment,
      null,
      h(
        'div',
        { className: 'river-bg-viewport', 'aria-hidden': 'true' },
        svgArt,
        h('div', { className: 'river-bg-scrim' })
      ),
      h(
        'div',
        { className: 'elevation-hud', 'aria-hidden': 'true' },
        h(
          'div',
          { className: 'elevation-track' },
          h('div', { className: 'elevation-fill', style: { height: (progress * 100).toFixed(1) + '%' } })
        ),
        h(
          'div',
          { className: 'elevation-meta' },
          h('span', { className: 'elevation-stage' }, stage),
          h('span', { className: 'elevation-val' }, '+' + elev.toLocaleString('en-US') + ' m')
        )
      )
    );
  }

  window.RiverContourBackdrop = RiverContourBackdrop;
})();
