<template>
  <div class="floor">
    <div class="sheet">
      <img
        src="../assets/air_port_map.png"
        alt="空港店の手描きフロアマップ"
        width="850"
        height="436"
      />
      <button
        v-for="(s, i) in spots"
        :key="s.name"
        type="button"
        class="pin"
        :style="{ left: s.x + '%', top: s.y + '%' }"
        :aria-label="s.name + 'の写真を見る'"
        @click="open(i, $event)"
      >
        {{ i + 1 }}
      </button>
    </div>

    <ol class="spots">
      <li v-for="(s, i) in spots" :key="s.name">
        <button type="button" @click="open(i, $event)">
          <img :src="s.img" alt="" loading="lazy" />
          <span>{{ i + 1 }}. {{ s.name }}</span>
        </button>
      </li>
    </ol>

    <div
      v-if="current !== null"
      ref="box"
      class="box"
      role="dialog"
      aria-modal="true"
      :aria-label="spots[current].name"
      tabindex="-1"
      @click.self="close"
      @keydown.esc="close"
      @keydown.left="move(-1)"
      @keydown.right="move(1)"
      @keydown.tab="trap"
    >
      <img :src="spots[current].img" :alt="spots[current].name" />
      <div class="bar">
        <button type="button" @click="move(-1)">前へ</button>
        <p aria-live="polite">{{ current + 1 }}. {{ spots[current].name }}</p>
        <button type="button" @click="move(1)">次へ</button>
        <button type="button" @click="close">閉じる</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FloorMap",
  data() {
    return {
      current: null,
      opener: null,
      // x, y は地図の左上からの位置(%)
      spots: [
        { name: "野菜・ハーブ農園", x: 10, y: 40, img: require("../assets/airport_17.png") },
        { name: "テラス席", x: 23, y: 43, img: require("../assets/airport_18.png") },
        { name: "客席", x: 45, y: 26, img: require("../assets/airport_19.png") },
        { name: "焼菓子", x: 63.8, y: 15, img: require("../assets/airport_20.png") },
        { name: "雑貨", x: 72, y: 15, img: require("../assets/airport_21.png") },
        { name: "パン", x: 75.4, y: 41, img: require("../assets/airport_22.png") },
        { name: "お店の入口", x: 81, y: 20, img: require("../assets/airport_23.png") },
        { name: "パーキング", x: 88, y: 52, img: require("../assets/airport_24.png") },
        { name: "とうげい工房", x: 9, y: 69, img: require("../assets/airport_25.png") },
        { name: "小屋客席", x: 18, y: 80, img: require("../assets/airport_26.png") },
      ],
    };
  },
  beforeDestroy() {
    document.body.style.overflow = "";
  },
  methods: {
    open(i, e) {
      this.current = i;
      this.opener = e.currentTarget;
      document.body.style.overflow = "hidden";
      this.$nextTick(() => this.$refs.box.focus());
    },
    close() {
      this.current = null;
      document.body.style.overflow = "";
      if (this.opener) this.opener.focus();
    },
    move(n) {
      this.current = (this.current + n + this.spots.length) % this.spots.length;
    },
    // Tabキーの移動を写真の表示中はその中だけにする
    trap(e) {
      const buttons = this.$refs.box.querySelectorAll("button");
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      const now = document.activeElement;
      if (e.shiftKey && (now === first || now === this.$refs.box)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && now === last) {
        e.preventDefault();
        first.focus();
      }
    },
  },
};
</script>

<style scoped>
.sheet {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
}

.sheet img {
  width: 100%;
  height: auto;
  border-radius: var(--radius);
}

.pin {
  position: absolute;
  width: 38px;
  height: 38px;
  padding: 0;
  border: 2px solid #fff;
  border-radius: 50%;
  color: #fff;
  background: var(--blue);
  font: 700 16px/1 inherit;
  font-family: inherit;
  transform: translate(-50%, -50%);
  cursor: pointer;
}

.pin:hover {
  background: var(--ink);
}

.spots {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 20px 16px;
  margin: 32px 0 0;
  padding: 0;
  list-style: none;
}

.spots button {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  color: inherit;
  background: none;
  font: inherit;
  font-size: 15px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.spots img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 6px;
}

.spots button:hover span {
  color: var(--blue);
  text-decoration: underline;
}

.box {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 16px;
  color: #fff;
  background: rgba(16, 24, 32, 0.92);
  outline: none;
}

.box > img {
  min-height: 0;
  max-height: calc(100% - 120px);
  border-radius: 10px;
  object-fit: contain;
}

.bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 12px;
}

.bar p {
  min-width: 10em;
  margin: 0;
  font-weight: 700;
  text-align: center;
}

.bar button {
  min-width: 72px;
  min-height: 44px;
  border: 2px solid #fff;
  border-radius: 999px;
  color: #fff;
  background: transparent;
  font: inherit;
  font-size: 15px;
  cursor: pointer;
}

.bar button:hover,
.bar button:focus-visible {
  color: var(--ink);
  background: #fff;
}

@media (max-width: 820px) {
  .spots {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 520px) {
  .pin {
    width: 24px;
    height: 24px;
    border-width: 1px;
    font-size: 12px;
  }

  .bar p {
    order: -1;
    width: 100%;
  }
}
</style>
