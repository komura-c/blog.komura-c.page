// Kept by hand rather than fetched at build time: the Speaker Deck feed reports re-upload
// dates instead of talk dates, and connpass API v2 needs an API key, so neither can be
// trusted to produce this list. Add a talk here when its slides go up.

export interface Talk {
  /** Talk date in JST, YYYY-MM-DD. */
  date: string;
  title: string;
  event: { name: string; url: string };
  slide?: {
    url: string;
    /** Speaker Deck presentation id; used for the thumbnail. */
    id: string;
  };
  videoUrl?: string;
}

export interface OrganizedEvent {
  /** Event date in JST, YYYY-MM-DD. */
  date: string;
  title: string;
  url: string;
  group: string;
}

export const SPEAKERDECK_URL = "https://speakerdeck.com/komura_c";
export const CONNPASS_URL = "https://connpass.com/user/komura-c/";

export const talks: Talk[] = [
  {
    date: "2026-10-27",
    title: "プロダクトエンジニアとしての初めての開発を振り返る",
    event: {
      name: "正解のない「体験づくり」に、職能の境界を越えて挑む！〜アソビュー×Voicy 越境のリアル〜",
      url: "https://asoview.connpass.com/event/408447/",
    },
    slide: {
      url: "https://speakerdeck.com/komura_c/purodakuto-enjinia-toshiteno-hajimete-no-kaihatsu-o-furikaeru",
      id: "8cd5786568dc4db49dd89599bb658e43",
    },
  },
  {
    date: "2026-07-24",
    title: "私の最近のAI活用",
    event: { name: "Startup Angular #12 私の最強のAI活用", url: "https://voicy.connpass.com/event/395449/" },
    slide: {
      url: "https://speakerdeck.com/komura_c/watashi-no-saikin-no-ai-katsuyou",
      id: "1b46e2a655b4446e8f9e2b8ec4c56aab",
    },
  },
  {
    date: "2025-11-07",
    title: "興味駆動で挑戦していき、少しずつ成長する話",
    event: {
      name: "今後のキャリアについて話そう！ Progate BAR 社会人限定 LT会&交流",
      url: "https://progate.connpass.com/event/372087/",
    },
    slide: {
      url: "https://speakerdeck.com/komura_c/kyoumi-kudou-de-chousen-shi-te-iki-sukoshi-zutsu-seichou-suru-hanashi",
      id: "4d24b9d1ae50466392f88d25aeec0921",
    },
  },
  {
    date: "2024-02-29",
    title: "WebフロントエンドでHLSを使って音声再生をする",
    event: {
      name: "広告・動画・〇〇配信に関わるすべてのエンジニアの技術交流会",
      url: "https://connpass.com/event/304679/",
    },
    slide: {
      url: "https://speakerdeck.com/komura_c/web-furonto-endo-de-hls-o-tsuka-te-onsei-saisei-o-suru",
      id: "a48cba7626ff4c64bc810d170a8014ac",
    },
  },
  {
    date: "2023-10-17",
    title: "UV Study : フロントエンド LT会",
    event: { name: "UV Study : フロントエンド LT会", url: "https://uniquevision.connpass.com/event/294990/" },
  },
  {
    date: "2023-08-18",
    title: "VoicyのAngularプロダクトでやってよかったこと3選",
    event: { name: "Startup Angular #6 20代LT会 Angularを始めよう！", url: "https://voicy.connpass.com/event/289575/" },
    slide: {
      url: "https://speakerdeck.com/komura_c/voicy-no-angular-purodakuto-de-ya-te-yokata-koto-3-sen",
      id: "971eedc729624e64a4bd121a8af2e04d",
    },
    videoUrl: "https://www.youtube.com/watch?v=xGBYtZVq0Ms",
  },
  {
    date: "2023-02-17",
    title: "#Angularで生放送再生機能を開発した新卒の話",
    event: {
      name: "Startup Angular #5 企業セッション会 Angularで駆け出そう",
      url: "https://voicy.connpass.com/event/269162/",
    },
    slide: {
      url: "https://speakerdeck.com/komura_c/angular-de-namahousou-saisei-kinou-o-kaihatsu-shita-shinsotsu-no-hanashi",
      id: "253223c39f1f4417bc8d2677f1ebc315",
    },
  },
  {
    date: "2023-01-13",
    title: "Webフロントエンドなんでも LT 会 #7",
    event: { name: "Webフロントエンドなんでも LT 会 #7", url: "https://ncdc-dev.connpass.com/event/265595/" },
  },
  {
    date: "2021-08-27",
    title: "Angular×Supabaseを試してみた",
    event: { name: "Startup Angular #1", url: "https://voicy.connpass.com/event/220158/" },
    slide: {
      url: "https://speakerdeck.com/komura_c/angularxsupabase-o-tameshi-te-mita",
      id: "24e1bd3db4e145eda96cdb26efa1c2ff",
    },
  },
];

export const organizedEvents: OrganizedEvent[] = [
  { date: "2026-12-11", title: "Startup Angular #12.5 Angular忘年会 生成コード評価会 生配信", url: "https://voicy.connpass.com/event/413468/", group: "株式会社Voicy" },
  { date: "2026-07-24", title: "Startup Angular #12 私の最強のAI活用", url: "https://voicy.connpass.com/event/395449/", group: "株式会社Voicy" },
  { date: "2026-02-13", title: "Startup Angular #11 バレンタインLT会", url: "https://voicy.connpass.com/event/375961/", group: "株式会社Voicy" },
  { date: "2025-12-12", title: "Startup Angular #10.5 Angular忘年会&クイズ会 生配信", url: "https://voicy.connpass.com/event/372934/", group: "株式会社Voicy" },
  { date: "2025-07-18", title: "Startup Angular × ng-japan OnAir #10 公開収録会", url: "https://voicy.connpass.com/event/359853/", group: "株式会社Voicy" },
  { date: "2025-02-14", title: "Startup Angular #9 バレンタインLT会", url: "https://voicy.connpass.com/event/342447/", group: "株式会社Voicy" },
  { date: "2024-12-13", title: "Startup Angular #8.5 これまでのイベントとAngularの振り返り雑談回", url: "https://voicy.connpass.com/event/338415/", group: "株式会社Voicy" },
  { date: "2024-07-22", title: "Startup Angular #8 LT&ドキドキOST会", url: "https://voicy.connpass.com/event/321637/", group: "株式会社Voicy" },
  { date: "2024-02-16", title: "Startup Angular #7 LT会&新しいAngularで始めよう！", url: "https://voicy.connpass.com/event/306068/", group: "株式会社Voicy" },
  { date: "2023-09-15", title: "Angular Meetup feat. Miles Malerba", url: "https://ngjapan.connpass.com/event/291788/", group: "Japan Angular User Group" },
  { date: "2023-08-18", title: "Startup Angular #6 20代LT会 Angularを始めよう！", url: "https://voicy.connpass.com/event/289575/", group: "株式会社Voicy" },
  { date: "2023-02-17", title: "Startup Angular #5 企業セッション会 Angularで駆け出そう", url: "https://voicy.connpass.com/event/269162/", group: "株式会社Voicy" },
  { date: "2022-09-29", title: "Startup Angular #4 オフラインミートアップ！", url: "https://voicy.connpass.com/event/258261/", group: "株式会社Voicy" },
  { date: "2022-04-25", title: "Startup Angular #3 まじめなざつだん", url: "https://voicy.connpass.com/event/242686/", group: "株式会社Voicy" },
  { date: "2021-11-26", title: "Startup Angular #2", url: "https://voicy.connpass.com/event/229367/", group: "株式会社Voicy" },
  { date: "2021-08-27", title: "Startup Angular #1", url: "https://voicy.connpass.com/event/220158/", group: "株式会社Voicy" },
];

/** Parses a YYYY-MM-DD string as midnight in JST. */
export function parseJstDate(date: string): Date {
  return new Date(`${date}T00:00:00+09:00`);
}
