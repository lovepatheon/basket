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
    image: "assets/battles/2023-worlds-gen-g.svg",
    imageAlt: "2023 全球总决赛四分之一决赛 BLG 3:2 Gen.G 赛果佐证图",
    imageCaption: "2023 Worlds 四分之一决赛赛果：BLG 3:2 Gen.G。",
    sourceLabel: "2023 Worlds 赛果",
    sourceUrl: "https://en.wikipedia.org/wiki/2023_League_of_Legends_World_Championship",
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
    image: "assets/battles/2024-lpl-spring-tes.svg",
    imageAlt: "2024 LPL 春季赛决赛 BLG 3:1 Top Esports 赛果佐证图",
    imageCaption: "2024 LPL 春季赛决赛赛果：BLG 3:1 Top Esports。",
    sourceLabel: "2024 LPL 赛季",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_LPL_season",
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
    image: "assets/battles/2024-msi-t1-31.svg",
    imageAlt: "2024 MSI 胜者组第二轮 BLG 3:1 T1 赛果佐证图",
    imageCaption: "2024 MSI 胜者组第二轮赛果：BLG 3:1 T1。",
    sourceLabel: "2024 MSI 赛果",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_Mid-Season_Invitational",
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
    image: "assets/battles/2024-msi-t1-32.svg",
    imageAlt: "2024 MSI 败者组决赛 BLG 3:2 T1 赛果佐证图",
    imageCaption: "2024 MSI 败者组决赛赛果：BLG 3:2 T1。",
    sourceLabel: "2024 MSI 赛果",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_Mid-Season_Invitational",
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
    image: "assets/battles/2024-lpl-summer-wbg.svg",
    imageAlt: "2024 LPL 夏季赛决赛 BLG 3:0 Weibo Gaming 赛果佐证图",
    imageCaption: "2024 LPL 夏季赛决赛赛果：BLG 3:0 Weibo Gaming。",
    sourceLabel: "2024 LPL 赛季",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_LPL_season",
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
    image: "assets/battles/2024-worlds-hle.svg",
    imageAlt: "2024 全球总决赛四分之一决赛 BLG 3:1 Hanwha Life Esports 赛果佐证图",
    imageCaption: "2024 Worlds 四分之一决赛赛果：BLG 3:1 Hanwha Life Esports。",
    sourceLabel: "2024 Worlds 赛果",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_League_of_Legends_World_Championship",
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
    image: "assets/battles/2024-worlds-wbg.svg",
    imageAlt: "2024 全球总决赛半决赛 BLG 3:0 Weibo Gaming 赛果佐证图",
    imageCaption: "2024 Worlds 半决赛赛果：BLG 3:0 Weibo Gaming。",
    sourceLabel: "2024 Worlds 赛果",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_League_of_Legends_World_Championship",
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
    image: "assets/battles/2024-worlds-final-t1.svg",
    imageAlt: "2024 全球总决赛决赛 BLG 2:3 T1 赛果佐证图",
    imageCaption: "2024 Worlds 决赛赛果：BLG 2:3 T1。",
    sourceLabel: "2024 Worlds 赛果",
    sourceUrl: "https://en.wikipedia.org/wiki/2024_League_of_Legends_World_Championship",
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
            <img src="${battle.image}" alt="${battle.imageAlt}" loading="lazy" />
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
