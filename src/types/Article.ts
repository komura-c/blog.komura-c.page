export type ArticleSource = "blog" | "zenn" | "qiita" | "hatena" | "voicy" | "other";

export interface Article {
  title: string;
  url: string;
  pubDate: Date;
  isMySite: boolean;
  /** Content collection id; set only for posts on this site. */
  id?: string;
  source: ArticleSource;
  description?: string;
  tags?: string[];
}
