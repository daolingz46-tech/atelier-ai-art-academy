export type SoftwareCategory =
  | "全部"
  | "平面与展板"
  | "数媒与视频"
  | "产品与3D"
  | "服装与插画";

export type LicenseType = "开源免费" | "学生教育版免费" | "官网免费版";

export interface SoftwareItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  category: Exclude<SoftwareCategory, "全部">;
  license: LicenseType;
  replaces: string;
  platforms: string[];
  summary: string;
  aiCombo: string;
  installTip: string;
  officialUrl: string;
  relatedTutorialSlug?: string;
  featured?: boolean;
}

export const SOFTWARE_LIST: SoftwareItem[] = [
  {
    id: "blender",
    index: "01",
    name: "Blender",
    subtitle: "全能三维建模 / 渲染 / 动画套件",
    category: "产品与3D",
    license: "开源免费",
    replaces: "平替 Cinema 4D / Maya",
    platforms: ["Windows", "macOS", "Linux"],
    summary:
      "工业级开源三维软件，产品渲染、空间展陈、数媒动画全能打，插件生态极度丰富，不用再四处找破解包。",
    aiCombo: "搭配 AI 生成三视图/材质贴图，白模阶段直接出光影渲染参考，作业建模效率翻倍。",
    installTip: "官网直接下载 LTS 长期支持版，中文界面在 Edit → Preferences → Interface 中一键切换。",
    officialUrl: "https://www.blender.org/download/",
    relatedTutorialSlug: "blender-ai-product-render",
    featured: true,
  },
  {
    id: "figma-edu",
    index: "02",
    name: "Figma 教育版",
    subtitle: "UI / 展板排版 / 团队协作神器",
    category: "平面与展板",
    license: "学生教育版免费",
    replaces: "平替 Adobe XD / 部分 AI 排版",
    platforms: ["Web 网页", "Windows", "macOS"],
    summary:
      "高校学生凭学信网或校园邮箱可免费申请 Professional 教育版，无限画布做课程展板、作品集和小组汇报极其丝滑。",
    aiCombo: "结合 AI 生成的高清局部素材与矢量图标，用自动布局 15 分钟排出高级感瑞士网格展板。",
    installTip: "先注册账号再访问教育认证页，上传学生证或学信网在线验证报告即可秒过。",
    officialUrl: "https://www.figma.com/education/",
    relatedTutorialSlug: "poster-to-editable-psd-svg",
    featured: true,
  },
  {
    id: "photopea",
    index: "03",
    name: "Photopea",
    subtitle: "浏览器里的轻量 Photoshop",
    category: "平面与展板",
    license: "官网免费版",
    replaces: "平替 Adobe Photoshop",
    platforms: ["Web 网页（免安装）"],
    summary:
      "打开浏览器就能直接读写 PSD / AI / Sketch 文件，快捷键与图层逻辑和 PS 几乎一致，轻薄本和机房电脑救星。",
    aiCombo: "配合 AI 展板转可编辑 PSD/SVG 工作流，直接在线修改文字、替换局部元素并导出高清印刷稿。",
    installTip: "无需下载安装，支持 PWA 添加到桌面，离线也能正常打开编辑本地 PSD。",
    officialUrl: "https://www.photopea.com/",
    relatedTutorialSlug: "poster-to-editable-psd-svg",
    featured: true,
  },
  {
    id: "davinci-resolve",
    index: "04",
    name: "DaVinci Resolve",
    subtitle: "电影级剪辑 / 调色 / 特效合成",
    category: "数媒与视频",
    license: "官网免费版",
    replaces: "平替 Premiere Pro / After Effects",
    platforms: ["Windows", "macOS", "Linux"],
    summary:
      "免费版几乎没有水印和功能阉割，调色行业标准，数媒专业交短片作业、做毕业设计宣传片的首选工具。",
    aiCombo: "用 Muse / AI 视频工具生成空镜与分镜转场，导入达芬奇统一电影感调色与节奏剪辑。",
    installTip: "官网下载页选择左侧免费的 DaVinci Resolve（非 Studio 收费版），安装时勾选简体中文。",
    officialUrl: "https://www.blackmagicdesign.com/cn/products/davinciresolve",
    relatedTutorialSlug: "muse-ai-video-davinci-workflow",
    featured: true,
  },
  {
    id: "inkscape",
    index: "05",
    name: "Inkscape",
    subtitle: "专业开源矢量图形编辑器",
    category: "平面与展板",
    license: "开源免费",
    replaces: "平替 Adobe Illustrator",
    platforms: ["Windows", "macOS", "Linux"],
    summary:
      "原生支持 SVG 标准格式，做 Logo、字体设计、服装款式图、展板矢量图形完全够用，体积极小不吃内存。",
    aiCombo: "将 AI 生成的位图线稿或海报元素通过矢量化追踪转为可无限缩放的 SVG，再微调贝塞尔曲线。",
    installTip: "官网直接下载安装包，导出印刷稿时可另存为 PDF/EPS 保持矢量精度。",
    officialUrl: "https://inkscape.org/release/",
    relatedTutorialSlug: "poster-to-editable-psd-svg",
    featured: true,
  },
  {
    id: "krita",
    index: "06",
    name: "Krita",
    subtitle: "开源数字绘画与概念设计软件",
    category: "服装与插画",
    license: "开源免费",
    replaces: "平替 Painter / SAI / PS 绘画模块",
    platforms: ["Windows", "macOS", "Android 平板"],
    summary:
      "专为插画、原画、服装效果图和分镜设计打造，笔刷引擎极其强大，支持数位板压感与逐帧动画。",
    aiCombo: "先在 Krita 画出草图结构与色块关系，再用 AI 辅助细化面料质感与光影，最后回到 Krita 手绘收口。",
    installTip: "官网免费下载安装包（Steam 版为赞助版，官网直下完全免费），内置中文。",
    officialUrl: "https://krita.org/zh-cn/download/",
    relatedTutorialSlug: "krita-ai-fashion-illustration",
    featured: true,
  },
  {
    id: "gimp",
    index: "07",
    name: "GIMP",
    subtitle: "跨平台开源图像处理与修图软件",
    category: "平面与展板",
    license: "开源免费",
    replaces: "平替 Photoshop 离线修图",
    platforms: ["Windows", "macOS", "Linux"],
    summary:
      "完全免费的桌面端图像处理软件，适合处理超大尺寸展板位图、批量裁切、通道抠图和自定义滤镜脚本。",
    aiCombo: "配合开源超分插件，把 AI 生成的小尺寸参考图无损放大到 A1/A0 展板印刷分辨率。",
    installTip: "官网选择最新 3.0 稳定版，界面比旧版现代很多，支持自定义 PS 风格快捷键。",
    officialUrl: "https://www.gimp.org/downloads/",
  },
  {
    id: "capcut-jianying",
    index: "08",
    name: "Blender + Krita 动图套件",
    subtitle: "开源逐帧动画与表情包制作组合",
    category: "数媒与视频",
    license: "开源免费",
    replaces: "平替 Animate / 商业动图工具",
    platforms: ["Windows", "macOS"],
    summary:
      "利用 Krita 动画时间轴配合 FFmpeg/开源调色板压缩，轻松产出高帧率、小体积的微信/闲鱼级 AI GIF 表情包。",
    aiCombo: "AI 生成角色多表情序列帧 → Krita 批量对齐抠图与加手写文字 → 导出无锯齿透明 GIF。",
    installTip: "在 Krita 顶部切换「动画」工作区，配合官网免费 FFmpeg 即可一键渲染 GIF/MP4。",
    officialUrl: "https://krita.org/zh-cn/",
    relatedTutorialSlug: "muse-ai-video-davinci-workflow",
  },
];
