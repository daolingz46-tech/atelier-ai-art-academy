export interface TutorialStep {
  number: string;
  title: string;
  detail: string;
  tip?: string;
}

export interface TutorialItem {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  softwareUsed: string[];
  aiTools: string[];
  testedTime: string;
  realCost: string;
  difficulty: "新手友好" | "进阶实战";
  publishedAt: string;
  summary: string;
  beforeMetrics: {
    label: string;
    time: string;
    pain: string;
    output: string;
  };
  afterMetrics: {
    label: string;
    time: string;
    gain: string;
    output: string;
  };
  steps: TutorialStep[];
  pitfalls: string[];
}

export const TUTORIAL_LIST: TutorialItem[] = [
  {
    slug: "poster-to-editable-psd-svg",
    index: "01",
    title: "展板/海报转可编辑 PSD & SVG：彻底解决 AI 出图“字不能改”",
    subtitle: "Photopea + Inkscape + AI 分层重构实战（闲鱼高频复购工作流拆解）",
    category: "平面与展板",
    softwareUsed: ["Photopea（免费网页）", "Inkscape（开源）", "Figma 教育版"],
    aiTools: ["AI 布局生成", "智能文字擦除与分层", "矢量路径追踪"],
    testedTime: "25 分钟 / 张",
    realCost: "0 ~ 0.5 元（视算力接口）",
    difficulty: "新手友好",
    publishedAt: "2026-11-26",
    summary:
      "美院交展板最崩溃的瞬间：AI 生成的海报版式很高级，但中文字全是乱码，老师让改一行副标题就得重做。这篇用纯免费软件，手把手拆解如何把一张平图拆成“背景 + 矢量图形 + 可编辑文字层”的标准交稿文件。",
    beforeMetrics: {
      label: "传统纯手搓 / 死图硬修",
      time: "6–10 小时熬夜",
      pain: "找参考半天，AI 出图文字乱码改不了，PS 仿制图章修到眼睛花。",
      output: "单层 JPG 死图，老师提一句修改意见直接推倒重来。",
    },
    afterMetrics: {
      label: "免费软件 × AI 分层流",
      time: "25 分钟出可改终稿",
      gain: "主视觉保留 AI 高级感，文字和色块全部独立分层，改稿只需 30 秒。",
      output: "标准分层 PSD + 无损放大 SVG，直接进印刷店不糊图。",
    },
    steps: [
      {
        number: "01",
        title: "先定网格，再让 AI 专心负责“视觉底图”",
        detail:
          "不要指望 AI 一次吐出完美的中文排版。生成提示词里明确要求「留出顶部/左下角大面积呼吸留白、无文字（no text）」，拿到构图、光影和主视觉最好的底图。",
        tip: "这一步省掉 80% 的后期修字时间，底图越干净，后面排版越像大师海报。",
      },
      {
        number: "02",
        title: "用 Inkscape 把关键图形/图标转为无损 SVG",
        detail:
          "将底图里的几何图形、印章或装饰符号拖入开源的 Inkscape，执行「路径 → 临摹位图（Trace Bitmap）」，选择多色扫描或边缘检测，导出纯矢量 SVG，拉到 A0 展板也不会发虚。",
      },
      {
        number: "03",
        title: "在 Photopea 里分层重组，建立可编辑文字层",
        detail:
          "浏览器打开 Photopea，导入高清底图与 SVG 矢量元素。使用免费商用字体（思源黑体 / 思源宋体）重建标题、副标题与正文信息层，按瑞士网格对齐，最后直接导出 PSD 源文件。",
        tip: "导出前把文字层全部归入一个「TEXT_EDITABLE」文件夹，交作业或发给甲方改字一目了然。",
      },
      {
        number: "04",
        title: "印刷前检查：分辨率与出血位",
        detail:
          "如果原图分辨率偏低，先走一次开源 2x/4x 超分再进 Photopea；CMYK 印刷展板记得在四周留出 3mm 出血，避免裁切掉边缘文字。",
      },
    ],
    pitfalls: [
      "不要直接拿 AI 生成的乱码中文字去硬修，直接擦除重建字体层比修字快 10 倍。",
      "微信发送 PSD 文件给电脑时记得选「原文件」，用手机浏览器下载时优先复制链接到系统浏览器。",
    ],
  },
  {
    slug: "muse-ai-video-davinci-workflow",
    index: "02",
    title: "数媒作业救星：Muse AI 视频 + 达芬奇免费版，1 小时出电影感短片",
    subtitle: "零拍摄预算也能做出高完成度的概念短片、片头与动态海报",
    category: "数媒与视频",
    softwareUsed: ["DaVinci Resolve（免费版）", "Krita（分镜草图）"],
    aiTools: ["Muse AI 视频工作流", "首尾帧控制"],
    testedTime: "60 分钟 / 30 秒成片",
    realCost: "约 3 ~ 8 元算力成本",
    difficulty: "新手友好",
    publishedAt: "2026-11-24",
    summary:
      "数媒专业做课程短片或比赛宣传片，最缺的是设备、场地和演员。实测用 Krita 画极简构图草图定镜头，用 AI 视频工作流生成高质感动态片段，最后进达芬奇免费版统一胶片调色和音效，成片质感直接拉满。",
    beforeMetrics: {
      label: "传统实拍 / 纯 AE 关键帧",
      time: "3–5 天统筹+剪辑",
      pain: "借器材、约同学、天气不好重拍，后期抠像调色电脑直接卡死。",
      output: "画面风格割裂，截止前一夜匆忙交稿。",
    },
    afterMetrics: {
      label: "Muse AI × 达芬奇免费版",
      time: "1 小时跑通完整成片",
      gain: "用首尾帧锁死运镜方向，达芬奇节点调色一键统一全片电影色调。",
      output: "1080P/4K 电影感短片，可直接用于比赛投稿与个人作品集。",
    },
    steps: [
      {
        number: "01",
        title: "写 6 格微脚本，每个镜头只做 1 个动作",
        detail:
          "AI 视频最怕一段话里塞三个镜头动作。把 30 秒短片拆成 6 个 5 秒镜头（远景建置 → 中景主体 → 特写材质 → 慢推收尾），每段只描述单一运镜。",
      },
      {
        number: "02",
        title: "先定统一风格关键帧，再用 AI 转动态",
        detail:
          "先生成同一套色板与光影规则的 6 张静态关键帧，确保画面像同一部片子；再通过 Muse AI 视频工作流按首帧生成动态素材。",
        tip: "人物特写尽量降低运动幅度参数，能大幅减少画面崩坏。",
      },
      {
        number: "03",
        title: "导入 DaVinci Resolve 免费版做节奏与统一调色",
        detail:
          "把 6 段素材放进达芬奇时间线，按音乐鼓点掐掉 AI 视频末尾容易变形的 0.5 秒；在调色页给整条轨道加一个统一的胶片颗粒与对比度曲线，AI 塑料感立刻消失。",
      },
    ],
    pitfalls: [
      "切忌把不同色温的 AI 片段直接拼接，进达芬奇加一层全局 LUT 或统一色温是消除“廉价 AI 味”的关键。",
      "达芬奇免费版导出 MP4 时勾选 H.264，码率限制在 15000 Kb/s 左右，画质清且体积小。",
    ],
  },
  {
    slug: "blender-ai-product-render",
    index: "03",
    title: "产品设计快题提速：Blender 开源白模 + AI 光影材质实测",
    subtitle: "告别通宵调渲染器，30 分钟产出 4 套高质感方案效果图",
    category: "产品与3D",
    softwareUsed: ["Blender（开源免费）", "Photopea（后期合成）"],
    aiTools: ["白模线稿控制", "多材质光影迭代"],
    testedTime: "35 分钟 / 套方案",
    realCost: "0 ~ 2 元",
    difficulty: "进阶实战",
    publishedAt: "2026-11-22",
    summary:
      "产品设计课上，老师最常说“多出几版材质和配色看看”。以前用 KeyShot / C4D 渲染一版就要等半小时，现在在 Blender 里搭好精准结构白模，直接把线稿与深度图喂给 AI 批量试错材质光影，确定方向后再精修出图。",
    beforeMetrics: {
      label: "纯本地渲染反复试错",
      time: "4–6 小时 / 套",
      pain: "笔记本显卡风扇起飞，换个磨砂金属或亚克力材质又要重新等渲染。",
      output: "时间不够只敢交 1 版保守配色。",
    },
    afterMetrics: {
      label: "Blender 白模 × AI 材质探索",
      time: "35 分钟出 4 套方案",
      gain: "几何比例 100% 忠于自己的建模，同时快速验证 4 种 CMF 材质组合。",
      output: "结构严谨、光影高级的多方案汇报展板。",
    },
    steps: [
      {
        number: "01",
        title: "Blender 快速搭出精准大形与摄像机视角",
        detail:
          "不需要在初期就贴复杂贴图。确定好产品倒角、比例与经典 3/4 展示视角，导出「白模阴影图」和「Freestyle 线稿图」。",
      },
      {
        number: "02",
        title: "锁定结构，批量生成 4 套 CMF 材质方案",
        detail:
          "用结构线稿锁死产品外形不走样，分别测试「阳极氧化铝」「半透明磨砂亚克力」「再生纸浆纹理」「复古工业漆」4 组材质光影，挑出最出彩的 1 组。",
      },
      {
        number: "03",
        title: "回到 Photopea 加局部标注与爆炸图排版",
        detail:
          "在 Photopea 里补上尺寸标注线、CMF 色卡圆点与设计说明文字，一份能直接拿高分的专业产品展板就完成了。",
      },
    ],
    pitfalls: [
      "永远用自己的 3D 白模控制结构！纯文生图出来的产品经不起老师追问“这里怎么开模、怎么装配”。",
    ],
  },
  {
    slug: "krita-ai-fashion-illustration",
    index: "04",
    title: "服装与插画系：Krita 手绘草图 + AI 面料质感细化，保留个人画风",
    subtitle: "不丢原创手绘灵魂，用 AI 帮你搞定最耗时的面料褶皱与配色测试",
    category: "服装与插画",
    softwareUsed: ["Krita（开源免费）"],
    aiTools: ["草图上色辅助", "面料肌理生成"],
    testedTime: "40 分钟 / 系列 3 套",
    realCost: "0 ~ 1 元",
    difficulty: "新手友好",
    publishedAt: "2026-11-20",
    summary:
      "很多服装和插画同学排斥 AI，是因为怕画面变成千篇一律的“网红脸”。正确姿势是：审美、廓形、人体动态完全由你在 Krita 里手绘掌控，只把重复性最高的面料肌理、光影铺底交给 AI，最后自己手绘收口。",
    beforeMetrics: {
      label: "纯手绘细化全系列",
      time: "2–3 天 / 系列",
      pain: "画完廓形已经筋疲力尽，丝绸、粗花呢、牛仔褶皱细化到崩溃。",
      output: "后面几套经常草草收尾，系列完成度不统一。",
    },
    afterMetrics: {
      label: "Krita 手绘主导 × AI 肌理协同",
      time: "40 分钟完成 3 套精绘",
      gain: "100% 保留个人线条审美与服装廓形，面料质感真实细腻。",
      output: "兼具手绘温度与商业精度的系列效果图。",
    },
    steps: [
      {
        number: "01",
        title: "在 Krita 画干净的廓形线稿 + 平涂大色块",
        detail:
          "新建线稿层和固有色层，把服装剪裁结构、省道和主色调明确画出来，这一步决定了作品的原创度。",
      },
      {
        number: "02",
        title: "用低重绘幅度生成面料质感与体积光影",
        detail:
          "将线稿与色块图送入 AI，严格控制低重绘权重，指定「粗花呢」「重磅垂感真丝」「水洗丹宁」等具体面料关键词。",
      },
      {
        number: "03",
        title: "拖回 Krita 叠加原线稿并手绘高光收口",
        detail:
          "把 AI 生成的质感图放在原线稿层下方，调整正片叠底与不透明度，用 Krita 铅笔/干画笔笔刷补几笔利落的手绘线条，高级感立刻出来。",
      },
    ],
    pitfalls: [
      "重绘幅度不要拉太高，否则服装剪裁结构会被 AI 擅自改掉，导致和打版图对不上。",
    ],
  },
];
