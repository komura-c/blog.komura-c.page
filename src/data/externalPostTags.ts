// Tags for posts published elsewhere, keyed by the post URL as it appears in the feed.
// Feeds carry no tags that match this blog's, so they are kept by hand here. A URL that no
// longer appears in any feed is reported as a warning at build time.
export const externalPostTags: Record<string, string[]> = {
  // tech-blog.voicy.jp
  "https://tech-blog.voicy.jp/entry/devin-slack-automate-bug-investigation": ["Devin", "SlackAPI", "AI"],
  "https://tech-blog.voicy.jp/entry/inside_story_for_developing_short_video_generation": ["AI", "動画生成", "Voicy"],
  "https://tech-blog.voicy.jp/entry/podcast-generating-app-on-dify": ["Dify", "AI"],
  "https://tech-blog.voicy.jp/entry/startup-angular-3years": ["Angular", "コミュニティ"],
  "https://tech-blog.voicy.jp/entry/2023/05/19/130952": ["技術書典", "Voicy"],
  "https://tech-blog.voicy.jp/entry/2022/12/11/235929": ["音声", "動画生成"],
  "https://tech-blog.voicy.jp/entry/2022/11/30/210513": ["ブログリレー", "Voicy"],
  "https://tech-blog.voicy.jp/entry/2022/11/24/103519": ["Angular"],
  "https://tech-blog.voicy.jp/entry/2022/10/31/201625": ["ブログリレー", "Voicy"],
  "https://tech-blog.voicy.jp/entry/2022/09/08/115318": ["技術書典", "Voicy"],
  "https://tech-blog.voicy.jp/entry/2022/07/19/101954": ["ffmpeg", "WebAssembly"],
  "https://tech-blog.voicy.jp/entry/2021/12/13/053054": ["音声", "WebSpeechAPI"],

  // Zenn
  "https://zenn.dev/voicy/articles/6251b5871ea200": ["将棋AI"],
  "https://zenn.dev/voicy/articles/091eb1f34d57b4": ["Angular", "SSR"],
  "https://zenn.dev/voicy/articles/6c1a76652c15f3": ["Angular", "SSR"],
  "https://zenn.dev/voicy/articles/df34173a782ee4": ["Angular"],
  "https://zenn.dev/voicy/articles/b1b54e20271dee": ["Angular"],
  "https://zenn.dev/voicy/articles/ae12fe85c5e00f": ["Angular", "TypeScript", "OpenAPI"],
  "https://zenn.dev/voicy/articles/9ac623f9519bf9": ["Angular", "ESLint"],
  "https://zenn.dev/voicy/articles/94f237a11b53ce": ["Angular", "音声"],
  "https://zenn.dev/voicy/articles/5a12524c38f5cb": ["パスキー", "認証"],
  "https://zenn.dev/voicy/articles/455b4a79c6d534": ["Angular", "Analog"],

  // komura-c.hatenablog.com
  "https://komura-c.hatenablog.com/entry/2022/08/01/103853": ["Angular", "WebWorker"],
  "https://komura-c.hatenablog.com/entry/2022/07/21/032248": ["Marp", "GitHubActions"],
  "https://komura-c.hatenablog.com/entry/2022/06/06/091054": ["ブラウザ"],
  "https://komura-c.hatenablog.com/entry/2022/06/06/053518": ["学習"],
  "https://komura-c.hatenablog.com/entry/2022/05/23/033308": ["学習", "OS"],
  "https://komura-c.hatenablog.com/entry/2022/03/21/014031": ["振り返り"],
  "https://komura-c.hatenablog.com/entry/2022/02/18/222023": ["振り返り"],
  "https://komura-c.hatenablog.com/entry/2022/01/31/164818": ["Angular", "AngularCLI"],

  // Qiita
  "https://qiita.com/komura_c/items/28ffc5ba38cba5fbe9c9": ["Angular"],
  "https://qiita.com/komura_c/items/3540474f29c53429f8d1": ["Angular"],
};
