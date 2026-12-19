(function () {
  var videos = document.querySelectorAll("video[data-src]");
  if (!videos.length) return;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function load(video) {
    if (video.dataset.loaded) return;
    video.src = video.dataset.src;
    video.dataset.loaded = "1";
    if (reduceMotion) video.controls = true;
  }

  function play(video) {
    if (reduceMotion) return;
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  if (!("IntersectionObserver" in window)) {
    videos.forEach(function (v) { load(v); play(v); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (entry.isIntersecting) {
        load(video);
        play(video);
      } else if (video.dataset.loaded) {
        video.pause();
      }
    });
  }, { rootMargin: "200px 0px", threshold: 0.1 });

  videos.forEach(function (v) { observer.observe(v); });
})();
