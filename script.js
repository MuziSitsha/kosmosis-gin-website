(function () {
  var ageGate = document.getElementById('ageGate');
  var enterSite = document.getElementById('enterSite');
  var leaveSite = document.getElementById('leaveSite');
  var siteHeader = document.getElementById('siteHeader');
  var storageKey = 'kosmosis-age-confirmed';
  var homePage = 'index.html';
  var storedAge = null;

  function unlockSite() {
    if (ageGate) {
      ageGate.classList.add('hidden');
    }

    document.body.classList.remove('age-locked');
  }

  if (ageGate && enterSite && leaveSite) {
    try {
      storedAge = window.sessionStorage.getItem(storageKey);
    } catch (error) {
      storedAge = null;
    }

    if (storedAge === 'true') {
      unlockSite();
    }

    enterSite.addEventListener('click', function () {
      try {
        window.sessionStorage.setItem(storageKey, 'true');
      } catch (error) {
      }

      if (!window.location.pathname.endsWith('/' + homePage) && !window.location.pathname.endsWith(homePage)) {
        window.location.href = homePage;
        return;
      }

      unlockSite();
    });

    leaveSite.addEventListener('click', function () {
      window.location.href = 'https://www.google.com';
    });
  }

  if (siteHeader) {
    function syncHeader() {
      if (window.scrollY > 18) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    syncHeader();
    window.addEventListener('scroll', syncHeader, { passive: true });
  }

  var reveals = document.querySelectorAll('.reveal');

  if (reveals.length > 0) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    reveals.forEach(function (element) {
      observer.observe(element);
    });
  }
}());
