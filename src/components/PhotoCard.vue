<template>
  <!-- 写真1枚。title を書くと下に名前が出る。alt は写真の説明(読み上げ用) -->
  <figure class="photo" :class="{ 'photo-wide': wide }">
    <div class="frame"><img :src="src" :alt="alt || title" loading="lazy" /></div>
    <figcaption v-if="title">{{ title }}</figcaption>
  </figure>
</template>

<script>
export default {
  name: "PhotoCard",
  props: {
    src: { type: String, required: true },
    title: { type: String, default: "" },
    alt: { type: String, default: "" },
    wide: { type: Boolean, default: false },
  },
};
</script>

<style scoped>
.photo {
  margin: 0;
}

/* 斜め向かいの角だけ大きく丸める */
.frame {
  overflow: hidden;
  border-radius: 56px 14px 56px 14px;
  background: var(--line);
}

.photo:nth-child(even) .frame {
  border-radius: 14px 56px 14px 56px;
}

.photo img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.photo:hover img {
  transform: scale(1.06);
}

.photo-wide img {
  aspect-ratio: 4 / 3;
}

.photo figcaption {
  margin-top: 10px;
  font-weight: 700;
  line-height: 1.5;
}

@media (max-width: 820px) {
  .frame {
    border-radius: 40px 12px 40px 12px;
  }

  .photo:nth-child(even) .frame {
    border-radius: 12px 40px 12px 40px;
  }
}
</style>
