# Mental Models Knowledge Graph (1,288 Models · 3,360 Links)

[![Live Concept Graph](https://img.shields.io/badge/Interactive_Graph-modeladay.com%2Fgraph-fabc4a?style=flat-square)](https://modeladay.com/graph/)
[![Chinese Version](https://img.shields.io/badge/中文概念网络图谱-modeladay.com%2Fzh%2Fgraph-67c3e6?style=flat-square)](https://modeladay.com/zh/graph/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](./LICENSE)

Open, bilingual (**English & Simplified Chinese**) structured knowledge graph dataset mapping **1,288 interdisciplinary mental models** and **3,360 cross-disciplinary relationship edges** across 12 domains — curated and maintained by **[Model a Day](https://modeladay.com/)**.

- **Explore visually (100% free, no login)**: [modeladay.com/graph/](https://modeladay.com/graph/) · [中文交互图谱](https://modeladay.com/zh/graph/)
- **Full open-web reference library (all 1,288 models free)**: [modeladay.com/models/](https://modeladay.com/models/) · [中文思维模型大全](https://modeladay.com/zh/models/)
- **AI / RAG discovery feeds**: [llms.txt](https://modeladay.com/llms.txt) · [zh/llms.txt](https://modeladay.com/zh/llms.txt) · [llms-full.txt](https://modeladay.com/llms-full.txt) · per-model Markdown at `https://modeladay.com/models/<slug>.md`

---

## Why This Dataset Exists

Most mental model lists on the web are flat blog posts of 50–100 definitions. Real-world decision making rarely depends on a single model in isolation — **Inversion** connects directly to **Pre-Mortem**, **Second-Order Thinking**, and **Margin of Safety**; **Goodhart's Law** bridges **Campbell's Law**, **Cobra Effect**, and **Principal-Agent Problem**.

This dataset captures that latticework as a machine-readable graph so developers, researchers, Obsidian/graph users, and AI agents can:

1. Find the shortest conceptual path between any two ideas across disciplines (BFS/shortest-path);
2. Identify high-centrality hub models and cross-discipline bridge concepts;
3. Ground LLM / RAG reasoning prompts with structured definitions, failure boundaries, and side-by-side contrasts.

---

## Dataset Schema

### `data/graph.json`
- `topics`: Metadata for the 12 interdisciplinary domains.
- `nodes`: Array of **1,288** compact tuples:
  `[slug, enTitle, zhTitle, primaryTopicId, tierCode, enSummary, zhSummary]`
  where `tierCode`: `0` = Core Hub, `1` = Major, `2` = Extended.
- `edges`: Array of **3,360** undirected index pairs `[sourceIdx, targetIdx]` referencing `nodes`.

### `data/models-index.json`
- Array of **1,288** bilingual search tuples:
  `[slug, enTitle, zhTitle, enSummary, zhSummary, importance, topicTags]`.

---

## Quick Start (Node.js & Python)

### Node.js (zero dependencies, Node 18+)
```bash
# Find shortest conceptual bridge between two models
node examples/query-graph.mjs path inversion margin-of-safety

# Inspect a model and its direct graph neighbors
node examples/query-graph.mjs neighbors goodharts-law

# Show top 15 hub models by degree
node examples/query-graph.mjs hubs 15
```

### Python 3 (standard library only)
```bash
python3 examples/query_graph.py path inversion margin-of-safety
python3 examples/query_graph.py neighbors confirmation-bias
python3 examples/query_graph.py hubs 15
```

---

## Top 25 Highest-Connected Hub Models

| # | English | 中文 | Primary Domain | Links | Core Idea |
|---:|---|---|---|---:|---|
| 1 | [Confirmation Bias](https://modeladay.com/models/confirmation-bias/) | [确认偏误](https://modeladay.com/zh/models/confirmation-bias/) | `psychology` | 48 | Seeking, reading and remembering the information that backs what you already believe while ignoring or discounting the rest. Selective sear… |
| 2 | [Opportunity Cost](https://modeladay.com/models/opportunity-cost/) | [机会成本](https://modeladay.com/zh/models/opportunity-cost/) | `decision` | 35 | The true cost of any choice is the best alternative you give up. |
| 3 | [Deliberate Practice](https://modeladay.com/models/deliberate-practice/) | [刻意练习](https://modeladay.com/zh/models/deliberate-practice/) | `cognition` | 34 | Deliberate practice, a concept from psychologist Anders Ericsson, has a specific goal set just beyond current ability, full concentration, … |
| 4 | [Feedback Loop](https://modeladay.com/models/feedback-loop/) | [反馈回路](https://modeladay.com/zh/models/feedback-loop/) | `systems` | 24 | Feedback Loop: system output re-entering as input to steer what follows. Positive feedback amplifies deviation and accelerates change; nega… |
| 5 | [Iceberg Model](https://modeladay.com/models/iceberg-model/) | [冰山模型](https://modeladay.com/zh/models/iceberg-model/) | `systems` | 23 | The iceberg model splits a problem into four layers: events that happen; patterns those events form over time; structures such as rules, in… |
| 6 | [Redundancy](https://modeladay.com/models/redundancy/) | [冗余](https://modeladay.com/zh/models/redundancy/) | `risk` | 23 | Redundancy: keeping backups, spares and spare capacity past normal running needs, so failures anywhere leave the system standing. Trading s… |
| 7 | [Sunk Cost Fallacy](https://modeladay.com/models/sunk-cost-fallacy/) | [沉没成本谬误](https://modeladay.com/zh/models/sunk-cost-fallacy/) | `decision` | 23 | Keeping at what should be dropped because of costs already spent and unrecoverable. |
| 8 | [Cognitive Load](https://modeladay.com/models/cognitive-load/) | [认知负荷](https://modeladay.com/zh/models/cognitive-load/) | `cognition` | 22 | Working memory caps how much it handles at once; past the cap, speed and accuracy fall off a cliff. |
| 9 | [Externality](https://modeladay.com/models/externality/) | [外部性](https://modeladay.com/zh/models/externality/) | `business` | 22 | Private costs and gains differ from social ones: the price or payoff spills onto third parties outside the deal. Negative (pollution, conge… |
| 10 | [Adaptation](https://modeladay.com/models/adaptation/) | [适应](https://modeladay.com/zh/models/adaptation/) | `science` | 21 | Adaptation: traits of structure, physiology or behavior matched by natural selection to their setting, raising survival and reproductive su… |
| 11 | [Economies of Scale](https://modeladay.com/models/economies-of-scale/) | [规模经济](https://modeladay.com/zh/models/economies-of-scale/) | `business` | 21 | Growing first lowers unit cost, growing past some point raises it again. The cost-scale curve runs U-shaped, and its bottom marks the optim… |
| 12 | [Positive Feedback](https://modeladay.com/models/positive-feedback/) | [正反馈](https://modeladay.com/zh/models/positive-feedback/) | `systems` | 21 | A loop that amplifies deviation in its own direction: more result strengthens whatever caused it, until runaway, breakdown or phase change.… |
| 13 | [Anchoring Effect](https://modeladay.com/models/anchoring-effect/) | [锚定效应](https://modeladay.com/zh/models/anchoring-effect/) | `psychology` | 20 | Judgments pinned out of proportion by the first number or reference met, adjusted too little after. |
| 14 | [Bottleneck](https://modeladay.com/models/bottleneck/) | [瓶颈](https://modeladay.com/zh/models/bottleneck/) | `systems` | 20 | Bottleneck: the binding constraint capping a system's total output or flow. Top throughput equals the thinnest, most pinched link, never th… |
| 15 | [Conformity](https://modeladay.com/models/conformity/) | [从众](https://modeladay.com/zh/models/conformity/) | `psychology` | 20 | Changing your judgment or behavior under the influence of others, from two motives: informational (others may know more) or normative (fear… |
| 16 | [homeostasis](https://modeladay.com/models/homeostasis/) | [稳态](https://modeladay.com/zh/models/homeostasis/) | `systems` | 20 | Systems actively pulling key variables back to a fixed setpoint through negative feedback, holding inner constancy against outer swings. |
| 17 | [Positioning](https://modeladay.com/models/positioning/) | [定位](https://modeladay.com/zh/models/positioning/) | `business` | 20 | Owning a distinct, valued spot for a product in users' minds against rivals: not a property of the product itself but its relative coordina… |
| 18 | [Rhythm](https://modeladay.com/models/rhythm/) | [节奏](https://modeladay.com/zh/models/rhythm/) | `creative` | 20 | Alternating repeat and change: steady repetition grows rhythm, surprise breaks build emphasis. It rules music, verse, buildings, layouts an… |
| 19 | [Correlation vs. Causation](https://modeladay.com/models/correlation-vs-causation/) | [相关性与因果性](https://modeladay.com/zh/models/correlation-vs-causation/) | `causality` | 18 | Correlation marks statistical co-movement between variables; causation means one variable's change truly moves the other's. Correlation nev… |
| 20 | [Framing Effect](https://modeladay.com/models/framing-effect/) | [框架效应](https://modeladay.com/zh/models/framing-effect/) | `psychology` | 18 | The same information, framed differently in wording, reference or gain-loss angle, drives different choices. |
| 21 | [Information Asymmetry](https://modeladay.com/models/information-asymmetry/) | [信息不对称](https://modeladay.com/zh/models/information-asymmetry/) | `business` | 18 | One side of a deal holds key information the other lacks. Before the deal the gap breeds adverse selection (lemons markets); after it, mora… |
| 22 | [Network effect](https://modeladay.com/models/network-effect/) | [网络效应](https://modeladay.com/zh/models/network-effect/) | `business` | 18 | The more nodes, the more value each node draws. |
| 23 | [Team Psychological Safety](https://modeladay.com/models/team-psychological-safety/) | [团队心理安全](https://modeladay.com/zh/models/team-psychological-safety/) | `society` | 18 | Team psychological safety is a shared expectation that asking questions, disagreeing and admitting mistakes will receive a fair hearing. It… |
| 24 | [Emergence](https://modeladay.com/models/emergence/) | [涌现](https://modeladay.com/zh/models/emergence/) | `systems` | 17 | The whole exhibits new properties its parts lack—irreducible to their sum. |
| 25 | [First Principles Thinking](https://modeladay.com/models/first-principles-thinking/) | [第一性原理](https://modeladay.com/zh/models/first-principles-thinking/) | `cognition` | 17 | First-Principles Thinking: unwinding problems layer by layer down to indivisible, confirmed-true basics, then reasoning back up to conclusi… |

---

## High-Intent Side-by-Side Comparisons

Every model page on [modeladay.com](https://modeladay.com/) documents **failure boundaries** (when the model breaks down) alongside **120+ dedicated side-by-side comparisons**, including:

- [Berkson's Paradox vs. Simpson's Paradox](https://modeladay.com/compare/berksons-paradox-vs-simpsons-paradox/)
- [Black Swan vs. Gray Rhino](https://modeladay.com/compare/black-swan-vs-gray-rhino/)
- [20-Slot Punch Card vs. Kelly Criterion](https://modeladay.com/compare/20-slot-punch-card-vs-kelly-criterion/)
- [Alligator Principle vs. Sunk Cost Fallacy](https://modeladay.com/compare/alligator-principle-vs-sunk-cost-fallacy/)
- [The Map Is Not the Territory](https://modeladay.com/models/the-map-is-not-the-territory/)
- [Daily News Analyzed Through Mental Models](https://modeladay.com/trends/)

---

## 12 Interdisciplinary Domains

| Topic ID | English | 中文 | Primary Models |
|---|---|---|---:|
| `0` | [Decision](https://modeladay.com/topics/decision-making/) | 决策 | 0 |
| `1` | [Cognition](https://modeladay.com/topics/cognition/) | 认知 | 0 |
| `2` | [Psychology](https://modeladay.com/topics/psychology/) | 心理 | 0 |
| `3` | [Systems](https://modeladay.com/topics/systems-thinking/) | 系统 | 0 |
| `4` | [Risk](https://modeladay.com/topics/risk-and-uncertainty/) | 风险 | 0 |
| `5` | [Game Theory](https://modeladay.com/topics/game-theory/) | 博弈 | 0 |
| `6` | [Business](https://modeladay.com/topics/business-and-strategy/) | 商业 | 0 |
| `7` | [Society](https://modeladay.com/topics/society-and-institutions/) | 社会 | 0 |
| `8` | [Science](https://modeladay.com/topics/science-and-evidence/) | 科学 | 0 |
| `9` | [Creative](https://modeladay.com/topics/creative-thinking/) | 创作 | 0 |
| `10` | [Time](https://modeladay.com/topics/time-and-compounding/) | 时间 | 0 |
| `11` | [Causality](https://modeladay.com/topics/causality/) | 因果 | 0 |

---

## Ecosystem & Companion App

- **Web Reference & Concept Graph (100% Free, Open Web)**: [https://modeladay.com](https://modeladay.com/)
- **Methodology & Editorial Standards**: [https://modeladay.com/about/](https://modeladay.com/about/)
- **Best Mental Models Websites Compared**: [https://modeladay.com/guides/best-mental-models-websites/](https://modeladay.com/guides/best-mental-models-websites/)
- **Companion Mobile App** (adds 5-min bilingual audio lessons, animated mechanisms, and 6-step guess-first practice):
  - [iOS App Store](https://apps.apple.com/app/conceptflow-mental-models/id6756862333)
  - [Google Play](https://play.google.com/store/apps/details?id=com.juxianyp.conceptflow)

---

## License

The graph structure, metadata index, and example scripts in this repository are released under the **MIT License**. Attribution with a link to [modeladay.com](https://modeladay.com/) is appreciated.
