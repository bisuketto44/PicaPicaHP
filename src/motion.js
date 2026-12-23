import Vue from "vue";

// 写真の動きをサイト全体で「動かす / 止める」ための状態。
// 端末で「視差効果を減らす」等を設定している人には、最初から止めて表示する
export const motion = Vue.observable({
  paused:
    typeof window !== "undefined" &&
    !!window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
});

// スクロールして見えてきた要素をふわっと表示する
const targets =
  ".band h2, .photo, .shops article, .jobs article, .facts, .map, .floor, .fade";

export function reveal(root) {
  if (motion.paused || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        observer.unobserve(e.target);
        e.target.classList.add("reveal-on");
        // 終わったら目印を外して普通の表示に戻す
        setTimeout(() => {
          e.target.classList.remove("reveal", "reveal-on");
        }, 1000);
      });
    },
    // 上側を大きく広げて、一気に下へ移動したときに通り過ぎた分も表示する
    { rootMargin: "100000px 0px -8% 0px" }
  );
  root.querySelectorAll(targets).forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal");
    observer.observe(el);
  });
}
