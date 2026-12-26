/* ===== 更新はこのファイルだけ =====
   記事を足す: articles の先頭に1件追加
   更新履歴を足す: changelog の先頭に1件追加（ツールや製品のお知らせだけ。サイト自体の細かい直しは書かず、版数を上げるだけにする）
   サイトの版数を上げる: config.siteVersion を書き換え
   資格挑戦記の記事は tag を "資格挑戦記" にしてください。
   url が空("")の記事は「公開準備中」と表示されます。noteに投稿したらURLを入れてください。
   hidden: true を付けた記事は一覧に出しません（まだ見せたくない下書き）。出すときは hidden を消し、date を公開日に直してください。 */
window.A2E = {
  config: {
    siteVersion: "1.22",  // サイトの版数。ヘッダーに「v○○」と表示されます。サイトを変えて反映するたびに 0.01 ずつ上げてください（1.08→1.09→1.10…、大きな作り直しは 2.00）
    demoUrl: "",
    githubUrl: "https://github.com/a2e-works",
    buyUrl: "",   // ココナラ等の販売ページURL。空の間は「販売開始までお待ちください」と表示
    // 製品ごとの設定(data-demo="idosouji" などで使います。空("")の間はボタンが「準備中」になります)
    products: {
      dencho: {
        demo: "https://a2e-works.github.io/dencho_DIY/",   // 無料デモ(体験版)。a2e-works/dencho_DIY の GitHub Pages
        download: "https://github.com/a2e-works/dencho_DIY/releases/latest",  // オフライン版(zip)の配布ページ(GitHub Releases の最新版)
        buy: "https://note.com/a2e_works/n/nd6b485ac27a9"     // 正式版の販売ページ(noteの販売記事)のURL。2026-12-25 公開
      },
      idosouji: {
        demo: "https://a2e-works.github.io/id-osouji-demo/",   // デモ版。公開日に "https://a2e-works.github.io/id-osouji-demo/" を入れる(このサイトの id-osouji-demo フォルダ)
        download: "https://a2e-works.github.io/id-osouji-demo/id-osouji-demo-v1.0.zip",  // デモ版のzip。公開日に "https://a2e-works.github.io/id-osouji-demo/id-osouji-demo-v1.0.zip" を入れる
        guide: "docs/id-osouji-mail-guide.html",  // メールの読み込み手順（id-osouji リポジトリを非公開にしたので、公式サイトの中に置いた）
        buy: "https://note.com/a2e_works/n/n3606d84b932e"     // 製品版の販売ページ(noteの販売記事)のURL。公開日に入れる
      }
    }
  },
  articles: [
    { date: "2026-11-14", title: "メールから忘れていたIDを見つけて片づける「IDおそうじ」を公開しました", url: "", tag: "IDおそうじ", hidden: true },
    { date: "2026-11-07", title: "電子取引データって何?「最低限やること」を3つに絞って整理", url: "", tag: "入門", hidden: true },
    { date: "2026-11-07", title: "領収書PDFのファイル名、どう付ける?「日付_取引先_金額_種類」ルール", url: "", tag: "ファイル名", hidden: true },
    { date: "2026-11-07", title: "Amazon・楽天の領収書、どう保存する?", url: "", tag: "ネット通販", hidden: true },
    { date: "2026-11-07", title: "税務調査で「書類を見せてください」と言われたら?備え方", url: "", tag: "備え", hidden: true }
  ],
  changelog: [
    { date: "2026-12-25", text: "電帳DIYの正式版を公開しました。noteでアプリ本体を、ココナラで使い方サポート2回付きのプランを販売しています。書類はパソコンの外に送信されません。" },
    { date: "2026-12-18", text: "電帳DIYの無料デモ（体験版）を公開しました。サンプル書類は何度でも、ご自身の書類は10件まで、ブラウザですぐ試せます。書類は外部に送信されません。正式版はnoteとココナラで販売準備中です。" },
    { date: "2026-12-05", text: "メール公式チェッカー v0.9.0を公開しました。メールのQRコードをスマホで読み取らせて偽のログイン画面に誘う手口に備えて、注意・危険のメールとQRコードで認証させる内容のメールでは、本文の画像をぼかして隠すようにしました。" },
    { date: "2026-12-05", text: "IDおそうじを公開しました。無料のデモ版はこのサイトで、製品版（v1.0）はnoteで販売しています。" },
    { date: "2026-12-04", text: "メール公式チェッカー v0.8.3を公開しました。自分のGmailから送った返信（件名に相手の会社名が残るもの）を「なりすまし」と判定していたのを直しました。" },
    { date: "2026-11-28", text: "メール公式チェッカー v0.8.2を公開しました。dカードの公式送信元を追加し、公式の送信元から正規に届いた請求・引き落としの案内を「危険」と表示しないようにしました。" },
    { date: "2026-11-21", text: "メール公式チェッカー v0.8.1を公開しました。危ない添付ファイル（Webページ形式、マクロ付き文書、パスワード付きzip、書類に見せかけた名前など）の注意、自分あてメールの見分け、Gmailなどのアドレス単位の信頼済み登録に対応。開いた直後の判定も安定しました。" },
    { date: "2026-11-20", text: "IDおそうじのGmail版（Googleにログインして直接読み込む版）を準備中にしました。GmailはThunderbirdで受け取ってから読み込めます。" },
    { date: "2026-11-20", text: "メール公式チェッカー（Gmail用Chrome拡張機能）v0.7.1を無料で公開しました。本文のリンクをロックする機能を追加。Edgeでも使えます。" },
    { date: "2026-11-14", text: "IDおそうじのページを公開しました(マンガ・動画・無料デモ)。" },
    { date: "2026-11-07", text: "公式サイトを公開しました。" },
    { date: "2026-11-05", text: "電帳DIYに「取得予定のお知らせ」(毎月の書類取得日を通知する機能)を追加しました。" }
  ]
};
