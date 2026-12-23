<template>
  <div>
    <page-hero
      title="空港店"
      sub="カフェ＆ベーカリー Pica Pica"
      :images="[
        require('../assets/airport_23.png'),
        require('../assets/airport_22.png'),
        require('../assets/airport_18.png'),
      ]"
      alt="空港店の入口"
      :store="1"
    >
      <div class="btns">
        <a class="btn btn-main" href="tel:0729977475">電話 072-997-7475</a>
        <router-link class="btn" to="/store1_menu">メニューを見る</router-link>
      </div>
    </page-hero>
    <store-nav :store="1" />

    <photo-stream class="top-stream" :photos="photos" />

    <section class="band band-pale">
      <div class="inner">
        <h2 data-en="Floor map">フロアマップ</h2>
        <p class="lead">番号か写真を押すと、その場所の写真を大きく見られます。</p>
        <floor-map />
      </div>
    </section>

    <section class="band">
      <div class="inner two-col">
        <div>
          <h2 data-en="Information">店舗情報</h2>
          <dl class="facts">
            <div>
              <dt>住所</dt>
              <dd>
                〒581-0043<br />大阪府八尾市空港1-146-2<br />大阪府中部広域防災拠点前
              </dd>
            </div>
            <div>
              <dt>TEL</dt>
              <dd><a href="tel:0729977475">072-997-7475</a></dd>
            </div>
            <div>
              <dt>Mail</dt>
              <dd>
                <a href="mailto:pica2@eco.ocn.ne.jp">pica2@eco.ocn.ne.jp</a>
              </dd>
            </div>
            <div>
              <dt>SNS</dt>
              <dd><sns-links :store="1" plain /></dd>
            </div>
            <div>
              <dt>電車</dt>
              <dd>JR関西線 志紀駅より徒歩約20分</dd>
            </div>
            <div>
              <dt>バス</dt>
              <dd>
                近鉄バス(近鉄八尾～藤井寺路線)<br />南木の本下車 徒歩約15分
              </dd>
            </div>
            <div>
              <dt>パーキング</dt>
              <dd>
                あり<br />駐車可能台数に限りがありますので、複数人でご来店される際はお車の乗り合わせをご検討下さい。
              </dd>
            </div>
          </dl>
        </div>
        <iframe
          class="map"
          title="空港店の地図"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1161.102931153374!2d135.59860845893877!3d34.60175854948188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6000d89e4af0afeb%3A0x831ff7e81a5e309a!2z44CSNTgxLTAwNDMg5aSn6Ziq5bqc5YWr5bC-5biC56m65riv77yR5LiB55uu77yR77yU77yW4oiS77ySIO-8sO-9ie-9g--9ge-8sO-9ie-9g--9geS9nOalreaJgA!5e0!3m2!1sja!2sjp!4v1649116237656!5m2!1sja!2sjp"
          allowfullscreen
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import StoreNav from "../components/StoreNav.vue";
import FloorMap from "../components/FloorMap.vue";
import SnsLinks from "../components/SnsLinks.vue";
import PhotoStream from "../components/PhotoStream.vue";

export default {
  components: { PageHero, StoreNav, FloorMap, SnsLinks, PhotoStream },
  data() {
    return {
      // 流れる写真(assets/stream フォルダの画像名)
      photos: [
        { name: "airport_02", alt: "モーニングセット" },
        { name: "airport_18", alt: "木陰のテラス席" },
        { name: "airport_15", alt: "棚に並ぶ焼きたてのパン" },
        { name: "airport_19", alt: "店内の客席" },
        { name: "airport_22", alt: "窓辺に並ぶパン" },
        { name: "airport_26", alt: "小屋の客席" },
        { name: "airport_20", alt: "袋詰めの焼菓子" },
        { name: "airport_06", alt: "日替わりランチ" },
      ],
    };
  },
};
</script>
