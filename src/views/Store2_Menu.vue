<template>
  <div>
    <page-hero
      title="メニュー"
      sub="市役所店"
      :images="[
        require('../assets/City_Menu_Top.png'),
        require('../assets/city_lunch01.png'),
        require('../assets/city_cafe01.png'),
      ]"
      alt="チーズをのせて焼いた料理とサラダ"
      :store="2"
    />
    <store-nav :store="2" />

    <section class="band">
      <div class="inner">
        <h2 data-en="Morning">モーニングサービス<small>9:00～11:30</small></h2>
        <p class="lead">
          無添加の食パンを毎日お店で焼いています。ドレッシングやソースも自家製にこだわって提供しています。
        </p>
        <div class="photos">
          <photo-card alt="目玉焼きとトーストのプレート" :src="require('../assets/city_morning01.png')" />
          <photo-card alt="ピザトーストとサラダのプレート" :src="require('../assets/city_morning04.jpg')" />
          <photo-card alt="チーズをのせて焼いた料理とサラダ" :src="require('../assets/city_morning02.png')" />
          <photo-card alt="お店で焼いた食パン" :src="require('../assets/city_morning03.png')" />
        </div>
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner">
        <h2 data-en="Lunch">ランチタイム<small>11:30～15:00</small></h2>
        <p class="lead">
          定番メニューから、季節の食材を使用したランチメニューを週替わりで提供しております。
        </p>
        <div class="photos">
          <photo-card alt="ハンバーグのランチ" :src="require('../assets/city_lunch01.png')" />
          <photo-card alt="肉料理とサラダのランチ" :src="require('../assets/city_lunch02.png')" />
          <photo-card alt="魚料理のランチ" :src="require('../assets/city_lunch03.png')" />
          <photo-card alt="パスタのランチ" :src="require('../assets/city_lunch04.png')" />
        </div>
      </div>
    </section>

    <section class="band">
      <div class="inner two-col">
        <div>
          <h2 data-en="Bento">おまかせの日替わり弁当<small>11:00～13:00</small></h2>
          <p>
            日替わりで提供しております。<br />味、ボリューム、お値段、お得なお弁当です。
          </p>
        </div>
        <div class="photos photos-2">
          <photo-card alt="詰めたての日替わり弁当" :src="require('../assets/city_bentou01.png')" />
          <photo-card alt="積み重ねた日替わり弁当" :src="require('../assets/city_bentou02.png')" />
        </div>
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner">
        <h2 data-en="Cafe time">カフェ<small>9:00～16:30 (ラストオーダー 16:00)</small></h2>
        <p class="lead">
          スイーツはすべて店内で手作り。旬のフルーツを使ったジュースは生絞り無添加です。
        </p>
        <div class="photos">
          <photo-card alt="シフォンケーキとコーヒー" :src="require('../assets/city_cafe01.png')" />
          <photo-card alt="焼き菓子のデザート" :src="require('../assets/city_cafe02.png')" />
          <photo-card alt="パフェ" :src="require('../assets/city_cafe03.png')" />
          <photo-card alt="赤いフルーツのジュース" :src="require('../assets/city_cafe04.png')" />
        </div>
      </div>
    </section>

    <section class="band">
      <div class="inner">
        <h2 data-en="This week">今週のメニュー</h2>
        <p class="lead">今週のメニューは、市役所店のSNSをご参照下さい。</p>
        <sns-links :store="2" />
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import StoreNav from "../components/StoreNav.vue";
import PhotoCard from "../components/PhotoCard.vue";
import SnsLinks from "../components/SnsLinks.vue";

export default {
  components: { PageHero, StoreNav, PhotoCard, SnsLinks },
};
</script>
