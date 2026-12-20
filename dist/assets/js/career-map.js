(function () {
  var h = React.createElement;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;

  var OPENFREEMAP_STYLES = [
    { id: 'positron', label: 'Positron', url: 'https://tiles.openfreemap.org/styles/positron' },
    { id: 'liberty', label: 'Liberty', url: 'https://tiles.openfreemap.org/styles/liberty' },
    { id: 'bright', label: 'Bright', url: 'https://tiles.openfreemap.org/styles/bright' }
  ];

  function createCurvedSegment(start, end, bendFactor, steps) {
    var s = steps || 32;
    var x1 = start[0], y1 = start[1];
    var x2 = end[0], y2 = end[1];
    var dx = x2 - x1;
    var dy = y2 - y1;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 1e-6) return [start, end];

    var mx = (x1 + x2) / 2;
    var my = (y1 + y2) / 2;
    /* Perpendicular offset creates readable cartographic arc */
    var nx = -dy / dist;
    var ny = dx / dist;
    var offset = dist * (bendFactor || 0.14);
    var cx = mx + nx * offset;
    var cy = my + ny * offset;

    var coords = [];
    for (var i = 0; i <= s; i++) {
      var t = i / s;
      var mt = 1 - t;
      var x = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
      var y = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
      coords.push([x, y]);
    }
    return coords;
  }

  function buildRouteGeoJSON(locations, upToIndex) {
    var maxIdx = typeof upToIndex === 'number' ? upToIndex : locations.length - 1;
    var features = [];
    for (var i = 0; i < Math.min(maxIdx, locations.length - 1); i++) {
      var a = locations[i].lngLat;
      var b = locations[i + 1].lngLat;
      var dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
      /* Keep short intra-Jakarta hops gently curved, Sumatra-Java hop arched */
      var bend = dist > 1 ? 0.12 : (i % 2 === 0 ? 0.16 : -0.16);
      features.push({
        type: 'Feature',
        properties: { leg: i + 1 },
        geometry: {
          type: 'LineString',
          coordinates: createCurvedSegment(a, b, bend, dist > 1 ? 42 : 20)
        }
      });
    }
    return { type: 'FeatureCollection', features: features };
  }

  function getBoundsCoords(list) {
    var minLng = Infinity, minLat = Infinity, maxLng = -Infinity, maxLat = -Infinity;
    list.forEach(function (loc) {
      var lng = loc.lngLat[0], lat = loc.lngLat[1];
      if (lng < minLng) minLng = lng;
      if (lat < minLat) minLat = lat;
      if (lng > maxLng) maxLng = lng;
      if (lat > maxLat) maxLat = lat;
    });
    return [[minLng, minLat], [maxLng, maxLat]];
  }

  function FallbackSchematic(props) {
    var locs = props.locations;
    var activeIndex = props.activeIndex;
    var onSelect = props.onSelect;
    var dark = props.dark;

    /* Map lng/lat to clean Sumatra-Java schematic canvas */
    var points = [
      { x: 354, y: 214 }, /* 00 UGM Yogyakarta (Start) */
      { x: 418, y: 206 }, /* 01 HERE Surabaya */
      { x: 108, y: 74 },  /* 02 APRIL Pelalawan */
      { x: 280, y: 176 }, /* 03 DSSP Jakarta Pusat */
      { x: 294, y: 210 }, /* 04 BIG Cibinong */
      { x: 266, y: 193 }, /* 05 Grab Jakarta Selatan */
      { x: 300, y: 185 }  /* 06 Terra Link Jakarta */
    ];

    var linePath = points
      .map(function (p, i) { return (i === 0 ? 'M' : 'L') + p.x + ',' + p.y; })
      .join(' ');

    var islandFill = dark ? '#11334A' : '#CBE5EC';
    var pine = dark ? '#62C8D9' : '#0F6C82';
    var ochre = dark ? '#EB9A56' : '#C2621A';

    return h(
      'div',
      { className: 'map-fallback' },
      h(
        'svg',
        { viewBox: '0 0 480 280', className: 'map-fallback-svg', role: 'img', 'aria-label': 'Career timeline schematic map' },
        /* Sumatra & West Java minimalist silhouette */
        h('path', { d: 'M32,42 L134,88 L206,154 L182,172 L106,104 L18,58 Z', fill: islandFill }),
        h('path', { d: 'M240,168 L452,190 L446,236 L238,218 Z', fill: islandFill }),
        h('path', { d: linePath, fill: 'none', stroke: pine, strokeWidth: 2, strokeDasharray: '5 4', opacity: 0.7 }),
        locs.map(function (loc, idx) {
          var pt = points[idx] || { x: 240, y: 140 };
          var isActive = idx === activeIndex;
          var isPassed = idx < activeIndex;
          return h(
            'g',
            { key: loc.code, style: { cursor: 'pointer' }, onClick: function () { onSelect(idx); } },
            h('circle', {
              cx: pt.x,
              cy: pt.y,
              r: isActive ? 15 : 11,
              fill: isActive ? ochre : (loc.isOrigin ? (dark ? '#86D1E6' : '#145478') : (isPassed ? pine : (dark ? '#081C2C' : '#FFFFFF'))),
              stroke: isActive ? '#FFFFFF' : pine,
              strokeWidth: 2
            }),
            h(
              'text',
              {
                x: pt.x,
                y: pt.y + 4,
                textAnchor: 'middle',
                fontSize: 9.5,
                fontFamily: 'IBM Plex Mono, monospace',
                fontWeight: 700,
                fill: isActive || isPassed ? '#FFFFFF' : (dark ? '#ECEAE4' : '#17191C')
              },
              loc.code
            )
          );
        })
      )
    );
  }

  function CareerMapSection(props) {
    var locations = props.locations; /* UGM origin (00) followed by work stops (01 -> 06) */
    var lang = props.lang;
    var t = props.t;
    var dark = props.dark;
    var openFreeMapUrl = props.openFreeMapUrl;

    var _active = useState(0); /* Start at UGM origin (00) before 01 HERE Surabaya */
    var activeIndex = _active[0];
    var setActiveIndex = _active[1];

    var _styleId = useState('positron');
    var styleId = _styleId[0];
    var setStyleId = _styleId[1];

    var _playing = useState(false);
    var isPlaying = _playing[0];
    var setIsPlaying = _playing[1];

    var _offline = useState(false);
    var isOffline = _offline[0];
    var setIsOffline = _offline[1];

    var _hasMapLib = useState(typeof window.maplibregl !== 'undefined');
    var hasMapLib = _hasMapLib[0];
    var setHasMapLib = _hasMapLib[1];

    var containerRef = useRef(null);
    var mapRef = useRef(null);
    var markersRef = useRef([]);
    var errorCountRef = useRef(0);
    var activeIndexRef = useRef(activeIndex);
    var darkRef = useRef(dark);
    var styleInitRef = useRef(false);

    activeIndexRef.current = activeIndex;
    darkRef.current = dark;

    function syncRouteLayers(map, idx, isDark) {
      if (!map || !map.isStyleLoaded()) return;
      var activeColor = isDark ? '#62C8D9' : '#0F6C82';
      var baseColor = isDark ? '#58788C' : '#6F8D9B';
      var fullData = buildRouteGeoJSON(locations, locations.length - 1);
      var activeData = buildRouteGeoJSON(locations, idx);

      if (map.getSource('career-route-base')) {
        map.getSource('career-route-base').setData(fullData);
      } else {
        map.addSource('career-route-base', { type: 'geojson', data: fullData });
        map.addLayer({
          id: 'career-route-base-line',
          type: 'line',
          source: 'career-route-base',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': baseColor,
            'line-width': 2.2,
            'line-dasharray': [2.5, 2.2],
            'line-opacity': 0.72
          }
        });
      }

      if (map.getSource('career-route-active')) {
        map.getSource('career-route-active').setData(activeData);
      } else {
        map.addSource('career-route-active', { type: 'geojson', data: activeData });
        map.addLayer({
          id: 'career-route-active-line',
          type: 'line',
          source: 'career-route-active',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: {
            'line-color': activeColor,
            'line-width': 3.4,
            'line-opacity': 0.92
          }
        });
      }

      if (map.getLayer('career-route-base-line')) {
        map.setPaintProperty('career-route-base-line', 'line-color', baseColor);
      }
      if (map.getLayer('career-route-active-line')) {
        map.setPaintProperty('career-route-active-line', 'line-color', activeColor);
      }
    }

    function updateMarkerClasses(idx) {
      markersRef.current.forEach(function (entry, i) {
        var el = entry.el;
        el.classList.remove('is-active', 'is-passed');
        if (i === idx) el.classList.add('is-active');
        else if (i < idx) el.classList.add('is-passed');
        el.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
    }

    function fitAllLocations() {
      var map = mapRef.current;
      if (!map) return;
      map.fitBounds(getBoundsCoords(locations), {
        padding: { top: 55, right: 55, bottom: 165, left: 55 },
        duration: 900,
        maxZoom: 11
      });
    }
    
    var fitAllRef = useRef(fitAllLocations);
    fitAllRef.current = fitAllLocations;

    function fitJabodetabek() {
      var map = mapRef.current;
      if (!map) return;
      var jabo = locations.filter(function (loc) {
        return loc.lngLat[0] > 106.5 && loc.lngLat[0] < 107.2;
      });
      map.fitBounds(getBoundsCoords(jabo), {
        padding: { top: 60, right: 60, bottom: 165, left: 60 },
        duration: 950,
        maxZoom: 12.6
      });
    }

    function flyToStop(idx) {
      var map = mapRef.current;
      var loc = locations[idx];
      if (!map || !loc) return;
      map.flyTo({
        center: loc.lngLat,
        zoom: loc.zoom,
        padding: { top: 40, bottom: 120, left: 20, right: 20 },
        duration: 1150,
        essential: true
      });
    }

    /* Initialize MapLibre GL JS linked to OpenFreeMap */
    useEffect(function () {
      if (typeof window.maplibregl === 'undefined') {
        setHasMapLib(false);
        setIsOffline(true);
        return;
      }
      if (!containerRef.current || mapRef.current) return;

      var initialStyle = OPENFREEMAP_STYLES[0].url;
      var map;
      try {
        var startLoc = locations[0];
        map = new window.maplibregl.Map({
          container: containerRef.current,
          style: initialStyle,
          center: startLoc.lngLat,
          zoom: startLoc.zoom || 13.4,
          attributionControl: false
        });
      } catch (err) {
        setIsOffline(true);
        setHasMapLib(false);
        return;
      }

      map.addControl(new window.maplibregl.NavigationControl({ showCompass: false }), 'top-right');
      map.addControl(
        new window.maplibregl.AttributionControl({
          compact: false,
          customAttribution: '<a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">OpenFreeMap</a>'
        }),
        'bottom-right'
      );

      map.scrollZoom.disable(); /* Avoid hijacking page scroll */

      map.on('style.load', function () {
        errorCountRef.current = 0;
        setIsOffline(false);
        syncRouteLayers(map, activeIndexRef.current, darkRef.current);
        if (map.resize) map.resize();
      });

      map.on('error', function () {
        errorCountRef.current += 1;
        if (errorCountRef.current >= 4) {
          setIsOffline(true);
        }
      });

      /* Mount numbered chronological markers (01 -> 06) */
      markersRef.current = locations.map(function (loc, idx) {
        var el = document.createElement('button');
        el.type = 'button';
        el.className = 'career-marker' + (loc.isOrigin ? ' is-origin' : '') + (idx === 0 ? ' is-active' : '');
        el.textContent = loc.code;
        el.title = loc.code + ' · ' + loc.company + ' (' + loc.yearRange + ')';
        el.setAttribute('aria-label', loc.code + ' ' + loc.company + ' ' + loc.yearRange);
        el.addEventListener('click', function (ev) {
          ev.stopPropagation();
          setIsPlaying(false);
          setActiveIndex(idx);
        });

        var marker = new window.maplibregl.Marker({ element: el, anchor: 'center' })
          .setLngLat(loc.lngLat)
          .addTo(map);

        return { marker: marker, el: el };
      });

      mapRef.current = map;

      return function () {
        markersRef.current.forEach(function (m) { m.marker.remove(); });
        markersRef.current = [];
        map.remove();
        mapRef.current = null;
      };
    }, []);

    /* Switch OpenFreeMap vector style cleanly (skip redundant call on mount) */
    useEffect(function () {
      if (!styleInitRef.current) {
        styleInitRef.current = true;
        return;
      }
      var map = mapRef.current;
      if (!map) return;
      var styleObj = OPENFREEMAP_STYLES.find(function (s) { return s.id === styleId; });
      if (!styleObj) return;
      map.setStyle(styleObj.url);
    }, [styleId]);

    /* Update route line color on dark/light toggle */
    useEffect(function () {
      var map = mapRef.current;
      if (map && map.isStyleLoaded()) {
        syncRouteLayers(map, activeIndex, dark);
      }
    }, [dark]);

    /* Update active marker & route progress & flyTo on selection */
    var mountedRef = useRef(false);
    useEffect(function () {
      updateMarkerClasses(activeIndex);
      var map = mapRef.current;
      if (map && map.isStyleLoaded()) {
        syncRouteLayers(map, activeIndex, dark);
      }
      if (!mountedRef.current) {
        mountedRef.current = true;
        if (map) {
          map.easeTo({
            center: locations[0].lngLat,
            zoom: locations[0].zoom || 13.4,
            padding: { top: 40, bottom: 120, left: 20, right: 20 },
            duration: 0
          });
        }
        return;
      }
      flyToStop(activeIndex);
    }, [activeIndex]);

    /* Chronological auto-playback (01 -> 06) */
    var finishTimerRef = useRef(null);

    useEffect(function () {
      if (!isPlaying) return;
      var timer = setInterval(function () {
        setActiveIndex(function (prev) {
          if (prev >= locations.length - 1) {
            clearInterval(timer);
            setIsPlaying(false);
            if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
            finishTimerRef.current = setTimeout(function () {
              if (fitAllRef.current) fitAllRef.current();
            }, 1200);
            return prev;
          }
          return prev + 1;
        });
      }, 3100);
      return function () {
        clearInterval(timer);
      };
    }, [isPlaying, locations.length]);

    useEffect(function () {
      return function () {
        if (finishTimerRef.current) clearTimeout(finishTimerRef.current);
      };
    }, []);

    function handlePlayToggle() {
      if (isPlaying) {
        setIsPlaying(false);
        return;
      }
      if (activeIndex >= locations.length - 1) {
        setActiveIndex(0);
      }
      setIsPlaying(true);
      if (finishTimerRef.current) {
        clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
    }

    function handleSelect(idx) {
      setIsPlaying(false);
      setActiveIndex(idx);
      if (finishTimerRef.current) {
        clearTimeout(finishTimerRef.current);
        finishTimerRef.current = null;
      }
    }

    var currentLoc = locations[activeIndex] || locations[0];
    var workStopsTotal = locations.filter(function (l) { return !l.isOrigin; }).length;
    var activeMetaLabel = currentLoc.isOrigin
      ? (lang === 'id' ? 'AWAL · ' : 'START · ') + currentLoc.period[lang]
      : currentLoc.code + ' / ' + String(workStopsTotal).padStart(2, '0') + ' · ' + currentLoc.period[lang];
    var I = window.Icons;

    return h(
      'section',
      { id: 'atlas', className: 'section' },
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
              h('span', { className: 'section-index' }, t.index),
              h('span', null, '/'),
              h('span', null, t.eyebrow)
            ),
            h('h2', { className: 'section-title' }, t.title),
            h('p', { className: 'section-subtitle' }, t.subtitle)
          )
        ),

        h(
          'div',
          { className: 'atlas-frame' },
          /* Top Controls Toolbar */
          h(
            'div',
            { className: 'atlas-toolbar' },
            h(
              'div',
              { className: 'atlas-toolbar-group' },
              h('span', { className: 'atlas-order-tag' }, t.orderNote),
              h(
                'button',
                {
                  type: 'button',
                  className: 'tool-btn tool-btn--play' + (isPlaying ? ' is-playing' : ''),
                  onClick: handlePlayToggle
                },
                isPlaying ? h(I.Pause, { size: 12 }) : h(I.Play, { size: 12 }),
                h('span', null, isPlaying ? t.pause : t.play)
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'tool-btn',
                  disabled: activeIndex === 0,
                  onClick: function () { handleSelect(Math.max(0, activeIndex - 1)); },
                  'aria-label': t.prev
                },
                h(I.ChevronLeft, { size: 13 })
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'tool-btn',
                  disabled: activeIndex === locations.length - 1,
                  onClick: function () { handleSelect(Math.min(locations.length - 1, activeIndex + 1)); },
                  'aria-label': t.next
                },
                h(I.ChevronRight, { size: 13 })
              )
            ),
            h(
              'div',
              { className: 'atlas-toolbar-group' },
              h(
                'button',
                { type: 'button', className: 'tool-btn', onClick: fitAllLocations },
                h(I.Maximize, { size: 12 }),
                h('span', null, t.fitAll)
              ),
              h(
                'button',
                { type: 'button', className: 'tool-btn', onClick: fitJabodetabek },
                h(I.MapPin, { size: 12 }),
                h('span', null, t.fitJabodetabek)
              ),
              h(
                'div',
                { className: 'style-switcher', role: 'group', 'aria-label': 'OpenFreeMap style' },
                h('span', { className: 'style-switcher-label' }, t.basemapLabel),
                OPENFREEMAP_STYLES.map(function (st) {
                  return h(
                    'button',
                    {
                      key: st.id,
                      type: 'button',
                      className: 'style-opt' + (styleId === st.id ? ' is-selected' : ''),
                      onClick: function () { setStyleId(st.id); }
                    },
                    st.label
                  );
                })
              )
            )
          ),

          /* Map Pane + Chronological List */
          h(
            'div',
            { className: 'atlas-grid' },
            h(
              'div',
              { className: 'map-pane style-' + styleId + (dark ? ' is-dark' : '') },
              hasMapLib
                ? h('div', { ref: containerRef, className: 'map-canvas' })
                : h(FallbackSchematic, { locations: locations, activeIndex: activeIndex, onSelect: handleSelect, dark: dark }),

              isOffline
                ? h('div', { className: 'map-offline-banner' }, t.offlineNotice)
                : null,

              /* Selected Career Stop Overlay Card */
              h(
                'div',
                { className: 'map-active-card' },
                h(
                  'div',
                  { className: 'map-active-meta' },
                  h('span', null, activeMetaLabel),
                  h('span', null, currentLoc.coordLabel)
                ),
                h('div', { className: 'map-active-company' }, currentLoc.company),
                h('div', { className: 'map-active-role' }, currentLoc.role[lang] + ' — ' + currentLoc.city[lang]),
                h('p', { className: 'map-active-summary' }, currentLoc.summary[lang])
              )
            ),

            /* Right List: UGM Origin (00) -> Work Stops (01 -> 06) */
            h(
              'div',
              { className: 'timeline-list-pane' },
              h(
                'div',
                { className: 'timeline-list-scroll' },
                locations.map(function (loc, idx) {
                  var isActive = idx === activeIndex;
                  var isPassed = idx < activeIndex;
                  return h(
                    'button',
                    {
                      key: loc.code,
                      type: 'button',
                      className: 'stop-item' + (loc.isOrigin ? ' is-origin' : '') + (isActive ? ' is-active' : (isPassed ? ' is-passed' : '')),
                      onClick: function () { handleSelect(idx); }
                    },
                    h('span', { className: 'stop-num' }, loc.code),
                    h(
                      'div',
                      null,
                      h(
                        'div',
                        { className: 'stop-head' },
                        h('span', { className: 'stop-years' }, loc.period[lang]),
                        loc.isOrigin
                          ? h('span', { className: 'stop-origin-pill' }, lang === 'id' ? 'Awal' : 'Start')
                          : (loc.current
                              ? h('span', { className: 'stop-current-pill' }, lang === 'id' ? 'Aktif' : 'Current')
                              : null)
                      ),
                      h('div', { className: 'stop-company' }, loc.company),
                      h('div', { className: 'stop-role' }, loc.role[lang]),
                      h(
                        'div',
                        { className: 'stop-city' },
                        h(I.MapPin, { size: 11 }),
                        h('span', null, loc.city[lang])
                      )
                    )
                  );
                })
              )
            )
          ),

          /* Attribution Footer Bar */
          h(
            'div',
            { className: 'atlas-footer' },
            h('span', null, t.approxNote),
            h(
              'a',
              { href: openFreeMapUrl, target: '_blank', rel: 'noopener noreferrer' },
              h('span', null, t.openExternal + ' · tiles.openfreemap.org'),
              h(I.ExternalLink, { size: 11 })
            )
          )
        )
      )
    );
  }

  window.CareerMapSection = CareerMapSection;
})();