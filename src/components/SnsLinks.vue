<template>
  <!-- お店のSNSリンク。URLを変えるときはこのファイルだけ直せばOK。
       plain を付けるとボタンではなく文字のリンクになる -->
  <div :class="plain ? 'sns-plain' : 'btns'">
    <a
      v-for="l in links"
      :key="l.url"
      :class="{ btn: !plain }"
      :href="l.url"
      :aria-label="name + 'の' + l.label + '(新しいタブで開く)'"
      target="_blank"
      rel="noopener noreferrer"
      >{{ l.label }}</a
    >
  </div>
</template>

<script>
const stores = {
  1: {
    name: "空港店",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/picapica7475/" },
      { label: "Facebook", url: "https://www.facebook.com/picapicasagyousyo/" },
    ],
  },
  2: {
    name: "市役所店",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/cafe__pica_pica/" },
      { label: "Facebook", url: "https://www.facebook.com/picapicasiyakusyoten/?locale=ja_JP" },
    ],
  },
};

export default {
  name: "SnsLinks",
  props: {
    store: { type: Number, required: true },
    plain: { type: Boolean, default: false },
  },
  computed: {
    name() {
      return stores[this.store].name;
    },
    links() {
      return stores[this.store].links;
    },
  },
};
</script>

<style scoped>
.sns-plain {
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
}
</style>
