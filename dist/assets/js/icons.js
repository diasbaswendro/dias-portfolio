(function () {
  var h = React.createElement;

  function makeIcon(paths, defaultSize) {
    return function Icon(props) {
      var size = (props && props.size) || defaultSize || 16;
      var cls = (props && props.className) || '';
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
          className: cls,
          'aria-hidden': 'true'
        },
        paths.map(function (p, i) {
          var tag = p[0];
          var attrs = Object.assign({ key: i }, p[1]);
          return h(tag, attrs);
        })
      );
    };
  }

  window.Icons = {
    ArrowUpRight: makeIcon([['path', { d: 'M7 17L17 7' }], ['path', { d: 'M7 7h10v10' }]]),
    MapPin: makeIcon([
      ['path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }],
      ['circle', { cx: '12', cy: '10', r: '3' }]
    ]),
    Sun: makeIcon([
      ['circle', { cx: '12', cy: '12', r: '4' }],
      ['path', { d: 'M12 2v2' }], ['path', { d: 'M12 20v2' }],
      ['path', { d: 'm4.93 4.93 1.41 1.41' }], ['path', { d: 'm17.66 17.66 1.41 1.41' }],
      ['path', { d: 'M2 12h2' }], ['path', { d: 'M20 12h2' }],
      ['path', { d: 'm6.34 17.66-1.41 1.41' }], ['path', { d: 'm19.07 4.93-1.41 1.41' }]
    ]),
    Moon: makeIcon([['path', { d: 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z' }]]),
    Monitor: makeIcon([
      ['rect', { width: '20', height: '14', x: '2', y: '3', rx: '2' }],
      ['line', { x1: '8', x2: '16', y1: '21', y2: '21' }],
      ['line', { x1: '12', x2: '12', y1: '17', y2: '21' }]
    ]),
    Globe: makeIcon([
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['path', { d: 'M2 12h20' }],
      ['path', { d: 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' }]
    ]),
    Mail: makeIcon([
      ['rect', { width: '20', height: '16', x: '2', y: '4', rx: '2' }],
      ['path', { d: 'm22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7' }]
    ]),
    Linkedin: makeIcon([
      ['path', { d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' }],
      ['rect', { width: '4', height: '12', x: '2', y: '9' }],
      ['circle', { cx: '4', cy: '4', r: '2' }]
    ]),
    Youtube: makeIcon([
      ['path', { d: 'M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17Z' }],
      ['path', { d: 'm10 15 5-3-5-3v6Z' }]
    ]),
    Tiktok: makeIcon([
      ['path', { d: 'M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5' }]
    ]),
    Instagram: makeIcon([
      ['rect', { width: '20', height: '20', x: '2', y: '2', rx: '5', ry: '5' }],
      ['path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' }],
      ['line', { x1: '17.5', x2: '17.51', y1: '6.5', y2: '6.5' }]
    ]),
    ShoppingBag: makeIcon([
      ['path', { d: 'M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z' }],
      ['path', { d: 'M3 6h18' }],
      ['path', { d: 'M16 10a4 4 0 0 1-8 0' }]
    ]),
    Menu: makeIcon([['path', { d: 'M4 6h16' }], ['path', { d: 'M4 12h16' }], ['path', { d: 'M4 18h16' }]]),
    X: makeIcon([['path', { d: 'M18 6 6 18' }], ['path', { d: 'm6 6 12 12' }]]),
    ChevronDown: makeIcon([['path', { d: 'm6 9 6 6 6-6' }]]),
    ChevronUp: makeIcon([['path', { d: 'm18 15-6-6-6 6' }]]),
    ChevronLeft: makeIcon([['path', { d: 'm15 18-6-6 6-6' }]]),
    ChevronRight: makeIcon([['path', { d: 'm9 18 6-6-6-6' }]]),
    Play: makeIcon([['polygon', { points: '6 3 20 12 6 21 6 3' }]]),
    Pause: makeIcon([
      ['rect', { x: '6', y: '4', width: '4', height: '16' }],
      ['rect', { x: '14', y: '4', width: '4', height: '16' }]
    ]),
    Maximize: makeIcon([
      ['path', { d: 'M15 3h6v6' }], ['path', { d: 'M9 21H3v-6' }],
      ['path', { d: 'M21 3l-7 7' }], ['path', { d: 'M3 21l7-7' }]
    ]),
    Award: makeIcon([
      ['circle', { cx: '12', cy: '8', r: '6' }],
      ['path', { d: 'M15.477 12.89 17 22l-5-3-5 3 1.523-9.11' }]
    ]),
    GraduationCap: makeIcon([
      ['path', { d: 'M22 10v6M2 10l10-5 10 5-10 5z' }],
      ['path', { d: 'M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5' }]
    ]),
    Layers: makeIcon([
      ['polygon', { points: '12 2 2 7 12 12 22 7 12 2' }],
      ['polyline', { points: '2 17 12 22 22 17' }],
      ['polyline', { points: '2 12 12 17 22 12' }]
    ]),
    Database: makeIcon([
      ['ellipse', { cx: '12', cy: '5', rx: '9', ry: '3' }],
      ['path', { d: 'M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' }],
      ['path', { d: 'M3 12c0 1.66 4 3 9 3s9-1.34 9-3' }]
    ]),
    Cpu: makeIcon([
      ['rect', { width: '16', height: '16', x: '4', y: '4', rx: '2' }],
      ['rect', { width: '6', height: '6', x: '9', y: '9', rx: '1' }],
      ['path', { d: 'M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2' }]
    ]),
    Compass: makeIcon([
      ['circle', { cx: '12', cy: '12', r: '10' }],
      ['polygon', { points: '16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76' }]
    ]),
    Copy: makeIcon([
      ['rect', { width: '14', height: '14', x: '8', y: '8', rx: '2', ry: '2' }],
      ['path', { d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2' }]
    ]),
    Check: makeIcon([['path', { d: 'M20 6 9 17l-5-5' }]]),
    Send: makeIcon([['path', { d: 'm22 2-7 20-4-9-9-4Z' }], ['path', { d: 'M22 2 11 13' }]]),
    ExternalLink: makeIcon([
      ['path', { d: 'M15 3h6v6' }],
      ['path', { d: 'M10 14 21 3' }],
      ['path', { d: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6' }]
    ])
  };
})();
