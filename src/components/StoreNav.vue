<template>
  <!-- お店ごとのページ切り替え -->
  <nav class="store-nav" :aria-label="current.name + 'のページ'">
    <div class="inner">
      <router-link v-for="p in current.pages" :key="p.to" :to="p.to">{{
        p.label
      }}</router-link>
    </div>
  </nav>
</template>

<script>
const stores = {
  1: {
    name: "空港店",
    pages: [
      { to: "/store1", label: "店舗案内" },
      { to: "/store1_menu", label: "メニュー" },
      { to: "/recruit-1", label: "メンバー募集" },
    ],
  },
  2: {
    name: "市役所店",
    pages: [
      { to: "/store2", label: "店舗案内" },
      { to: "/store2_menu", label: "メニュー" },
      { to: "/store2_info", label: "店内のご案内" },
      { to: "/recruit-2", label: "メンバー募集" },
    ],
  },
};

export default {
  name: "StoreNav",
  props: {
    store: { type: Number, required: true },
  },
  computed: {
    current() {
      return stores[this.store];
    },
  },
};
</script>

<style scoped>
.store-nav {
  padding: 0 var(--gutter);
  border-bottom: 1px solid var(--line);
}

.inner {
  display: flex;
  flex-wrap: wrap;
  gap: 0 32px;
}

.store-nav a {
  display: flex;
  align-items: center;
  min-height: 52px;
  border-bottom: 4px solid transparent;
  color: var(--ink);
  font-weight: 700;
  text-decoration: none;
}

.store-nav a:hover {
  color: var(--blue);
}

.store-nav a.router-link-exact-active {
  border-color: var(--blue);
  color: var(--blue);
}

@media (max-width: 520px) {
  .inner {
    gap: 0 12px;
  }

  .store-nav a {
    min-height: 46px;
    font-size: 14px;
  }
}

/* とても小さいスマホでもタブを1行に収める */
@media (max-width: 350px) {
  .inner {
    justify-content: space-between;
    gap: 0;
  }

  .store-nav a {
    font-size: 13px;
  }
}
</style>
