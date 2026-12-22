(function () {
  "use strict";

  var TAU = 0.25;
  var MIN_KOPIES = 2;
  var EXTRA_KOPIES = 2;

  function getal(el, naam, terugval) {
    var v = parseFloat(el.getAttribute("data-" + naam));
    return isNaN(v) ? terugval : v;
  }

  function start(band) {
    var spoor = band.querySelector(".logolus__spoor");
    var eerste = band.querySelector(".logolus__rij");
    if (!spoor || !eerste) return;

    var snelheid = getal(band, "snelheid", 46);
    var hoverSnelheid = getal(band, "hover", 14);
    var richting = band.getAttribute("data-richting") === "rechts" ? -1 : 1;
    var doelSnelheid = Math.abs(snelheid) * richting * (snelheid < 0 ? -1 : 1);

    var rijBreedte = 0, verschuiving = 0, huidig = 0, raf = 0, vorige = null;
    var zweeft = false, inBeeld = true, paginaZichtbaar = !document.hidden;

    function stelKopiesIn() {
      var breedte = band.clientWidth || 0;
      var rect = eerste.getBoundingClientRect();
      rijBreedte = Math.ceil(rect.width);
      if (rijBreedte <= 0) return;
      var nodig = Math.max(MIN_KOPIES, Math.ceil(breedte / rijBreedte) + EXTRA_KOPIES);
      var nu = spoor.children.length;
      for (var i = nu; i < nodig; i++) {
        var kopie = eerste.cloneNode(true);
        kopie.setAttribute("aria-hidden", "true");
        spoor.appendChild(kopie);
      }
      for (var j = spoor.children.length - 1; j >= nodig; j--) {
        spoor.removeChild(spoor.children[j]);
      }
    }

    function meet() {
      var oud = rijBreedte;
      stelKopiesIn();
      if (rijBreedte > 0 && oud !== rijBreedte) {
        verschuiving = ((verschuiving % rijBreedte) + rijBreedte) % rijBreedte;
        spoor.style.transform = "translate3d(" + -verschuiving + "px,0,0)";
      }
    }

    function stap(t) {
      if (vorige === null) vorige = t;
      var delta = Math.max(0, t - vorige) / 1000;
      vorige = t;
      var doel = zweeft ? hoverSnelheid * richting : doelSnelheid;
      huidig += (doel - huidig) * (1 - Math.exp(-delta / TAU));
      if (rijBreedte > 0) {
        verschuiving = (((verschuiving + huidig * delta) % rijBreedte) + rijBreedte) % rijBreedte;
        spoor.style.transform = "translate3d(" + -verschuiving + "px,0,0)";
      }
      raf = requestAnimationFrame(stap);
    }
    function aan() { if (inBeeld && paginaZichtbaar && !raf) { vorige = null; raf = requestAnimationFrame(stap); } }
    function uit() { if (raf) { cancelAnimationFrame(raf); raf = 0; vorige = null; } }

    band.addEventListener("mouseenter", function () { zweeft = true; });
    band.addEventListener("mouseleave", function () { zweeft = false; });

    var plaatjes = eerste.querySelectorAll("img");
    var open = plaatjes.length;
    if (open === 0) meet();
    else Array.prototype.forEach.call(plaatjes, function (img) {
      if (img.complete) { if (--open === 0) meet(); }
      else {
        var klaar = function () { if (--open === 0) meet(); };
        img.addEventListener("load", klaar, { once: true });
        img.addEventListener("error", klaar, { once: true });
      }
    });
    meet();

    if (window.ResizeObserver) new ResizeObserver(meet).observe(band);
    else window.addEventListener("resize", meet);

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (r) {
        inBeeld = r[0].isIntersecting;
        inBeeld ? aan() : uit();
      }, { threshold: 0 }).observe(band);
    }
    document.addEventListener("visibilitychange", function () {
      paginaZichtbaar = !document.hidden;
      paginaZichtbaar ? aan() : uit();
    });

    band.classList.add("draait");
    aan();
  }

  var rust = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  Array.prototype.forEach.call(document.querySelectorAll(".logolus"), function (b) {
    if (rust) { b.classList.add("stil"); return; }
    try { start(b); } catch (e) { console.warn("logolus uit:", e); b.classList.add("stil"); }
  });
})();
