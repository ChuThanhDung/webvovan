(function () {
  if (document.getElementById('lgPageLoader')) return;

  var st = document.getElementById('lgLoaderStyle') || document.createElement('style');
  st.id = 'lgLoaderStyle';
  st.textContent =
    '#lgPageLoader{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;' +
    'background:radial-gradient(circle at 50% 40%,#FFE8A3 0%,#FFE091 55%,#FFD46B 100%);' +
    'transition:opacity .42s cubic-bezier(.22,1,.36,1),transform .42s cubic-bezier(.22,1,.36,1),visibility .42s ease;}' +
    '#lgPageLoader.is-done{opacity:0;transform:scale(1.06);visibility:hidden;pointer-events:none;}' +
    '.lg-w-stage{position:relative;width:124px;height:124px;animation:lgWidgetPop .55s cubic-bezier(.34,1.56,.64,1) both;}' +
    '.lg-w-frame{position:relative;width:100%;height:100%;border-radius:34px;padding:6px;background:linear-gradient(145deg,#FFF6D6,#FFB800);' +
    'box-shadow:0 26px 56px -14px rgba(120,74,0,.42),0 4px 0 rgba(180,120,0,.35),inset 0 2px 3px rgba(255,255,255,.85);overflow:hidden;}' +
    '.lg-w-inner{position:relative;width:100%;height:100%;border-radius:28px;overflow:hidden;background:#1A1200;}' +
    '.lg-w-slide{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.12);transition:opacity .24s ease,transform .36s cubic-bezier(.22,1,.36,1);}' +
    '.lg-w-slide.is-on{opacity:1;transform:scale(1);}' +
    '.lg-w-gloss{position:absolute;inset:0;pointer-events:none;background:linear-gradient(135deg,rgba(255,255,255,.38) 0%,rgba(255,255,255,.06) 42%,transparent 58%);}' +
    '.lg-w-heart{position:absolute;-webkit-user-select:none;user-select:none;pointer-events:none;top:-14px;right:-14px;width:44px;height:44px;' +
    'filter:drop-shadow(0 8px 14px rgba(120,74,0,.32));animation:lgHeartPop .7s cubic-bezier(.34,1.56,.64,1) .12s both;}' +
    '.lg-w-badge{position:absolute;bottom:-10px;left:50%;transform:translateX(-50%);padding:3px 11px;border-radius:9999px;background:#1A1200;color:#FFE091;' +
    'font-family:"SF Pro Rounded",-apple-system,sans-serif;font-size:10.5px;font-weight:800;letter-spacing:.04em;white-space:nowrap;box-shadow:0 8px 18px -4px rgba(26,18,0,.45);}' +
    '.lg-w-title{font-family:"SF Pro Rounded",-apple-system,sans-serif;font-weight:800;font-size:21px;letter-spacing:-0.03em;color:#1A1200;opacity:0;animation:lgFadeUp .38s ease .12s forwards;}' +
    '@keyframes lgWidgetPop{0%{opacity:0;transform:scale(.62) translateY(18px) rotate(-6deg);}100%{opacity:1;transform:scale(1) translateY(0) rotate(0deg);}}' +
    '@keyframes lgHeartPop{0%{opacity:0;transform:scale(0) rotate(-25deg);}70%{opacity:1;transform:scale(1.18) rotate(8deg);}100%{opacity:1;transform:scale(1) rotate(6deg);}}' +
    '@keyframes lgFadeUp{0%{opacity:0;transform:translateY(8px);}100%{opacity:1;transform:translateY(0);}}';
  if (!st.parentNode) (document.head || document.documentElement).appendChild(st);

  var el = document.createElement('div');
  el.id = 'lgPageLoader';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<div class="lg-w-stage">' +
      '<div class="lg-w-frame">' +
        '<div class="lg-w-inner">' +
          '<img class="lg-w-slide is-on" src="/assets/locket_official/assets/hero/hero-1.webp" onerror="this.src=\'/images/logo-locket.webp\'" alt="">' +
          '<img class="lg-w-slide" src="/assets/locket_official/assets/hero/hero-3.webp" onerror="this.src=\'/images/logo-locket.webp\'" alt="">' +
          '<img class="lg-w-slide" src="/assets/locket_official/assets/hero/hero-5.webp" onerror="this.src=\'/images/logo-locket.webp\'" alt="">' +
          '<div class="lg-w-gloss"></div>' +
        '</div>' +
      '</div>' +
      '<img class="lg-w-heart" src="/assets/locket_official/assets/ambassadors/bits/emoji-gold-heart.png" onerror="this.style.display=\'none\'" alt="">' +
      '<span class="lg-w-badge">LOCKET GOLD</span>' +
    '</div>' +
    '<div class="lg-w-title">Locket Gold</div>';

  var slideIdx = 0;
  var cycleTimer = null;
  function startCycle() {
    var slides = el.querySelectorAll('.lg-w-slide');
    if (slides.length < 2) return;
    cycleTimer = setInterval(function () {
      slides[slideIdx].classList.remove('is-on');
      slideIdx = (slideIdx + 1) % slides.length;
      slides[slideIdx].classList.add('is-on');
    }, 240);
  }

  function mount() {
    if (document.body && !document.getElementById('lgPageLoader')) {
      document.body.insertBefore(el, document.body.firstChild);
      startCycle();
    }
  }
  function hide() {
    if (cycleTimer) { clearInterval(cycleTimer); cycleTimer = null; }
    el.classList.add('is-done');
    setTimeout(function () {
      if (el && el.parentNode) el.parentNode.removeChild(el);
    }, 440);
  }

  mount();
  if (!document.body) {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  }
  if (document.readyState === 'complete') {
    setTimeout(hide, 580);
  } else {
    window.addEventListener('load', function () { setTimeout(hide, 480); }, { once: true });
  }
  window.addEventListener('pageshow', function (e) { if (e.persisted) hide(); });
  // Hard safety ceiling so it never stalls
  setTimeout(hide, 1200);
})();
