<template>
  <div>
    <page-hero
      title="メンバーさん募集"
      sub="空港店"
      :images="[
        require('../assets/air_pan.jpg'),
        require('../assets/air_kei.jpg'),
        require('../assets/air_bento.jpg'),
      ]"
      alt="パンを作るメンバーさんとスタッフ"
      :store="1"
    >
      <p class="hero-lead">
        PicaPica作業所で一緒に働いてみませんか？いろいろなお仕事があります。気軽にお問い合わせください。
      </p>
      <div class="btns">
        <a class="btn btn-main" href="tel:0729977475">電話 072-997-7475</a>
      </div>
    </page-hero>
    <store-nav :store="1" />

    <section class="band">
      <div class="inner">
        <h2 data-en="Our work">お仕事の紹介</h2>
        <div class="jobs">
          <article v-for="j in jobs" :key="j.name">
            <div class="job-img">
              <img
                :src="j.img"
                :alt="j.name + 'の様子'"
                :style="{ objectPosition: j.pos }"
                loading="lazy"
              />
            </div>
            <div>
              <h3>{{ j.name }}</h3>
              <p>{{ j.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="band band-pale">
      <div class="inner">
        <h2 data-en="Join us">市役所店でも募集しています</h2>
        <router-link class="btn" to="/recruit-2">市役所店の募集情報</router-link>
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import StoreNav from "../components/StoreNav.vue";

export default {
  components: { PageHero, StoreNav },
  data() {
    return {
      jobs: [
        {
          name: "喫茶",
          img: require("../assets/air_kissa.jpg"),
          text:
            "カフェをメンバーさんとスタッフが一緒に運営しています。お花の水やり・清掃・お料理の仕込み・オープン・お客さまの対応・お料理・かたづけと、お仕事は多岐にわたります。",
        },
        {
          name: "厨房",
          img: require("../assets/air_tyubou.jpg"),
          text: "お料理を行う厨房作業です。",
        },
        {
          name: "配食弁当",
          img: require("../assets/air_bento.jpg"),
          text:
            "メンバー・スタッフの毎日の昼食作りから始まったお弁当作りも、調理場や食材を吟味し地域の方々に宅配弁当として提供するまでになりました。仕込み作業・調理・弁当詰め・配達・回収・洗浄などを行います。",
        },
        {
          name: "パン",
          img: require("../assets/air_pan.jpg"),
          text:
            "カフェPicaPicaのモーニング・ランチ・テイクアウトとカフェ営業で欠かすことのできないパンの製造・販売をします。小麦粉と材料の計量から練り・発酵・分割・成形・発酵・焼き、パンをお店に並べる、パンの袋入れ、シール貼り、パン作り以外にもオーブン用鉄板・道具の洗浄作業など。",
        },
        {
          name: "軽作業",
          img: require("../assets/air_kei.jpg"),
          text:
            "内職仕事をはじめとし封入作業などいろいろな仕事をしています。はさみを使う仕事・数を数えて箱に入れる仕事、袋に入れる仕事・重さを量って箱に入れる仕事、段ボールを組み立てる仕事、仕事によっていろいろな動作を何度もくりかえします。何度も繰り返し、仕事になれ、上手になっていきます。仕事の原点ともいえる仕事だなと思います。",
        },
        {
          name: "陶芸",
          img: require("../assets/air_tougei.jpg"),
          text:
            "カフェPicaPicaの食器を製作することを原点に、今では注文を受け製作するまでになっています。かわいいイラスト入りの陶器など、手作りの一点もの器を提供しています。粘土の練り作業・成形・素焼き・本焼き・イラストを画くなど芸術的な才能をいかしたお仕事です。",
        },
        {
          name: "クッキー",
          pos: "right", // 写真左上の文字が切れて写らないように右寄せ
          img: require("../assets/airport_member01.jpg"),
          text:
            "PicaPica空港店では、クッキーやお菓子を製造しています。クッキーの仕上げラッピングはPicaPicaメンバーさんのイラストでかわいくなっています。",
        },
      ],
    };
  },
};
</script>

<style scoped>
.jobs article {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(20px, 5vw, 64px);
  align-items: center;
}

.jobs article + article {
  margin-top: 44px;
}

/* 写真と文章を1つずつ左右入れ替える */
.jobs article:nth-child(even) .job-img {
  order: 1;
}

.job-img {
  overflow: hidden;
  border-radius: 90px 16px 90px 16px;
}

.jobs article:nth-child(even) .job-img {
  border-radius: 16px 90px 16px 90px;
}

.jobs img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.jobs article:hover img {
  transform: scale(1.06);
}

.jobs h3 {
  font-size: 26px;
}

.jobs p {
  max-width: 40em;
}

@media (max-width: 600px) {
  .jobs article {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }

  .jobs article:nth-child(even) .job-img {
    order: 0;
  }

  .job-img,
  .jobs article:nth-child(even) .job-img {
    border-radius: 60px 14px 60px 14px;
  }
}
</style>
