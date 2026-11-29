/* ==========================================================================
   THU-CVML Academic Showcase Interactive Controller (Zero Dependencies)
   Powers Sticky Rail, Hash Deep-Links, Viewport Video Guard, and 6 Exhibits
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.CVML_SHOWCASE_DATA;
  if (!DATA) return;

  var prefersReducedMotion = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'className') {
          node.className = v;
        } else if (k === 'text') {
          node.textContent = v;
        } else if (k === 'style' && typeof v === 'object') {
          Object.assign(node.style, v);
        } else if (k.indexOf('on') === 0 && typeof v === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else if (v === true) {
          node.setAttribute(k, '');
        } else {
          node.setAttribute(k, String(v));
        }
      });
    }
    if (children !== undefined && children !== null) {
      var list = Array.isArray(children) ? children : [children];
      list.forEach(function (child) {
        if (child === null || child === undefined || child === false) return;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(document.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      });
    }
    return node;
  }

  function icon(cls) {
    return el('i', { className: cls, 'aria-hidden': 'true' });
  }

  function formatMMSS(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ':' + String(s).padStart(2, '0');
  }

  function formatPreciseSec(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0.00s';
    return sec.toFixed(2) + 's';
  }

  function observeOffscreenPause(container, onPause) {
    if (typeof IntersectionObserver === 'undefined' || !container) return;
    var observer = new IntersectionObserver(
      function (entries) {
        var entry = entries[0];
        if (!entry || entry.isIntersecting) return;
        container.querySelectorAll('video').forEach(function (video) {
          if (!video.paused) video.pause();
        });
        if (onPause) onPause();
      },
      { threshold: 0.03 }
    );
    observer.observe(container);
  }

  /* Accessible Single-Row Tab Controller (MWG tabs: roving tabindex + hidden="until-found" + beforematch) */
  function createTabs(options) {
    var idPrefix = options.idPrefix;
    var ariaLabel = options.ariaLabel;
    var tabsSpec = options.tabs;
    var fullPageUrl = options.fullPageUrl;
    var onSelect = options.onSelect;
    var activeIdx = 0;

    var tabButtons = [];
    var panels = [];

    var tablist = el('div', {
      className: 'cvml-tablist',
      role: 'tablist',
      'aria-label': ariaLabel
    });

    function activate(nextIdx, shouldFocus) {
      if (nextIdx < 0 || nextIdx >= tabsSpec.length) return;
      activeIdx = nextIdx;
      tabButtons.forEach(function (btn, idx) {
        var selected = idx === activeIdx;
        btn.setAttribute('aria-selected', selected ? 'true' : 'false');
        btn.setAttribute('tabindex', selected ? '0' : '-1');
      });
      panels.forEach(function (panel, idx) {
        var selected = idx === activeIdx;
        if (selected) {
          panel.removeAttribute('hidden');
        } else {
          panel.setAttribute('hidden', 'until-found');
          panel.querySelectorAll('video').forEach(function (v) {
            if (!v.paused) v.pause();
          });
        }
      });

      var activeBtn = tabButtons[activeIdx];
      if (activeBtn && tablist.scrollWidth > tablist.clientWidth + 2) {
        var targetLeft = activeBtn.offsetLeft - tablist.clientWidth / 2 + activeBtn.clientWidth / 2;
        tablist.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      }
      if (shouldFocus && activeBtn) activeBtn.focus();
      if (onSelect) onSelect(tabsSpec[activeIdx].id, activeIdx);
    }

    tabsSpec.forEach(function (tab, idx) {
      var tabId = idPrefix + '-tab-' + tab.id;
      var btn = el(
        'button',
        {
          id: tabId,
          type: 'button',
          role: 'tab',
          className: 'cvml-tab',
          'aria-selected': idx === 0 ? 'true' : 'false',
          tabindex: idx === 0 ? '0' : '-1',
          onClick: function () {
            activate(idx, false);
          },
          onKeydown: function (ev) {
            var next = null;
            if (ev.key === 'ArrowRight') next = (idx + 1) % tabsSpec.length;
            else if (ev.key === 'ArrowLeft') next = (idx - 1 + tabsSpec.length) % tabsSpec.length;
            else if (ev.key === 'Home') next = 0;
            else if (ev.key === 'End') next = tabsSpec.length - 1;
            if (next !== null) {
              ev.preventDefault();
              activate(next, true);
            }
          }
        },
        [
          tab.icon ? icon(tab.icon) : null,
          el('span', { text: tab.label }),
          tab.count !== undefined
            ? el('span', { className: 'cvml-tab-count cvml-mono', text: String(tab.count) })
            : null
        ]
      );
      tabButtons.push(btn);
      tablist.appendChild(btn);

      var bodyWrap = el('div', { className: 'cvml-tabpanel-body' }, tab.content);
      var panel = el(
        'div',
        {
          role: 'tabpanel',
          'aria-labelledby': tabId,
          hidden: idx === 0 ? null : 'until-found'
        },
        [bodyWrap]
      );
      panel.addEventListener('beforematch', function () {
        activate(idx, false);
      });
      panels.push(panel);
    });

    var bar = el('div', { className: 'cvml-tabbar' }, [
      tablist,
      fullPageUrl
        ? el(
            'a',
            {
              href: fullPageUrl,
              target: '_blank',
              rel: 'noopener noreferrer',
              className: 'cvml-tabbar-link'
            },
            [el('span', { text: '完整学术页' }), icon('fa-solid fa-arrow-up-right-from-square')]
          )
        : null
    ]);

    return {
      bar: bar,
      panels: panels,
      activate: activate
    };
  }

  /* Pointer + Range Helper for Comparison Sliders */
  function attachSmoothPointerRange(stageEl, rangeEl, onChange) {
    var dragging = false;
    function updateFromClientX(clientX) {
      var rect = stageEl.getBoundingClientRect();
      if (!rect.width) return;
      var pct = Math.round(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
      rangeEl.value = String(pct);
      onChange(pct);
    }
    rangeEl.addEventListener('input', function () {
      onChange(Number(rangeEl.value));
    });
    rangeEl.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 && ev.pointerType === 'mouse') return;
      dragging = true;
      if (rangeEl.setPointerCapture) {
        try {
          rangeEl.setPointerCapture(ev.pointerId);
        } catch (e) {}
      }
      updateFromClientX(ev.clientX);
    });
    rangeEl.addEventListener('pointermove', function (ev) {
      if (!dragging) return;
      updateFromClientX(ev.clientX);
    });
    var endDrag = function () {
      dragging = false;
    };
    rangeEl.addEventListener('pointerup', endDrag);
    rangeEl.addEventListener('pointercancel', endDrag);
  }

  /* ========================================================================
     Exhibit 01: SGF+ (Overview Video + Gradient Figures + 4-Setting Benchmarks)
     ======================================================================== */
  function buildSgfWorkbench(container) {
    var sgf = DATA.sgf;

    // Tab 1: Overview Video with 1x / 1.5x / 2x speed controls
    var speedOptions = [1, 1.5, 2];
    var activeRate = 1;
    var overviewVideo = el('video', {
      src: sgf.overviewVideo.src,
      poster: sgf.overviewVideo.poster,
      width: sgf.overviewVideo.width,
      height: sgf.overviewVideo.height,
      controls: true,
      playsinline: true,
      preload: 'metadata',
      'aria-label': 'SGF+ 72.5 秒项目总览视频'
    });
    overviewVideo.addEventListener('play', function () {
      overviewVideo.playbackRate = activeRate;
    });

    var speedBtns = [];
    var speedGroup = el(
      'div',
      { className: 'cvml-seg-group', role: 'group', 'aria-label': '总览视频播放倍速' },
      speedOptions.map(function (rate) {
        var btn = el('button', {
          type: 'button',
          className: 'cvml-seg-btn cvml-mono',
          'aria-pressed': rate === 1 ? 'true' : 'false',
          text: rate + '×',
          onClick: function () {
            activeRate = rate;
            overviewVideo.playbackRate = rate;
            speedBtns.forEach(function (b, i) {
              b.setAttribute('aria-pressed', speedOptions[i] === rate ? 'true' : 'false');
            });
          }
        });
        speedBtns.push(btn);
        return btn;
      })
    );

    var tab1Content = [
      el('div', { className: 'cvml-video-frame' }, [overviewVideo]),
      el('div', { className: 'cvml-control-bar' }, [
        el('div', { className: 'cvml-btn-group' }, [
          el('span', { style: { fontSize: '12px', fontWeight: '700', color: 'var(--cvml-ink-2)' }, text: '播放倍速' }),
          speedGroup
        ]),
        el('span', { className: 'cvml-mono', style: { fontSize: '12px', color: 'var(--cvml-ink-muted)' }, text: '1080p HD · ' + sgf.overviewVideo.durationLabel + ' · 本地自托管' })
      ]),
      el('p', { className: 'cvml-caption-bar', text: sgf.overviewVideo.caption })
    ];

    // Tab 2: Method & Gradient Decoupling Figures
    var figIdx = 0;
    var figImg = el('img', {
      src: sgf.figures[0].img,
      alt: sgf.figures[0].alt,
      width: 1200,
      height: 620,
      loading: 'lazy'
    });
    var figCaptionText = el('span', { text: sgf.figures[0].caption });
    var figPdfLink = el(
      'a',
      {
        href: sgf.figures[0].pdf,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'cvml-btn-secondary'
      },
      [icon('fa-solid fa-file-pdf'), el('span', { text: '打开矢量 PDF' }), icon('fa-solid fa-arrow-up-right-from-square')]
    );

    var figBtns = [];
    function selectFigure(idx) {
      figIdx = idx;
      var fig = sgf.figures[idx];
      figImg.src = fig.img;
      figImg.alt = fig.alt;
      figCaptionText.textContent = fig.caption;
      figPdfLink.href = fig.pdf;
      figBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
    }

    var figBar = el(
      'div',
      { className: 'cvml-btn-group', role: 'group', 'aria-label': '选择 SGF+ 原理解析图解' },
      sgf.figures.map(function (fig, idx) {
        var b = el('button', {
          type: 'button',
          className: 'cvml-pill-btn',
          'aria-pressed': idx === 0 ? 'true' : 'false',
          text: fig.label,
          onClick: function () {
            selectFigure(idx);
          }
        });
        figBtns.push(b);
        return b;
      })
    );

    var tab2Content = [
      figBar,
      el('div', { className: 'cvml-figure-stage' }, [
        figImg,
        el('div', { className: 'cvml-figure-caption' }, [figCaptionText, figPdfLink])
      ])
    ];

    // Tab 3: Quantitative Benchmark Comparison Table (4 settings)
    var settingBtns = [];
    var tableCaption = el('caption', { id: 'sgf-bench-caption', text: sgf.benchmarkSettings[0].dataset });
    var tbody = el('tbody');

    function renderBenchSetting(idx) {
      var setting = sgf.benchmarkSettings[idx];
      tableCaption.textContent = setting.dataset;
      tbody.textContent = '';

      var colCount = sgf.benchmarkColumns.length;
      var bestPerCol = [];
      for (var c = 0; c < colCount; c++) {
        var maxVal = -Infinity;
        setting.rows.forEach(function (r) {
          if (r.values[c] > maxVal) maxVal = r.values[c];
        });
        bestPerCol.push(maxVal);
      }

      setting.rows.forEach(function (row) {
        var tr = el('tr', { className: row.ours ? 'is-ours' : '' });
        tr.appendChild(el('th', { scope: 'row', text: row.method }));
        row.values.forEach(function (val, colIdx) {
          var isBest = val === bestPerCol[colIdx];
          tr.appendChild(
            el('td', {
              className: 'cvml-mono' + (isBest ? ' is-best' : ''),
              'data-label': sgf.benchmarkColumns[colIdx].label,
              text: val.toFixed(2)
            })
          );
        });
        tbody.appendChild(tr);
      });

      settingBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
    }

    var settingBar = el(
      'div',
      { className: 'cvml-btn-group', role: 'group', 'aria-label': '选择 SGF+ 评测设置' },
      sgf.benchmarkSettings.map(function (s, idx) {
        var b = el('button', {
          type: 'button',
          className: 'cvml-pill-btn cvml-mono',
          'aria-pressed': idx === 0 ? 'true' : 'false',
          text: s.label,
          onClick: function () {
            renderBenchSetting(idx);
          }
        });
        settingBtns.push(b);
        return b;
      })
    );

    var theadRow = el('tr', {}, [
      el('th', { scope: 'col', text: '方法 (Method)' })
    ].concat(
      sgf.benchmarkColumns.map(function (col) {
        return el('th', { scope: 'col', text: col.label });
      })
    ));

    var table = el('table', { className: 'cvml-bench-table' }, [
      tableCaption,
      el('thead', {}, [theadRow]),
      tbody
    ]);

    renderBenchSetting(0);

    var tab3Content = [
      settingBar,
      el('div', {
        className: 'cvml-table-wrap',
        tabindex: '0',
        role: 'region',
        'aria-labelledby': 'sgf-bench-caption'
      }, [table]),
      el('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
        sgf.benchmarkNotes.map(function (note) {
          return el('p', { style: { fontSize: '12px', color: 'var(--cvml-ink-muted)', lineHeight: '1.55' }, text: note });
        })
      )
    ];

    var tabs = createTabs({
      idPrefix: 'sgf',
      ariaLabel: 'SGF+ 交互展台标签页',
      fullPageUrl: '/demos/sgf-plus/',
      tabs: [
        { id: 'overview', label: '项目总览视频', icon: 'fa-solid fa-film', content: tab1Content },
        { id: 'figures', label: '方法与梯度解耦图解', icon: 'fa-solid fa-diagram-project', count: 4, content: tab2Content },
        { id: 'benchmarks', label: '定量基准对比表', icon: 'fa-solid fa-table', count: 4, content: tab3Content }
      ]
    });

    container.appendChild(tabs.bar);
    tabs.panels.forEach(function (p) {
      container.appendChild(p);
    });
    observeOffscreenPause(container);
  }

  /* ========================================================================
     Exhibit 02: StylePilot (Dual-Video Curtain Slider + Multi-Style Fusion)
     ======================================================================== */
  function buildStylePilotWorkbench(container) {
    var sp = DATA.stylepilot;
    var activeFilter = 'all';
    var activeCase = sp.cases[0];
    var split = 48;
    var isPlaying = false;
    var showRef = false;
    var syncTimer = null;

    var sourceVid = el('video', {
      src: activeCase.source,
      poster: activeCase.sourcePoster,
      width: 1280,
      height: 720,
      muted: true,
      loop: true,
      playsinline: true,
      preload: 'metadata',
      loading: 'lazy',
      'aria-label': '原始视频 - ' + activeCase.titleZh
    });

    var outputVid = el('video', {
      src: activeCase.output,
      poster: activeCase.poster,
      width: 1280,
      height: 720,
      muted: true,
      loop: true,
      playsinline: true,
      preload: 'metadata',
      loading: 'lazy',
      'aria-label': 'StylePilot 风格化视频 - ' + activeCase.titleZh
    });

    var overlayWrap = el('div', {
      className: 'cvml-compare-layer cvml-compare-overlay',
      style: { clipPath: 'inset(0 0 0 ' + split + '%)' }
    }, [outputVid]);

    var rightBadge = el('span', {
      className: 'cvml-compare-badge is-right',
      text: 'StylePilot · ' + activeCase.titleZh
    });

    var divider = el('div', {
      className: 'cvml-compare-divider',
      style: { left: split + '%' }
    }, [el('div', { className: 'cvml-compare-handle', text: '◀▶' })]);

    var refImg = el('img', {
      src: activeCase.reference || '',
      alt: activeCase.titleZh + ' 风格参考图',
      width: 160,
      height: 160,
      loading: 'lazy'
    });
    var refPip = el('div', { className: 'cvml-ref-pip', hidden: true }, [
      refImg,
      el('span', { text: '风格参考图' })
    ]);

    var rangeInput = el('input', {
      type: 'range',
      min: 0,
      max: 100,
      value: split,
      className: 'cvml-compare-range',
      'aria-label': '左右拖动对比原始视频与 StylePilot 风格化结果',
      'aria-valuetext': '原始视频占比 ' + split + '%，风格化输出占比 ' + (100 - split) + '%'
    });

    var compareStage = el('div', { className: 'cvml-compare-stage' }, [
      el('div', { className: 'cvml-compare-layer' }, [sourceVid]),
      overlayWrap,
      el('span', { className: 'cvml-compare-badge is-left', text: '原始视频 Source' }),
      rightBadge,
      divider,
      refPip,
      rangeInput
    ]);

    var splitHint = el('span', {
      style: { fontSize: '12px', color: 'var(--cvml-ink-muted)' },
      text: '左右拖动画面或方向键调节卷帘（' + split + '%）'
    });

    function setSplit(val) {
      split = Math.max(0, Math.min(100, val));
      overlayWrap.style.clipPath = 'inset(0 0 0 ' + split + '%)';
      divider.style.left = split + '%';
      rangeInput.setAttribute('aria-valuetext', '原始视频占比 ' + split + '%，风格化输出占比 ' + (100 - split) + '%');
      splitHint.textContent = '左右拖动画面或方向键调节卷帘（' + split + '%）';
    }

    attachSmoothPointerRange(compareStage, rangeInput, setSplit);

    var playIcon = icon('fa-solid fa-play');
    var playLabel = el('span', { text: '播放双视频对比' });
    var playBtn = el('button', {
      type: 'button',
      className: 'cvml-play-btn',
      'aria-pressed': 'false',
      onClick: function () {
        if (isPlaying) {
          pauseCompare();
        } else {
          isPlaying = true;
          playBtn.setAttribute('aria-pressed', 'true');
          playIcon.className = 'fa-solid fa-pause';
          playLabel.textContent = '暂停同步对比';
          outputVid.currentTime = sourceVid.currentTime;
          sourceVid.play().catch(function () {});
          outputVid.play().catch(function () {});
          startSync();
        }
      }
    }, [playIcon, playLabel]);

    function stopSync() {
      if (syncTimer) {
        window.clearInterval(syncTimer);
        syncTimer = null;
      }
    }

    function startSync() {
      stopSync();
      syncTimer = window.setInterval(function () {
        if (!isPlaying) return;
        if (sourceVid.readyState < 3 || outputVid.readyState < 3) return;
        if (Math.abs(outputVid.currentTime - sourceVid.currentTime) > 0.1) {
          outputVid.currentTime = sourceVid.currentTime;
        }
        if (sourceVid.paused) sourceVid.play().catch(function () {});
        if (outputVid.paused) outputVid.play().catch(function () {});
      }, 160);
    }

    function pauseCompare() {
      isPlaying = false;
      stopSync();
      playBtn.setAttribute('aria-pressed', 'false');
      playIcon.className = 'fa-solid fa-play';
      playLabel.textContent = '播放双视频对比';
      sourceVid.pause();
      outputVid.pause();
    }

    var refToggleLabel = el('span', { text: '查看风格参考图' });
    var refToggleBtn = el('button', {
      type: 'button',
      className: 'cvml-pill-btn',
      'aria-pressed': 'false',
      onClick: function () {
        showRef = !showRef;
        refToggleBtn.setAttribute('aria-pressed', showRef ? 'true' : 'false');
        refToggleLabel.textContent = showRef ? '隐藏参考图' : '查看风格参考图';
        if (showRef && activeCase.reference) refPip.removeAttribute('hidden');
        else refPip.setAttribute('hidden', '');
      }
    }, [icon('fa-regular fa-image'), refToggleLabel]);

    var modeBadge = el('span', {
      className: 'cvml-badge-primary',
      text: activeCase.modeLabel + ' · ' + activeCase.titleZh
    });

    var thumbStrip = el('div', {
      className: 'cvml-thumb-strip',
      role: 'group',
      'aria-label': '选择 StylePilot 风格样例'
    });

    function loadCase(item) {
      activeCase = item;
      pauseCompare();
      showRef = false;
      refPip.setAttribute('hidden', '');
      refToggleBtn.setAttribute('aria-pressed', 'false');
      refToggleLabel.textContent = '查看风格参考图';

      sourceVid.src = item.source;
      sourceVid.poster = item.sourcePoster;
      sourceVid.setAttribute('aria-label', '原始视频 - ' + item.titleZh);
      sourceVid.load();

      outputVid.src = item.output;
      outputVid.poster = item.poster;
      outputVid.setAttribute('aria-label', 'StylePilot 风格化视频 - ' + item.titleZh);
      outputVid.load();

      rightBadge.textContent = 'StylePilot · ' + item.titleZh;
      modeBadge.textContent = item.modeLabel + ' · ' + item.titleZh;

      if (item.reference) {
        refImg.src = item.reference;
        refImg.alt = item.titleZh + ' 风格参考图';
        refToggleBtn.removeAttribute('hidden');
      } else {
        refToggleBtn.setAttribute('hidden', '');
      }
      renderThumbStrip();
    }

    function renderThumbStrip() {
      var list = activeFilter === 'all'
        ? sp.cases
        : sp.cases.filter(function (c) { return c.mode === activeFilter; });
      thumbStrip.textContent = '';
      list.forEach(function (item) {
        var selected = item.id === activeCase.id;
        thumbStrip.appendChild(
          el('button', {
            type: 'button',
            className: 'cvml-thumb-btn',
            'aria-pressed': selected ? 'true' : 'false',
            onClick: function () { loadCase(item); }
          }, [
            el('img', { src: item.poster, alt: '', width: 46, height: 28, loading: 'lazy' }),
            el('div', {}, [
              el('div', { className: 'cvml-thumb-title', text: item.titleZh }),
              el('div', { className: 'cvml-thumb-sub', text: item.modeLabel })
            ])
          ])
        );
      });
    }

    var filterBtns = [];
    var filterBar = el(
      'div',
      { className: 'cvml-btn-group', role: 'group', 'aria-label': '按引导方式筛选样例' },
      sp.modeFilters.map(function (f) {
        var btn = el('button', {
          type: 'button',
          className: 'cvml-pill-btn',
          'aria-pressed': f.id === 'all' ? 'true' : 'false',
          text: f.label,
          onClick: function () {
            activeFilter = f.id;
            filterBtns.forEach(function (b, i) {
              b.setAttribute('aria-pressed', sp.modeFilters[i].id === f.id ? 'true' : 'false');
            });
            var list = f.id === 'all'
              ? sp.cases
              : sp.cases.filter(function (c) { return c.mode === f.id; });
            if (list.length && !list.some(function (c) { return c.id === activeCase.id; })) {
              loadCase(list[0]);
            } else {
              renderThumbStrip();
            }
          }
        });
        filterBtns.push(btn);
        return btn;
      })
    );
    renderThumbStrip();

    var tab1Content = [
      el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } }, [
        filterBar,
        modeBadge
      ]),
      compareStage,
      el('div', { className: 'cvml-control-bar' }, [
        el('div', { className: 'cvml-btn-group' }, [playBtn, splitHint]),
        refToggleBtn
      ]),
      thumbStrip
    ];

    // Tab 2: Multi-Style Fusion (6 cases)
    var fusionIdx = 0;
    var activeFusion = sp.fusions[0];
    var fusionVideo = el('video', {
      src: activeFusion.output,
      poster: activeFusion.poster,
      width: 1280,
      height: 720,
      controls: true,
      muted: true,
      loop: true,
      playsinline: true,
      preload: 'metadata',
      loading: 'lazy',
      'aria-label': 'StylePilot 多风格融合 - ' + activeFusion.titleZh
    });
    var fusionTitle = el('h4', { style: { fontSize: '15px', fontWeight: '700' }, text: activeFusion.titleZh });
    var fusionTextTag = el('span', { className: 'cvml-badge-venue', text: '文本：' + activeFusion.textLabelZh });
    var fusionImgTag = el('span', { className: 'cvml-badge-primary', text: '参考图：' + activeFusion.imageLabelZh });
    var fusionRefImg = el('img', {
      src: activeFusion.reference,
      alt: activeFusion.imageLabelZh + ' 风格参考图',
      width: 480,
      height: 300,
      loading: 'lazy',
      style: { width: '100%', aspectRatio: '16 / 10', objectFit: 'cover', borderRadius: '8px', border: '1px solid var(--cvml-border)', margin: 0 }
    });

    var fusionBtns = [];
    function selectFusion(idx) {
      fusionIdx = idx;
      var f = sp.fusions[idx];
      fusionVideo.pause();
      fusionVideo.src = f.output;
      fusionVideo.poster = f.poster;
      fusionVideo.setAttribute('aria-label', 'StylePilot 多风格融合 - ' + f.titleZh);
      fusionVideo.load();
      fusionTitle.textContent = f.titleZh;
      fusionTextTag.textContent = '文本：' + f.textLabelZh;
      fusionImgTag.textContent = '参考图：' + f.imageLabelZh;
      fusionRefImg.src = f.reference;
      fusionRefImg.alt = f.imageLabelZh + ' 风格参考图';
      fusionBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
    }

    var fusionBar = el(
      'div',
      { className: 'cvml-thumb-strip', role: 'group', 'aria-label': '选择多风格融合样例' },
      sp.fusions.map(function (item, idx) {
        var b = el('button', {
          type: 'button',
          className: 'cvml-pill-btn',
          'aria-pressed': idx === 0 ? 'true' : 'false',
          text: item.titleZh,
          onClick: function () { selectFusion(idx); }
        });
        fusionBtns.push(b);
        return b;
      })
    );

    var tab2Content = [
      el('div', { className: 'cvml-split-grid' }, [
        el('div', { className: 'cvml-video-frame' }, [fusionVideo]),
        el('div', { className: 'cvml-side-card' }, [
          el('div', { className: 'cvml-side-kicker', text: '跨模态风格配方' }),
          fusionTitle,
          el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' } }, [
            fusionTextTag,
            el('span', { style: { fontWeight: '800', color: 'var(--cvml-purple)' }, text: '×' }),
            fusionImgTag
          ]),
          fusionRefImg,
          el('p', { style: { fontSize: '12px', color: 'var(--cvml-ink-muted)', lineHeight: '1.55' }, text: '同时输入文本风格描述与外部风格参考图，单次推理实现跨模态艺术纹理自然融合。' })
        ])
      ]),
      fusionBar
    ];

    var tabs = createTabs({
      idPrefix: 'stylepilot',
      ariaLabel: 'StylePilot 交互演示切换',
      fullPageUrl: '/demos/stylepilot/',
      onSelect: function (id) {
        if (id !== 'compare') pauseCompare();
      },
      tabs: [
        { id: 'compare', label: '双视频卷帘对比', icon: 'fa-solid fa-sliders', count: sp.cases.length, content: tab1Content },
        { id: 'fusion', label: '多风格融合', icon: 'fa-solid fa-layer-group', count: sp.fusions.length, content: tab2Content }
      ]
    });

    container.appendChild(tabs.bar);
    tabs.panels.forEach(function (p) { container.appendChild(p); });
    observeOffscreenPause(container, pauseCompare);
  }

  /* ========================================================================
     Exhibit 03: Alpha Transparent Series (Video AlphaReward + Image OmniAlpha)
     ======================================================================== */
  function buildAlphaWorkbench(container) {
    var alpha = DATA.alpha;

    // --- Tab 1: Transparent Video (AlphaReward) ---
    var vidIdx = 0;
    var vidView = 'black';
    var pendingResume = null;
    var activeVidCase = alpha.videos[0];

    var vidTitle = el('h4', { style: { fontSize: '15px', fontWeight: '700' }, text: activeVidCase.title });
    var vidCat = el('span', { className: 'cvml-badge-primary', text: activeVidCase.category });
    var vidNote = el('span', { text: activeVidCase.note });
    var alphaLegend = el('span', {
      style: { color: 'var(--cvml-purple)', fontWeight: '700' },
      text: '黑 = 透明 · 灰 = 半透明 · 白 = 不透明',
      hidden: true
    });

    var videoEl = el('video', {
      src: activeVidCase.views[vidView],
      poster: activeVidCase.poster,
      width: activeVidCase.width,
      height: activeVidCase.height,
      muted: true,
      loop: true,
      playsinline: true,
      preload: 'metadata',
      loading: 'lazy',
      'aria-label': activeVidCase.title + ' - ' + vidView + ' 视图'
    });

    var frameScrub = el('input', {
      type: 'range',
      min: 0,
      max: activeVidCase.frames - 1,
      step: 1,
      value: 0,
      className: 'cvml-scrubber',
      'aria-label': '透明视频逐帧定位',
      style: { '--slider-progress': '0%' }
    });
    var frameLabel = el('span', {
      className: 'cvml-mono',
      style: { fontSize: '12px', color: 'var(--cvml-ink-muted)', flex: 'none' },
      text: '1 / ' + activeVidCase.frames + ' 帧'
    });

    var vPlayIcon = icon('fa-solid fa-play');
    var vPlayText = el('span', { text: '播放' });
    var vPlayBtn = el('button', {
      type: 'button',
      className: 'cvml-play-btn',
      'aria-pressed': 'false',
      onClick: function () {
        if (videoEl.paused) {
          videoEl.play().catch(function () {});
        } else {
          videoEl.pause();
        }
      }
    }, [vPlayIcon, vPlayText]);

    function syncPlayState(playing) {
      vPlayBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      vPlayIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
      vPlayText.textContent = playing ? '暂停' : '播放';
    }

    function updateFrameUI(frame) {
      var clamped = Math.max(0, Math.min(activeVidCase.frames - 1, frame));
      frameScrub.value = String(clamped);
      var pct = activeVidCase.frames > 1 ? (clamped / (activeVidCase.frames - 1)) * 100 : 0;
      frameScrub.style.setProperty('--slider-progress', pct.toFixed(1) + '%');
      frameLabel.textContent = (clamped + 1) + ' / ' + activeVidCase.frames + ' 帧';
    }

    videoEl.addEventListener('play', function () { syncPlayState(true); });
    videoEl.addEventListener('pause', function () { syncPlayState(false); });
    videoEl.addEventListener('timeupdate', function () {
      var frame = Math.round(videoEl.currentTime * activeVidCase.fps);
      updateFrameUI(frame);
    });
    videoEl.addEventListener('loadedmetadata', function () {
      if (pendingResume) {
        var r = pendingResume;
        pendingResume = null;
        videoEl.currentTime = Math.min(r.time, videoEl.duration || r.time);
        if (r.play) videoEl.play().catch(function () {});
      }
    });
    frameScrub.addEventListener('input', function () {
      var f = Number(frameScrub.value);
      updateFrameUI(f);
      if (activeVidCase.fps > 0) {
        videoEl.currentTime = f / activeVidCase.fps;
      }
    });

    var viewBtns = [];
    function switchVideoView(nextView) {
      if (nextView === vidView) return;
      pendingResume = { time: videoEl.currentTime || 0, play: !videoEl.paused };
      vidView = nextView;
      videoEl.src = activeVidCase.views[vidView];
      videoEl.setAttribute('aria-label', activeVidCase.title + ' - ' + vidView + ' 视图');
      videoEl.load();
      if (vidView === 'alpha') alphaLegend.removeAttribute('hidden');
      else alphaLegend.setAttribute('hidden', '');
      viewBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', alpha.viewModes[i].id === vidView ? 'true' : 'false');
      });
    }

    var viewGroup = el(
      'div',
      { className: 'cvml-seg-group', role: 'group', 'aria-label': '切换透明视频背景或 Alpha 通道' },
      alpha.viewModes.map(function (vm) {
        var btn = el('button', {
          type: 'button',
          className: 'cvml-seg-btn',
          'aria-pressed': vm.id === vidView ? 'true' : 'false',
          onClick: function () { switchVideoView(vm.id); }
        }, [
          el('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px' } }, [
            el('span', { className: 'cvml-swatch ' + vm.swatch, 'aria-hidden': 'true' }),
            el('span', { text: vm.label })
          ])
        ]);
        viewBtns.push(btn);
        return btn;
      })
    );

    var vidCaseBtns = [];
    function selectVideoCase(idx) {
      vidIdx = idx;
      activeVidCase = alpha.videos[idx];
      pendingResume = null;
      videoEl.pause();
      syncPlayState(false);
      videoEl.src = activeVidCase.views[vidView];
      videoEl.poster = activeVidCase.poster;
      videoEl.setAttribute('aria-label', activeVidCase.title + ' - ' + vidView + ' 视图');
      videoEl.load();
      vidTitle.textContent = activeVidCase.title;
      vidCat.textContent = activeVidCase.category;
      vidNote.textContent = activeVidCase.note;
      frameScrub.max = String(activeVidCase.frames - 1);
      updateFrameUI(0);
      vidCaseBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
    }

    var vidStrip = el(
      'div',
      { className: 'cvml-thumb-strip', role: 'group', 'aria-label': '选择透明视频样例' },
      alpha.videos.map(function (item, idx) {
        var btn = el('button', {
          type: 'button',
          className: 'cvml-thumb-btn',
          'aria-pressed': idx === 0 ? 'true' : 'false',
          onClick: function () { selectVideoCase(idx); }
        }, [
          el('img', { src: item.poster, alt: '', width: 46, height: 28, loading: 'lazy' }),
          el('div', {}, [
            el('div', { className: 'cvml-thumb-title', text: item.title }),
            el('div', { className: 'cvml-thumb-sub', text: item.category })
          ])
        ]);
        vidCaseBtns.push(btn);
        return btn;
      })
    );

    var videoTabContent = [
      el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } }, [
        el('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [vidTitle, vidCat]),
        viewGroup
      ]),
      el('div', { className: 'cvml-alpha-video-box' }, [videoEl]),
      el('div', { className: 'cvml-smf-controls' }, [
        el('div', { className: 'cvml-smf-ctrl-row' }, [
          vPlayBtn,
          el('div', { className: 'cvml-smf-scrubber-wrap' }, [frameScrub]),
          frameLabel
        ]),
        el('div', { className: 'cvml-caption-bar' }, [vidNote, alphaLegend])
      ]),
      vidStrip
    ];

    // --- Tab 2: Transparent Image (OmniAlpha 5 tasks x 4 cases) ---
    var activeTaskId = 't2i';
    var activeImgCase = alpha.images[0];
    var imgView = 'checker';
    var inputMode = 'image';
    var layerIdx = 0;

    var taskSummary = el('p', { style: { fontSize: '12.5px', color: 'var(--cvml-ink-muted)' } });
    var imgHeaderTitle = el('h4', { style: { fontSize: '15px', fontWeight: '700' } });
    var layerSwitchWrap = el('div', { className: 'cvml-seg-group', role: 'group', 'aria-label': '切换分解图层' });
    var imgViewWrap = el('div', { className: 'cvml-seg-group', role: 'group', 'aria-label': '切换透明图像预览背景' });
    var stagePair = el('div', { className: 'cvml-img-pair' });
    var imgNote = el('p', { style: { fontSize: '12.5px', color: 'var(--cvml-ink-2)' } });
    var imgCaseStrip = el('div', { className: 'cvml-thumb-strip', role: 'group', 'aria-label': '选择当前任务图像样例' });

    function getOutputLayers(c) {
      var arr = c.outputs.slice();
      if (c.composite) arr.push(c.composite);
      return arr;
    }

    function renderImageStage() {
      var taskMeta = alpha.tasks.find(function (t) { return t.id === activeTaskId; }) || alpha.tasks[0];
      taskSummary.textContent = taskMeta.summary;
      imgHeaderTitle.textContent = activeImgCase.title;
      imgNote.textContent = activeImgCase.note;

      // Layer switcher (layerdecompose)
      var layers = getOutputLayers(activeImgCase);
      layerSwitchWrap.textContent = '';
      if (layers.length > 1) {
        layerSwitchWrap.removeAttribute('hidden');
        layers.forEach(function (layer, idx) {
          layerSwitchWrap.appendChild(
            el('button', {
              type: 'button',
              className: 'cvml-seg-btn',
              'aria-pressed': idx === layerIdx ? 'true' : 'false',
              text: layer.label,
              onClick: function () {
                layerIdx = idx;
                renderImageStage();
              }
            })
          );
        });
      } else {
        layerSwitchWrap.setAttribute('hidden', '');
      }

      // View switcher (4 background modes)
      imgViewWrap.textContent = '';
      if (activeImgCase.showAlpha) {
        imgViewWrap.removeAttribute('hidden');
        alpha.viewModes.forEach(function (vm) {
          imgViewWrap.appendChild(
            el('button', {
              type: 'button',
              className: 'cvml-seg-btn',
              'aria-pressed': vm.id === imgView ? 'true' : 'false',
              onClick: function () {
                imgView = vm.id;
                renderImageStage();
              }
            }, [
              el('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '5px' } }, [
                el('span', { className: 'cvml-swatch ' + vm.swatch, 'aria-hidden': 'true' }),
                el('span', { text: vm.label })
              ])
            ])
          );
        });
      } else {
        imgViewWrap.setAttribute('hidden', '');
      }

      // Stage figures
      stagePair.textContent = '';
      stagePair.className = 'cvml-img-pair' + (activeImgCase.input ? '' : ' is-single');

      if (activeImgCase.input) {
        var maskToggle = null;
        if (activeImgCase.mask) {
          maskToggle = el('div', { className: 'cvml-seg-group' }, [
            el('button', {
              type: 'button',
              className: 'cvml-seg-btn',
              'aria-pressed': inputMode === 'image' ? 'true' : 'false',
              text: '原图',
              onClick: function () {
                inputMode = 'image';
                renderImageStage();
              }
            }),
            el('button', {
              type: 'button',
              className: 'cvml-seg-btn',
              'aria-pressed': inputMode === 'mask' ? 'true' : 'false',
              text: '移除掩码',
              onClick: function () {
                inputMode = 'mask';
                renderImageStage();
              }
            })
          ]);
        }

        stagePair.appendChild(
          el('figure', { className: 'cvml-img-figure' }, [
            el('figcaption', { className: 'cvml-img-figcaption' }, [
              el('span', { text: '输入图像' }),
              maskToggle
            ]),
            el('div', { className: 'cvml-img-canvas is-neutral' }, [
              el('img', {
                src: inputMode === 'mask' && activeImgCase.mask ? activeImgCase.mask : activeImgCase.input,
                alt: activeImgCase.title + ' 输入图',
                width: activeImgCase.width,
                height: activeImgCase.height,
                loading: 'lazy'
              })
            ])
          ])
        );
      }

      var activeLayer = layers[layerIdx] || layers[0];
      var outSrc = activeImgCase.showAlpha && imgView === 'alpha' ? activeLayer.alpha : activeLayer.png;
      var canvasBg = !activeImgCase.showAlpha
        ? 'is-neutral'
        : imgView === 'checker'
        ? 'cvml-alpha-checker'
        : imgView === 'black'
        ? 'is-black'
        : imgView === 'white'
        ? 'is-white'
        : 'is-alpha';

      stagePair.appendChild(
        el('figure', { className: 'cvml-img-figure' }, [
          el('figcaption', { className: 'cvml-img-figcaption' }, [
            el('span', { style: { color: 'var(--cvml-purple)' }, text: activeLayer.label }),
            el('span', { className: 'cvml-mono', style: { fontSize: '11px', color: 'var(--cvml-ink-muted)' }, text: activeImgCase.width + '×' + activeImgCase.height })
          ]),
          el('div', { className: 'cvml-img-canvas ' + canvasBg }, [
            el('img', {
              src: outSrc,
              alt: activeImgCase.title + ' - ' + activeLayer.label,
              width: activeImgCase.width,
              height: activeImgCase.height,
              loading: 'lazy'
            })
          ])
        ])
      );

      // Case selector strip for active task
      var taskCases = alpha.images.filter(function (c) { return c.task === activeTaskId; });
      imgCaseStrip.textContent = '';
      taskCases.forEach(function (item) {
        imgCaseStrip.appendChild(
          el('button', {
            type: 'button',
            className: 'cvml-thumb-btn is-sq',
            'aria-pressed': item.id === activeImgCase.id ? 'true' : 'false',
            onClick: function () {
              activeImgCase = item;
              inputMode = 'image';
              layerIdx = item.task === 'layerdecompose' ? 1 : 0;
              if (!item.showAlpha && imgView === 'alpha') imgView = 'checker';
              renderImageStage();
            }
          }, [
            el('img', { src: item.thumbnail, alt: '', width: 34, height: 34, loading: 'lazy' }),
            el('span', { className: 'cvml-thumb-title', text: item.title })
          ])
        );
      });
    }

    var taskBtns = [];
    var taskBar = el(
      'div',
      { className: 'cvml-btn-group', role: 'group', 'aria-label': '选择 OmniAlpha 图像任务' },
      alpha.tasks.map(function (task) {
        var btn = el('button', {
          type: 'button',
          className: 'cvml-pill-btn',
          'aria-pressed': task.id === activeTaskId ? 'true' : 'false',
          text: task.label,
          onClick: function () {
            activeTaskId = task.id;
            taskBtns.forEach(function (b, i) {
              b.setAttribute('aria-pressed', alpha.tasks[i].id === task.id ? 'true' : 'false');
            });
            var first = alpha.images.find(function (c) { return c.task === task.id; });
            if (first) {
              activeImgCase = first;
              inputMode = 'image';
              layerIdx = first.task === 'layerdecompose' ? 1 : 0;
              if (!first.showAlpha && imgView === 'alpha') imgView = 'checker';
            }
            renderImageStage();
          }
        });
        taskBtns.push(btn);
        return btn;
      })
    );

    renderImageStage();

    var imageTabContent = [
      taskBar,
      taskSummary,
      el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } }, [
        el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' } }, [imgHeaderTitle, layerSwitchWrap]),
        imgViewWrap
      ]),
      stagePair,
      imgNote,
      imgCaseStrip
    ];

    var tabs = createTabs({
      idPrefix: 'alpha',
      ariaLabel: 'Alpha 透明生成系列双实验台',
      fullPageUrl: '/demos/alpha-series/',
      tabs: [
        { id: 'video', label: '透明视频 · AlphaReward', icon: 'fa-solid fa-video', count: alpha.videos.length, content: videoTabContent },
        { id: 'image', label: '透明图像 · OmniAlpha', icon: 'fa-regular fa-image', count: alpha.images.length, content: imageTabContent }
      ]
    });

    container.appendChild(tabs.bar);
    tabs.panels.forEach(function (p) { container.appendChild(p); });
    observeOffscreenPause(container, function () { syncPlayState(false); });
  }

  /* ========================================================================
     Exhibit 04: CrossID (PuLID-FLUX vs CrossID Slider + Multi-ID Combos)
     ======================================================================== */
  function buildCrossIdWorkbench(container) {
    var cid = DATA.crossid;
    var split = 50;
    var activeCase = cid.cases[0];

    var refImg = el('img', { src: activeCase.reference, alt: activeCase.labelZh + ' 参考人像', width: 543, height: 543, loading: 'lazy' });
    var promptP = el('p', { style: { fontSize: '12px', color: 'var(--cvml-ink-2)', lineHeight: '1.55' }, lang: 'en', text: activeCase.prompt });

    var baseImg = el('img', { src: activeCase.baseline, alt: 'PuLID-FLUX 输出 - ' + activeCase.labelZh, width: 378, height: 378, loading: 'lazy' });
    var oursImg = el('img', { src: activeCase.ours, alt: 'CrossID 输出 - ' + activeCase.labelZh, width: 378, height: 378, loading: 'lazy' });
    var overlayWrap = el('div', {
      className: 'cvml-compare-layer cvml-compare-overlay',
      style: { clipPath: 'inset(0 0 0 ' + split + '%)' }
    }, [oursImg]);
    var divider = el('div', {
      className: 'cvml-compare-divider',
      style: { left: split + '%' }
    }, [el('div', { className: 'cvml-compare-handle', text: '↔' })]);

    var rangeInput = el('input', {
      type: 'range',
      min: 0,
      max: 100,
      value: split,
      className: 'cvml-compare-range',
      'aria-label': '左右拖动对比 PuLID-FLUX 与 CrossID 生成结果',
      'aria-valuetext': 'PuLID-FLUX 占比 ' + split + '%，CrossID 占比 ' + (100 - split) + '%'
    });

    var stageEl = el('div', { className: 'cvml-compare-stage is-square' }, [
      el('div', { className: 'cvml-compare-layer' }, [baseImg]),
      overlayWrap,
      el('span', { className: 'cvml-compare-badge is-left', text: 'PuLID-FLUX' }),
      el('span', { className: 'cvml-compare-badge is-right', text: 'CrossID (Ours)' }),
      divider,
      rangeInput
    ]);

    var splitText = el('span', { text: '左右拖动或方向键微调对比（' + split + '%）' });
    function setSplit(val) {
      split = Math.max(0, Math.min(100, val));
      overlayWrap.style.clipPath = 'inset(0 0 0 ' + split + '%)';
      divider.style.left = split + '%';
      rangeInput.setAttribute('aria-valuetext', 'PuLID-FLUX 占比 ' + split + '%，CrossID 占比 ' + (100 - split) + '%');
      splitText.textContent = '左右拖动或方向键微调对比（' + split + '%）';
    }
    attachSmoothPointerRange(stageEl, rangeInput, setSplit);

    var scenBtns = [];
    var scenBar = el(
      'div',
      { className: 'cvml-btn-group', role: 'group', 'aria-label': '选择人像对比场景' },
      cid.cases.map(function (c, idx) {
        var b = el('button', {
          type: 'button',
          className: 'cvml-pill-btn',
          'aria-pressed': idx === 0 ? 'true' : 'false',
          text: c.labelZh,
          onClick: function () {
            activeCase = c;
            refImg.src = c.reference;
            refImg.alt = c.labelZh + ' 参考人像';
            promptP.textContent = c.prompt;
            baseImg.src = c.baseline;
            baseImg.alt = 'PuLID-FLUX 输出 - ' + c.labelZh;
            oursImg.src = c.ours;
            oursImg.alt = 'CrossID 输出 - ' + c.labelZh;
            scenBtns.forEach(function (btn, i) {
              btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
            });
          }
        });
        scenBtns.push(b);
        return b;
      })
    );

    var tab1Content = [
      scenBar,
      el('div', { className: 'cvml-split-grid is-ref-left' }, [
        el('div', { className: 'cvml-side-card' }, [
          el('div', { className: 'cvml-side-kicker', text: '参考身份 Reference ID' }),
          el('div', { className: 'cvml-ref-portrait' }, [refImg]),
          el('div', { className: 'cvml-side-kicker', text: '文本提示词 Prompt' }),
          promptP
        ]),
        el('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } }, [
          stageEl,
          el('div', { className: 'cvml-caption-bar', style: { fontSize: '12px', color: 'var(--cvml-ink-muted)' } }, [
            el('span', { text: '相同参考人脸 · 相同提示词' }),
            splitText
          ])
        ])
      ])
    ];

    // Tab 2: Multi-Identity Combos
    var activePair = cid.multiPairs[0];
    var pairPromptZh = el('span', { style: { fontSize: '12.5px', color: 'var(--cvml-ink-muted)' }, text: activePair.promptZh });
    var pairRef1 = el('img', { src: activePair.refOne, alt: activePair.firstLabel, width: 220, height: 220, loading: 'lazy' });
    var pairLabel1 = el('figcaption', { text: activePair.firstLabel });
    var pairRef2 = el('img', { src: activePair.refTwo, alt: activePair.secondLabel, width: 220, height: 220, loading: 'lazy' });
    var pairLabel2 = el('figcaption', { text: activePair.secondLabel });
    var pairPromptEn = el('p', { style: { fontSize: '12px', color: 'var(--cvml-ink-muted)', textAlign: 'center' }, lang: 'en', text: '“' + activePair.promptEn + '”' });
    var pairResultImg = el('img', { src: activePair.result, alt: 'CrossID 多人生成结果 ' + activePair.label, width: 473, height: 473, loading: 'lazy' });
    var pairStamp = el('span', { className: 'cvml-compare-badge is-right', style: { top: 'auto', bottom: '10px' }, text: 'CrossID · 多人同框 (' + activePair.label + ')' });

    var pairBtns = [];
    var pairBar = el(
      'div',
      { className: 'cvml-btn-group', role: 'group', 'aria-label': '选择多人身份组合' },
      cid.multiPairs.map(function (p, idx) {
        var b = el('button', {
          type: 'button',
          className: 'cvml-pill-btn cvml-mono',
          'aria-pressed': idx === 0 ? 'true' : 'false',
          text: p.label,
          onClick: function () {
            activePair = p;
            pairPromptZh.textContent = p.promptZh;
            pairRef1.src = p.refOne;
            pairRef1.alt = p.firstLabel;
            pairLabel1.textContent = p.firstLabel;
            pairRef2.src = p.refTwo;
            pairRef2.alt = p.secondLabel;
            pairLabel2.textContent = p.secondLabel;
            pairPromptEn.textContent = '“' + p.promptEn + '”';
            pairResultImg.src = p.result;
            pairResultImg.alt = 'CrossID 多人生成结果 ' + p.label;
            pairStamp.textContent = 'CrossID · 多人同框 (' + p.label + ')';
            pairBtns.forEach(function (btn, i) {
              btn.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
            });
          }
        });
        pairBtns.push(b);
        return b;
      })
    );

    var tab2Content = [
      el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' } }, [
        pairBar,
        pairPromptZh
      ]),
      el('div', { className: 'cvml-split-grid is-multi' }, [
        el('div', { className: 'cvml-side-card' }, [
          el('div', { className: 'cvml-side-kicker', text: '双身份输入条件' }),
          el('div', { className: 'cvml-pair-refs' }, [
            el('figure', {}, [pairRef1, pairLabel1]),
            el('span', { style: { fontSize: '18px', fontWeight: '800', color: 'var(--cvml-purple)' }, 'aria-hidden': 'true', text: '+' }),
            el('figure', {}, [pairRef2, pairLabel2])
          ]),
          pairPromptEn
        ]),
        el('div', { className: 'cvml-pair-result' }, [pairResultImg, pairStamp])
      ])
    ];

    var tabs = createTabs({
      idPrefix: 'crossid',
      ariaLabel: 'CrossID 交互演示切换',
      fullPageUrl: '/demos/crossid/',
      tabs: [
        { id: 'single', label: '单人对比滑块', icon: 'fa-solid fa-sliders', count: cid.cases.length, content: tab1Content },
        { id: 'multi', label: '多人身份组合 (A+B / B+C / C+D / A+D)', icon: 'fa-solid fa-users', count: cid.multiPairs.length, content: tab2Content }
      ]
    });

    var benchStrip = el(
      'div',
      { className: 'cvml-crossid-bench' },
      cid.benchmarks.map(function (m) {
        return el('div', { className: 'cvml-mini-stat' }, [
          el('div', { className: 'cvml-mini-stat-label cvml-mono', text: m.metric }),
          el('div', { className: 'cvml-mini-stat-nums cvml-mono' }, [
            el('span', { className: 'cvml-mini-stat-ours', text: m.ours }),
            el('span', { className: 'cvml-mini-stat-base', text: m.baseline })
          ]),
          el('div', { className: 'cvml-mini-stat-tag', text: m.label })
        ]);
      })
    );

    container.appendChild(tabs.bar);
    tabs.panels.forEach(function (p) { container.appendChild(p); });
    container.appendChild(benchStrip);
  }

  /* ========================================================================
     Exhibit 05: RAPID (5-Chapter Video Player + ACHR/PEAP/ARFG — ZERO authors)
     ======================================================================== */
  function buildRapidWorkbench(container) {
    var rapid = DATA.rapid;
    var activeIdx = 0;

    var statusText = el('span', {
      className: 'cvml-mono',
      style: { fontSize: '12px', color: 'var(--cvml-ink-muted)' },
      text: '当前章节 01 · 0:00'
    });
    var subText = el('span', {
      style: { fontSize: '12px', fontWeight: '600', color: 'var(--cvml-purple)' },
      text: rapid.chapters[0].subtitle
    });

    var videoEl = el('video', {
      src: rapid.videoUrl,
      poster: rapid.posterUrl,
      width: 1920,
      height: 1080,
      controls: true,
      playsinline: true,
      preload: 'metadata',
      loading: 'lazy',
      'aria-label': 'RAPID 免训练物体移除章节演示视频'
    });

    var chapterBtns = [];
    function updateActiveChapter(idx, timeSec) {
      activeIdx = idx;
      var ch = rapid.chapters[idx] || rapid.chapters[0];
      statusText.textContent = '当前章节 ' + ch.index + ' · ' + formatMMSS(timeSec);
      subText.textContent = ch.subtitle;
      chapterBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', i === idx ? 'true' : 'false');
      });
    }

    videoEl.addEventListener('timeupdate', function () {
      var t = videoEl.currentTime || 0;
      var matched = 0;
      for (var i = 0; i < rapid.chapters.length; i++) {
        if (i === 0 && t < rapid.chapters[1].startSec) {
          matched = 0;
          break;
        }
        var nextStart = i < rapid.chapters.length - 1 ? rapid.chapters[i + 1].startSec : Infinity;
        if (t >= rapid.chapters[i].startSec && t < nextStart) {
          matched = i;
          break;
        }
      }
      updateActiveChapter(matched, t);
    });

    function jumpToChapter(idx) {
      var ch = rapid.chapters[idx];
      if (!ch) return;
      updateActiveChapter(idx, ch.startSec);
      var seekAndPlay = function () {
        videoEl.currentTime = ch.startSec;
        videoEl.play().catch(function () {});
      };
      if (videoEl.readyState >= 1) {
        seekAndPlay();
      } else {
        videoEl.addEventListener('loadedmetadata', seekAndPlay, { once: true });
        videoEl.load();
      }
    }

    var chapterGrid = el(
      'div',
      { className: 'cvml-chapter-grid', role: 'group', 'aria-label': 'RAPID 视频章节跳转' },
      rapid.chapters.map(function (ch, idx) {
        var btn = el('button', {
          type: 'button',
          className: 'cvml-chapter-btn',
          'aria-pressed': idx === 0 ? 'true' : 'false',
          onClick: function () { jumpToChapter(idx); }
        }, [
          el('div', { className: 'cvml-chapter-thumb' }, [
            el('img', { src: ch.thumb, alt: '', width: 320, height: 180, loading: 'lazy' }),
            el('span', { className: 'cvml-chapter-time cvml-mono', text: ch.timestampLabel })
          ]),
          el('div', { style: { minWidth: 0, flex: '1' } }, [
            el('div', { className: 'cvml-chapter-head' }, [
              el('span', { className: 'cvml-chapter-idx cvml-mono', text: ch.index }),
              el('span', { className: 'cvml-mono', style: { fontSize: '10.5px', color: 'var(--cvml-ink-muted)' }, text: ch.timestampLabel })
            ]),
            el('div', { className: 'cvml-chapter-title', text: ch.title })
          ])
        ]);
        chapterBtns.push(btn);
        return btn;
      })
    );

    var methodGrid = el(
      'div',
      { className: 'cvml-method-grid' },
      rapid.methods.map(function (m) {
        return el('div', { className: 'cvml-method-card' }, [
          el('div', { className: 'cvml-method-top' }, [
            el('span', { className: 'cvml-method-acronym cvml-mono', text: m.acronym }),
            el('span', { className: 'cvml-method-zh', text: m.titleZh })
          ]),
          el('div', { className: 'cvml-method-en cvml-mono', text: m.fullName }),
          el('p', { className: 'cvml-method-desc', text: m.description })
        ]);
      })
    );

    var topBar = el('div', { className: 'cvml-tabbar', style: { paddingBottom: '8px' } }, [
      el('div', { style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' } }, [
        el('span', { className: 'cvml-badge-primary', text: '免训练物体移除章节演示' }),
        statusText
      ]),
      el('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } }, [
        el('a', { href: rapid.pdfUrl, target: '_blank', rel: 'noopener noreferrer', className: 'cvml-tabbar-link', style: { padding: 0 } }, [
          icon('fa-solid fa-file-pdf'), el('span', { text: '论文 PDF' })
        ]),
        el('a', { href: '/demos/rapid/', target: '_blank', rel: 'noopener noreferrer', className: 'cvml-tabbar-link', style: { padding: 0 } }, [
          el('span', { text: '完整学术页' }), icon('fa-solid fa-arrow-up-right-from-square')
        ])
      ])
    ]);

    var body = el('div', { className: 'cvml-tabpanel-body' }, [
      el('div', { className: 'cvml-video-frame' }, [videoEl]),
      el('div', { className: 'cvml-caption-bar' }, [
        el('span', { style: { fontSize: '12px', color: 'var(--cvml-ink-muted)' }, text: '点击下方 5 个章节立即跳转对应演示片段：' }),
        subText
      ]),
      chapterGrid,
      methodGrid
    ]);

    container.appendChild(topBar);
    container.appendChild(body);
    observeOffscreenPause(container);
  }

  /* ========================================================================
     Exhibit 06: SMF (3 Tabs × 12 Videos, Loop ON, 0.25×/0.5×/1×, ±1 Frame,
                 ZERO overlays inside video box, NVIDIA PhysicalAI note)
     ======================================================================== */
  function buildSmfWorkbench(container) {
    var smf = DATA.smf;
    var activeTabId = 'impact-zone';
    var selectedByTab = {
      'impact-zone': smf.scenes.find(function (s) { return s.tabId === 'impact-zone'; }).id,
      'multi-parabolic': smf.scenes.find(function (s) { return s.tabId === 'multi-parabolic'; }).id,
      'kv-cache': smf.scenes.find(function (s) { return s.tabId === 'kv-cache'; }).id
    };
    var speedOptions = [0.25, 0.5, 1];
    var playbackRate = 1;
    var isLoop = true;
    var frameIdx = 0;
    var pendingSeek = null;

    function getActiveTab() {
      return smf.tabs.find(function (t) { return t.id === activeTabId; }) || smf.tabs[0];
    }

    function getTabScenes() {
      return smf.scenes.filter(function (s) { return s.tabId === activeTabId; });
    }

    function getActiveScene() {
      var list = getTabScenes();
      var id = selectedByTab[activeTabId];
      return list.find(function (s) { return s.id === id; }) || list[0];
    }

    function getFrameFromTime(t, scene) {
      if (!Number.isFinite(t) || t <= 0) return 0;
      return Math.min(scene.nbFrames - 1, Math.max(0, Math.floor(t * scene.fps + 1e-4)));
    }

    function getTimeForFrame(idx, scene, mediaDur) {
      var clamped = Math.max(0, Math.min(scene.nbFrames - 1, idx));
      if (clamped === 0) return 0;
      var dur = mediaDur && Number.isFinite(mediaDur) && mediaDur > 0 ? mediaDur : scene.duration;
      return Math.min(Math.max(0, dur - 0.02), (clamped + 0.15) / scene.fps);
    }

    // Shared UI nodes inside active panel
    var sceneTitle = el('h4', { className: 'cvml-smf-title' });
    var sceneChip = el('span', { className: 'cvml-smf-chip cvml-mono' });
    var slowBadge = el('span', { className: 'cvml-smf-chip cvml-mono', hidden: true });
    var specsLabel = el('span', { className: 'cvml-mono', style: { fontSize: '12px', color: 'var(--cvml-ink-muted)' } });

    var legendTagsWrap = el('div', { className: 'cvml-smf-legend-tags' });
    var legendPhaseNote = el('span', { style: { fontSize: '11.5px', color: 'var(--cvml-ink-muted)' } });

    var videoEl = el('video', {
      muted: true,
      loop: true,
      playsinline: true,
      preload: 'metadata',
      loading: 'lazy'
    });
    var videoInner = el('div', { className: 'cvml-smf-video-inner' }, [videoEl]);
    var videoBox = el('div', { className: 'cvml-smf-video-box' }, [videoInner]);

    var playIcon = icon('fa-solid fa-play');
    var playLabel = el('span', { text: '播放' });
    var playBtn = el('button', {
      type: 'button',
      className: 'cvml-play-btn',
      'aria-pressed': 'false',
      onClick: togglePlay
    }, [playIcon, playLabel]);

    var stepBackBtn = el('button', {
      type: 'button',
      className: 'cvml-seg-btn',
      'aria-label': '后退 1 帧',
      onClick: function () { stepFrame(-1); }
    }, [icon('fa-solid fa-backward-step'), el('span', { text: ' -1 帧' })]);

    var stepFwdBtn = el('button', {
      type: 'button',
      className: 'cvml-seg-btn',
      'aria-label': '前进 1 帧',
      onClick: function () { stepFrame(1); }
    }, [el('span', { text: '+1 帧 ' }), icon('fa-solid fa-forward-step')]);

    var scrubber = el('input', {
      type: 'range',
      min: 0,
      max: 20,
      step: 1,
      value: 0,
      className: 'cvml-scrubber',
      'aria-label': 'SMF 帧进度拖动条'
    });

    var phasePill = el('span', { className: 'cvml-smf-phase cvml-mono' });
    var clockLabel = el('span', { className: 'cvml-mono', style: { fontSize: '11.5px', color: 'var(--cvml-ink-muted)' } });

    var speedBtns = [];
    var speedGroup = el(
      'div',
      { className: 'cvml-seg-group', role: 'group', 'aria-label': 'SMF 播放倍速' },
      speedOptions.map(function (rate) {
        var btn = el('button', {
          type: 'button',
          className: 'cvml-seg-btn',
          'aria-pressed': rate === playbackRate ? 'true' : 'false',
          text: rate === 0.5 ? '0.5× 慢放' : rate + '×',
          onClick: function () {
            playbackRate = rate;
            videoEl.playbackRate = rate;
            speedBtns.forEach(function (b, i) {
              b.setAttribute('aria-pressed', speedOptions[i] === rate ? 'true' : 'false');
            });
            if (rate !== 1) {
              slowBadge.textContent = rate + '× 慢放';
              slowBadge.removeAttribute('hidden');
            } else {
              slowBadge.setAttribute('hidden', '');
            }
          }
        });
        speedBtns.push(btn);
        return btn;
      })
    );

    var loopText = el('span', { text: '循环播放：开' });
    var loopBtn = el('button', {
      type: 'button',
      className: 'cvml-pill-btn',
      'aria-pressed': 'true',
      onClick: function () {
        isLoop = !isLoop;
        videoEl.loop = isLoop;
        loopBtn.setAttribute('aria-pressed', isLoop ? 'true' : 'false');
        loopText.textContent = '循环播放：' + (isLoop ? '开' : '关');
      }
    }, [icon('fa-solid fa-repeat'), loopText]);

    var resetBtn = el('button', {
      type: 'button',
      className: 'cvml-pill-btn',
      'aria-label': '重置至第 0 帧',
      onClick: function () { seekToFrame(0, false); }
    }, [icon('fa-solid fa-rotate-left'), el('span', { text: '重头' })]);

    var lookpointBox = el('div', { className: 'cvml-smf-lookpoint' });
    var scenesGrid = el('div', { className: 'cvml-smf-scenes-grid', role: 'group', 'aria-label': 'SMF 场景切换' });

    function setPlayingUI(playing) {
      playBtn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      playIcon.className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
      playLabel.textContent = playing ? '暂停' : '播放';
    }

    function updateFrameIndicators(idx, timeSec) {
      var scene = getActiveScene();
      var maxIdx = scene.nbFrames - 1;
      frameIdx = Math.max(0, Math.min(maxIdx, idx));
      scrubber.max = String(maxIdx);
      scrubber.value = String(frameIdx);
      var pct = maxIdx > 0 ? (frameIdx / maxIdx) * 100 : 0;
      scrubber.style.setProperty('--slider-progress', pct.toFixed(1) + '%');

      var isObs = frameIdx <= scene.obsLastFrame;
      var phaseStr = isObs
        ? '历史观测 (t=0..' + scene.obsLastFrame + ')'
        : '自回归生成 (+' + (frameIdx - scene.obsLastFrame) + ')';
      phasePill.textContent = '帧 ' + frameIdx + ' / ' + maxIdx + ' · ' + phaseStr;
      phasePill.className = 'cvml-smf-phase cvml-mono' + (isObs ? '' : ' is-gen');
      scrubber.setAttribute('aria-valuetext', phasePill.textContent);

      stepBackBtn.disabled = frameIdx <= 0;
      stepFwdBtn.disabled = frameIdx >= maxIdx;
      clockLabel.textContent = formatPreciseSec(timeSec) + ' / ' + formatPreciseSec(scene.duration);
    }

    function seekToFrame(targetIdx, shouldPause) {
      var scene = getActiveScene();
      var clamped = Math.max(0, Math.min(scene.nbFrames - 1, targetIdx));
      var targetTime = getTimeForFrame(clamped, scene, videoEl.duration);
      updateFrameIndicators(clamped, targetTime);

      if (shouldPause && !videoEl.paused) {
        videoEl.pause();
        setPlayingUI(false);
      }
      if (videoEl.readyState >= 1) {
        pendingSeek = null;
        videoEl.currentTime = targetTime;
      } else {
        pendingSeek = targetTime;
        videoEl.load();
      }
    }

    function stepFrame(delta) {
      seekToFrame(frameIdx + delta, true);
    }

    function togglePlay() {
      if (videoEl.paused) {
        videoEl.playbackRate = playbackRate;
        if (!isLoop && videoEl.ended) videoEl.currentTime = 0;
        videoEl.play().then(
          function () { setPlayingUI(true); },
          function () { setPlayingUI(false); }
        );
      } else {
        videoEl.pause();
        setPlayingUI(false);
      }
    }

    videoEl.addEventListener('click', togglePlay);
    videoEl.addEventListener('play', function () {
      videoEl.playbackRate = playbackRate;
      setPlayingUI(true);
    });
    videoEl.addEventListener('pause', function () { setPlayingUI(false); });
    videoEl.addEventListener('ended', function () {
      if (!isLoop) setPlayingUI(false);
    });
    videoEl.addEventListener('loadedmetadata', function () {
      var scene = getActiveScene();
      videoEl.playbackRate = playbackRate;
      if (pendingSeek !== null) {
        var dur = videoEl.duration || scene.duration;
        videoEl.currentTime = Math.min(Math.max(0, dur - 0.02), pendingSeek);
        pendingSeek = null;
      }
    });
    videoEl.addEventListener('timeupdate', function () {
      if (videoEl.seeking) return;
      var scene = getActiveScene();
      var t = videoEl.currentTime || 0;
      updateFrameIndicators(getFrameFromTime(t, scene), t);
    });
    videoEl.addEventListener('seeked', function () {
      var scene = getActiveScene();
      var t = videoEl.currentTime || 0;
      updateFrameIndicators(getFrameFromTime(t, scene), t);
    });
    scrubber.addEventListener('input', function () {
      seekToFrame(Number(scrubber.value), true);
    });

    function renderActiveScene() {
      var tab = getActiveTab();
      var scenes = getTabScenes();
      var scene = getActiveScene();

      pendingSeek = null;
      videoEl.pause();
      setPlayingUI(false);

      sceneTitle.textContent = scene.title;
      sceneChip.textContent = scene.metricChip;
      specsLabel.textContent = scene.fps + ' fps · ' + scene.nbFrames + ' 帧 · ' + formatPreciseSec(scene.duration);

      legendTagsWrap.textContent = '';
      legendTagsWrap.appendChild(
        el('span', { style: { fontWeight: '700', color: 'var(--cvml-ink-muted)', marginRight: '2px' }, text: '画面排布：' })
      );
      tab.layoutTags.forEach(function (tag, idx) {
        var isOursTag = idx === tab.layoutTags.length - 1 && tab.id !== 'kv-cache';
        legendTagsWrap.appendChild(
          el('span', { className: 'cvml-smf-legend-tag' + (isOursTag ? ' is-ours' : ''), text: tag })
        );
      });
      legendPhaseNote.textContent = tab.phaseNote;

      videoInner.className = 'cvml-smf-video-inner' + (scene.kind === 'intervention' ? ' is-intervention' : '');
      videoInner.style.aspectRatio = scene.width + ' / ' + scene.height;
      videoEl.width = scene.width;
      videoEl.height = scene.height;
      videoEl.src = scene.video;
      videoEl.loop = isLoop;
      videoEl.playbackRate = playbackRate;
      videoEl.setAttribute('aria-label', scene.title);
      videoEl.load();

      updateFrameIndicators(0, 0);

      // Lookpoint + metrics
      lookpointBox.textContent = '';
      var lpText = el('p', { className: 'cvml-smf-lookpoint-text' }, [
        el('strong', { text: '核心看点：' }),
        document.createTextNode(scene.lookpoint)
      ]);
      lookpointBox.appendChild(lpText);

      if (scene.compareMetrics) {
        var gridCls = 'cvml-smf-metrics-grid' + (scene.compareMetrics.length === 3 ? ' is-3' : '');
        lookpointBox.appendChild(
          el('div', { className: gridCls }, scene.compareMetrics.map(function (m) {
            return el('div', { className: 'cvml-smf-metric-cell' }, [
              el('div', { style: { fontSize: '11px', color: 'var(--cvml-ink-muted)', fontWeight: '600' }, text: m.label }),
              el('div', { className: 'cvml-mono', style: { marginTop: '2px', fontSize: '12px', display: 'flex', gap: '5px', alignItems: 'baseline' } }, [
                el('span', { style: { color: '#8f849a', textDecoration: 'line-through' }, text: m.fm }),
                el('span', { 'aria-hidden': 'true', style: { color: '#9c92a8' }, text: '→' }),
                el('span', { style: { color: 'var(--cvml-purple)', fontWeight: '800' }, text: m.smf })
              ])
            ]);
          }))
        );
      }

      if (scene.interventionMetrics) {
        lookpointBox.appendChild(
          el('div', { style: { fontSize: '11.5px', fontWeight: '600', color: 'var(--cvml-ink-2)' }, text: '第 4 未来帧（t=12）被撞球实测位移对比（数值越小表示碰撞运动越被抑制）：' })
        );
        lookpointBox.appendChild(
          el('div', { className: 'cvml-smf-metrics-grid is-5' }, scene.interventionMetrics.map(function (item) {
            return el('div', { className: 'cvml-smf-metric-cell' + (item.highlight ? ' is-highlight' : '') }, [
              el('div', { style: { fontSize: '11px', fontWeight: '700', color: item.highlight ? 'var(--cvml-purple)' : 'var(--cvml-ink-muted)' }, text: item.label }),
              el('div', { className: 'cvml-mono', style: { marginTop: '2px', fontSize: '12.5px', fontWeight: '800', color: item.highlight ? 'var(--cvml-purple-dark)' : 'var(--cvml-ink)' }, text: item.value })
            ]);
          }))
        );
      }

      // Scene Selector Cards
      scenesGrid.className = 'cvml-smf-scenes-grid is-' + scenes.length;
      scenesGrid.textContent = '';
      scenes.forEach(function (sc) {
        var selected = sc.id === scene.id;
        scenesGrid.appendChild(
          el('button', {
            type: 'button',
            className: 'cvml-smf-scene-btn',
            'aria-pressed': selected ? 'true' : 'false',
            onClick: function () {
              selectedByTab[activeTabId] = sc.id;
              renderActiveScene();
            }
          }, [
            el('div', { style: { display: 'flex', flexDirection: 'column', gap: '4px', minWidth: 0 } }, [
              el('div', { className: 'cvml-smf-scene-top' }, [
                el('span', { className: 'cvml-smf-scene-name', text: sc.shortTitle }),
                el('span', { className: 'cvml-smf-scene-frames cvml-mono', text: sc.nbFrames + ' 帧' })
              ]),
              el('p', { className: 'cvml-smf-scene-desc', text: sc.lookpoint })
            ]),
            el('div', { className: 'cvml-smf-scene-chip cvml-mono', text: sc.metricChip })
          ])
        );
      });
    }

    // Build custom accessible 3-tab bar sharing single panel stage cleanly
    var tabButtons = [];
    var tablist = el('div', {
      className: 'cvml-tablist',
      role: 'tablist',
      'aria-label': 'SMF 交互对比实验分组'
    });

    function selectSmfTab(tabId, shouldFocus) {
      activeTabId = tabId;
      tabButtons.forEach(function (btn, idx) {
        var sel = smf.tabs[idx].id === tabId;
        btn.setAttribute('aria-selected', sel ? 'true' : 'false');
        btn.setAttribute('tabindex', sel ? '0' : '-1');
        if (sel && shouldFocus) btn.focus();
      });
      panelEl.setAttribute('aria-labelledby', 'smf-tab-' + tabId);
      renderActiveScene();
    }

    smf.tabs.forEach(function (tab, idx) {
      var count = smf.scenes.filter(function (s) { return s.tabId === tab.id; }).length;
      var tabIcon = tab.id === 'impact-zone'
        ? 'fa-solid fa-layer-group'
        : tab.id === 'multi-parabolic'
        ? 'fa-solid fa-compass'
        : 'fa-solid fa-microchip';
      var btn = el('button', {
        id: 'smf-tab-' + tab.id,
        type: 'button',
        role: 'tab',
        className: 'cvml-tab',
        'aria-selected': idx === 0 ? 'true' : 'false',
        tabindex: idx === 0 ? '0' : '-1',
        onClick: function () { selectSmfTab(tab.id, false); },
        onKeydown: function (ev) {
          var next = null;
          if (ev.key === 'ArrowRight') next = (idx + 1) % smf.tabs.length;
          else if (ev.key === 'ArrowLeft') next = (idx - 1 + smf.tabs.length) % smf.tabs.length;
          else if (ev.key === 'Home') next = 0;
          else if (ev.key === 'End') next = smf.tabs.length - 1;
          if (next !== null) {
            ev.preventDefault();
            selectSmfTab(smf.tabs[next].id, true);
          }
        }
      }, [
        icon(tabIcon),
        el('span', { text: tab.label }),
        el('span', { className: 'cvml-tab-count cvml-mono', text: String(count) })
      ]);
      tabButtons.push(btn);
      tablist.appendChild(btn);
    });

    var topBar = el('div', { className: 'cvml-tabbar' }, [
      tablist,
      el('a', { href: '/demos/smf/', target: '_blank', rel: 'noopener noreferrer', className: 'cvml-tabbar-link' }, [
        el('span', { text: '完整学术页' }),
        icon('fa-solid fa-arrow-up-right-from-square')
      ])
    ]);

    var panelBody = el('div', { className: 'cvml-tabpanel-body' }, [
      el('div', { className: 'cvml-smf-header' }, [
        el('div', { className: 'cvml-smf-title-group' }, [sceneTitle, sceneChip]),
        el('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } }, [slowBadge, specsLabel])
      ]),
      el('div', { className: 'cvml-smf-legend' }, [legendTagsWrap, legendPhaseNote]),
      videoBox,
      el('div', { className: 'cvml-smf-controls' }, [
        el('div', { className: 'cvml-smf-ctrl-row' }, [
          playBtn,
          el('div', { className: 'cvml-seg-group' }, [stepBackBtn, stepFwdBtn]),
          el('div', { className: 'cvml-smf-scrubber-wrap' }, [scrubber]),
          phasePill
        ]),
        el('div', { className: 'cvml-smf-ctrl-row', style: { justifyContent: 'space-between' } }, [
          el('div', { className: 'cvml-btn-group' }, [
            el('span', { style: { fontSize: '12px', fontWeight: '600', color: 'var(--cvml-ink-muted)' }, text: '倍速' }),
            speedGroup,
            loopBtn,
            resetBtn
          ]),
          clockLabel
        ])
      ]),
      lookpointBox,
      scenesGrid,
      el('div', { className: 'cvml-attribution-row' }, [
        el('span', { text: smf.attribution }),
        el('a', { href: '/demos/smf/', target: '_blank', rel: 'noopener noreferrer', style: { color: 'var(--cvml-purple)', fontWeight: '700', whiteSpace: 'nowrap' } }, [
          el('span', { text: '查看完整方法图解与定量基准 ' }),
          icon('fa-solid fa-arrow-up-right-from-square')
        ])
      ])
    ]);

    var panelEl = el('div', { role: 'tabpanel', 'aria-labelledby': 'smf-tab-impact-zone' }, [panelBody]);

    container.appendChild(topBar);
    container.appendChild(panelEl);
    renderActiveScene();
    observeOffscreenPause(container, function () { setPlayingUI(false); });
  }

  /* ========================================================================
     Exhibit Card Shell Renderer
     ======================================================================== */
  var WORKBENCH_BUILDERS = {
    'sgf-plus': buildSgfWorkbench,
    stylepilot: buildStylePilotWorkbench,
    'alpha-series': buildAlphaWorkbench,
    crossid: buildCrossIdWorkbench,
    rapid: buildRapidWorkbench,
    smf: buildSmfWorkbench
  };

  function populateExhibit(sectionEl, item, total) {
    var sectionId = 'exhibit-' + item.id;
    var headingId = sectionId + '-heading';

    var actionsCol = el('div', { className: 'cvml-exhibit-actions' }, [
      el('a', {
        href: item.demoUrl,
        target: '_blank',
        rel: 'noopener noreferrer',
        className: 'cvml-btn-primary'
      }, [
        el('span', { text: '打开完整学术页' }),
        icon('fa-solid fa-arrow-up-right-from-square')
      ]),
      item.links && item.links.length
        ? el(
            'div',
            { className: 'cvml-action-links' },
            item.links.map(function (lnk) {
              return el('a', {
                href: lnk.href,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'cvml-btn-secondary'
              }, [
                icon(lnk.icon || 'fa-solid fa-link'),
                el('span', { text: lnk.label })
              ]);
            })
          )
        : null
    ]);

    var header = el('div', { className: 'cvml-exhibit-header' }, [
      el('div', { className: 'cvml-exhibit-title-col' }, [
        el('div', { className: 'cvml-exhibit-numeral', 'aria-hidden': 'true' }, [
          el('span', { className: 'cvml-exhibit-numeral-text cvml-mono', text: item.orderLabel }),
          el('span', { className: 'cvml-exhibit-numeral-bar' })
        ]),
        el('div', { className: 'cvml-exhibit-head-copy' }, [
          el('div', { className: 'cvml-badge-row' }, [
            el('span', { className: 'cvml-badge-num-sm cvml-mono', text: item.orderLabel }),
            el('span', { className: 'cvml-badge-primary', text: item.badge }),
            el('span', { className: 'cvml-badge-venue cvml-mono', text: item.venue })
          ]),
          el('h2', { id: headingId, className: 'cvml-exhibit-title', text: item.title }),
          el('p', { className: 'cvml-exhibit-subtitle', text: item.subtitle }),
          el('p', { className: 'cvml-exhibit-tagline', text: item.tagline }),
          el('p', { className: 'cvml-exhibit-summary', text: item.summary })
        ])
      ]),
      actionsCol
    ]);

    var metricsCol = el(
      'div',
      { className: 'cvml-metrics-col' },
      item.metrics.map(function (m) {
        return el('div', { className: 'cvml-metric-card' }, [
          el('div', { className: 'cvml-metric-val cvml-mono', text: m.value }),
          el('div', { className: 'cvml-metric-copy' }, [
            el('div', { className: 'cvml-metric-label', text: m.label }),
            el('div', { className: 'cvml-metric-detail', text: m.detail })
          ])
        ]);
      })
    );

    var highlightsBox = el('div', { className: 'cvml-highlights-box' }, [
      el('div', { className: 'cvml-highlights-top' }, [
        el('h3', { className: 'cvml-highlights-title' }, [
          icon('fa-solid fa-circle-check'),
          el('span', { text: '核心技术亮点' })
        ]),
        el(
          'div',
          { className: 'cvml-tags' },
          item.tags.map(function (t) { return el('span', { className: 'cvml-tag', text: t }); })
        )
      ]),
      el(
        'ul',
        { className: 'cvml-highlights-list' },
        item.highlights.map(function (pt, idx) {
          return el('li', {}, [
            el('span', { className: 'cvml-hi-num cvml-mono', text: '0' + (idx + 1) }),
            el('span', { text: pt })
          ]);
        })
      )
    ]);

    var stageChrome = el('div', { className: 'cvml-stage-chrome' }, [
      el('div', { className: 'cvml-stage-chrome-left' }, [
        el('span', { className: 'cvml-stage-pill' }, [
          icon('fa-solid fa-flask'),
          el('span', { text: '原生交互实验台' })
        ]),
        el('span', { className: 'cvml-stage-hint', text: item.interactiveHint })
      ]),
      el('span', { className: 'cvml-stage-index cvml-mono', text: 'EXHIBIT ' + item.orderLabel + ' / ' + String(total).padStart(2, '0') })
    ]);

    var workbenchHost = el('div', { className: 'cvml-workbench-host' });
    var stage = el('div', { className: 'cvml-stage' }, [stageChrome, workbenchHost]);

    var builder = WORKBENCH_BUILDERS[item.id];
    if (builder) builder(workbenchHost);

    sectionEl.textContent = '';
    sectionEl.setAttribute('aria-labelledby', headingId);
    sectionEl.appendChild(header);
    sectionEl.appendChild(el('div', { className: 'cvml-meta-grid' }, [metricsCol, highlightsBox]));
    sectionEl.appendChild(stage);
  }

  /* ========================================================================
     Sticky Progress Rail, Smooth Scroll & Hash Deep-Link Hydration
     ======================================================================== */
  function initShowcase() {
    var root = document.getElementById('cvml-showcase-root');
    if (!root) return;

    var achievements = DATA.achievements;
    var total = achievements.length;

    // 1. Hydrate all 6 static exhibit .post-block shells
    achievements.forEach(function (item) {
      var sectionEl = document.getElementById('exhibit-' + item.id);
      if (sectionEl) {
        populateExhibit(sectionEl, item, total);
      }
    });

    // 2. Wire Sticky Rail Navigation
    var railSticky = document.getElementById('cvml-rail-sticky');
    var railScroller = document.getElementById('cvml-rail-scroller');
    var railCounter = document.getElementById('cvml-rail-counter');
    var railTopBtn = document.getElementById('cvml-rail-top-btn');
    var railProgressFill = document.getElementById('cvml-rail-progress-fill');
    var railPills = Array.prototype.slice.call(document.querySelectorAll('.cvml-rail-pill[data-target]'));

    function scrollToSection(sectionId, updateHash) {
      var target = document.getElementById(sectionId);
      if (!target) return;
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start'
      });
      if (updateHash && window.history && window.history.replaceState) {
        try {
          window.history.replaceState(null, '', '#' + sectionId);
        } catch (e) {}
      }
    }

    function setActiveExhibit(exhibitId) {
      var activeOrder = '01';
      railPills.forEach(function (pill) {
        var isMatch = pill.getAttribute('data-target') === exhibitId;
        if (isMatch) {
          pill.setAttribute('aria-current', 'location');
          activeOrder = pill.getAttribute('data-order') || '01';
          if (railScroller && railScroller.scrollWidth > railScroller.clientWidth + 2) {
            var left = pill.offsetLeft - railScroller.clientWidth / 2 + pill.clientWidth / 2;
            railScroller.scrollTo({
              left: Math.max(0, left),
              behavior: prefersReducedMotion() ? 'auto' : 'smooth'
            });
          }
        } else {
          pill.removeAttribute('aria-current');
        }
      });
      if (railCounter) {
        railCounter.textContent = activeOrder + ' / ' + String(total).padStart(2, '0');
      }
    }

    railPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        var targetId = pill.getAttribute('data-target');
        setActiveExhibit(targetId);
        scrollToSection(targetId, true);
      });
    });

    if (railTopBtn) {
      railTopBtn.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
    }

    // 3. IntersectionObserver for active exhibit tracking
    if (typeof IntersectionObserver !== 'undefined') {
      var sectionNodes = achievements
        .map(function (a) { return document.getElementById('exhibit-' + a.id); })
        .filter(Boolean);

      var activeObserver = new IntersectionObserver(
        function (entries) {
          var visible = entries.filter(function (e) { return e.isIntersecting; });
          if (!visible.length) return;
          visible.sort(function (a, b) {
            return Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top);
          });
          setActiveExhibit(visible[0].target.id);
        },
        { rootMargin: '-18% 0px -60% 0px', threshold: [0, 0.15] }
      );
      sectionNodes.forEach(function (n) { activeObserver.observe(n); });
    }

    // 4. Fallback stuck-state observer for Firefox/Safari (when scroll-state container queries unavailable)
    if (railSticky && typeof IntersectionObserver !== 'undefined') {
      var supportsScrollState =
        typeof CSS !== 'undefined' &&
        typeof CSS.supports === 'function' &&
        CSS.supports('container-type', 'scroll-state');

      if (!supportsScrollState) {
        var sentinel = el('div', { 'aria-hidden': 'true', style: { height: '1px', marginBottom: '-1px' } });
        railSticky.parentNode.insertBefore(sentinel, railSticky);
        var stuckObserver = new IntersectionObserver(
          function (entries) {
            var e = entries[0];
            if (!e) return;
            railSticky.classList.toggle('is-stuck', !e.isIntersecting && e.boundingClientRect.top < 0);
          },
          { threshold: [0, 1] }
        );
        stuckObserver.observe(sentinel);
      }
    }

    // 5. Scroll progress bar along bottom edge of sticky rail
    if (railProgressFill) {
      var rafId = 0;
      var updateScrollProgress = function () {
        rafId = 0;
        var scrollable = document.documentElement.scrollHeight - window.innerHeight;
        var ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        railProgressFill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      };
      var onScroll = function () {
        if (!rafId) rafId = window.requestAnimationFrame(updateScrollProgress);
      };
      updateScrollProgress();
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
    }

    // 6. Deep-link landing support (/Showcase/#exhibit-<id>)
    if (window.location.hash && window.location.hash.indexOf('#exhibit-') === 0) {
      var initialId = window.location.hash.slice(1);
      var targetEl = document.getElementById(initialId);
      if (targetEl) {
        setActiveExhibit(initialId);
        window.requestAnimationFrame(function () {
          window.setTimeout(function () {
            scrollToSection(initialId, false);
          }, 80);
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initShowcase);
  } else {
    initShowcase();
  }
})();
