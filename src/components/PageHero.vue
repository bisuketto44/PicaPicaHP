<template>
  <!-- 各ページ上部。images の写真が裏でゆっくり切り替わる。
       store: 1=空港店(黄) / 2=市役所店(青)、large: トップページ用の大きい表示 -->
  <header
    class="hero"
    :class="{ 'hero-blue': store === 2, large, paused: motion.paused }"
  >
    <div class="slides" role="img" :aria-label="alt">
      <img
        v-for="(src, i) in shown"
        :key="src"
        :src="src"
        :class="{ on: i === index }"
        alt=""
      />
    </div>
    <div class="panel">
      <p v-if="sub" class="hero-sub">{{ sub }}</p>
      <h1>{{ title }}</h1>
      <slot></slot>
    </div>
    <motion-toggle class="toggle" />
  </header>
</template>

<script>
import { motion } from "../motion";
import MotionToggle from "./MotionToggle.vue";

export default {
  name: "PageHero",
  components: { MotionToggle },
  props: {
    title: { type: String, required: true },
    sub: { type: String, default: "" },
    images: { type: Array, required: true },
    alt: { type: String, default: "" },
    store: { type: Number, default: 0 },
    large: { type: Boolean, default: false },
  },
  data() {
    return { motion, index: 0, ready: false };
  },
  computed: {
    // 最初の1枚を先に表示し、残りは少し後から読み込む
    shown() {
      return this.ready ? this.images : this.images.slice(0, 1);
    },
  },
  mounted() {
    this.wait = setTimeout(() => {
      this.ready = true;
    }, 1500);
    this.timer = setInterval(() => {
      if (!this.motion.paused && this.ready) {
        this.index = (this.index + 1) % this.images.length;
      }
    }, 5500);
  },
  beforeDestroy() {
    clearTimeout(this.wait);
    clearInterval(this.timer);
  },
};
</script>

<style scoped>
.hero {
  --panel: var(--yellow);
  --ring: rgba(255, 203, 61, 0.5);
  position: relative;
  display: flex;
  min-height: clamp(380px, 38vw, 520px);
  overflow: hidden;
  background: var(--panel);
}

.large {
  min-height: clamp(520px, 50vw, 720px);
}

.hero-blue {
  --panel: var(--blue);
  --ring: rgba(23, 85, 122, 0.5);
  color: #fff;
}

.slides {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 32%;
  overflow: hidden;
}

.slides img {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 1.8s ease;
  animation: drift 16s ease-in-out infinite alternate;
}

.slides img.on {
  opacity: 1;
}

@keyframes drift {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.1);
  }
}

.paused .slides img {
  animation-play-state: paused;
}

/* 右側が丸くふくらんだ色のパネル */
.panel {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 47%;
  padding: 48px 7% 72px max(var(--gutter), calc((100vw - 1120px) / 2));
  background: var(--panel);
  border-radius: 0 38% 38% 0 / 0 50% 50% 0;
  box-shadow: 18px 0 0 var(--ring);
}

.hero h1 {
  margin: 0;
  font-size: clamp(30px, 3.6vw, 48px);
  line-height: 1.3;
}

.large h1 {
  font-size: clamp(32px, 4.1vw, 56px);
}

.hero-sub {
  margin: 0 0 6px;
  font-size: 18px;
  font-weight: 700;
}

.panel >>> .hero-lead {
  margin: 18px 0 0;
}

.panel >>> .btns {
  margin-top: 24px;
}

/* 下端の白い波 */
.hero::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: var(--wave-h);
  background: #fff;
  -webkit-mask: var(--wave) center / 100% 100% no-repeat;
  mask: var(--wave) center / 100% 100% no-repeat;
}

.toggle {
  position: absolute;
  top: 16px;
  right: 16px;
}

@media (max-width: 820px) {
  .hero,
  .large {
    display: block;
    min-height: 0;
  }

  .slides {
    position: relative;
    left: 0;
    height: 64vw;
    max-height: 460px;
  }

  .large .slides {
    height: 92vw;
    max-height: 560px;
  }

  /* スマホでは上側が丸くふくらむ */
  .panel {
    width: 100%;
    margin-top: -36px;
    padding: 44px var(--gutter) 60px;
    border-radius: 50% 50% 0 0 / 44px 44px 0 0;
    box-shadow: 0 -10px 0 var(--ring);
  }
}
</style>
