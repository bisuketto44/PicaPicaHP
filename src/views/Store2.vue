<template>
  <div>
    <page-hero
      title="市役所店"
      sub="cafe rest pica pica"
      :images="[
        require('../assets/city_5.png'),
        require('../assets/city_1_web.jpg'),
        require('../assets/city_4.png'),
      ]"
      alt="ピアノのある市役所店の店内"
      :store="2"
    >
      <div class="btns">
        <a class="btn" href="tel:0729999922">電話 072-999-9922</a>
        <router-link class="btn" to="/store2_menu">メニューを見る</router-link>
      </div>
    </page-hero>
    <store-nav :store="2" />

    <section class="band intro">
      <div class="inner">
        <h2 data-en="Welcome">「障がい者とともに働く場」<wbr />「誰もがゆったりくつろげる場」</h2>
        <p class="lead">
          気軽に立ち寄っていただける cafe rest pica pica
          市役所店。利用者・スタッフ一同お待ちしております。
        </p>
      </div>
    </section>
    <photo-stream :photos="photos" />

    <section class="band band-pale">
      <div class="inner two-col">
        <div>
          <h2 data-en="Information">店舗情報</h2>
          <dl class="facts">
            <div>
              <dt>住所</dt>
              <dd>
                〒581-0003<br />大阪府八尾市本町1丁目1番1号<br />八尾市役所地下1階
              </dd>
            </div>
            <div>
              <dt>TEL</dt>
              <dd><a href="tel:0729999922">072-999-9922</a></dd>
            </div>
            <div>
              <dt>Mail</dt>
              <dd>
                <a href="mailto:pica3@able.ocn.ne.jp">pica3@able.ocn.ne.jp</a>
              </dd>
            </div>
            <div>
              <dt>SNS</dt>
              <dd><sns-links :store="2" plain /></dd>
            </div>
            <div>
              <dt>電車</dt>
              <dd>
                近鉄大阪線 近鉄八尾駅下車。府道176号線を西南西へ。本町1丁目交差点を左折、八尾市役所地下1F
              </dd>
            </div>
            <div>
              <dt>バス</dt>
              <dd>近鉄バス 八尾市役所前下車すぐ</dd>
            </div>
            <div>
              <dt>パーキング</dt>
              <dd>
                cafe rest pica pica
                をご利用頂いてのサービス券の発行はございません。<br />※サービス券の発行は、八尾市役所をご利用の場合のみになります
              </dd>
            </div>
          </dl>
        </div>
        <iframe
          class="map"
          title="市役所店の地図"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3283.0992261887322!2d135.5987090655309!3d34.62693269467242!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x600120aa0d2a481f%3A0xc68936edf7c1b1aa!2z77yw772J772D772B77yw772J772D772BIOW4guW9ueaJgOW6lw!5e0!3m2!1sja!2sjp!4v1648110978453!5m2!1sja!2sjp"
          allowfullscreen
          loading="lazy"
        ></iframe>
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import StoreNav from "../components/StoreNav.vue";
import SnsLinks from "../components/SnsLinks.vue";
import PhotoStream from "../components/PhotoStream.vue";

export default {
  components: { PageHero, StoreNav, SnsLinks, PhotoStream },
  data() {
    return {
      // 流れる写真(assets/stream フォルダの画像名)
      photos: [
        { name: "city_1_web", alt: "緑のある明るい店内" },
        { name: "city_2", alt: "ひまわりを飾ったテーブル" },
        { name: "city_3", alt: "ピンクのパラソルのある屋外席" },
        { name: "city_lunch01", alt: "ハンバーグのランチ" },
        { name: "city_4", alt: "窓辺のコーヒーカップ" },
        { name: "city_6", alt: "料理を運ぶスタッフ" },
        { name: "city_cafe03", alt: "パフェ" },
        { name: "city_cafe01", alt: "シフォンケーキとコーヒー" },
      ],
    };
  },
};
</script>
