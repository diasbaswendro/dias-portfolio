(function () {
  var h = React.createElement;

  function ProjectVisual(props) {
    var type = props.type;
    var dark = props.dark;

    var bg = dark ? '#081D2D' : '#E9F4F7';
    var surface = dark ? '#0E293D' : '#FFFFFF';
    var line = dark ? '#1E4660' : '#BDD8E0';
    var ink = dark ? '#ECF5F9' : '#0B2434';
    var muted = dark ? '#7EA3B5' : '#507082';
    var pine = dark ? '#62C8D9' : '#0F6C82';
    var ochre = dark ? '#EB9A56' : '#C2621A';
    var hydro = dark ? '#86D1E6' : '#145478';

    if (type === 'webgis') {
      return h(
        'svg',
        { viewBox: '0 0 560 210', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
        h('rect', { width: 560, height: 210, fill: bg }),
        h(
          'g',
          { stroke: line, strokeWidth: 0.7, opacity: 0.65 },
          [70, 140, 210, 280, 350, 420, 490].map(function (x) {
            return h('line', { key: 'x' + x, x1: x, y1: 0, x2: x, y2: 210 });
          }),
          [42, 84, 126, 168].map(function (y) {
            return h('line', { key: 'y' + y, x1: 0, y1: y, x2: 560, y2: y });
          })
        ),
        h('path', { d: 'M10,168 C100,115 180,175 275,112 C370,48 450,122 555,58', fill: 'none', stroke: pine, strokeWidth: 2, opacity: 0.5 }),
        h('path', { d: 'M0,104 C120,62 215,126 320,76 C410,34 480,96 560,44', fill: 'none', stroke: hydro, strokeWidth: 1.4, strokeDasharray: '5 4', opacity: 0.5 }),
        h(
          'g',
          null,
          [
            { x: 34, label: '01 INGEST', title: 'Master POI', sub: 'Gazetteer + CSV', c: muted },
            { x: 162, label: '02 MATCH', title: 'Nominatim', sub: 'rapidfuzz QC', c: hydro },
            { x: 290, label: '03 REVIEW', title: 'Qwen2.5 3B', sub: 'Local Offline LLM', c: ochre },
            { x: 418, label: '04 PUBLISH', title: 'MBTiles UI', sub: 'Flask + Audit-Log', c: pine }
          ].map(function (n, idx) {
            return h(
              'g',
              { key: n.label },
              h('rect', { x: n.x, y: 64, width: 108, height: 80, rx: 6, fill: surface, stroke: line, strokeWidth: 1.2 }),
              h('rect', { x: n.x, y: 64, width: 108, height: 4, rx: 2, fill: n.c }),
              h('text', { x: n.x + 12, y: 86, fill: n.c, fontSize: 8.5, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, n.label),
              h('text', { x: n.x + 12, y: 108, fill: ink, fontSize: 12.5, fontFamily: 'Plus Jakarta Sans, sans-serif', fontWeight: 700 }, n.title),
              h('text', { x: n.x + 12, y: 126, fill: muted, fontSize: 9, fontFamily: 'IBM Plex Mono, monospace' }, n.sub),
              idx < 3
                ? h('path', { d: 'M' + (n.x + 109) + ' 104 L' + (n.x + 126) + ' 104', stroke: ink, strokeWidth: 1.2, opacity: 0.45 })
                : null
            );
          })
        ),
        h('text', { x: 34, y: 34, fill: muted, fontSize: 9, fontFamily: 'IBM Plex Mono, monospace', letterSpacing: '1.2' }, 'FIG. 01 — OFFLINE WEBGIS & AUTO-QC ARCHITECTURE'),
        h('text', { x: 34, y: 178, fill: pine, fontSize: 9, fontFamily: 'IBM Plex Mono, monospace' }, 'ZERO EXTERNAL API DEPENDENCY  ·  LOCAL VECTOR TILES')
      );
    }

    if (type === 'smartpoi') {
      return h(
        'svg',
        { viewBox: '0 0 360 168', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
        h('rect', { width: 360, height: 168, fill: bg }),
        h('g', { stroke: line, strokeWidth: 0.7 },
          h('line', { x1: 0, y1: 56, x2: 360, y2: 56 }),
          h('line', { x1: 0, y1: 112, x2: 360, y2: 112 }),
          h('line', { x1: 120, y1: 0, x2: 120, y2: 168 }),
          h('line', { x1: 240, y1: 0, x2: 240, y2: 168 })
        ),
        h('rect', { x: 42, y: 40, width: 112, height: 84, rx: 4, fill: surface, stroke: pine, strokeWidth: 1.5, strokeDasharray: '5 3' }),
        h('rect', { x: 42, y: 24, width: 72, height: 16, rx: 3, fill: pine }),
        h('text', { x: 49, y: 35, fill: dark ? '#041421' : '#FFFFFF', fontSize: 8.5, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, 'YOLOv8 + OCR'),
        h('line', { x1: 58, y1: 72, x2: 136, y2: 72, stroke: ink, strokeWidth: 2.5, opacity: 0.7 }),
        h('line', { x1: 58, y1: 88, x2: 118, y2: 88, stroke: muted, strokeWidth: 2 }),
        h('line', { x1: 58, y1: 102, x2: 128, y2: 102, stroke: muted, strokeWidth: 2 }),
        h('path', { d: 'M158 82 L192 82', stroke: ochre, strokeWidth: 1.5, strokeDasharray: '3 3' }),
        h('rect', { x: 196, y: 50, width: 126, height: 64, rx: 6, fill: surface, stroke: line }),
        h('text', { x: 210, y: 72, fill: ochre, fontSize: 8.5, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, 'NODE MONITOR'),
        h('text', { x: 210, y: 92, fill: ink, fontSize: 13, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, '~5K POI / Wk'),
        h('text', { x: 210, y: 105, fill: muted, fontSize: 7.5, fontFamily: 'IBM Plex Mono, monospace' }, 'Offtrack Detection')
      );
    }

    if (type === 'geotrace') {
      return h(
        'svg',
        { viewBox: '0 0 360 168', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
        h('rect', { width: 360, height: 168, fill: bg }),
        h('g', { stroke: line, strokeWidth: 0.7 },
          h('line', { x1: 0, y1: 42, x2: 360, y2: 42 }),
          h('line', { x1: 0, y1: 84, x2: 360, y2: 84 }),
          h('line', { x1: 0, y1: 126, x2: 360, y2: 126 }),
          h('line', { x1: 90, y1: 0, x2: 90, y2: 168 }),
          h('line', { x1: 180, y1: 0, x2: 180, y2: 168 }),
          h('line', { x1: 270, y1: 0, x2: 270, y2: 168 })
        ),
        h('polyline', { points: '34,130 92,98 148,112 204,60 264,70 326,32', fill: 'none', stroke: hydro, strokeWidth: 2.8, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        [[34, 130], [92, 98], [148, 112], [204, 60], [264, 70], [326, 32]].map(function (pt, idx) {
          return h('circle', {
            key: idx,
            cx: pt[0],
            cy: pt[1],
            r: idx === 3 ? 6 : 3.5,
            fill: idx === 3 ? ochre : surface,
            stroke: idx === 3 ? ochre : hydro,
            strokeWidth: 2
          });
        }),
        h('rect', { x: 204, y: 108, width: 128, height: 42, rx: 5, fill: surface, stroke: line }),
        h('text', { x: 216, y: 125, fill: hydro, fontSize: 8.5, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, 'EXIF + GPX SYNC'),
        h('text', { x: 216, y: 140, fill: muted, fontSize: 8, fontFamily: 'IBM Plex Mono, monospace' }, 'GPKG · GeoJSON · CSV')
      );
    }

    if (type === 'fieldsurvey' || type === 'receipt') {
      return h(
        'svg',
        { viewBox: '0 0 360 168', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
        h('rect', { width: 360, height: 168, fill: bg }),
        /* Subtle grid */
        h('g', { stroke: line, strokeWidth: 0.65, opacity: 0.6 },
          h('line', { x1: 0, y1: 56, x2: 360, y2: 56 }),
          h('line', { x1: 0, y1: 112, x2: 360, y2: 112 }),
          h('line', { x1: 180, y1: 0, x2: 180, y2: 168 })
        ),
        /* Action Cam Frame */
        h('rect', { x: 24, y: 28, width: 130, height: 84, rx: 6, fill: surface, stroke: hydro, strokeWidth: 1.4 }),
        /* Corner HUD ticks */
        h('path', { d: 'M32,44 L32,36 L40,36 M138,36 L146,36 L146,44 M32,96 L32,104 L40,104 M138,104 L146,104 L146,96', fill: 'none', stroke: ochre, strokeWidth: 1.4 }),
        /* Storefront bounding box detected by Qwen3-VL */
        h('rect', { x: 46, y: 48, width: 86, height: 42, rx: 3, fill: dark ? '#113A52' : '#DCEEF3', stroke: pine, strokeWidth: 1.3, strokeDasharray: '4 2' }),
        h('rect', { x: 46, y: 55, width: 86, height: 12, rx: 1, fill: pine, opacity: 0.9 }),
        h('text', { x: 89, y: 64, textAnchor: 'middle', fill: dark ? '#041421' : '#FFFFFF', fontSize: 6.5, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 700 }, 'POI SIGNAGE'),
        h('text', { x: 34, y: 129, fill: muted, fontSize: 7.2, fontFamily: 'IBM Plex Mono, monospace' }, 'EXIF: DATE · GPS LAT/LON'),
        /* REC dot */
        h('circle', { cx: 138, cy: 44, r: 3, fill: ochre }),
        /* Qwen3-VL badge */
        h('rect', { x: 24, y: 138, width: 130, height: 16, rx: 3, fill: ochre }),
        h('text', { x: 89, y: 149, textAnchor: 'middle', fill: '#FFFFFF', fontSize: 7.3, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 700 }, 'QWEN3-VL VISION EXTRACT'),
        /* Connector arrow */
        h('path', { d: 'M162 72 L192 72', stroke: pine, strokeWidth: 1.8 }),
        h('polygon', { points: '190,67 199,72 190,77', fill: pine }),
        /* Structured POI Table */
        h('rect', { x: 204, y: 28, width: 132, height: 112, rx: 6, fill: surface, stroke: pine, strokeWidth: 1.25 }),
        h('rect', { x: 204, y: 28, width: 132, height: 22, rx: 4, fill: pine }),
        h('text', { x: 214, y: 42, fill: dark ? '#041421' : '#FFFFFF', fontSize: 8, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 700 }, 'POI_LIST.XLSX'),
        [
          { y: 66, k: 'NAME', v: 'Kopi Nusantara', c: ink },
          { y: 86, k: 'CAT ', v: 'Cafe / F&B', c: pine },
          { y: 106, k: 'DATE', v: '2026-11-18', c: muted },
          { y: 126, k: 'GPS ', v: '-6.22, 106.82', c: hydro }
        ].map(function (row) {
          return h(
            'g',
            { key: row.k },
            h('line', { x1: 212, y1: row.y + 7, x2: 328, y2: row.y + 7, stroke: line, strokeWidth: 0.8 }),
            h('text', { x: 214, y: row.y, fill: ochre, fontSize: 7, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, row.k),
            h('text', { x: 244, y: row.y, fill: row.c, fontSize: 7.4, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, row.v)
          );
        })
      );
    }

    if (type === 'tracker') {
      return h(
        'svg',
        { viewBox: '0 0 360 168', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
        h('rect', { width: 360, height: 168, fill: bg }),
        h('line', { x1: 42, y1: 132, x2: 166, y2: 132, stroke: line, strokeWidth: 1.2 }),
        h('rect', { x: 52, y: 92, width: 26, height: 40, rx: 2, fill: pine }),
        h('rect', { x: 90, y: 54, width: 26, height: 78, rx: 2, fill: hydro }),
        h('rect', { x: 128, y: 74, width: 26, height: 58, rx: 2, fill: ochre }),
        [
          { y: 38, label: 'CASH / QRIS / TF', c: pine },
          { y: 72, label: 'CLOUDFLARE KV', c: hydro },
          { y: 106, label: '1-CLICK PDF A4', c: ochre }
        ].map(function (r) {
          return h(
            'g',
            { key: r.label },
            h('rect', { x: 192, y: r.y, width: 130, height: 26, rx: 4, fill: surface, stroke: line }),
            h('rect', { x: 192, y: r.y, width: 4, height: 26, rx: 2, fill: r.c }),
            h('text', { x: 206, y: r.y + 16, fill: ink, fontSize: 8.5, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, r.label)
          );
        })
      );
    }

    return h(
      'svg',
      { viewBox: '0 0 360 180', preserveAspectRatio: 'xMidYMid slice', 'aria-hidden': 'true' },
      h('rect', { width: 360, height: 180, fill: bg }),
      h('g', { stroke: line, strokeWidth: 0.65, opacity: 0.6 },
        h('line', { x1: 0, y1: 60, x2: 360, y2: 60 }),
        h('line', { x1: 0, y1: 120, x2: 360, y2: 120 }),
        h('line', { x1: 90, y1: 0, x2: 90, y2: 180 }),
        h('line', { x1: 270, y1: 0, x2: 270, y2: 180 })
      ),
      /* Vertical 9:16 video card center */
      h('rect', { x: 132, y: 18, width: 96, height: 144, rx: 10, fill: surface, stroke: pine, strokeWidth: 1.5 }),
      h('rect', { x: 144, y: 30, width: 72, height: 12, rx: 3, fill: dark ? '#113A52' : '#DCEEF3' }),
      h('polygon', { points: '172,72 172,104 198,88', fill: pine }),
      h('rect', { x: 146, y: 126, width: 68, height: 6, rx: 3, fill: line }),
      h('rect', { x: 146, y: 126, width: 46, height: 6, rx: 3, fill: ochre }),
      h('text', { x: 180, y: 148, textAnchor: 'middle', fill: muted, fontSize: 7.2, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, '9:16 HD EXPORT'),
      /* Left chips */
      h('rect', { x: 24, y: 50, width: 90, height: 24, rx: 4, fill: surface, stroke: line }),
      h('text', { x: 69, y: 65, textAnchor: 'middle', fill: hydro, fontSize: 8, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, 'React + SVG'),
      h('rect', { x: 24, y: 92, width: 90, height: 24, rx: 4, fill: surface, stroke: line }),
      h('text', { x: 69, y: 107, textAnchor: 'middle', fill: pine, fontSize: 8, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, 'ARRAYFORMULA'),
      /* Right chips */
      h('rect', { x: 246, y: 50, width: 90, height: 24, rx: 4, fill: surface, stroke: line }),
      h('text', { x: 291, y: 65, textAnchor: 'middle', fill: ochre, fontSize: 8, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, 'YouTube'),
      h('rect', { x: 246, y: 92, width: 90, height: 24, rx: 4, fill: surface, stroke: line }),
      h('text', { x: 291, y: 107, textAnchor: 'middle', fill: ink, fontSize: 8, fontFamily: 'IBM Plex Mono, monospace', fontWeight: 600 }, 'TikTok · IG')
    );
  }

  window.ProjectVisual = ProjectVisual;
})();
