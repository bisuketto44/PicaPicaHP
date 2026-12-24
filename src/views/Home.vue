<template>
  <div>
    <page-hero
      title="社会福祉法人 ゆるり福祉会"
      sub="Pica Pica 作業所"
      :images="[
        require('../assets/airport_22.png'),
        require('../assets/city_5.png'),
        require('../assets/airport_02.png'),
        require('../assets/city_1_web.jpg'),
      ]"
      alt="焼きたてのパンや、お店の様子の写真"
      large
    >
      <p class="hero-lead">
        「障がい者とともに働く場」<br />「誰もがゆったりくつろげる場」
      </p>
    </page-hero>

    <section class="band">
      <div class="inner">
        <h2 data-en="Our cafes">お店のご案内</h2>
        <div class="shops">
          <article>
            <div class="shop-img">
              <img
                src="../assets/airport_23.png"
                alt="空港店の入口"
                loading="lazy"
              />
            </div>
            <h3>カフェ＆ベーカリー Pica Pica 空港店</h3>
            <p>大阪府八尾市空港1-146-2</p>
            <div class="btns">
              <router-link class="btn btn-main" to="/store1"
                >店舗案内</router-link
              >
              <router-link class="btn" to="/store1_menu">メニュー</router-link>
            </div>
          </article>
          <article>
            <div class="shop-img">
              <img
                src="../assets/city_5.png"
                alt="ピアノのある市役所店の店内"
                loading="lazy"
              />
            </div>
            <h3>cafe rest pica pica 市役所店</h3>
            <p>大阪府八尾市本町1丁目1番1号 八尾市役所地下1階</p>
            <div class="btns">
              <router-link class="btn btn-main" to="/store2"
                >店舗案内</router-link
              >
              <router-link class="btn" to="/store2_menu">メニュー</router-link>
            </div>
          </article>
        </div>
      </div>
    </section>

    <photo-stream class="fade" :photos="foods" />

    <section class="band band-pale">
      <div class="inner two-col">
        <h2 data-en="About us">社会福祉法人<wbr />ゆるり福祉会とは</h2>
        <div>
          <p>
            社会福祉法人ゆるり福祉会は、故柏木順子が中心となって設立されました。柏木は、「ノーマライゼーション」という理念がまだ世の中には目新しく、「インクルージョン」や「インテグレーション」という理念があらわれていなかったころから、障がいのある人と障がいのない人が同じ環境で生活できる地域社会を実現しようと、一市民として様々な取り組みを実践していました。
          </p>
          <p>
            柏木は、障害のある人は助けられるだけの存在ではなく、適切な支援と環境が整えば、社会とつながり、地域で生活していくことができると考え、東部大阪障がい者労働センター(S63年6月)を設立し、にっこり作業所(H3年6月)とPicaPica作業所(H7年4月)を開所しました。これらが社会福祉法人ゆるり福祉会の前身となりました。
          </p>
          <p>
            柏木は、障がいのある人と障がいのない人が協力して仕事をする場を作り、そこに集う人々の日々の生活を支えました。現在の公的な福祉サービスがまだ確立される前で、「就労継続支援B型」という言葉もない時代でした。
          </p>
          <p>
            私たち社会福祉法人ゆるり福祉会は、柏木のおもいを引継ぎ、本当のノーマライゼーション社会を実現すべく取り組み続けてまいります。
          </p>
        </div>
      </div>
    </section>

    <section class="band">
      <div class="inner two-col">
        <h2 data-en="Our mission">基本理念</h2>
        <ul class="ideals">
          <li>
            利用者の基本的人権を保障および尊重し、障がいの有無に関わらず、全ての人々が平等に生活する社会=ノーマライゼーション社会の実現を目指します。
          </li>
          <li>
            利用者一人ひとりの人格・個性を尊重した就労・社会参加・自立支援を実践し、地域社会に開かれた施設作りを目指します。
          </li>
        </ul>
      </div>
    </section>

    <section class="band recruit">
      <photo-stream reverse :photos="works" />
      <div class="card fade">
        <div>
          <h2 data-en="Join us">一緒に働くメンバーさんを募集しています</h2>
          <p>
            接客、パン作り、弁当作り、クッキー作り、陶芸、厨房作業、軽作業など、いろいろなお仕事があります。
          </p>
        </div>
        <div class="btns">
          <router-link class="btn" to="/recruit-1">空港店の募集</router-link>
          <router-link class="btn" to="/recruit-2">市役所店の募集</router-link>
        </div>
      </div>
    </section>

    <section class="band">
      <div class="inner two-col">
        <div>
          <h2 data-en="Profile">概要</h2>
          <dl class="facts">
            <div>
              <dt>商号</dt>
              <dd>社会福祉法人ゆるり福祉会</dd>
            </div>
            <div>
              <dt>創業</dt>
              <dd>1988年 6月</dd>
            </div>
            <div>
              <dt>設立</dt>
              <dd>2006年 3月</dd>
            </div>
            <div>
              <dt>代表者</dt>
              <dd>角川 博泉</dd>
            </div>
            <div>
              <dt>所在地</dt>
              <dd>
                〒581-0043<br />大阪府八尾市空港1-146-2<br />(大阪府中部広域防災拠点前)
              </dd>
            </div>
            <div>
              <dt>TEL</dt>
              <dd><a href="tel:0729977475">072-997-7475</a></dd>
            </div>
            <div>
              <dt>FAX</dt>
              <dd>072-993-1847</dd>
            </div>
            <div>
              <dt>Mail</dt>
              <dd>
                <a href="mailto:pica2@eco.ocn.ne.jp">pica2@eco.ocn.ne.jp</a>
              </dd>
            </div>
            <div>
              <dt>事業認可</dt>
              <dd>指定障害者福祉サービス事業者</dd>
            </div>
            <div>
              <dt>サービスの種類</dt>
              <dd>就労継続支援B型(定員40名)</dd>
            </div>
            <div>
              <dt>苦情受付</dt>
              <dd>担当者 山本 大輔<br />責任者 角川 博泉</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 data-en="History">沿革</h2>
          <dl class="facts">
            <div v-for="h in history" :key="h.date">
              <dt>{{ h.date }}</dt>
              <dd>{{ h.text }}</dd>
            </div>
          </dl>
          <h2 class="docs">財務諸表 / 定款</h2>
          <a
            class="btn"
            href="https://www.wam.go.jp/wamnet/zaihyoukaiji/pub/PUB0201000E00.do?_FORMID=PUB0219000&vo_headVO_corporationId=1627106320"
            target="_blank"
            rel="noopener noreferrer"
            >掲載情報を見る(外部サイト)</a
          >
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import PageHero from "../components/PageHero.vue";
import PhotoStream from "../components/PhotoStream.vue";

export default {
  components: { PageHero, PhotoStream },
  data() {
    return {
      // 流れる写真(assets/stream フォルダの画像名)
      foods: [
        { name: "airport_15", alt: "棚に並ぶ焼きたてのパン" },
        { name: "city_cafe03", alt: "パフェ" },
        { name: "airport_02", alt: "空港店のモーニングセット" },
        { name: "city_lunch01", alt: "ハンバーグのランチ" },
        { name: "airport_09", alt: "ミートソースドリアランチ" },
        { name: "city_cafe04", alt: "赤いフルーツのジュース" },
        { name: "airport_20", alt: "袋詰めの焼菓子" },
        { name: "city_lunch04", alt: "パスタのランチ" },
        { name: "airport_06", alt: "日替わりランチ" },
        { name: "city_cafe01", alt: "シフォンケーキとコーヒー" },
      ],
      works: [
        { name: "air_pan", alt: "パン作り" },
        { name: "air_kissa", alt: "喫茶の仕事" },
        { name: "air_tyubou", alt: "厨房の仕事" },
        { name: "city_member01", alt: "料理を運ぶ様子" },
        { name: "air_kei", alt: "軽作業" },
        { name: "air_bento", alt: "お弁当作り" },
        { name: "city_member02", alt: "カトラリーを準備する様子" },
        { name: "air_tougei", alt: "陶芸" },
      ],
      history: [
        { date: "1988年 6月", text: "東部大阪障がい者労働センター 設立" },
        { date: "1991年 4月", text: "にっこり作業所 開所" },
        { date: "1995年 4月", text: "PicaPica 作業所 開所" },
        { date: "2006年 3月", text: "(福祉) ゆるり福祉会 設立" },
        { date: "2008年 4月", text: "Pica Pica 空港店 開所" },
        { date: "2013年 12月", text: "Pica Pica 市役所店 開所" },
      ],
    };
  },
};
</script>

<style scoped>
.shops {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(28px, 4vw, 48px);
}

.shops article:nth-child(2) {
  position: relative;
  top: 64px;
}

.shops {
  padding-bottom: 64px;
}

.shop-img {
  overflow: hidden;
  margin-bottom: 20px;
  border-radius: 110px 18px 110px 18px;
}

.shops article:nth-child(2) .shop-img {
  border-radius: 18px 110px 18px 110px;
}

.shops img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.shops article:hover img {
  transform: scale(1.06);
}

.shops h3 {
  margin-bottom: 4px;
}

.ideals {
  margin: 0;
  padding-left: 1.3em;
}

.ideals li + li {
  margin-top: 16px;
}

.ideals li::marker {
  color: var(--blue);
}

/* 流れる写真の手前にカードを重ねる */
.recruit {
  padding-right: 0;
  padding-left: 0;
}

.recruit .card {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 24px 48px;
  width: min(960px, 100% - 40px);
  margin: -96px auto 0;
  padding: 40px 48px 44px;
  border-radius: 90px 18px 90px 18px;
  background: var(--yellow);
}

.recruit .card > div:first-child {
  flex: 1 1 420px;
}

.recruit .card h2::before {
  color: var(--blue);
}

.recruit .stream >>> .toggle {
  top: 56px;
  bottom: auto;
}

.recruit h2 {
  margin-bottom: 8px;
}

.docs {
  margin-top: 48px !important;
}

@media (max-width: 820px) {
  .shops {
    grid-template-columns: minmax(0, 1fr);
  }

  .shops article:nth-child(2) {
    top: 0;
  }

  .shops {
    padding-bottom: 0;
  }

  .shop-img,
  .shops article:nth-child(2) .shop-img {
    border-radius: 70px 14px 70px 14px;
  }

  .two-col > h2 {
    margin-bottom: 0;
  }

  .recruit .card {
    margin-top: -40px;
    padding: 32px 26px 36px;
    border-radius: 60px 14px 60px 14px;
  }

  .recruit .card > div:first-child {
    flex-basis: 100%;
  }
}
</style>
