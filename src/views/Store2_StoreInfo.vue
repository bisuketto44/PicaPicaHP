<template>
  <div>
    <page-hero
      title="店内のご案内"
      sub="市役所店"
      :images="[
        require('../assets/city_1_web.jpg'),
        require('../assets/city_zakka02.png'),
        require('../assets/city_event01.png'),
      ]"
      alt="緑のある明るい店内"
      :store="2"
    />
    <store-nav :store="2" />

    <section class="band">
      <div class="inner two-col">
        <div>
          <h2 data-en="For kids">お子様とご一緒に</h2>
          <p>
            cafe rest pica pica
            市役所店では、赤ちゃんベッド・子供椅子をご利用いただけます。
          </p>
          <p>
            はじめて赤ちゃんとお出かけ、お子様と八尾図書館をご利用する、そんなお母さん方に安心してごゆっくりしていただければと思っております。お子様と一緒だとなかなかcafeなどにいけないと思われるお母さんを応援しています。
          </p>
        </div>
        <photo-card wide alt="赤ちゃんベッドと子供椅子" :src="require('../assets/city_okosama01.png')" />
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner two-col">
        <div>
          <h2 data-en="Bakery">焼きたてパン＆クッキー</h2>
          <p>
            Cafe &amp; Bakery Pica Pica
            空港店の焼き立てパンを12時頃から販売しています。(※月曜日のパン販売はお休みです)
          </p>
          <p>パンの種類は日替わりで様々な種類のパンを販売しています。</p>
        </div>
        <div class="photos photos-2">
          <photo-card alt="焼き立てのパン" :src="require('../assets/city_pan01.png')" />
          <photo-card alt="棚に並ぶクッキー" :src="require('../assets/city_pan02.png')" />
        </div>
      </div>
    </section>

    <section class="band">
      <div class="inner two-col">
        <div>
          <h2 data-en="Handmade">雑貨販売</h2>
          <p>
            個性あふれる創作作家の方、作業所で働く障がい者の方などによる様々な雑貨の販売を行っております。
          </p>
          <ul class="makers">
            <li v-for="m in makers" :key="m.url">
              <a :href="m.url" target="_blank" rel="noopener noreferrer">{{
                m.name
              }}</a>
            </li>
          </ul>
        </div>
        <div class="photos photos-2">
          <photo-card alt="アクセサリーなどの雑貨コーナー" :src="require('../assets/city_zakka01.png')" />
          <photo-card alt="棚に並ぶ手作り雑貨" :src="require('../assets/city_zakka02.png')" />
        </div>
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner two-col">
        <div>
          <h2 data-en="Fruits">フルーツ販売</h2>
          <p>
            中央市場より不定期ではありますが季節のフルーツが届きます。安くておいしいと評判です。
          </p>
        </div>
        <div class="photos photos-2">
          <photo-card alt="りんご" :src="require('../assets/city_fruit01.png')" />
          <photo-card alt="箱に並ぶ季節のフルーツ" :src="require('../assets/city_fruit02.png')" />
        </div>
      </div>
    </section>

    <section class="band">
      <div class="inner">
        <h2 data-en="Event space">イベントスペースのご利用<small>土・祝</small></h2>
        <p class="lead">
          cafe rest pica pica
          市役所店では、営業日以外の日(土・祝)を、空港店の手作りクッキー＆ドリンクセットを人数分(※要相談)でお召し上がり頂きながら、貸し切りとしてご利用頂けます。(※1日1団体)
        </p>
        <div class="photos photos-3">
          <photo-card wide alt="イベント中の店内" :src="require('../assets/city_event01.png')" />
          <photo-card wide alt="にぎわう店内" :src="require('../assets/city_event02.png')" />
          <photo-card wide alt="貸し切りできる客席" :src="require('../assets/city_event03.png')" />
        </div>
        <div class="after">
          <p>詳しくは当店までお問い合わせください。</p>
          <a class="btn btn-main" href="tel:0729999922">電話 072-999-9922</a>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import StoreNav from "../components/StoreNav.vue";
import PhotoCard from "../components/PhotoCard.vue";

export default {
  components: { PageHero, StoreNav, PhotoCard },
  data() {
    return {
      makers: [
        { name: "皮物手作り SATOKOさん", url: "http://blog.livedoor.jp/yumusi221/" },
        { name: "アクセサリー A*skさん", url: "https://www.instagram.com/syachiask/" },
        { name: "手作り石鹸 hiroさん", url: "https://ameblo.jp/hiro-sav0/" },
        { name: "ハンドメイド 32pandaさん", url: "https://www.instagram.com/pandasannomemo/" },
        { name: "アクセサリー 乾 利美さん", url: "https://www.instagram.com/1043lanualidesign/" },
        { name: "リンクルさん", url: "https://www.lincle-link-circle.com/" },
        { name: "八尾から味噌本舗さん", url: "http://kara-kara-tei.com/" },
      ],
    };
  },
};
</script>

<style scoped>
.makers {
  margin: 0;
  padding: 0;
  list-style: none;
}

.makers a {
  display: inline-block;
  padding: 6px 0;
  font-weight: 700;
}
</style>
