(function () {
  var pages = [
    { id: 'algorithms', label: '算法与搜索', title: '算法与图搜索', href: 'algorithms.html' },
    { id: 'ml-models', label: '机器学习', title: '机器学习核心模型', href: 'ml-models.html' },
    { id: 'eval-metrics', label: '评估指标', title: '模型评估指标', href: 'eval-metrics.html' },
    { id: 'neural-net', label: '神经网络', title: '神经网络基础', href: 'neural-net.html' },
    { id: 'cnn', label: 'CNN', title: '卷积神经网络 CNN', href: 'cnn.html' },
    { id: 'bayes-qkv', label: '概率与 QKV', title: '贝叶斯・QKV・最小二乘・MLE', href: 'bayes-qkv.html' }
  ];

  function getSavedTheme() {
    try { return localStorage.getItem('caicp-theme'); } catch (e) { return null; }
  }
  function isDark() {
    var saved = getSavedTheme();
    if (saved) return saved === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function applyTheme(mode) {
    document.documentElement.setAttribute('data-theme', mode);
    try { localStorage.setItem('caicp-theme', mode); } catch (e) {}
    var btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = mode === 'dark' ? '浅色模式' : '深色模式';
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function mountQuiz(container, items) {
    if (!container || !Array.isArray(items) || !items.length) return;
    var state = items.map(function () { return null; });
    var letters = ['A', 'B', 'C', 'D'];

    function render() {
      var answered = 0, correct = 0;
      state.forEach(function (pick, idx) {
        if (pick !== null) {
          answered++;
          if (pick === items[idx].answer) correct++;
        }
      });

      var html =
        '<div class="flex flex-wrap items-center justify-between gap-2">' +
          '<div>' +
            '<h2 class="text-base font-semibold tracking-tight">本章自测（' + items.length + ' 题）</h2>' +
            '<p class="text-xs text-[var(--muted-foreground)] mt-0.5">做完即看解析，快速检验这一章的核心考点有没有真正掌握。</p>' +
          '</div>' +
          '<div class="flex items-center gap-2">' +
            '<span class="tag font-mono tabular-nums">已答 ' + answered + '/' + items.length + ' · 答对 ' + correct + '</span>' +
            (answered > 0 ? '<button type="button" class="btn quiz-reset-btn">重做自测</button>' : '') +
          '</div>' +
        '</div>';

      items.forEach(function (q, qi) {
        var picked = state[qi];
        html += '<div class="quiz-item" data-qi="' + qi + '">' +
          '<div class="quiz-q">' + (qi + 1) + '. ' + escapeHtml(q.q) + '</div>' +
          '<div class="quiz-opts">';
        q.options.forEach(function (opt, oi) {
          var cls = 'quiz-opt';
          if (picked !== null) {
            if (oi === q.answer) cls += ' correct';
            else if (oi === picked) cls += ' wrong';
            else cls += ' dimmed';
          }
          html += '<button type="button" class="' + cls + '" data-qi="' + qi + '" data-oi="' + oi + '"' +
            (picked !== null ? ' disabled' : '') + '>' +
            '<strong class="font-mono">' + letters[oi] + '.</strong> ' + escapeHtml(opt) +
          '</button>';
        });
        html += '</div>';
        if (picked !== null) {
          var ok = picked === q.answer;
          html += '<div class="quiz-exp show ' + (ok ? 'is-correct' : 'is-wrong') + '">' +
            '<strong>' + (ok ? '回答正确！' : '正确答案：' + letters[q.answer] + '。') + '</strong>' +
            escapeHtml(q.explain) +
          '</div>';
        }
        html += '</div>';
      });

      container.className = 'quiz-card';
      container.innerHTML = html;

      container.querySelectorAll('.quiz-opt').forEach(function (b) {
        b.addEventListener('click', function () {
          var qi = Number(b.getAttribute('data-qi'));
          var oi = Number(b.getAttribute('data-oi'));
          if (state[qi] !== null) return;
          state[qi] = oi;
          render();
        });
      });
      var resetBtn = container.querySelector('.quiz-reset-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', function () {
          state = items.map(function () { return null; });
          render();
        });
      }
    }
    render();
  }

  function buildDocLayout(activeId) {
    var idx = -1;
    for (var i = 0; i < pages.length; i++) {
      if (pages[i].id === activeId) { idx = i; break; }
    }
    if (idx === -1) return;

    var tabBtns = document.querySelectorAll('.tab-btn');
    var firstTab = tabBtns.length ? tabBtns[0] : null;
    var tabNav = firstTab ? firstTab.closest('nav') : null;
    var panels = document.querySelectorAll('.tab-panel');
    var container = tabNav ? tabNav.parentElement : (panels.length ? panels[0].parentElement : null);
    if (!container) return;

    var layout = document.createElement('div');
    layout.className = 'doc-layout';

    var content = document.createElement('div');
    content.className = 'doc-content';

    if (tabNav) {
      var aside = document.createElement('aside');
      aside.className = 'doc-toc';
      var tocTitle = document.createElement('div');
      tocTitle.className = 'doc-toc-title';
      tocTitle.textContent = '本页目录';
      aside.appendChild(tocTitle);
      tabNav.parentNode.insertBefore(layout, tabNav);
      aside.appendChild(tabNav);
      layout.appendChild(aside);
    } else {
      container.appendChild(layout);
    }

    panels.forEach(function (p) { content.appendChild(p); });

    // Mount chapter self-check quiz if present
    var quizEl = document.getElementById('chapter-quiz');
    if (quizEl) {
      content.appendChild(quizEl);
    } else if (Array.isArray(window.CAICP_QUIZ) && window.CAICP_QUIZ.length) {
      quizEl = document.createElement('section');
      quizEl.id = 'chapter-quiz';
      content.appendChild(quizEl);
    }
    if (quizEl && Array.isArray(window.CAICP_QUIZ) && window.CAICP_QUIZ.length) {
      mountQuiz(quizEl, window.CAICP_QUIZ);
    }

    // Build Prev / Home / Next chapter pager
    var prev = idx > 0 ? pages[idx - 1] : null;
    var next = idx < pages.length - 1 ? pages[idx + 1] : null;
    var pager = document.createElement('div');
    pager.className = 'chapter-pager';
    pager.innerHTML =
      (prev
        ? '<a class="pager-link prev" href="' + prev.href + '"><span class="pager-meta">← 上一章</span><span class="pager-title">' + prev.title + '</span></a>'
        : '<div></div>') +
      '<a class="pager-home" href="index.html">全部目录</a>' +
      (next
        ? '<a class="pager-link next" href="' + next.href + '"><span class="pager-meta">下一章 →</span><span class="pager-title">' + next.title + '</span></a>'
        : '<div></div>');
    content.appendChild(pager);

    layout.appendChild(content);

    // Scroll back to top of content gently when switching tabs on mobile/desktop if scrolled deep
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (window.scrollY > 220) {
          var top = layout.getBoundingClientRect().top + window.scrollY - 68;
          window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
        }
      });
    });
  }

  var initial = getSavedTheme();
  if (initial) document.documentElement.setAttribute('data-theme', initial);

  document.addEventListener('DOMContentLoaded', function () {
    var mount = document.getElementById('site-nav');
    if (!mount) return;
    var active = mount.getAttribute('data-active') || '';
    var linksHtml = pages.map(function (p) {
      return '<a class="site-link' + (p.id === active ? ' active' : '') + '" href="' + p.href + '">' + p.label + '</a>';
    }).join('');
    mount.className = 'site-nav';
    mount.innerHTML =
      '<div class="site-nav-inner">' +
        '<a class="site-brand" href="index.html">← 全部图解</a>' +
        '<div class="site-links">' + linksHtml + '</div>' +
        '<button type="button" id="theme-toggle-btn" class="theme-toggle"></button>' +
      '</div>';
    var btn = document.getElementById('theme-toggle-btn');
    btn.textContent = isDark() ? '浅色模式' : '深色模式';
    btn.addEventListener('click', function () {
      applyTheme(isDark() ? 'light' : 'dark');
    });

    if (active && active !== 'home') {
      buildDocLayout(active);
    }
  });
})();
