window.App = window.App || {};

App.notice = {
  active: false,

  init() {
    const root = document.getElementById("notice");
    if (!root) return;

    this.root = root;
    this.active = true;
    document.documentElement.classList.add("notice-lock");

    const smoother = typeof ScrollSmoother !== "undefined" ? ScrollSmoother.get() : null;
    if (smoother) smoother.paused(true);

    const blockScroll = (event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    root.addEventListener("wheel", blockScroll, { passive: false });
    root.addEventListener("touchmove", blockScroll, { passive: false });

    const scrollKeys = new Set([
      "Space",
      "PageUp",
      "PageDown",
      "End",
      "Home",
      "ArrowUp",
      "ArrowDown",
    ]);
    this.onKeyDown = (event) => {
      if (!this.active) return;
      if (event.code === "Space" && event.target && event.target.classList.contains("notice-confirm")) {
        return;
      }
      if (scrollKeys.has(event.code)) {
        event.preventDefault();
      }
    };
    document.addEventListener("keydown", this.onKeyDown, { capture: true });

    const btn = root.querySelector(".notice-confirm");
    if (btn) {
      btn.addEventListener("click", () => this.dismiss(), { once: true });
    }
  },

  dismiss() {
    if (!this.active) return;
    this.active = false;
    if (this.onKeyDown) {
      document.removeEventListener("keydown", this.onKeyDown, { capture: true });
      this.onKeyDown = null;
    }

    const root = this.root;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finish = () => {
      document.documentElement.classList.remove("notice-lock");
      const smoother = typeof ScrollSmoother !== "undefined" ? ScrollSmoother.get() : null;
      if (smoother && !document.documentElement.classList.contains("intro-lock")) {
        smoother.paused(false);
      }
      if (root) root.remove();
      this.root = null;
    };

    if (reduce || typeof gsap === "undefined" || !root) {
      finish();
      return;
    }

    root.style.pointerEvents = "none";
    gsap.to(root, {
      autoAlpha: 0,
      duration: 0.45,
      ease: "power2.out",
      onComplete: finish,
    });
  },
};
