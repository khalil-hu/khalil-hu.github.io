/* 滚动显现：渐进增强。
   先由 JS 加上 reveal-hidden，进入视口后再移除并加上 is-visible。
   JS 未执行或减少动态偏好时，内容保持可见，不受影响。 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items = document.querySelectorAll("[data-reveal]");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    return;
  }

  items.forEach(function (el) { el.classList.add("reveal-hidden"); });

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach(function (el) { observer.observe(el); });
})();
