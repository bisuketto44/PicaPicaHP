// 検索エンジンに伝える「正式なアドレス」。独自ドメインを取ったときは、ここを書き換える
// (public/404.html のリンクも同じアドレスにする)
export const siteUrl = 'https://picapicahp.netlify.app'

export const defaultTitle = 'Pica Pica 八尾市のカフェ＆ベーカリー | 社会福祉法人ゆるり福祉会'

export const pageTitle = (meta) =>
  meta && meta.title ? `${meta.title} | Pica Pica ゆるり福祉会` : defaultTitle
