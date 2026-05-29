import { Bi } from "./lang";

/* ============================================================
   HERO + TICKER
   ============================================================ */
export const HERO = {
  kicker: { en: "The Immortality Engine", zh: "永生引擎" },
  title: { en: "Life is information,", zh: "生命，是信息，" },
  title2: { en: "holding itself against entropy.", zh: "对抗熵的自我维持。" },
  lede: {
    en: "Aging is not the wearing-out of matter. It is the slow failure of a pattern to maintain itself. A bilingual atlas of the deepest project intelligence has ever undertaken — to keep itself going. From cellular repair, telomeres and senescence, through cryonics, gene editing and engineered tissue, to neural emulation, digital minds, and civilization-scale population dynamics, this is a study of how organized information might persist across increasingly advanced substrates, and what it would mean if it could.",
    zh: "衰老，并非物质的耗损。它是一个模式自我维持的缓慢失败。这是一部双语图集，关于智能所曾承担过的最深远的工程——让自身延续下去。从细胞修复、端粒与衰老，经过冷冻保存、基因编辑与工程化的组织，直至神经仿真、数字心智，以及文明尺度的人口动力学——这是一项关于「有组织的信息」如何在日益先进的载体之间持续，以及若它真的能持续，又意味着什么的研究。",
  },
  scrollHint: { en: "Descend into continuity", zh: "向下，进入延续" },
};

export const TICKER: Bi[] = [
  { en: "telomere attrition", zh: "端粒磨损" },
  { en: "senolytics", zh: "祛衰老细胞药物" },
  { en: "epigenetic reprogramming", zh: "表观遗传重编程" },
  { en: "vitrification", zh: "玻璃化" },
  { en: "connectome", zh: "连接组" },
  { en: "whole-brain emulation", zh: "全脑仿真" },
  { en: "Ship of Theseus", zh: "忒修斯之船" },
  { en: "stem-cell exhaustion", zh: "干细胞耗竭" },
  { en: "longevity escape velocity", zh: "长寿逃逸速度" },
  { en: "molecular nanomedicine", zh: "分子纳米医学" },
  { en: "informational continuity", zh: "信息连续性" },
  { en: "patternism", zh: "模式主义" },
  { en: "Daoist xian", zh: "道家仙人" },
  { en: "negentropy", zh: "负熵" },
  { en: "post-biological civilization", zh: "后生物文明" },
];

/* ============================================================
   THE TEN SYSTEMS
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "aging",
    title: { en: "What Is Aging?", zh: "何为衰老？" },
    sub: { en: "Aging is the slow corruption of biological information", zh: "衰老，是生物信息的缓慢腐蚀" },
    body: {
      en: "A young cell and an old cell are made of the same atoms. What separates them is the integrity of the pattern those atoms compose. Aging is what happens when the machinery that copies, proofreads and repairs that pattern can no longer keep up with the damage entropy never stops inflicting. DNA acquires breaks the repair crews cannot find; the epigenetic instructions that tell each cell which genes to read drift out of tune; mitochondria leak; proteins misfold and clog the works; telomeres erode; cells that should die refuse to and quietly inflame their neighbors. None of this is a single disease. It is the same defect, expressed in nine or ten different dialects. To understand aging is to see that life is, at its core, a continuously renewed forgery of itself — and that forgery has a quality control problem.",
      zh: "一个年轻的细胞与一个年老的细胞，由同样的原子构成。把它们分开的，是这些原子所组成的模式的完整性。当复制、校对与修复那个模式的机器，再也跟不上熵从不停歇施加的损伤时，发生的便是衰老。DNA 累积起修复队伍找不到的断裂；告诉每个细胞要读取哪些基因的表观遗传指令逐渐失调；线粒体渗漏；蛋白质错误折叠、堵塞机器；端粒侵蚀；本该死去的细胞拒绝死去，并悄悄地让邻居发炎。这些都不是单一的疾病。它是同一种缺陷，在九到十种不同的方言里被表达出来。理解衰老，是看见：生命，在最深处，是一场对自身的不断更新的伪造——而这场伪造，存在一个质量控制问题。",
    },
  },
  {
    num: "02", id: "evolution",
    title: { en: "Evolution, Death & Biological Turnover", zh: "进化、死亡与生物轮替" },
    sub: { en: "Mortality is a strategy, not a law of physics", zh: "死亡，是一种策略，并非物理定律" },
    body: {
      en: "Some jellyfish revert to polyps and start again. Some clams reach four hundred. A handful of trees pass five thousand. Aging is not the inevitable consequence of being alive — it is a knob evolution turned, in most lineages, in the direction of turnover. The logic is brutal: if resources are finite and the environment changes, a line that recycles its members and re-rolls the dice each generation often outcompetes one that hoards capacity in long-lived elders. The body is, on this reading, leased — built to last long enough to reproduce, then quietly allowed to fail so the next genome can have its turn. The discomforting implication is that immortality is not blocked by physics, only by selection. And selection — once we understand its mechanisms — is, in principle, something engineering can argue with.",
      zh: "有些水母会退回水螅，再来一次。有些蛤蜊能活到四百岁。少数几种树越过五千年。衰老并非「活着」的必然后果——它是一颗旋钮，在多数谱系里，被进化拧向了「轮替」一侧。其逻辑是残酷的：当资源有限、环境变动，一条不断回收成员、每一代都重新掷骰子的世系，常常胜过把能力囤积在长寿长辈身上的世系。从这种角度看，身体是被「租用」的——被建造得足够活到繁衍，然后被悄悄允许失败，好让下一份基因组轮到自己。一个令人不安的推论是：阻挡永生的并非物理，而是选择。而选择——一旦我们理解了它的机制——原则上，是工程可以与之争辩之物。",
    },
  },
  {
    num: "03", id: "longevity",
    title: { en: "Longevity Science & Biological Repair", zh: "长寿科学与生物修复" },
    sub: { en: "Aging as a set of mechanisms is aging as a set of targets", zh: "把衰老视为一组机制，就是把它视为一组靶点" },
    body: {
      en: "For most of medicine's history, each disease of aging was its own war: a cardiology, an oncology, a neurology. The new science of geroscience makes a heretical claim — that the dozen mechanisms of aging are upstream of most of those diseases, and so the right target is aging itself. Senolytic drugs clear the worn-out cells that smolder; rapamycin and analogs dial down a growth pathway and extend healthspan in animals; partial epigenetic reprogramming pushes a cell's clock back toward youth without erasing its identity; engineered stem cells regrow tissue that no longer regenerates on its own; gene editing rewrites the source code itself. None of this is a fountain. Each is a lever, and each works on a single hallmark. But if a handful of levers compound, the trajectory bends — and somewhere out at the edge of that bend sits an idea called longevity escape velocity, where each year of progress buys more than a year of life.",
      zh: "在医学史的大半时间里，每一种衰老疾病都是它自己的一场战争：心脏科、肿瘤科、神经科各自为战。一门叫「老年科学」的新学问提出了一个异端的主张——衰老的那十几个机制位于多数此类疾病的上游，因而真正的靶点，是衰老本身。祛衰老细胞药物清除阴燃着的耗损细胞；雷帕霉素及其类似物调低一条生长通路，在动物中延长了健康寿命；部分表观遗传重编程把细胞的时钟推回年轻，又不抹去其身份；工程化的干细胞重新长出已不再自我再生的组织；基因编辑改写源代码本身。这些没有一项是「不老泉」。每一项都是一根杠杆，每一根都作用于一个标志。但若几根杠杆叠加，轨迹便会弯折——而在那道弯折的边缘之外，坐着一个叫「长寿逃逸速度」的想法：每一年的进步，买来的生命都不止一年。",
    },
  },
  {
    num: "04", id: "identity",
    title: { en: "Brain, Memory & the Continuity of Identity", zh: "大脑、记忆与身份的延续" },
    sub: { en: "If the pattern survives, do you?", zh: "若模式得以延续，你呢？" },
    body: {
      en: "Set aside biology for a moment and ask the harder question: what would have to survive for the surviving thing to be you? Not the atoms — your body replaces most of them every several years already. Not even continuous consciousness — anesthesia interrupts it without anyone considering the patient dead. The natural answer is the pattern: the specific wiring of your brain, the weights of your memories, the shape of your habits. But this answer has teeth. If the pattern is what matters, then perfectly copying it produces another you. If it can be paused and resumed, you survive a thousand-year freeze. If it can be re-embodied in a different substrate, biology was never the point. Two thousand years of philosophy — the Ship of Theseus, the teleporter problem, Parfit's branching selves — converge on the same uncomfortable insight: there may be no fact of the matter about whether the rebuilt person is the original. There is only what we decide to count.",
      zh: "暂且把生物学放在一边，问一个更难的问题：要让「幸存下来的那个东西」还是你，必须有什么先幸存下来？不是原子——你的身体每隔几年已经在替换掉大部分原子。甚至也不是连续的意识——麻醉打断它，却没人因此认为病人死了。自然的答案是模式：你大脑的具体连线、你记忆的权重、你习惯的形状。但这个答案是有牙齿的。若模式才是关键，那么完美地复制它就产生了另一个你。若它可以被暂停再恢复，你便能在千年的冷冻中幸存。若它可以在另一种载体上重新具身，生物从一开始就不是关键。两千年的哲学——忒修斯之船、传送机难题、帕菲特的分裂自我——汇聚于同一份令人不安的洞见：「被重建的人是否就是原来那个」可能根本不存在一个事实。只存在我们选择去把什么算作什么。",
    },
  },
  {
    num: "05", id: "cryonics",
    title: { en: "Cryonics, Suspended Animation & Preservation", zh: "冷冻保存、悬置生命与保存" },
    sub: { en: "Pausing the clock until medicine catches up", zh: "把时钟暂停，直到医学赶上" },
    body: {
      en: "If the pattern is what matters and the pattern lives in the structure of your brain, then a sufficiently good preservation of that structure is a deferred bet — a wager that some future medicine will read it, repair it, and restart it. Cryonics replaces blood with cryoprotectants that turn the brain into a glass-like solid rather than letting ice crystals shatter it; vitrification of small organs has already been demonstrated; some neuroscientists argue chemical fixation may preserve connectomes more faithfully still. None of this is reanimation. It is preservation under the assumption that information, once locked in, can wait. The gamble is not a small one — and no one revived has ever come back to confirm it works. But the alternative, for anyone who would otherwise simply cease, is no gamble at all. Even philosophically, cryonics is a quiet bet against the certainty that death is irreversible — and in favor of the idea that, sometimes, irreversibility is just a limit of current technique.",
      zh: "若模式才是关键、而模式栖息在你大脑的结构中，那么对那结构足够好的保存，便是一次延期的下注——押的是某种未来的医学能够读取它、修复它，并重新启动它。冷冻保存用低温保护剂替换血液，把大脑变成一块类玻璃的固体，而不是任由冰晶把它粉碎；小器官的玻璃化已经被演示过；一些神经科学家主张化学固定可能更忠实地保存连接组。这些都不是「复活」。这是在「信息一旦被锁定就能等待」的假设下进行的保存。这一赌注并不小——也从未有任何被复活者回来确认它能行。但对于一个原本只会就此消失的人，另一个选项根本就不是赌注。即便从哲学上看，冷冻保存也是一次安静的下注，押的是死亡并不必然不可逆——而是相信「不可逆」有时只是当前技术的一个上限。",
    },
  },
  {
    num: "06", id: "digital",
    title: { en: "AI, Digital Minds & Consciousness Uploading", zh: "AI、数字心智与意识上载" },
    sub: { en: "Can a mind exist independent of biology?", zh: "心智能脱离生物学而存在吗？" },
    body: {
      en: "Whole-brain emulation imagines a stranger fate than freezing: scan the connectome at sufficient resolution, model each neuron, and let the simulation run. If consciousness is what the brain's computation does and not what its tissue is, then a faithful enough simulation should produce the same mind. This is the strongest possible reading of substrate independence — and the hardest one to test. Three deep cases haunt the project. Simulation: a model that behaves like you but feels nothing — a perfect zombie. Copy: a model that does feel like you but exists alongside the original, immediately a different being with each second it diverges. Continuity: a gradual replacement of neurons with functional equivalents, one by one, so the lights never go out. Only the last clearly preserves a single subjective thread. The other two raise the question that biological immortality never had to: if there can be two of you, was there ever just one?",
      zh: "全脑仿真，想象的是一种比冷冻更陌生的命运：以足够的分辨率扫描连接组，对每个神经元建模，让仿真运行起来。若意识是大脑的计算所「为」之事、而非其组织所「是」之物，那么一份足够忠实的仿真，应当产生同一颗心智。这是「载体独立性」最强的一种读法——也是最难以检验的一种。三个深层情形，纠缠着这一工程。仿真：一个行为与你一致、却毫无感受的模型——一具完美的僵尸。复制：一个确实如同你般感受的模型，却与原版并存，从分叉的第二秒起就是另一个存在。延续：把神经元一颗颗地以功能等价物逐一替换，灯火永不熄灭。只有最后一种，清楚地保存了一条单一的主观线索。前两种，提出了一个生物永生从未必须面对的问题：若可以有两个你，那从一开始，是否真的只有一个？",
    },
  },
  {
    num: "07", id: "nano",
    title: { en: "Nanotechnology & Cellular Maintenance", zh: "纳米技术与细胞维护" },
    sub: { en: "Bodies that repair themselves at the molecular scale", zh: "在分子尺度上自我修复的身体" },
    body: {
      en: "Imagine immune cells engineered to hunt senescent ones; molecular machines that find a broken double-strand and splint it back; programmable bacteria seeded in your gut that synthesize medicine on demand; bioprinted organs grown from your own cells with no rejection; mitochondria edited to leak less. None of this is fully here. All of it is being prototyped somewhere. The deep shift is conceptual: the body stops being a fragile object you maintain and becomes programmable infrastructure that maintains itself. Aging, on this picture, is not defeated by a single triumphant cure; it is held at bay by an always-on background swarm of micro-repairs, so quiet you would never notice them succeeding. Cellular maintenance becomes a service. The body becomes a machine that knows how to stay a body.",
      zh: "想象被工程化、专门猎杀衰老细胞的免疫细胞；找到一段双链断裂、再把它接合回去的分子机器；播种在你肠道里、按需合成药物的可编程细菌；用你自己的细胞培育、毫无排斥的生物打印器官；被编辑得不再渗漏的线粒体。这些都尚未完全到来。但每一样都正在某处被原型化。深层的转变，是概念性的：身体不再是一个由你维护的脆弱物件，而成为一架自我维护的可编程基础设施。在这幅图景里，衰老并不是被某种凯旋式的特效药打败的；它被一个永远在岗的、由微型修复组成的背景蜂群挡在外面——安静到你永远不会注意到它们的成功。细胞维护，成为一项服务。身体，成为一架知道如何保持自己是身体的机器。",
    },
  },
  {
    num: "08", id: "myth",
    title: { en: "Immortality in Religion, Myth & Philosophy", zh: "宗教、神话与哲学中的永生" },
    sub: { en: "Every civilization has tried to write a way through", zh: "每一种文明，都曾试图写下一条穿过它的路" },
    body: {
      en: "The desire for continuity is older than science. Daoist immortals climbed mountains looking for the elixir of jade; Buddhist rebirth promised continuity without a fixed self; the Egyptians preserved the body so the ka could come home; Christian eternal life relocated the self to a different realm; alchemists in Europe and China sought a substance that would dissolve the boundary between living and not. Each tradition is, in its own grammar, a model of what the soul or pattern is, what threatens it, and how it might survive — and not one of them imagined merely living longer. They imagined transformation: becoming something more enduring than a perishable body. Modern transhumanism is, in this long view, the most recent dialect of an ancient question, equipped for the first time with tools that can argue back. The strangeness is not that humans want to live forever. The strangeness is that they have always wanted to.",
      zh: "对延续的渴望，比科学古老。道家的仙人攀上山岭，寻找玉的灵药；佛家的轮回承诺一种不依赖固定自我的延续；埃及人保存身体，好让「卡」能回家；基督教的永生把自我迁往一个不同的国度；欧洲与中国的炼丹术士都在寻找一种能溶解「活与不活」之边界的物质。每一种传统，在自己的语法里，都是一个关于「灵魂或模式是什么、什么威胁着它、它又如何可能幸存」的模型——而没有一种，仅仅设想了「活得更久」。它们设想的是转化：成为比一具会朽坏的身体更经久的某种存在。从这一长视角看，现代超人类主义，是一个古老问题的最新方言，第一次配备了能够与之争辩的工具。奇怪之处不在于人类想永生。奇怪之处在于他们一直如此渴望永生。",
    },
  },
  {
    num: "09", id: "society",
    title: { en: "Civilization, Power & the Economics of Long Life", zh: "文明、权力与长寿的经济学" },
    sub: { en: "Radical lifespan rewrites the rules of every human institution", zh: "激进的寿命延长，改写每一种人类制度的规则" },
    body: {
      en: "If lifespan stretches to two hundred years, society does not merely get older; it gets stranger. Inheritance, which currently transfers wealth and authority across generations every few decades, slows to a crawl, and dynasties calcify. Politics, already prone to gerontocracy, faces leaders who do not need to leave. Innovation, which historically thrived as a new generation overturned the assumptions of the last, loses its forcing function. Marriage, retirement, careers, ownership, citizenship — every institution that assumed a roughly eighty-year arc is suddenly off-script. And the rollout will almost certainly be unequal: the rich first, the rest later, possibly never. The question is no longer whether radical longevity is desirable in the abstract. It is whether civilizations can metabolize it without collapsing under the weight of those who refuse to make room. Immortality, badly distributed, is indistinguishable from feudalism.",
      zh: "若寿命延展到两百年，社会不只是变老，而是变得更陌生。继承——眼下每隔几十年在一代代之间转移财富与权威的机制——慢到爬行，王朝因此钙化。政治，本就倾向老人统治，将面对那些不必离开的领袖。创新，历史上常因新一代推翻上一代的假设而欣欣向荣，失去了它的强制函数。婚姻、退休、职业、所有权、公民身份——每一种曾以约莫八十年弧线为前提的制度，骤然脱稿。而其推广，几乎必然不平等：先是富人，然后是其他人，可能永远轮不到。问题不再是「激进长寿在抽象上是否可欲」。问题是文明能否消化它，而不在那些拒绝腾出空间的人的重压下崩塌。被糟糕地分配的永生，与封建制度无法区分。",
    },
  },
  {
    num: "10", id: "unified",
    title: { en: "The Unified Immortality Model", zh: "统一永生模型" },
    sub: { en: "Across every substrate, the same project: preserve the pattern", zh: "在每一种载体之上，同一项工程：保存模式" },
    body: {
      en: "Pull every thread together and a single picture emerges. Immortality is not a destination but a stack — biological repair on the bottom, regenerative medicine and gene editing above that, nanoscale maintenance and engineered tissues higher still, then preservation and substrate-transfer, then post-biological architectures we can barely imagine. Each layer extends what the one below could not. Each layer's success or failure is measured by the same question: does the pattern that constitutes a particular subjective life remain organized and continuous, or does it dissolve? Read from the bottom up, the project is medicine. Read from the top down, the project is a civilization trying to preserve the most fragile, most informationally precious thing the universe has yet produced — minds that know what it is to be — against the indifference of the second law. Whether they succeed depends not on whether immortality is possible in principle, but on whether intelligence can keep finding more stable forms for itself before its current form runs out.",
      zh: "把每一条线索拉到一起，一幅单一的图景便浮现。永生不是一个目的地，而是一个堆栈——底层是生物修复，往上是再生医学与基因编辑，再往上是纳米尺度的维护与工程化组织，然后是保存与载体迁移，再往上则是我们几乎无法想象的后生物架构。每一层都拓展了下一层无法企及之处。每一层的成败，都由同一个问题来度量：构成某一段主观生命的那个模式，是否仍然组织化地、连续地存在；还是已经溶解？自下而上读，这项工程是医学。自上而下读，这项工程是一种文明，正试图把宇宙至今所产出的最脆弱、信息上最珍贵之物——知道「成为」是什么的心智——抵挡在第二定律的漠然之外。它们能否成功，并不取决于永生在原则上是否可能，而是取决于智能能否在其当前形态耗尽之前，不断为自身寻得更稳定的形态。",
    },
  },
];

/* ============================================================
   SECTION 1 — HALLMARKS OF AGING
   (HallmarksOfAging)
   ============================================================ */
export type Hallmark = { key: string; name: Bi; what: Bi; bio: Bi; severity: number; accent: string };
export const AGING_HALLMARKS: Hallmark[] = [
  { key: "genomic", name: { en: "Genomic instability", zh: "基因组不稳定" }, what: { en: "DNA damage accumulates faster than repair.", zh: "DNA 损伤累积快于修复。" }, bio: { en: "Mutations, breaks and reshuffles slip past the proofreaders.", zh: "突变、断裂与重组从校对者眼下溜过。" }, severity: 88, accent: "#f3d77c" },
  { key: "telomere", name: { en: "Telomere attrition", zh: "端粒磨损" }, what: { en: "Chromosome end-caps shorten with every division.", zh: "染色体末端帽随每次分裂而缩短。" }, bio: { en: "Telomerase runs out; cells stop dividing or die.", zh: "端粒酶用尽；细胞停止分裂或死去。" }, severity: 82, accent: "#5ddcff" },
  { key: "epigen", name: { en: "Epigenetic drift", zh: "表观遗传漂移" }, what: { en: "The pattern of which genes are read loses its tune.", zh: "「哪些基因被读」的模式逐渐失调。" }, bio: { en: "Methylation marks scramble; identity blurs.", zh: "甲基化标记错乱；身份变得模糊。" }, severity: 84, accent: "#9986ff" },
  { key: "proteo", name: { en: "Loss of proteostasis", zh: "蛋白稳态丧失" }, what: { en: "Misfolded proteins build up and clog the machinery.", zh: "错折叠的蛋白堆积，堵塞机器。" }, bio: { en: "Plaques and tangles starve healthy work.", zh: "斑块与缠结，把健康的活计饿死。" }, severity: 80, accent: "#ff89a4" },
  { key: "nutrient", name: { en: "Nutrient-sensing fault", zh: "营养感知失调" }, what: { en: "The pathways reading food and growth misfire.", zh: "读取食物与生长的通路错误放电。" }, bio: { en: "mTOR, insulin and AMPK signaling drift.", zh: "mTOR、胰岛素与 AMPK 信号偏移。" }, severity: 70, accent: "#4be3a3" },
  { key: "mito", name: { en: "Mitochondrial decline", zh: "线粒体衰退" }, what: { en: "The cell's power plants leak and weaken.", zh: "细胞的发电厂渗漏、衰弱。" }, bio: { en: "ATP falls; reactive oxygen rises; the cell starves.", zh: "ATP 减少；活性氧增多；细胞挨饿。" }, severity: 86, accent: "#f3d77c" },
  { key: "senescence", name: { en: "Cellular senescence", zh: "细胞衰老" }, what: { en: "Worn-out cells refuse to die and inflame their neighbors.", zh: "耗损的细胞拒绝死去，并使邻居发炎。" }, bio: { en: "SASP factors smolder a low chronic fire — 'inflammaging'.", zh: "SASP 因子点燃一团低度的慢火——「炎症性衰老」。" }, severity: 90, accent: "#ff89a4" },
  { key: "stem", name: { en: "Stem-cell exhaustion", zh: "干细胞耗竭" }, what: { en: "The body's repair reserve runs dry.", zh: "身体的修复储备见底。" }, bio: { en: "Niches fail; regeneration slows; tissues lose plasticity.", zh: "干细胞龛失能；再生减缓；组织失去可塑性。" }, severity: 78, accent: "#4be3a3" },
  { key: "intercell", name: { en: "Altered intercellular communication", zh: "细胞间通讯失调" }, what: { en: "Cells speak past each other; signals turn into noise.", zh: "细胞各说各话；信号沦为噪声。" }, bio: { en: "Hormones, cytokines and exosomes drift out of register.", zh: "激素、细胞因子与外泌体彼此对不上焦。" }, severity: 74, accent: "#9986ff" },
  { key: "autophagy", name: { en: "Disabled autophagy", zh: "自噬失能" }, what: { en: "The recycling crews slow; cellular garbage piles up.", zh: "回收队伍变慢；细胞垃圾堆积。" }, bio: { en: "Damaged organelles linger; renewal stalls.", zh: "受损的细胞器滞留；更新陷入停滞。" }, severity: 76, accent: "#5ddcff" },
];

/* ============================================================
   SECTION 2 — EVOLUTION & MORTALITY
   (EvolutionaryMortality)
   ============================================================ */
export type Organism = { key: string; name: Bi; lifespan: number; strategy: Bi; note: Bi; accent: string };
export const ORGANISM_LIFESPANS: Organism[] = [
  { key: "mayfly", name: { en: "Mayfly", zh: "蜉蝣" }, lifespan: 0.002, strategy: { en: "Sprint", zh: "冲刺" }, note: { en: "A few days as adult — all energy to reproduction.", zh: "成虫只几天——全部能量用于繁衍。" }, accent: "#ff89a4" },
  { key: "mouse", name: { en: "Mouse", zh: "小鼠" }, lifespan: 2, strategy: { en: "Fast turnover", zh: "快速轮替" }, note: { en: "Many young, short lives, rapid generations.", zh: "多产、短寿、快世代。" }, accent: "#ff89a4" },
  { key: "dog", name: { en: "Dog", zh: "狗" }, lifespan: 13, strategy: { en: "Moderate", zh: "中等" }, note: { en: "Larger body, slower aging — within limits.", zh: "更大的身体，更慢的衰老——有上限。" }, accent: "#f3d77c" },
  { key: "human", name: { en: "Human", zh: "人类" }, lifespan: 80, strategy: { en: "Long-lived primate", zh: "长寿灵长类" }, note: { en: "Slow life history; large brain; cultural learning.", zh: "缓慢的生命史；大脑；文化学习。" }, accent: "#f3d77c" },
  { key: "whale", name: { en: "Bowhead whale", zh: "弓头鲸" }, lifespan: 200, strategy: { en: "Resistance", zh: "抗逆" }, note: { en: "Cancer-resistant; DNA-repair enriched.", zh: "抗癌；富集 DNA 修复。" }, accent: "#5ddcff" },
  { key: "clam", name: { en: "Ocean quahog", zh: "北极蛤" }, lifespan: 500, strategy: { en: "Slow burn", zh: "慢燃" }, note: { en: "Cold, low-metabolism; some past 500 years.", zh: "低温、低代谢；个体超过 500 年。" }, accent: "#5ddcff" },
  { key: "tree", name: { en: "Bristlecone pine", zh: "刺果松" }, lifespan: 5000, strategy: { en: "Modular", zh: "模块化" }, note: { en: "Modular body; each year's growth nearly independent.", zh: "模块化身体；每年生长几近独立。" }, accent: "#4be3a3" },
  { key: "jelly", name: { en: "Turritopsis dohrnii", zh: "灯塔水母" }, lifespan: 9999, strategy: { en: "Reset", zh: "重置" }, note: { en: "Biologically immortal — reverts to polyp and starts over.", zh: "生物学意义上的「永生」——退回水螅，从头再来。" }, accent: "#9986ff" },
];

export type Tradeoff = { name: Bi; sprint: Bi; slow: Bi };
export const EVOLUTION_TRADEOFFS: Tradeoff[] = [
  { name: { en: "Reproduction", zh: "繁衍" }, sprint: { en: "Many offspring, fast", zh: "多产、迅速" }, slow: { en: "Few offspring, slow", zh: "少产、缓慢" } },
  { name: { en: "Body investment", zh: "身体投入" }, sprint: { en: "Cheap, disposable", zh: "廉价、可弃" }, slow: { en: "Expensive, maintained", zh: "昂贵、被维护" } },
  { name: { en: "DNA repair", zh: "DNA 修复" }, sprint: { en: "Minimal", zh: "极少" }, slow: { en: "Elaborate", zh: "繁复" } },
  { name: { en: "Environment", zh: "环境" }, sprint: { en: "Volatile, predatory", zh: "动荡、被捕食" }, slow: { en: "Stable, defended", zh: "稳定、有防卫" } },
];

/* ============================================================
   SECTION 3 — LONGEVITY LEVERS
   (RegenerationLab)
   ============================================================ */
export type Lever = { key: string; name: Bi; mech: Bi; status: Bi; target: string; accent: string; tier: number };
export const LONGEVITY_LEVERS: Lever[] = [
  { key: "exercise", name: { en: "Exercise + sleep", zh: "运动 + 睡眠" }, mech: { en: "The only universal, proven lever — slows nearly every hallmark.", zh: "唯一普适、被证明的杠杆——同时减缓几乎每一项标志。" }, status: { en: "Proven, free, underused", zh: "已证、免费、未被充分使用" }, target: "all", accent: "#4be3a3", tier: 0 },
  { key: "fasting", name: { en: "Caloric restriction", zh: "热量限制" }, mech: { en: "Eases nutrient-sensing pressure; triggers repair and autophagy.", zh: "缓解营养感知压力；触发修复与自噬。" }, status: { en: "Strong animal data; hard for humans", zh: "动物数据强；对人困难" }, target: "nutrient", accent: "#f3d77c", tier: 1 },
  { key: "rapa", name: { en: "Rapamycin / mTOR", zh: "雷帕霉素 / mTOR" }, mech: { en: "Dialing down a growth pathway extends healthspan in animals.", zh: "调低一条生长通路，在动物中延长健康寿命。" }, status: { en: "Off-label trials; not yet approved for aging", zh: "超说明书试验；尚未获批用于抗衰" }, target: "nutrient", accent: "#f3d77c", tier: 1 },
  { key: "senolytics", name: { en: "Senolytics", zh: "祛衰老细胞药物" }, mech: { en: "Drugs that clear senescent cells, lifting the inflammatory load.", zh: "清除衰老细胞、减轻炎症负荷的药物。" }, status: { en: "Early human trials; promising", zh: "早期人体试验；有前景" }, target: "senescence", accent: "#ff89a4", tier: 2 },
  { key: "epi", name: { en: "Epigenetic reprogramming", zh: "表观遗传重编程" }, mech: { en: "Partial Yamanaka factors push a cell's age back toward youth.", zh: "部分山中因子，把细胞年龄推回年轻。" }, status: { en: "Cells, mice; humans still distant", zh: "细胞、小鼠；人体尚远" }, target: "epigen", accent: "#9986ff", tier: 3 },
  { key: "crispr", name: { en: "CRISPR & gene editing", zh: "CRISPR 与基因编辑" }, mech: { en: "Rewriting source code — repair or upgrade longevity-linked genes.", zh: "改写源代码——修复或升级与长寿相关的基因。" }, status: { en: "Single-gene cures live; aging targets early", zh: "单基因治愈已落地；衰老靶点早期" }, target: "genomic", accent: "#5ddcff", tier: 3 },
  { key: "stem", name: { en: "Stem-cell therapy", zh: "干细胞疗法" }, mech: { en: "Restock the body's repair reserve; regrow lost tissue.", zh: "重新储备身体的修复力；重新长出失去的组织。" }, status: { en: "Specific successes; broad use unproven", zh: "若干具体成功；广泛应用未证" }, target: "stem", accent: "#4be3a3", tier: 2 },
  { key: "organ", name: { en: "Organ replacement", zh: "器官替换" }, mech: { en: "Bioprinted or xenotransplanted organs replace failed ones.", zh: "生物打印或异种移植，替换衰竭器官。" }, status: { en: "Pig hearts in humans; printed kidneys experimental", zh: "猪心已用于人；打印肾脏在试验阶段" }, target: "stem", accent: "#5ddcff", tier: 4 },
  { key: "mito", name: { en: "Mitochondrial repair", zh: "线粒体修复" }, mech: { en: "Replace or edit damaged mitochondria; restore clean energy.", zh: "替换或编辑受损的线粒体；恢复洁净能量。" }, status: { en: "Mitochondrial transfer early; broad therapies later", zh: "线粒体转移处于早期；广谱疗法尚远" }, target: "mito", accent: "#f3d77c", tier: 3 },
  { key: "ai", name: { en: "AI-discovered drugs", zh: "AI 发现的药物" }, mech: { en: "Models read the molecular network and propose new geroprotectors.", zh: "模型读取分子网络，提出新的抗衰药物。" }, status: { en: "Accelerating yearly", zh: "逐年加速" }, target: "all", accent: "#5ddcff", tier: 2 },
];

/* ============================================================
   SECTION 4 — IDENTITY CONTINUITY
   (IdentityContinuity)
   ============================================================ */
export type Scenario = { key: string; name: Bi; setup: Bi; verdicts: { biological: Bi; pattern: Bi; bundle: Bi } };
export const IDENTITY_SCENARIOS: Scenario[] = [
  {
    key: "atoms", name: { en: "Atomic turnover", zh: "原子轮替" },
    setup: { en: "Most atoms in your body replace themselves every several years.", zh: "你身体里多数原子，每隔几年便自我替换。" },
    verdicts: {
      biological: { en: "Same person — continuous body, continuous life.", zh: "同一个人——连续的身体，连续的生命。" },
      pattern: { en: "Same person — the pattern is preserved.", zh: "同一个人——模式被保存。" },
      bundle: { en: "Same person — the bundle of experiences continues.", zh: "同一个人——经验之束在延续。" },
    },
  },
  {
    key: "sleep", name: { en: "Dreamless sleep", zh: "无梦的睡眠" },
    setup: { en: "Consciousness vanishes for hours and resumes in the same brain.", zh: "意识消失数小时，又在同一颗大脑中恢复。" },
    verdicts: {
      biological: { en: "Same person — biology never stopped.", zh: "同一个人——生物从未停止。" },
      pattern: { en: "Same person — pattern resumed.", zh: "同一个人——模式恢复了。" },
      bundle: { en: "Same person — the next experience belongs to the same bundle.", zh: "同一个人——下一段经验属于同一束。" },
    },
  },
  {
    key: "cryo", name: { en: "Cryonics revival", zh: "冷冻复活" },
    setup: { en: "Your brain is vitrified at death and restarted 200 years later in a new body.", zh: "你的大脑在死亡时被玻璃化，两百年后在一具新身体中重启。" },
    verdicts: {
      biological: { en: "Unclear — biological continuity was interrupted.", zh: "不明——生物连续性被打断。" },
      pattern: { en: "Same person — the pattern was preserved and restarted.", zh: "同一个人——模式被保存并重启。" },
      bundle: { en: "Same person if memory continues; the bundle reconnects.", zh: "若记忆延续，则是同一个人；束被重新接续。" },
    },
  },
  {
    key: "upload", name: { en: "Mind upload", zh: "心智上载" },
    setup: { en: "Your brain is scanned and run as a simulation. The original is destroyed in the scan.", zh: "你的大脑被扫描并作为仿真运行。原版在扫描中被毁。" },
    verdicts: {
      biological: { en: "You die. A copy lives.", zh: "你死了。一份拷贝在活。" },
      pattern: { en: "You live — substrate doesn't matter.", zh: "你活着——载体无关紧要。" },
      bundle: { en: "Probably you — the bundle continues, in new clothing.", zh: "大概是你——束在延续，换了衣裳。" },
    },
  },
  {
    key: "copy", name: { en: "Branching copy", zh: "分支拷贝" },
    setup: { en: "Your brain is scanned, the original survives, and the copy boots up too.", zh: "你的大脑被扫描，原版幸存，拷贝也启动了。" },
    verdicts: {
      biological: { en: "You are the original. The copy is a new person.", zh: "你是原版。拷贝是新人。" },
      pattern: { en: "You are both — and immediately diverge into two people.", zh: "你是两人——并立刻分叉为两个人。" },
      bundle: { en: "Ill-posed — the bundle theory cannot count to two.", zh: "提法不良——束理论数不到二。" },
    },
  },
  {
    key: "gradual", name: { en: "Gradual replacement", zh: "渐进替换" },
    setup: { en: "Neurons are replaced, one by one, with functional digital equivalents over years.", zh: "神经元被以功能等价的数字部件，逐颗、跨越数年地替换。" },
    verdicts: {
      biological: { en: "You slowly cease as biology is removed.", zh: "随生物学被移除，你缓慢地停止存在。" },
      pattern: { en: "You continue — there was never a discontinuity.", zh: "你在延续——从未有过断裂。" },
      bundle: { en: "You continue — the thread of experience never breaks.", zh: "你在延续——经验之线从未断开。" },
    },
  },
];

export type IdentityView = { key: "biological" | "pattern" | "bundle"; name: Bi; thesis: Bi };
export const IDENTITY_VIEWS: IdentityView[] = [
  { key: "biological", name: { en: "Biological", zh: "生物论" }, thesis: { en: "You are this specific living animal. End the animal, end you.", zh: "你是这一具特定的生物动物。动物终结，你便终结。" } },
  { key: "pattern", name: { en: "Pattern", zh: "模式论" }, thesis: { en: "You are the pattern of information that constitutes your mind. Preserve it, preserve you.", zh: "你是构成你心智的那个信息模式。保存它，便保存你。" } },
  { key: "bundle", name: { en: "Psychological bundle", zh: "心理之束" }, thesis: { en: "You are a chain of memories, intentions and experiences. As long as the chain reconnects, you continue.", zh: "你是记忆、意图与经验的一条链。只要链能重新接续，你便在延续。" } },
];

/* ============================================================
   SECTION 5 — CRYONICS / SUSPENSION
   (CryonicsChamber)
   ============================================================ */
export type CryoStage = { key: string; tempC: number; name: Bi; what: Bi; risk: Bi; accent: string };
export const CRYONICS_STAGES: CryoStage[] = [
  { key: "legal", tempC: 37, name: { en: "Legal death", zh: "法律死亡" }, what: { en: "Heart stops; brain still holds structure for minutes.", zh: "心脏停搏；大脑结构尚能维持数分钟。" }, risk: { en: "The clock starts.", zh: "时钟开始走动。" }, accent: "#ff89a4" },
  { key: "cool", tempC: 4, name: { en: "Rapid cooling", zh: "快速降温" }, what: { en: "Blood is cooled and oxygenated; metabolism slows to a crawl.", zh: "血液被降温与含氧；代谢慢到爬行。" }, risk: { en: "Ischemic damage accumulates each minute.", zh: "缺血损伤每一分钟在累积。" }, accent: "#5ddcff" },
  { key: "perfuse", tempC: -20, name: { en: "Cryoprotectant perfusion", zh: "低温保护剂灌注" }, what: { en: "Blood is replaced with cryoprotectants that prevent ice crystal formation.", zh: "血液被低温保护剂替换，以防止冰晶生成。" }, risk: { en: "Toxicity; uneven perfusion in distant tissue.", zh: "毒性；远端组织灌注不均。" }, accent: "#5ddcff" },
  { key: "vitrify", tempC: -130, name: { en: "Vitrification", zh: "玻璃化" }, what: { en: "Tissue becomes a glass-like solid — no crystals, structure preserved.", zh: "组织变成类玻璃的固体——无晶体，结构被保留。" }, risk: { en: "Cracking under thermal stress.", zh: "热应力下的开裂。" }, accent: "#f3d77c" },
  { key: "store", tempC: -196, name: { en: "Long-term storage", zh: "长期保存" }, what: { en: "Suspended in liquid nitrogen — metabolism effectively zero.", zh: "悬于液氮之中——代谢实际上为零。" }, risk: { en: "Centuries of institutional reliability.", zh: "需以世纪计的机构可靠性。" }, accent: "#f3d77c" },
  { key: "future", tempC: 37, name: { en: "Future revival", zh: "未来复活" }, what: { en: "Damage repaired molecule by molecule; pattern restarted.", zh: "损伤被逐分子修复；模式被重启。" }, risk: { en: "Speculative — requires medicine not yet imagined.", zh: "推测——需要尚未想象出的医学。" }, accent: "#4be3a3" },
];

export type CryoBet = { name: Bi; pro: Bi; con: Bi };
export const CRYONICS_BETS: CryoBet[] = [
  {
    name: { en: "Information persists", zh: "信息能持存" },
    pro: { en: "Structure of the connectome is what matters — and it survives vitrification.", zh: "关键的是连接组的结构——而它在玻璃化中得以幸存。" },
    con: { en: "Damage from ischemia and cryoprotectant toxicity may corrupt that structure beyond recovery.", zh: "缺血损伤与低温保护剂的毒性，可能使结构损坏到无法恢复。" },
  },
  {
    name: { en: "Future medicine catches up", zh: "未来医学能赶上" },
    pro: { en: "Molecular nanomedicine, in principle, can repair atom by atom.", zh: "分子纳米医学，原则上可以逐原子地修复。" },
    con: { en: "Even centuries may not be enough; the techniques may never exist.", zh: "即便数个世纪也可能不够；那些技术或许永不存在。" },
  },
  {
    name: { en: "Institutions hold", zh: "机构能维系" },
    pro: { en: "Modern cryonics organizations have continuous track records of decades.", zh: "现代冷冻保存机构已有数十年连续运作的记录。" },
    con: { en: "Holding tissue for two centuries is unprecedented institutional commitment.", zh: "把组织维持两个世纪，是史无前例的机构承诺。" },
  },
];

/* ============================================================
   SECTION 6 — DIGITAL MINDS
   (DigitalMindArchitecture)
   ============================================================ */
export type UploadPath = { key: string; name: Bi; how: Bi; preserves: Bi; problem: Bi; accent: string };
export const UPLOAD_PATHS: UploadPath[] = [
  {
    key: "simulation", name: { en: "Simulation", zh: "仿真" },
    how: { en: "A model is trained on enough data about you to behave like you, without scanning your brain.", zh: "以足够多关于你的数据训练一个模型，使它行为如你，而无需扫描你的大脑。" },
    preserves: { en: "Your outputs — what you would say, decide, write.", zh: "你的输出——你会说什么、决定什么、写什么。" },
    problem: { en: "No subjective continuity. A perfect zombie of you.", zh: "无主观连续性。一具完美的、属于你的僵尸。" },
    accent: "#5ddcff",
  },
  {
    key: "destructive", name: { en: "Destructive upload", zh: "破坏性上载" },
    how: { en: "The brain is scanned at the connectome level; tissue is destroyed in the scan; the model is started.", zh: "大脑在连接组级别被扫描；组织在扫描中被毁；模型被启动。" },
    preserves: { en: "The full pattern — every weight, every memory, in theory.", zh: "完整的模式——理论上每一个权重、每一段记忆。" },
    problem: { en: "Did you survive, or did a perfect copy boot up in your place?", zh: "你幸存了下来，还是一份完美的拷贝在你的位置上启动？" },
    accent: "#9986ff",
  },
  {
    key: "branching", name: { en: "Branching copy", zh: "分支拷贝" },
    how: { en: "Your brain is scanned non-destructively; you and the copy now both exist.", zh: "你的大脑被无损扫描；你与拷贝从此并存。" },
    preserves: { en: "Both pattern and original.", zh: "模式与原版皆得保存。" },
    problem: { en: "Two of you. Personal identity, for the first time, divides.", zh: "两个你。人格同一性，第一次发生了分裂。" },
    accent: "#ff89a4",
  },
  {
    key: "gradual", name: { en: "Gradual transition", zh: "渐进过渡" },
    how: { en: "Neurons are replaced, one by one, with functional digital equivalents over years.", zh: "神经元被以功能等价的数字部件，逐颗、跨越数年地替换。" },
    preserves: { en: "Continuous subjective experience throughout.", zh: "全过程中连续的主观经验。" },
    problem: { en: "Slow, expensive, and bets the project on every single transition.", zh: "缓慢、昂贵，并把整项工程押在每一次单独的过渡上。" },
    accent: "#4be3a3",
  },
  {
    key: "hybrid", name: { en: "Biological-digital hybrid", zh: "生物—数字混合" },
    how: { en: "Brain stays; capacity is augmented by tightly integrated machine substrate.", zh: "大脑保留；能力由紧耦合的机器载体增强。" },
    preserves: { en: "Continuity, while expanding the substrate.", zh: "保持连续性，同时扩张载体。" },
    problem: { en: "Where the brain stops and the machine starts becomes increasingly unclear.", zh: "大脑止于何处、机器起于何处，将日益不清。" },
    accent: "#f3d77c",
  },
];

export type DigitalLayer = { name: Bi; role: Bi };
export const DIGITAL_STACK: DigitalLayer[] = [
  { name: { en: "Sensors", zh: "传感器" }, role: { en: "Acquire structural and functional data from the brain.", zh: "从大脑获取结构与功能数据。" } },
  { name: { en: "Connectome", zh: "连接组" }, role: { en: "A complete wiring diagram of every neuron and synapse.", zh: "每个神经元与突触的完整布线图。" } },
  { name: { en: "Neural model", zh: "神经模型" }, role: { en: "Simulated dynamics — how each neuron fires and learns.", zh: "被仿真的动力学——每个神经元如何放电、如何学习。" } },
  { name: { en: "Embodiment", zh: "具身" }, role: { en: "A virtual or robotic body so the mind has something to be in.", zh: "一个虚拟或机器人的身体，让心智有所栖。" } },
  { name: { en: "Identity layer", zh: "身份层" }, role: { en: "Legal, social, and economic protocols for digital persons.", zh: "数字人格的法律、社会与经济协议。" } },
];

/* ============================================================
   SECTION 7 — NANOMEDICINE
   (Nanomedicine)
   ============================================================ */
export type Nanobot = { key: string; name: Bi; job: Bi; target: Bi; accent: string };
export const NANO_BOTS: Nanobot[] = [
  { key: "scout", name: { en: "Scout", zh: "侦察机" }, job: { en: "Patrols the bloodstream and reports damage in real time.", zh: "巡查血流，实时上报损伤。" }, target: { en: "Detection", zh: "侦测" }, accent: "#5ddcff" },
  { key: "splicer", name: { en: "DNA splicer", zh: "DNA 拼接机" }, job: { en: "Finds double-strand breaks and rejoins them precisely.", zh: "找到双链断裂，并精确接合。" }, target: { en: "Genomic stability", zh: "基因组稳定" }, accent: "#9986ff" },
  { key: "scrubber", name: { en: "Plaque scrubber", zh: "斑块清扫机" }, job: { en: "Dissolves misfolded protein aggregates without harming healthy tissue.", zh: "溶解错折叠蛋白聚集体，而不伤健康组织。" }, target: { en: "Proteostasis", zh: "蛋白稳态" }, accent: "#ff89a4" },
  { key: "senolytic", name: { en: "Senolytic drone", zh: "祛衰无人机" }, job: { en: "Identifies senescent cells and triggers their orderly removal.", zh: "识别衰老细胞，触发其有序清除。" }, target: { en: "Senescence", zh: "衰老" }, accent: "#f3d77c" },
  { key: "mito", name: { en: "Mitochondria mechanic", zh: "线粒体机师" }, job: { en: "Replaces or repairs leaking mitochondria, restoring clean ATP.", zh: "替换或修复渗漏的线粒体，恢复洁净 ATP。" }, target: { en: "Energy", zh: "能量" }, accent: "#f3d77c" },
  { key: "vasoclear", name: { en: "Vascular sweeper", zh: "血管清扫机" }, job: { en: "Clears arterial plaque and restores flow.", zh: "清除动脉斑块，恢复血流。" }, target: { en: "Cardiovascular", zh: "心血管" }, accent: "#ff89a4" },
  { key: "neuro", name: { en: "Neural maintainer", zh: "神经维护机" }, job: { en: "Refreshes synapses and removes brain waste in real time.", zh: "刷新突触，实时清除脑部废物。" }, target: { en: "Cognition", zh: "认知" }, accent: "#9986ff" },
  { key: "factory", name: { en: "On-demand pharmacy", zh: "按需药房" }, job: { en: "Synthesizes a drug exactly where, and only when, it's needed.", zh: "在恰当的位置、仅在需要时合成药物。" }, target: { en: "Pharmacology", zh: "药学" }, accent: "#4be3a3" },
];

/* ============================================================
   SECTION 8 — IMMORTALITY IN MYTH / RELIGION
   (ImmortalityMythologies)
   ============================================================ */
export type Tradition = { key: string; name: Bi; region: Bi; how: Bi; substrate: Bi; thread: Bi; accent: string };
export const IMMORTALITY_TRADITIONS: Tradition[] = [
  {
    key: "dao", name: { en: "Daoist immortals", zh: "道家仙人" }, region: { en: "China · 4th c. BCE→", zh: "中国 · 公元前 4 世纪→" },
    how: { en: "Alchemy, breathwork, diet, meditation; the body refined into something more enduring.", zh: "炼丹、行气、饮食、坐忘；将身体提炼为更为持久之物。" },
    substrate: { en: "Refined body", zh: "炼化的身体" },
    thread: { en: "Continuity through transformation of the self.", zh: "通过自我转化实现延续。" }, accent: "#f3d77c",
  },
  {
    key: "buddhist", name: { en: "Buddhist rebirth", zh: "佛家轮回" }, region: { en: "India · 5th c. BCE→", zh: "印度 · 公元前 5 世纪→" },
    how: { en: "Karma carries forward across lives; the goal is not endless living but release from cycle.", zh: "业力跨生延续；目标不是无尽地活，而是从循环中解脱。" },
    substrate: { en: "Continuity of karma, not self", zh: "业的延续，而非自我" },
    thread: { en: "Continuity without a permanent self.", zh: "在没有恒常自我的前提下的延续。" }, accent: "#9986ff",
  },
  {
    key: "egypt", name: { en: "Egyptian preservation", zh: "古埃及的保存" }, region: { en: "Egypt · 3000 BCE→", zh: "埃及 · 公元前 3000 年→" },
    how: { en: "Mummification preserved the body so the ka, soul-double, could return.", zh: "木乃伊保存身体，好让灵魂副本「卡」得以回返。" },
    substrate: { en: "Preserved body + ritual", zh: "被保存的身体 + 仪轨" },
    thread: { en: "The original earliest 'cryonics' bet.", zh: "最早的一次「冷冻保存式」赌注。" }, accent: "#5ddcff",
  },
  {
    key: "christian", name: { en: "Christian eternal life", zh: "基督教永生" }, region: { en: "Mediterranean · 1st c. CE→", zh: "地中海 · 公元 1 世纪→" },
    how: { en: "The soul relocates to a different realm; bodily resurrection at the end of time.", zh: "灵魂迁往另一国度；时间尽头的肉身复活。" },
    substrate: { en: "Soul + transcendent realm", zh: "灵魂 + 超越界域" },
    thread: { en: "Continuity by leaving the biological substrate.", zh: "通过离开生物载体实现延续。" }, accent: "#ff89a4",
  },
  {
    key: "alchemy", name: { en: "Alchemy", zh: "炼金术" }, region: { en: "Eurasia · 2000 BCE→17th c.", zh: "欧亚 · 公元前 2000 年→17 世纪" },
    how: { en: "Search for a Philosopher's Stone or elixir that dissolves the boundary of mortality.", zh: "寻找溶解凡尘边界的「贤者之石」或灵药。" },
    substrate: { en: "Transmuted matter", zh: "被嬗变的物质" },
    thread: { en: "Direct ancestor of pharmaceutical longevity science.", zh: "药物长寿科学的直接祖先。" }, accent: "#f3d77c",
  },
  {
    key: "fedorov", name: { en: "Russian Cosmism", zh: "俄国宇宙主义" }, region: { en: "Russia · 19th–20th c.", zh: "俄国 · 19–20 世纪" },
    how: { en: "Fedorov: a 'Common Task' to resurrect all the dead using future science.", zh: "费多罗夫：以未来科学复活所有死者的「共同任务」。" },
    substrate: { en: "Engineered cosmos", zh: "被工程化的宇宙" },
    thread: { en: "First clearly technological immortality program.", zh: "第一项明确意义上的技术性永生纲领。" }, accent: "#5ddcff",
  },
  {
    key: "transhuman", name: { en: "Transhumanism", zh: "超人类主义" }, region: { en: "Global · late 20th c.→", zh: "全球 · 20 世纪末→" },
    how: { en: "Use biotech, AI and computation to overcome biological limits.", zh: "运用生物技术、AI 与计算，超越生物极限。" },
    substrate: { en: "Engineered + digital", zh: "工程化的 + 数字的" },
    thread: { en: "The myths' newest dialect — now with engineering.", zh: "古老神话的最新方言——这次配有工程。" }, accent: "#4be3a3",
  },
];

/* ============================================================
   SECTION 9 — SOCIETY UNDER LONGEVITY
   (LongevitySociety)
   ============================================================ */
export type SocietyMetric = { key: string; name: Bi; gloss: Bi; baseline: number; longevity: number; immortal: number; accent: string };
export const SOCIETY_METRICS: SocietyMetric[] = [
  { key: "innov", name: { en: "Innovation rate", zh: "创新速率" }, gloss: { en: "How fast new ideas displace old ones.", zh: "新观念取代旧观念的速度。" }, baseline: 70, longevity: 55, immortal: 28, accent: "#5ddcff" },
  { key: "inherit", name: { en: "Wealth circulation", zh: "财富流通" }, gloss: { en: "How often capital changes hands between generations.", zh: "资本在代际间易手的频率。" }, baseline: 65, longevity: 45, immortal: 18, accent: "#f3d77c" },
  { key: "power", name: { en: "Power turnover", zh: "权力轮替" }, gloss: { en: "How often leaders leave and new ones take over.", zh: "领袖卸任、新人接任的频率。" }, baseline: 60, longevity: 38, immortal: 12, accent: "#ff89a4" },
  { key: "mobility", name: { en: "Social mobility", zh: "社会流动" }, gloss: { en: "How possible it is to rise from where you started.", zh: "从起点向上攀升的可能性。" }, baseline: 55, longevity: 42, immortal: 22, accent: "#9986ff" },
  { key: "inequality", name: { en: "Inequality risk", zh: "不平等风险" }, gloss: { en: "How extreme the gap becomes between haves and have-nots.", zh: "拥有者与未拥有者之间差距的极端程度。" }, baseline: 50, longevity: 70, immortal: 92, accent: "#ff89a4" },
  { key: "wisdom", name: { en: "Accumulated wisdom", zh: "积累的智慧" }, gloss: { en: "Time horizons widen; long memory becomes possible.", zh: "时间视野拓宽；长记忆成为可能。" }, baseline: 50, longevity: 72, immortal: 86, accent: "#4be3a3" },
  { key: "carrying", name: { en: "Population pressure", zh: "人口压力" }, gloss: { en: "Strain on resources as fewer leave and as many arrive.", zh: "离开者更少、抵达者一样多时对资源的压力。" }, baseline: 50, longevity: 76, immortal: 95, accent: "#ff89a4" },
  { key: "meaning", name: { en: "Meaning of finitude", zh: "有限的意义" }, gloss: { en: "Mortality has structured every philosophy. Remove it — what fills the space?", zh: "死亡曾结构化每一种哲学。把它移除——什么会填补那个空位？" }, baseline: 50, longevity: 48, immortal: 35, accent: "#9986ff" },
];

export type Distribution = { key: string; name: Bi; note: Bi };
export const SOCIETY_DISTRIBUTIONS: Distribution[] = [
  { key: "elite", name: { en: "Elite-only", zh: "仅限精英" }, note: { en: "Therapies cost millions; available to a small fraction.", zh: "疗法以百万计；仅极少数人可得。" } },
  { key: "tiered", name: { en: "Tiered access", zh: "分层准入" }, note: { en: "Different lifespan ceilings by class or nation.", zh: "依阶级或国别而不同的寿命上限。" } },
  { key: "universal", name: { en: "Universal", zh: "普惠" }, note: { en: "Available to anyone, the way vaccines became routine.", zh: "对每个人可得，如同疫苗成为常规。" } },
];

/* ============================================================
   SECTION 10 — UNIFIED: BIG QUESTIONS
   ============================================================ */
export type BigQ = { q: Bi; lens: Bi };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Is death a law of physics, or a property of biology?", zh: "死亡，是物理定律，还是生物学的属性？" }, lens: { en: "Thermodynamics permits arbitrarily long-lived structures, given enough free energy and maintenance.", zh: "热力学允许任意长寿的结构存在——只要有足够的自由能与维护。" } },
  { q: { en: "If a perfect copy of you is made, are there two of you?", zh: "若做出一份完美的你，是否就有两个你？" }, lens: { en: "Personal identity may not be a fact in the world; it may be a convention we apply to certain patterns.", zh: "人格同一性可能并非世界中的一项事实；它可能是我们施加于某些模式之上的约定。" } },
  { q: { en: "Should aging be classified as a disease?", zh: "衰老应否被分类为疾病？" }, lens: { en: "It would unlock research funding, but redraws the line between treatment and enhancement.", zh: "这会释放研究资金，但重新划定治疗与增强之间的边界。" } },
  { q: { en: "Who would, and would not, get to live for centuries?", zh: "谁能、又谁不能活到数个世纪？" }, lens: { en: "If radical longevity arrives gradient by income, it could lock in inequality across generations that never end.", zh: "若激进长寿沿收入梯度抵达，它可能跨代锁定不平等——而这些世代不会终结。" } },
  { q: { en: "Can a brain that never dies still grow?", zh: "一颗永不死去的大脑，还能成长吗？" }, lens: { en: "Plasticity may be finite; identity itself may need turnover to keep being itself.", zh: "可塑性可能是有限的；身份本身也许需要轮替，才能继续作为自己。" } },
  { q: { en: "Does meaning require finitude?", zh: "意义需要有限性吗？" }, lens: { en: "Much of philosophy and religion presumes a closing door. What stays meaningful when the door does not close?", zh: "许多哲学与宗教都预设了一扇关上的门。当那扇门不再关闭，什么仍能保有意义？" } },
];

/* ============================================================
   META-MODEL — LIFE CONTINUITY (8 terms)
   Life Continuity =
     Information Preservation + Biological Repair + Energy Availability +
     Consciousness Stability + Entropy Resistance + Memory Persistence +
     Adaptive Intelligence + Structural Maintenance
   (LifeContinuityModel — interactive radar)
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; biological: number; engineered: number; digital: number };
export const CAPACITIES: Capacity[] = [
  { sym: "I", name: { en: "Information Preservation", zh: "信息保存" }, gloss: { en: "How faithfully the pattern that constitutes you persists.", zh: "构成你的那个模式被保存得有多忠实。" }, biological: 55, engineered: 78, digital: 92 },
  { sym: "B", name: { en: "Biological Repair", zh: "生物修复" }, gloss: { en: "How completely damage is repaired before it compounds.", zh: "损伤在叠加之前被修复得有多彻底。" }, biological: 50, engineered: 88, digital: 30 },
  { sym: "E", name: { en: "Energy Availability", zh: "能量可得" }, gloss: { en: "Free energy to do maintenance work indefinitely.", zh: "用以无限期开展维护工作的自由能。" }, biological: 60, engineered: 76, digital: 84 },
  { sym: "C", name: { en: "Consciousness Stability", zh: "意识稳定" }, gloss: { en: "Whether subjective experience continues without rupture.", zh: "主观经验是否在无断裂的情况下延续。" }, biological: 72, engineered: 80, digital: 50 },
  { sym: "S", name: { en: "Entropy Resistance", zh: "熵的抵抗" }, gloss: { en: "How much disorder the system can absorb without losing structure.", zh: "系统在不丢失结构的前提下能吸收多少无序。" }, biological: 45, engineered: 72, digital: 86 },
  { sym: "M", name: { en: "Memory Persistence", zh: "记忆持存" }, gloss: { en: "Long-term retention of what you have lived and learned.", zh: "对你所经历与所学的长期保留。" }, biological: 58, engineered: 75, digital: 95 },
  { sym: "A", name: { en: "Adaptive Intelligence", zh: "适应性智能" }, gloss: { en: "Capacity to respond to new threats and new environments.", zh: "应对新威胁与新环境的能力。" }, biological: 68, engineered: 80, digital: 88 },
  { sym: "T", name: { en: "Structural Maintenance", zh: "结构维护" }, gloss: { en: "Continuous repair of the body or its functional analog.", zh: "对身体或其功能等价物的持续修复。" }, biological: 52, engineered: 85, digital: 78 },
];

export type Profile = { key: "biological" | "engineered" | "digital"; name: Bi; note: Bi };
export const PROFILES: Profile[] = [
  { key: "biological", name: { en: "Biological human", zh: "生物人类" }, note: { en: "The substrate we evolved with — fragile, embodied, capped at about a century.", zh: "我们与之共同进化的载体——脆弱、有具身、上限约一个世纪。" } },
  { key: "engineered", name: { en: "Engineered human", zh: "工程化人类" }, note: { en: "Biology kept, but reinforced: edited genes, regenerated tissue, nanomaintenance.", zh: "保留生物，但被强化：编辑过的基因、被再生的组织、纳米维护。" } },
  { key: "digital", name: { en: "Digital / hybrid mind", zh: "数字 / 混合心智" }, note: { en: "Pattern preserved across substrates, with subjective continuity as the open question.", zh: "模式跨载体被保存，主观连续性作为悬而未决的问题。" } },
];

/* ============================================================
   RECURSIVE IMMORTALITY ENGINE — one principle, every substrate
   preserve the pattern, from atom to post-biological civilization
   (ImmortalityRecursion)
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "atom", name: { en: "Atoms", zh: "原子" }, scale: { en: "10⁻¹⁰ m · matter", zh: "10⁻¹⁰ 米 · 物质" }, move: { en: "Identical particles are interchangeable. Continuity cannot live here; only patterns above can.", zh: "全同粒子可彼此互换。延续无法栖于此层；只有更高的模式才能。" }, color: "#5ddcff" },
  { k: "molecule", name: { en: "Molecules · DNA", zh: "分子 · DNA" }, scale: { en: "10⁻⁹ m · code", zh: "10⁻⁹ 米 · 编码" }, move: { en: "DNA is read, proofread, and patched. The first layer where 'self-as-pattern' is actively maintained.", zh: "DNA 被读取、校对、修补。这是首个主动维护「作为模式的自我」的层。" }, color: "#4be3a3" },
  { k: "cell", name: { en: "Cells", zh: "细胞" }, scale: { en: "10⁻⁵ m · life-unit", zh: "10⁻⁵ 米 · 生命单元" }, move: { en: "Cells repair, divide, replace and apoptose. Death of cells is part of how the body stays alive.", zh: "细胞修复、分裂、替换、凋亡。细胞之死，是身体延续的方式之一。" }, color: "#4be3a3" },
  { k: "tissue", name: { en: "Tissues & organs", zh: "组织与器官" }, scale: { en: "10⁻³–10⁰ m · systems", zh: "10⁻³–10⁰ 米 · 系统" }, move: { en: "Stem cells refill what wears out. When the reserve runs dry, organs begin to fail.", zh: "干细胞填补磨损。储备见底时，器官开始衰竭。" }, color: "#f3d77c" },
  { k: "body", name: { en: "Body", zh: "身体" }, scale: { en: "10⁰ m · individual", zh: "10⁰ 米 · 个体" }, move: { en: "Biology reaches an evolved ceiling around a century — its design point, not its theoretical limit.", zh: "生物在大约一百年触及其进化天花板——那是它的设计点，而非理论极限。" }, color: "#f3d77c" },
  { k: "augmented", name: { en: "Augmented body", zh: "被增强的身体" }, scale: { en: "engineered tissue", zh: "工程化组织" }, move: { en: "Gene editing, senolytics, replacement organs and nanomaintenance push the ceiling higher.", zh: "基因编辑、祛衰药物、替换器官与纳米维护，把天花板推高。" }, color: "#f3d77c" },
  { k: "preserve", name: { en: "Preservation", zh: "保存" }, scale: { en: "vitrified · paused", zh: "玻璃化 · 暂停" }, move: { en: "When biology fails, the structure is preserved — a deferred bet on future medicine.", zh: "当生物失败时，结构被保存——一次对未来医学的延期下注。" }, color: "#5ddcff" },
  { k: "hybrid", name: { en: "Biological–digital hybrid", zh: "生物—数字混合" }, scale: { en: "augmented mind", zh: "被增强的心智" }, move: { en: "Brain stays, capacity grows. The substrate becomes more than biology alone.", zh: "大脑保留，能力增长。载体不再仅是生物。" }, color: "#9986ff" },
  { k: "digital", name: { en: "Digital mind", zh: "数字心智" }, scale: { en: "pattern in silicon", zh: "硅基中的模式" }, move: { en: "If subjective continuity transfers, biology becomes a phase, not a requirement.", zh: "若主观连续性可迁移，生物便成了一个阶段，而非一项要求。" }, color: "#9986ff" },
  { k: "civilization", name: { en: "Civilization", zh: "文明" }, scale: { en: "10⁷ minds · culture", zh: "10⁷ 心智 · 文化" }, move: { en: "Knowledge, institutions and language preserve patterns longer than any individual life.", zh: "知识、制度与语言所保存的模式，比任何个体之生命都长。" }, color: "#5ddcff" },
  { k: "post", name: { en: "Post-biological civilization", zh: "后生物文明" }, scale: { en: "open horizon", zh: "敞开的视域" }, move: { en: "Intelligence persists in whichever substrate, on whichever world, the second law has not yet caught.", zh: "智能在第二定律尚未追上的任何载体、任何世界中持续存在。" }, color: "#f3d77c" },
];
