const battles = [
  {
    date: "2023-11-03",
    tournament: "Worlds",
    stage: "2023 全球总决赛四分之一决赛",
    opponent: "Gen.G",
    score: "BLG 3:2 GEN",
    result: "胜",
    title: "釜山五局，撕开 LCK 一号种子防线",
    summary:
      "面对瑞士轮 3-0 晋级的 Gen.G，BLG 在 BO5 里顶住反扑，用更主动的边线进攻和开团选择完成突破，晋级四强。",
    tags: ["五局大战", "上半区突围", "国际赛突破"],
    note: "这场胜利让 BLG 在 2023 年国际赛舞台的存在感被彻底记住。",
    image: "https://media.estnn.com/main/2023/11/gen-vs-blg-game-5-800x440.png",
    imageAlt: "2023 全球总决赛四分之一决赛 BLG 对阵 Gen.G 第五局比赛画面",
    imageCaption: "2023 Worlds 四分之一决赛第五局现场画面，BLG 最终 3:2 淘汰 Gen.G。",
    sourceLabel: "图片来源：ESTNN",
    sourceUrl: "https://estnn.com/gen-g-vs-blg-worlds-2023-quarterfinals-recap/",
  },
  {
    date: "2024-04-20",
    tournament: "LPL",
    stage: "2024 LPL 春季赛决赛",
    opponent: "Top Esports",
    score: "BLG 3:1 TES",
    result: "胜",
    title: "队史首座 LPL 银龙杯",
    summary:
      "常规赛统治力落到决赛舞台，BLG 击败 TES 拿下队史首个 LPL 冠军，也以 LPL 头号种子的身份进入 MSI。",
    tags: ["队史首冠", "国内统治", "MSI 门票"],
    note: "这是 BLG 从强队候选迈向冠军叙事的关键节点。",
    image: "https://ocmsmedia.sfccn.com/vod-4310da/image/default/BDBCAB78D1BB476DA5FE3B3ACB3EA108-6-2.jpeg",
    imageAlt: "2024 LPL 春季赛决赛 BLG 夺冠现场",
    imageCaption: "2024 LPL 春季赛决赛夺冠现场，BLG 3:1 击败 TES 后捧起银龙杯。",
    sourceLabel: "图片来源：21财经",
    sourceUrl: "https://m.21jingji.com/article/20240422/herald/07c4199f871d7e276ac7909aa34c53e2_zaker.html",
  },
  {
    date: "2024-05-12",
    tournament: "MSI",
    stage: "2024 MSI 胜者组第二轮",
    opponent: "T1",
    score: "BLG 3:1 T1",
    result: "胜",
    title: "第一次正面打穿卫冕世界冠军",
    summary:
      "BLG 在胜者组对阵 T1 打出强势对线和快速转线，先手拿下这一轮中韩焦点战，为后续双杀埋下伏笔。",
    tags: ["中韩对抗", "胜者组", "节奏压迫"],
    note: "系列赛展示了 BLG 在高压国际 BO5 中主动提速的能力。",
    image: "https://static.inven.co.kr/column/2024/05/12/news/i1907273177.jpg",
    imageAlt: "2024 MSI BLG 3:1 T1 后 Bin 接受采访并比出比分手势",
    imageCaption: "2024 MSI 胜者组第二轮后，Bin 以手势回应 BLG 3:1 战胜 T1。",
    sourceLabel: "图片来源：Inven",
    sourceUrl: "https://www.inven.co.kr/webzine/news/?news=295547",
  },
  {
    date: "2024-05-18",
    tournament: "MSI",
    stage: "2024 MSI 败者组决赛",
    opponent: "T1",
    score: "BLG 3:2 T1",
    result: "胜",
    title: "五局再胜 T1，完成 MSI 双杀",
    summary:
      "T1 从败者组一路追上来，BLG 在决胜局继续坚持强开与边线施压，最终 3:2 晋级 MSI 总决赛。",
    tags: ["双杀 T1", "决胜局", "总决赛席位"],
    note: "这场是 BLG 2024 年国际赛代表作之一。",
    image: "https://www.team-aaa.com/upload/admin/LoL/Competition/MSI/2024/blg11msi2024.jpg",
    imageAlt: "2024 MSI 败者组决赛 BLG 对阵 T1 的比赛席画面",
    imageCaption: "2024 MSI 败者组决赛现场，BLG 3:2 再胜 T1 晋级总决赛。",
    sourceLabel: "图片来源：team-aAa",
    sourceUrl: "https://www.team-aaa.com/fr/actualite/msi-t1-vs-blg-1_132050",
  },
  {
    date: "2024-08-30",
    tournament: "LPL",
    stage: "2024 LPL 夏季赛决赛",
    opponent: "Weibo Gaming",
    score: "BLG 3:0 WBG",
    result: "胜",
    title: "连冠收束，锁定全球总决赛一号种子",
    summary:
      "BLG 在夏决横扫 WBG，完成 2024 年 LPL 春夏连冠，把国内赛区的稳定统治转化为世界赛一号种子身份。",
    tags: ["春夏连冠", "横扫", "一号种子"],
    note: "这场让 BLG 的全年主线从冲冠变成了必须冲冠。",
    image: "https://static.gosugamers.net/7c/06/95/2b9802ceb734562170e9d31c4429093b41f7196575899f7d347fc45d8c.webp?w=1600",
    imageAlt: "2024 LPL 夏季赛决赛 BLG 夺冠捧杯现场",
    imageCaption: "2024 LPL 夏季赛决赛捧杯现场，BLG 3:0 横扫 WBG 完成春夏连冠。",
    sourceLabel: "图片来源：GosuGamers",
    sourceUrl: "https://www.gosugamers.net/lol/news/72885-league-of-legends-bilibili-gaming-overpowers-weibo-gaming-to-seize-2024-lpl-championship-title",
  },
  {
    date: "2024-10-18",
    tournament: "Worlds",
    stage: "2024 全球总决赛四分之一决赛",
    opponent: "Hanwha Life Esports",
    score: "BLG 3:1 HLE",
    result: "胜",
    title: "淘汰 LCK 一号种子，重回世界赛四强",
    summary:
      "面对 HLE，BLG 用更稳定的中后期团战和资源置换完成晋级，延续了他们在世界赛淘汰赛面对 LCK 强敌的硬度。",
    tags: ["LCK 一号种子", "四强", "淘汰赛"],
    note: "这场胜利把 BLG 的伦敦之路真正推入冠军竞争区。",
    image: "https://stat1-mlycdn.bmyy520.com/lol/Content/images/uploaded/news/1d72e90d-52e0-4a0f-b6b5-4505d93d1bf5.jpg",
    imageAlt: "2024 全球总决赛四分之一决赛 BLG 对阵 HLE 的比赛画面",
    imageCaption: "2024 Worlds 四分之一决赛现场画面，BLG 3:1 淘汰 HLE。",
    sourceLabel: "图片来源：EsportsBet",
    sourceUrl: "https://esportsbet.io/news/lol/breaking/details/Global/24753/IS-ANYONE-UNDERESTIMATING-ME-ELKS-DESPERATE-KAISA-PERFORMANCE-DAZZLES-THE-AUDIENCE-AS-BLG-ELIMINATES-LCK-SUMMER-CHAMPION-HLE-TO-ADVANCE-TO-THE-SEMIFINALS/",
  },
  {
    date: "2024-10-26",
    tournament: "Worlds",
    stage: "2024 全球总决赛半决赛",
    opponent: "Weibo Gaming",
    score: "BLG 3:0 WBG",
    result: "胜",
    title: "内战横扫，队史首进全球总决赛",
    summary:
      "半决赛再遇 WBG，BLG 以 3:0 结束系列赛，队史首次站上全球总决赛决赛舞台。",
    tags: ["队史首次", "决赛席位", "横扫"],
    note: "这是 BLG 俱乐部历史上最重要的晋级战之一。",
    image: "https://static.inven.co.kr/column/2024/10/26/news/i1433972387.jpg",
    imageAlt: "2024 全球总决赛半决赛前 BLG 与 WBG 选手在比赛席交流",
    imageCaption: "2024 Worlds 半决赛前瞻现场图，BLG 随后 3:0 击败 WBG 晋级决赛。",
    sourceLabel: "图片来源：Inven",
    sourceUrl: "https://www.inven.co.kr/webzine/news/?news=300306",
  },
  {
    date: "2024-11-02",
    tournament: "Worlds",
    stage: "2024 全球总决赛决赛",
    opponent: "T1",
    score: "BLG 2:3 T1",
    result: "负",
    title: "伦敦终局，把世界冠军逼到第五局",
    summary:
      "BLG 在 O2 Arena 与 T1 打满五局，虽然最终与冠军擦肩而过，但系列赛的强度和悬念足以进入队史经典战役。",
    tags: ["全球总决赛", "五局大战", "队史最高舞台"],
    note: "遗憾本身也成为 BLG 这段周期最浓烈的注脚。",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8d/T1_vs_BLG_2024_Worlds_Finals.jpg",
    imageAlt: "2024 全球总决赛决赛 T1 对阵 BLG 的 O2 Arena 现场",
    imageCaption: "2024 Worlds 决赛 O2 Arena 现场，BLG 与 T1 打满五局。",
    sourceLabel: "图片来源：Wikimedia Commons",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_League_of_Legends_World_Championship_final",
  },
];

const grid = document.querySelector("#battle-grid");
const timeline = document.querySelector("#timeline-list");
const buttons = document.querySelectorAll(".filter-button");
const count = document.querySelector("#battle-count");

count.textContent = battles.length.toString();

function formatDate(date) {
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(`${date}T00:00:00`));
}

function renderBattles(filter = "all") {
  const visibleBattles =
    filter === "all" ? battles : battles.filter((battle) => battle.tournament === filter);

  grid.innerHTML = visibleBattles
    .map(
      (battle) => `
        <article class="battle-card">
          <figure class="evidence">
            <img src="${battle.image}" alt="${battle.imageAlt}" loading="lazy" referrerpolicy="no-referrer" />
            <figcaption>
              <span>${battle.imageCaption}</span>
              <a href="${battle.sourceUrl}" target="_blank" rel="noreferrer">${battle.sourceLabel}</a>
            </figcaption>
          </figure>
          <div class="card-topline">
            <span>${battle.tournament}</span>
            <span>${formatDate(battle.date)}</span>
          </div>
          <h3>${battle.title}</h3>
          <div class="score-row">
            <strong>${battle.score}</strong>
            <span class="${battle.result === "胜" ? "win" : "loss"}">${battle.result}</span>
          </div>
          <p class="stage">${battle.stage} · 对手 ${battle.opponent}</p>
          <p>${battle.summary}</p>
          <ul class="tag-list" aria-label="关键词">
            ${battle.tags.map((tag) => `<li>${tag}</li>`).join("")}
          </ul>
          <p class="note">${battle.note}</p>
        </article>
      `
    )
    .join("");
}

function renderTimeline() {
  timeline.innerHTML = battles
    .map(
      (battle) => `
        <li>
          <time datetime="${battle.date}">${formatDate(battle.date)}</time>
          <div>
            <strong>${battle.stage}</strong>
            <span>${battle.score} · ${battle.title}</span>
          </div>
        </li>
      `
    )
    .join("");
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderBattles(button.dataset.filter);
  });
});

renderBattles();
renderTimeline();
