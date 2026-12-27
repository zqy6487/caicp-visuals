(function () {
  var pages = [
    { id: 'algorithms', label: '算法与图', href: 'algorithms.html' },
    { id: 'ml-models', label: '机器学习', href: 'ml-models.html' },
    { id: 'eval-metrics', label: '评估指标', href: 'eval-metrics.html' },
    { id: 'neural-net', label: '神经网络', href: 'neural-net.html' },
    { id: 'cnn', label: 'CNN 卷积', href: 'cnn.html' },
    { id: 'bayes-qkv', label: '贝叶斯/QKV', href: 'bayes-qkv.html' }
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
  });
})();
