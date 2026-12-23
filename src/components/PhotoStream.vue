<template>
  <!-- 横にゆっくり流れ続ける写真の帯。
       photos: [{ name: "assets/stream の画像名", alt: "写真の説明" }]
       reverse を付けると逆向きに流れる -->
  <div class="stream" :class="{ paused: motion.paused }">
    <div class="window">
      <div
        class="track"
        :class="{ reverse }"
        :style="{ animationDuration: photos.length * 9 + 's' }"
      >
        <ul v-for="n in 3" :key="n" :aria-hidden="n > 1 ? 'true' : null">
          <li v-for="p in photos" :key="p.name">
            <img
              :src="require('../assets/stream/' + p.name + '.jpg')"
              :alt="n === 1 ? p.alt : ''"
              height="680"
              decoding="async"
            />
          </li>
        </ul>
      </div>
    </div>
    <motion-toggle class="toggle" />
  </div>
</template>

<script>
import { motion } from "../motion";
import MotionToggle from "./MotionToggle.vue";

export default {
  name: "PhotoStream",
  components: { MotionToggle },
  props: {
    photos: { type: Array, required: true },
    reverse: { type: Boolean, default: false },
  },
  data() {
    return { motion };
  },
};
</script>

<style scoped>
.stream {
  --h: clamp(210px, 25vw, 340px);
  position: relative;
}

.window {
  overflow: hidden;
}

.track {
  display: flex;
  width: max-content;
  animation: flow 60s linear infinite;
}

.reverse {
  animation-direction: reverse;
}

@keyframes flow {
  to {
    transform: translateX(-33.3333%);
  }
}

/* 止めているときは、指やマウスで横にスクロールして見られる */
.paused .track {
  animation-play-state: paused;
}

.paused .window {
  overflow-x: auto;
}

ul {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}

li {
  flex: none;
  padding: 0 10px 44px;
}

/* 1枚おきに下げて、リズムを付ける */
li:nth-child(even) {
  padding-top: 44px;
  padding-bottom: 0;
}

li img {
  width: auto;
  max-width: none;
  height: var(--h);
  border-radius: 56px 14px 56px 14px;
}

li:nth-child(even) img {
  border-radius: 14px 56px 14px 56px;
}

.toggle {
  position: absolute;
  right: max(16px, calc((100vw - 1120px) / 2));
  bottom: 12px;
  border: 2px solid var(--blue);
}

@media (max-width: 820px) {
  li {
    padding: 0 6px 28px;
  }

  li:nth-child(even) {
    padding-top: 28px;
  }

  li img {
    border-radius: 40px 12px 40px 12px;
  }

  li:nth-child(even) img {
    border-radius: 12px 40px 12px 40px;
  }
}
</style>
