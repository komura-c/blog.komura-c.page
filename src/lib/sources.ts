import type { ArticleSource } from "../types/Article";

export const sourceLabels: Record<ArticleSource, string> = {
  blog: "ブログ記事",
  zenn: "Zenn",
  qiita: "Qiita",
  hatena: "Hatena Blog",
  voicy: "Voicy Tech Blog",
  other: "外部記事",
};
