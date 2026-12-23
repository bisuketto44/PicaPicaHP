<template>
  <!-- 写真の動きを止める / 動かすボタン(押すとサイト全体に効く) -->
  <button
    type="button"
    class="motion-toggle"
    :aria-label="motion.paused ? '写真を動かす' : '写真の動きを止める'"
    @click="motion.paused = !motion.paused"
  >
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
      <path v-if="motion.paused" d="M7 4l13 8-13 8z" fill="currentColor" />
      <path v-else d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />
    </svg>
  </button>
</template>

<script>
import { motion } from "../motion";

export default {
  name: "MotionToggle",
  data() {
    return { motion };
  },
};
</script>

<style scoped>
.motion-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: var(--blue);
  background: #fff;
  cursor: pointer;
}

.motion-toggle:hover {
  color: #fff;
  background: var(--ink);
}
</style>
