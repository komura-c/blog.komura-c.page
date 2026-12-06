export type ArticleSource = "blog" | "zenn" | "qiita" | "hatena" | "other";

export interface Article {
  title: string;
  url: string;
  pubDate: Date;
  isMySite: boolean;
  source: ArticleSource;
  description?: string;
  tags?: string[];
}
