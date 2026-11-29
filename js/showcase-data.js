/* ==========================================================================
   THU-CVML Academic Showcase Dataset (Zero Dependencies, Self-Hosted Assets)
   Pure Tsinghua University SIGS CVML Lab academic catalog under /demos/
   ========================================================================== */
(function (global) {
  'use strict';

  var ACHIEVEMENTS = [
    {
      id: 'sgf-plus',
      order: 1,
      orderLabel: '01',
      badge: '超长视频生成',
      venue: 'arXiv 2026',
      title: 'SGF+',
      shortLabel: 'SGF+',
      shortSubtitle: '自回归视频梯度解耦',
      subtitle: 'Self Gradient Forcing Plus · 自回归视频梯度解耦',
      tagline: '解耦上下文写入与去噪参数，仅凭 5 秒训练窗口即可实现超长自回归连续视频生成',
      summary:
        '自回归视频模型同时承担“当前帧去噪”与“为未来帧写入上下文”两种职责，共享参数会导致梯度冲突。SGF+ 为两类职责分配独立参数并联合优化，在分块（Chunkwise）与逐帧（Framewise）模式下显著降低长时序误差累积，稳定保持主体与场景一致性。',
      highlights: [
        '揭示 Attention 与 FFN 中上下文写入与去噪梯度的普遍负相关冲突现象（512 组配对余弦相似度全为负）',
        '独立参数路由解耦梯度流，在相同 5 秒短时训练窗口下大幅提升长时序画质与一致性',
        '支持 Chunkwise 与 Framewise 两种推理范式，在 60s / 240s 四项定量基准中全面领先 SF 与 SGF'
      ],
      metrics: [
        { value: '5s → 超长', label: '原生时序外推', detail: '短窗口训练即可稳定生成超长连续序列' },
        { value: '98.21', label: '240s 主体一致性', detail: 'MovieGen-128 基准显著领先对比基线' },
        { value: '4 项基准', label: 'Chunkwise & Framewise 全面领先', detail: '60s 与 240s 评测设置画质稳定性同步提升' }
      ],
      tags: ['自回归视频', '梯度解耦', '长视频一致性', '视频生成'],
      coverImage: '/demos/sgf-plus/cover.jpg',
      demoUrl: '/demos/sgf-plus/',
      links: [
        { label: 'arXiv 论文', href: 'https://arxiv.org/abs/2610.10429', icon: 'fa-solid fa-file-lines' },
        { label: '开源代码', href: 'https://github.com/Zihan-Su/Self_Gradient_Forcing_Plus', icon: 'fa-brands fa-github' },
        { label: '模型权重', href: 'https://huggingface.co/ZihanSu/Self_Gradient_Forcing_Plus', icon: 'fa-solid fa-cube' },
        { label: '技术博客', href: 'https://zihan-su.github.io/blog/sgf-plus/index.html', icon: 'fa-solid fa-book-open' }
      ],
      interactiveHint: '浏览 72.5s 总览视频、梯度解耦原理解析图解与 4 组 60s/240s 定量基准表'
    },
    {
      id: 'stylepilot',
      order: 2,
      orderLabel: '02',
      badge: '统一视频风格化',
      venue: 'Research Preview',
      title: 'StylePilot',
      shortLabel: 'StylePilot',
      shortSubtitle: '统一多模态视频风格化',
      subtitle: 'Unified Video Stylization · 单模型多模态视频风格化',
      tagline: '同一模型融合文本、风格参考图与首帧引导，支持多风格自由混搭与 20 秒长视频风格传递',
      summary:
        'StylePilot 构建了包含 12 万对对齐视频、覆盖 58 类风格的大规模数据集 StylePilot-120k，并通过条件自适应低秩专家与联合风格帧锚点机制，将“图像级编辑表现力”与“跨帧时序一致性”统一于单一视频扩散模型。',
      highlights: [
        '单模型原生支持文本提示、风格参考图与风格化首帧三种引导模式',
        '支持“文本风格 × 参考图风格”跨模态多风格零样本融合创作',
        '窗口接力机制支持 20 秒级连续长视频风格化，笔触与光影连贯不闪烁'
      ],
      metrics: [
        { value: '3 种', label: '统一引导模式', detail: '文本 / 风格图 / 首帧自由切换' },
        { value: '120k', label: '成对训练视频', detail: '覆盖 58 类艺术与材质风格' },
        { value: '20s', label: '连续风格传递', detail: '支持跨窗口长序列一致渲染' }
      ],
      tags: ['视频风格化', '多风格融合', '条件 LoRA 专家', '视频编辑'],
      coverImage: '/demos/stylepilot/cover.jpg',
      demoUrl: '/demos/stylepilot/',
      links: [],
      interactiveHint: '左右拖动实时双视频卷帘对比（7 组），并探索 6 组跨模态多风格融合样例'
    },
    {
      id: 'alpha-series',
      order: 3,
      orderLabel: '03',
      badge: '透明媒体生成系列',
      venue: 'AlphaReward + OmniAlpha',
      title: 'Alpha 透明生成系列',
      shortLabel: 'Alpha 系列',
      shortSubtitle: 'RGBA 透明视频与图像',
      subtitle: '端到端 RGBA 透明视频（AlphaReward）与透明图像编辑（OmniAlpha）',
      tagline: '原生生成带物理级 Alpha 透明通道的视频与图像素材，打通文生、抠图、移除与图层分解全链路',
      summary:
        'Alpha 透明生成系列将透明通道原生融入多模态生成体系：AlphaReward 通过多视图奖励强化学习生成毛发、烟雾与水花通透自然的 RGBA 透明视频；OmniAlpha 则以单一模型统一文生 RGBA、自动抠图、指代抠图、物体移除与图层分解五大图像任务。',
      highlights: [
        '透明视频（AlphaReward）：结合 AlphaVAE 与多背景视图奖励优化，精准建模半透明薄膜、毛发与柔和光晕',
        '透明图像（OmniAlpha）：单模型覆盖文生 RGBA、自动/指代抠图、物体移除与前背景图层分解',
        '开箱即用的四通道素材输出，直接支持复杂场景合成与可编辑分层视觉创作'
      ],
      metrics: [
        { value: 'RGBA', label: '原生四通道输出', detail: '视频与图像均含物理级 Alpha 通道' },
        { value: '11 组', label: '透明视频场景', detail: '支持棋盘 / 黑底 / 白底 / Alpha 四视图' },
        { value: '5 大任务', label: '统一图像能力', detail: '文生 / 抠图 / 指代 / 移除 / 分层' }
      ],
      tags: ['透明视频', '透明图像', 'RGBA 生成', '图层分解', '强化学习'],
      coverImage: '/demos/alpha-series/cover-video.jpg',
      demoUrl: '/demos/alpha-series/',
      links: [
        { label: 'OmniAlpha 开源仓库', href: 'https://github.com/Longin-Yu/OmniAlpha', icon: 'fa-brands fa-github' }
      ],
      interactiveHint: '切换「透明视频」与「透明图像」双实验台，自由检视棋盘/黑底/白底/Alpha 四视图'
    },
    {
      id: 'crossid',
      order: 4,
      orderLabel: '04',
      badge: '个性化人像生成',
      venue: 'NeurIPS 2026',
      title: 'CrossID',
      shortLabel: 'CrossID',
      shortSubtitle: '跨监督时空门控人像',
      subtitle: 'Cross-Supervised Spatio-Temporal Gated Fusion · 跨监督时空门控人像定制',
      tagline: '高保真保留面部身份与微表情细节，解锁单人多场景操控与多人同框身份定制',
      summary:
        '针对现有定制人像模型在“身份还原度”与“文本可控性”之间的权衡难题，CrossID 提出双分支时空门控适配器 GatedFaceAdapter 与跨监督训练范式，依托 1100 万级 CrossID-11M 数据集实现单人及多人场景的高自然度人像生成。',
      highlights: [
        '语义身份特征与空间面部细节双向交叉融合，通过时空门控动态调控注入强度',
        '基于身份保持视频帧的跨监督训练，打破自配对复制捷径、解放姿态与表情',
        '原生支持多人身份组合同框、社区风格 LoRA 扩展与 4 步蒸馏加速生成'
      ],
      metrics: [
        { value: '11M', label: 'CrossID-11M 数据', detail: '1100 万精标人像 + 90 万跨姿态视频对' },
        { value: '0.6291', label: 'Face Sim #1', detail: 'CrossID-Bench 身份相似度位居榜首' },
        { value: '单/多人', label: '全场景定制', detail: '兼容多身份组合与 4 步极速生成' }
      ],
      tags: ['个性化人像', 'NeurIPS 2026', '多人定制', '时空门控'],
      coverImage: '/demos/crossid/cover.jpg',
      demoUrl: '/demos/crossid/',
      links: [
        { label: 'OpenReview 论文', href: 'https://openreview.net/forum?id=fYVQT7T0IU', icon: 'fa-solid fa-file-lines' },
        { label: '学术海报 PDF', href: '/demos/crossid/assets/CrossID-Poster.pdf', icon: 'fa-solid fa-file-pdf' }
      ],
      interactiveHint: '滑动对比 PuLID-FLUX 与 CrossID 效果（5 场景），并切换 A+B / B+C / C+D / A+D 多人组合'
    },
    {
      id: 'rapid',
      order: 5,
      orderLabel: '05',
      badge: '免训练物体移除',
      venue: 'Training-Free SOTA',
      title: 'RAPID',
      shortLabel: 'RAPID',
      shortSubtitle: '免训练精准物体移除',
      subtitle: 'Turning Instruction-Based Image Editors into Precise and Complete Object Removers',
      tagline: '无需额外训练，将通用指令图像编辑模型转化为精准完整的物体与伴生效应移除引擎',
      summary:
        '传统掩码修复方法容易残留阴影、反光与烟雾，并在同类密集物体场景下触发“物体复制”伪影。RAPID 挖掘预训练指令编辑模型内部的隐式实例绑定与物理效应亲和机制，通过 ACHR、PEAP 与 ARFG 三大免训练模块，在 OmniPaint-Bench、RemovalBench 与全新 DenseErase 基准上全面达到领先水平。',
      highlights: [
        'ACHR 非对称纯净句柄路由：精准绑定用户指定掩码目标，避免误删邻近对象',
        'PEAP 物理效应亲和传播：自动清除掩码外延展的阴影、倒影、烟雾与局部光照',
        'ARFG 锚点参考区域流引导：有效抑制密集相似场景下的目标复制，支持多目标与跨画风移除'
      ],
      metrics: [
        { value: '0 训练', label: '完全免训练框架', detail: '即插即用适配多类指令编辑基座' },
        { value: '3 大模块', label: 'ACHR · PEAP · ARFG', detail: '路由定位 + 效应传播 + 区域流引导' },
        { value: 'DenseErase', label: '密集场景新基准', detail: '三大评测基准综合表现全面领先' }
      ],
      tags: ['物体移除', '免训练推理', '物理效应消除', '图像编辑'],
      coverImage: '/demos/rapid/cover.jpg',
      demoUrl: '/demos/rapid/',
      links: [
        { label: '论文 PDF', href: '/demos/rapid/RAPID.pdf', icon: 'fa-solid fa-file-pdf' }
      ],
      interactiveHint: '点击 5 个章节卡片精准跳转演示视频片段，同步检视 ACHR / PEAP / ARFG 核心机理'
    },
    {
      id: 'smf',
      order: 6,
      orderLabel: '06',
      badge: '物理视频预测',
      venue: 'Research Preview',
      title: 'SMF',
      shortLabel: 'SMF',
      shortSubtitle: '物理一致视频预测',
      subtitle: 'Source Motion Forcing · 自回归视频历史表征运动监督',
      tagline: '直接监督写入 KV 缓存的干净历史表征，以零推理开销加速收敛并提升自回归视频的物理轨迹一致性',
      summary:
        '块因果自回归视频扩散模型在训练时仅对加噪未来帧施加流匹配去噪损失，负责写入 KV 缓存的干净历史表征缺乏直接运动监督，梯度须经跨块注意力间接回传且易衰减。SMF 在干净历史流的中间层挂载轻量辅助位移头，直接预测物体到下一时间块的二维位移；推理时彻底移除辅助头，保持原生 KV 缓存零开销。',
      highlights: [
        '揭示块因果自回归视频扩散中的“空间信用分配缺口”，并验证中间层历史 KV 缓存直接控制未来物体运动轨迹',
        '在干净历史流中间层（如 Wan2.1 第 20 层）施加源端二维位移回归监督，绕开易衰减的跨块注意力梯度路径',
        '推理期完全丢弃辅助预测头实现零额外开销，且支持用现成视觉对应模型替代仿真器轨迹真值'
      ],
      metrics: [
        { value: '50ep → 70ep', label: '收敛效率加速', detail: '抛物线任务 50 轮追平 70 轮纯 FM 误差' },
        { value: '-25.3%', label: '轨迹误差下降', detail: '5 轮测试 ADE 显著降低，成功率 38.0%→48.3%' },
        { value: '0 开销', label: '原生 KV 推理', detail: '辅助头仅训练期启用，部署零参数与延迟增加' }
      ],
      tags: ['自回归视频', '物理运动预测', 'KV 缓存表征', '流匹配'],
      coverImage: '/demos/smf/cover.jpg',
      demoUrl: '/demos/smf/',
      links: [],
      interactiveHint: '支持 GT / FM / SMF 三路同屏对比、0.5× 慢放与精确 ±1 帧步进，直观检视运动轨迹与 KV 缓存机理'
    }
  ];

  /* ------------------------------------------------------------------------
     01. SGF+ Self-Hosted Data (Overview Video + Figures + 4 Benchmark Tables)
     ------------------------------------------------------------------------ */
  var SGF_DATA = {
    overviewVideo: {
      src: '/demos/sgf-plus/assets/videos/overview-v5.mp4',
      poster: '/demos/sgf-plus/assets/images/overview-v5-poster.jpg',
      width: 1920,
      height: 1080,
      durationLabel: '1:12',
      caption:
        'SGF+ 72.5 秒全高清项目总览视频：系统展示自回归视频生成中“上下文写入”与“当前帧去噪”梯度冲突成因、参数解耦机制及长时序生成效果对比。'
    },
    figures: [
      {
        id: 'teaser',
        label: '论文总览 (Teaser)',
        img: '/demos/sgf-plus/assets/images/teaser.webp',
        pdf: '/demos/sgf-plus/assets/images/teaser.pdf',
        alt: 'SGF+ 论文总览图：SF、SGF 与 SGF+ 长时序对比及连续超长视频采样帧',
        caption: 'SGF+ 论文总览图：仅使用 5 秒短窗口训练，显著改善长时序视觉保真度与主体一致性，抑制误差累积。'
      },
      {
        id: 'gradient-conflict',
        label: '梯度冲突分析',
        img: '/demos/sgf-plus/assets/images/gradient-conflict.webp',
        pdf: '/demos/sgf-plus/assets/images/gradient-conflict.pdf',
        alt: 'SGF 梯度冲突分析：Attention 与 FFN 的角距离 t-SNE、平均梯度方向与跨时间步余弦相似度',
        caption: '跨 128 个提示词与 4 个去噪时间步，Attention 与 FFN 中全部 512 组配对余弦相似度均为负值，验证两类职责在共享权重上的梯度冲突。'
      },
      {
        id: 'attention-tsne',
        label: 'Attention 分层 t-SNE',
        img: '/demos/sgf-plus/assets/images/per_layer_attention_tsne.webp',
        pdf: '/demos/sgf-plus/assets/images/per_layer_attention_tsne.pdf',
        alt: 'Attention 各层上下文写入与去噪梯度角距离 t-SNE 分布图',
        caption: 'Attention 模块逐层梯度分布：不同网络深度的上下文写入梯度与去噪梯度在角空间中清晰分离。'
      },
      {
        id: 'ffn-tsne',
        label: 'FFN 分层 t-SNE',
        img: '/demos/sgf-plus/assets/images/per_layer_ffn_tsne.webp',
        pdf: '/demos/sgf-plus/assets/images/per_layer_ffn_tsne.pdf',
        alt: 'FFN 各层上下文写入与去噪梯度角距离 t-SNE 分布图',
        caption: 'FFN 模块逐层梯度分布（第 29 层无上下文写入梯度，故不绘制 t-SNE）。点击右侧按钮可打开高清矢量 PDF。'
      }
    ],
    benchmarkColumns: [
      { key: 'subject', label: '主体一致 (Subject)' },
      { key: 'background', label: '背景一致 (Background)' },
      { key: 'flickering', label: '防闪烁 (Flickering)' },
      { key: 'motion', label: '运动平滑 (Motion)' },
      { key: 'dynamics', label: '动态程度 (Dynamics)' },
      { key: 'aesthetics', label: '美学质量 (Aesthetics)' },
      { key: 'imaging', label: '成像质量 (Imaging)' }
    ],
    benchmarkSettings: [
      {
        id: 'chunkwise-240s',
        label: 'Chunkwise · 240s',
        dataset: 'MovieGen-128 基准（分块推理 · 240 秒）',
        rows: [
          { method: 'SF', values: [94.94, 95.21, 93.54, 96.75, 93.90, 55.12, 68.38] },
          { method: 'SGF', values: [97.72, 96.90, 97.03, 98.50, 56.97, 62.54, 71.11] },
          { method: 'SGF+ (Ours)', ours: true, values: [98.21, 97.31, 97.57, 98.63, 56.92, 64.74, 71.39] }
        ]
      },
      {
        id: 'chunkwise-60s',
        label: 'Chunkwise · 60s',
        dataset: 'VBench-Long 基准（分块推理 · 60 秒）',
        rows: [
          { method: 'SF', values: [94.97, 94.85, 98.88, 96.69, 93.46, 58.09, 68.12] },
          { method: 'SGF', values: [98.17, 97.12, 98.94, 98.53, 64.16, 65.38, 71.06] },
          { method: 'SGF+ (Ours)', ours: true, values: [98.48, 97.41, 99.35, 98.69, 63.93, 66.63, 71.51] }
        ]
      },
      {
        id: 'framewise-240s',
        label: 'Framewise · 240s',
        dataset: 'MovieGen-128 基准（逐帧推理 · 240 秒）',
        rows: [
          { method: 'SF', values: [96.36, 96.42, 96.73, 98.01, 67.04, 61.36, 70.71] },
          { method: 'SGF', values: [97.07, 96.81, 96.85, 98.24, 65.68, 61.89, 70.89] },
          { method: 'SGF+ (Ours)', ours: true, values: [98.74, 97.81, 98.24, 98.94, 53.96, 63.95, 70.90] }
        ]
      },
      {
        id: 'framewise-60s',
        label: 'Framewise · 60s',
        dataset: 'VBench-Long 基准（逐帧推理 · 60 秒）',
        rows: [
          { method: 'SF', values: [97.62, 97.42, 99.08, 98.55, 63.89, 64.80, 70.50] },
          { method: 'SGF', values: [98.26, 96.99, 99.08, 98.17, 71.19, 64.95, 71.52] },
          { method: 'SGF+ (Ours)', ours: true, values: [99.08, 98.06, 99.43, 98.90, 55.38, 66.29, 71.11] }
        ]
      }
    ],
    benchmarkNotes: [
      '全部指标均已乘以 100，数值越高代表对应维度得分越高；加粗紫点标示各列最高分。60s 采用 VBench-Long，240s 采用 MovieGen-128。',
      '注：画面跳变与形变会虚高 Dynamic Degree（动态程度）指标，而 SGF+ 误差累积更低，长时序场景更稳定自然。'
    ]
  };

  /* ------------------------------------------------------------------------
     02. StylePilot Data (7 Curtain Compare + 6 Multi-Style Fusion)
     ------------------------------------------------------------------------ */
  var STYLEPILOT_DATA = {
    modeFilters: [
      { id: 'all', label: '全部模式 (7)' },
      { id: 'text', label: '文本引导' },
      { id: 'style_image', label: '风格图引导' },
      { id: 'first_frame', label: '首帧引导' }
    ],
    cases: [
      {
        id: 'vse_0042_style_image',
        titleZh: '梵高旋涡笔触',
        mode: 'style_image',
        modeLabel: '风格图引导',
        source: '/demos/stylepilot/assets/vse_0042_style_image/source.mp4',
        output: '/demos/stylepilot/assets/vse_0042_style_image/output.mp4',
        poster: '/demos/stylepilot/assets/vse_0042_style_image/output.jpg',
        sourcePoster: '/demos/stylepilot/assets/vse_0042_style_image/source.jpg',
        reference: '/demos/stylepilot/assets/vse_0042_style_image/reference.jpg'
      },
      {
        id: 'showcase_002',
        titleZh: '晶莹冰雕',
        mode: 'text',
        modeLabel: '文本引导',
        source: '/demos/stylepilot/assets/showcase_002/source.mp4',
        output: '/demos/stylepilot/assets/showcase_002/output.mp4',
        poster: '/demos/stylepilot/assets/showcase_002/output.jpg',
        sourcePoster: '/demos/stylepilot/assets/showcase_002/source.jpg',
        reference: null
      },
      {
        id: 'vse_0006_text',
        titleZh: '黏土定格动画',
        mode: 'text',
        modeLabel: '文本引导',
        source: '/demos/stylepilot/assets/vse_0006_text/source.mp4',
        output: '/demos/stylepilot/assets/vse_0006_text/output.mp4',
        poster: '/demos/stylepilot/assets/vse_0006_text/output.jpg',
        sourcePoster: '/demos/stylepilot/assets/vse_0006_text/source.jpg',
        reference: null
      },
      {
        id: 'vse_0097_text',
        titleZh: '流光金箔',
        mode: 'text',
        modeLabel: '文本引导',
        source: '/demos/stylepilot/assets/vse_0097_text/source.mp4',
        output: '/demos/stylepilot/assets/vse_0097_text/output.mp4',
        poster: '/demos/stylepilot/assets/vse_0097_text/output.jpg',
        sourcePoster: '/demos/stylepilot/assets/vse_0097_text/source.jpg',
        reference: null
      },
      {
        id: 'vse_0024_style_image',
        titleZh: '赛博霓虹光影',
        mode: 'style_image',
        modeLabel: '风格图引导',
        source: '/demos/stylepilot/assets/vse_0024_style_image/source.mp4',
        output: '/demos/stylepilot/assets/vse_0024_style_image/output.mp4',
        poster: '/demos/stylepilot/assets/vse_0024_style_image/output.jpg',
        sourcePoster: '/demos/stylepilot/assets/vse_0024_style_image/source.jpg',
        reference: '/demos/stylepilot/assets/vse_0024_style_image/reference.jpg'
      },
      {
        id: 'vse_0086_first_frame',
        titleZh: '双色版画海报',
        mode: 'first_frame',
        modeLabel: '首帧引导',
        source: '/demos/stylepilot/assets/vse_0086_first_frame/source.mp4',
        output: '/demos/stylepilot/assets/vse_0086_first_frame/output.mp4',
        poster: '/demos/stylepilot/assets/vse_0086_first_frame/output.jpg',
        sourcePoster: '/demos/stylepilot/assets/vse_0086_first_frame/source.jpg',
        reference: '/demos/stylepilot/assets/vse_0086_first_frame/reference.jpg'
      },
      {
        id: 'vse_0028_first_frame',
        titleZh: '手绘铅笔素描',
        mode: 'first_frame',
        modeLabel: '首帧引导',
        source: '/demos/stylepilot/assets/vse_0028_first_frame/source.mp4',
        output: '/demos/stylepilot/assets/vse_0028_first_frame/output.mp4',
        poster: '/demos/stylepilot/assets/vse_0028_first_frame/output.jpg',
        sourcePoster: '/demos/stylepilot/assets/vse_0028_first_frame/source.jpg',
        reference: '/demos/stylepilot/assets/vse_0028_first_frame/reference.jpg'
      }
    ],
    fusions: [
      {
        id: 'fusion_048',
        titleZh: '青铜雕塑 × 霓虹光影',
        textLabelZh: '青铜雕塑',
        imageLabelZh: '霓虹光影',
        output: '/demos/stylepilot/assets/fusion_048/output.mp4',
        poster: '/demos/stylepilot/assets/fusion_048/output.jpg',
        reference: '/demos/stylepilot/assets/fusion_048/reference.jpg'
      },
      {
        id: 'fusion_051',
        titleZh: '乐高积木 × 像素艺术',
        textLabelZh: '乐高积木',
        imageLabelZh: '像素艺术',
        output: '/demos/stylepilot/assets/fusion_051/output.mp4',
        poster: '/demos/stylepilot/assets/fusion_051/output.jpg',
        reference: '/demos/stylepilot/assets/fusion_051/reference.jpg'
      },
      {
        id: 'fusion_084',
        titleZh: '晶莹冰雕 × 梵高笔触',
        textLabelZh: '晶莹冰雕',
        imageLabelZh: '梵高笔触',
        output: '/demos/stylepilot/assets/fusion_084/output.mp4',
        poster: '/demos/stylepilot/assets/fusion_084/output.jpg',
        reference: '/demos/stylepilot/assets/fusion_084/reference.jpg'
      },
      {
        id: 'fusion_163',
        titleZh: '乐高积木 × 霓虹轮廓',
        textLabelZh: '乐高积木',
        imageLabelZh: '霓虹轮廓',
        output: '/demos/stylepilot/assets/fusion_163/output.mp4',
        poster: '/demos/stylepilot/assets/fusion_163/output.jpg',
        reference: '/demos/stylepilot/assets/fusion_163/reference.jpg'
      },
      {
        id: 'fusion_173',
        titleZh: '彩色玻璃 × 激光剪纸',
        textLabelZh: '彩色玻璃',
        imageLabelZh: '激光剪纸',
        output: '/demos/stylepilot/assets/fusion_173/output.mp4',
        poster: '/demos/stylepilot/assets/fusion_173/output.jpg',
        reference: '/demos/stylepilot/assets/fusion_173/reference.jpg'
      },
      {
        id: 'fusion_200',
        titleZh: '彩色玻璃 × 贴纸拼贴',
        textLabelZh: '彩色玻璃',
        imageLabelZh: '贴纸拼贴',
        output: '/demos/stylepilot/assets/fusion_200/output.mp4',
        poster: '/demos/stylepilot/assets/fusion_200/output.jpg',
        reference: '/demos/stylepilot/assets/fusion_200/reference.jpg'
      }
    ]
  };

  /* ------------------------------------------------------------------------
     03. Alpha Transparent Series (AlphaReward 11 Videos + OmniAlpha 5×4 Images)
     Strictly public research descriptions — ZERO internal checkpoint names.
     ------------------------------------------------------------------------ */
  function makeAlphaVideo(id, title, category, note) {
    return {
      id: id,
      title: title,
      category: category,
      note: note,
      width: 832,
      height: 480,
      fps: 16,
      frames: 81,
      poster: '/demos/alpha-series/media/' + id + '/poster.webp',
      views: {
        checker: '/demos/alpha-series/media/' + id + '/checker.mp4',
        black: '/demos/alpha-series/media/' + id + '/black.mp4',
        white: '/demos/alpha-series/media/' + id + '/white.mp4',
        alpha: '/demos/alpha-series/media/' + id + '/alpha.mp4'
      }
    };
  }

  function omni(id, file) {
    return '/demos/alpha-series/media/omnialpha/' + id + '/' + file;
  }

  var ALPHA_DATA = {
    viewModes: [
      { id: 'checker', label: '棋盘格', swatch: 'is-checker' },
      { id: 'black', label: '黑底', swatch: 'is-black' },
      { id: 'white', label: '白底', swatch: 'is-white' },
      { id: 'alpha', label: 'Alpha', swatch: 'is-alpha' }
    ],
    videos: [
      makeAlphaVideo('dandelion', '风中的蒲公英', '细丝与分离运动', '从花球右侧追一粒飘走的种子。黑底衬出伞状绒毛，切到 Alpha 可观察绒毛间透出的细小空隙。'),
      makeAlphaVideo('ink-bloom', '青蓝与紫红墨流', '体积与半透明', '两股墨流卷动交融并拉伸成细丝。切换 Alpha 遮罩可沿灰度渐变清晰分辨薄墨的半透明过渡。'),
      makeAlphaVideo('jellyfish', '粉色水母', '半透明生物', '伞盖在收缩与舒展间自然形变。黑底衬出细长触须，Alpha 视图清晰呈现触须末端的半透明渐淡。'),
      makeAlphaVideo('bubbles', '虹彩气泡', '透明薄膜', '气泡重叠处背景自然透过泡心，彩色虹彩反光沿透明泡壁平滑移动。'),
      makeAlphaVideo('peacock-feather', '翻转的孔雀羽', '纤细轮廓', '羽毛翻转展开时，切至黑底与白底均可清晰查看细羽枝间透出的透明间隙。'),
      makeAlphaVideo('blue-morpho', '蓝闪蝶展翼', '翅面与触角', '双翼开合呈现深蓝到亮青的鳞片光泽，白底下可细致辨认纤细触角与翅脉边缘。'),
      makeAlphaVideo('strawberry', '草莓落水', '液体飞溅', '草莓入水瞬间溅起晶莹水冠，切换 Alpha 可单独分辨飞离水面的细碎透明水滴。'),
      makeAlphaVideo('smoke', '上升的烟雾', '体积透明度', '烟柱中心浓密、外缘舒展成极薄烟丝，在 Alpha 灰度通道中呈现连续自然的体积渐变。'),
      makeAlphaVideo('hummingbird', '悬停的蜂鸟', '快速运动', '高速扇动的双翼自然带有运动模糊透明边缘，鸟身与细长鸟喙轮廓仍保持锐利。'),
      makeAlphaVideo('samoyed', '白色萨摩耶', '毛发边缘', '黑底衬出颈部与卷尾的蓬松白毛，切至白底后边缘自然融合无黑边伪影。'),
      makeAlphaVideo('lantern', '发光的提灯', '柔和光晕', '金属灯架清晰锐利，灯罩外围柔和的暖橙色光晕在 Alpha 通道中呈平滑径向渐变。')
    ],
    tasks: [
      { id: 't2i', label: '文生 RGBA', summary: '从文字描述直接生成带物理级独立透明通道的高清图像。' },
      { id: 'automatting', label: '自动抠图', summary: '给定原图自动分离前景主体与背景，保留精细毛发与镂空细节。' },
      { id: 'refmatting', label: '指代抠图', summary: '按文字指令精准提取指定对象，同一画面支持自由切换不同目标。' },
      { id: 'ObjectClear', label: '物体移除', summary: '结合掩码移除目标物体及其投影反光，自然补全背后场景。' },
      { id: 'layerdecompose', label: '图层分解', summary: '将单张图像解构为完整背景层与可独立编辑的 RGBA 前景层。' }
    ],
    images: [
      // t2i
      { id: 'text-dragonfly', title: '薄翼蜻蜓', task: 't2i', width: 1024, height: 1024, showAlpha: true, input: null, note: '切换黑底或白底，四片翅膜自然透出底色，细翅脉与绿色躯干保持清晰。', outputs: [{ label: '生成图像', png: omni('text-dragonfly', 'layer-0.png'), alpha: omni('text-dragonfly', 'alpha-0.png') }], thumbnail: omni('text-dragonfly', 'thumbnail.webp') },
      { id: 'text-glass-teapot', title: '琥珀玻璃茶壶', task: 't2i', width: 1024, height: 1024, showAlpha: true, input: null, note: '茶汤、半透明玻璃壶壁与木质壶盖呈现不同透明度层次，壶把开口清晰透底。', outputs: [{ label: '生成图像', png: omni('text-glass-teapot', 'layer-0.png'), alpha: omni('text-glass-teapot', 'alpha-0.png') }], thumbnail: omni('text-glass-teapot', 'thumbnail.webp') },
      { id: 'text-pocket-watch', title: '黄铜怀表与表链', task: 't2i', width: 1024, height: 1024, showAlpha: true, input: null, note: '实心表盘与纤细金属链环边界清晰，切换棋盘与白底可检查链条镂空边缘。', outputs: [{ label: '生成图像', png: omni('text-pocket-watch', 'layer-0.png'), alpha: omni('text-pocket-watch', 'alpha-0.png') }], thumbnail: omni('text-pocket-watch', 'thumbnail.webp') },
      { id: 'text-orchid', title: '一枝白色蝴蝶兰', task: 't2i', width: 1024, height: 1024, showAlpha: true, input: null, note: '黑底衬托洁白花瓣与弧形花梗，浅色背景清晰呈现紫红花心与花瓣透明缝隙。', outputs: [{ label: '生成图像', png: omni('text-orchid', 'layer-0.png'), alpha: omni('text-orchid', 'alpha-0.png') }], thumbnail: omni('text-orchid', 'thumbnail.webp') },
      // automatting
      { id: 'auto-chair', title: '庭院金属椅', task: 'automatting', width: 864, height: 576, showAlpha: true, input: omni('auto-chair', 'input.png'), note: '对照原图绿篱背景，抠图完整保留椅背条板间、扶手下方与细椅腿的镂空开口。', outputs: [{ label: '抠图结果', png: omni('auto-chair', 'layer-0.png'), alpha: omni('auto-chair', 'alpha-0.png') }], thumbnail: omni('auto-chair', 'thumbnail.webp') },
      { id: 'auto-rabbit', title: '草地上的长毛兔', task: 'automatting', width: 864, height: 576, showAlpha: true, input: omni('auto-rabbit', 'input.png'), note: '耳尖与面颊细长绒毛完整保留，在黑底与 Alpha 视图下可见柔和渐变边缘。', outputs: [{ label: '抠图结果', png: omni('auto-rabbit', 'layer-0.png'), alpha: omni('auto-rabbit', 'alpha-0.png') }], thumbnail: omni('auto-rabbit', 'thumbnail.webp') },
      { id: 'auto-cup', title: '窗边的草莓茶杯', task: 'automatting', width: 864, height: 576, showAlpha: true, input: omni('auto-cup', 'input.png'), note: '茶杯与草莓整体精准分离，右侧卷曲杯柄内的细小空洞清晰透出。', outputs: [{ label: '抠图结果', png: omni('auto-cup', 'layer-0.png'), alpha: omni('auto-cup', 'alpha-0.png') }], thumbnail: omni('auto-cup', 'thumbnail.webp') },
      { id: 'auto-antelope', title: '草丛中的羚羊', task: 'automatting', width: 896, height: 544, showAlpha: true, input: omni('auto-antelope', 'input.png'), note: '即便弯角与背景枯草色彩接近，仍能精准抠出角尖、双耳与下颌轮廓。', outputs: [{ label: '抠图结果', png: omni('auto-antelope', 'layer-0.png'), alpha: omni('auto-antelope', 'alpha-0.png') }], thumbnail: omni('auto-antelope', 'thumbnail.webp') },
      // refmatting
      { id: 'ref-bag', title: '同图选皮包', task: 'refmatting', width: 864, height: 576, showAlpha: true, input: omni('ref-bag', 'input.png'), note: '通过文字指定桌面右上角黑色皮包，精准保留包身与提手轮廓；可切换「同图选手表」对比。', outputs: [{ label: '指定前景', png: omni('ref-bag', 'layer-0.png'), alpha: omni('ref-bag', 'alpha-0.png') }], thumbnail: omni('ref-bag', 'thumbnail.webp') },
      { id: 'ref-watch', title: '同图选手表', task: 'refmatting', width: 864, height: 576, showAlpha: true, input: omni('ref-watch', 'input.png'), note: '同一张桌面照片，将文字指令改为右下角黑表带手表，提取目标即时切换。', outputs: [{ label: '指定前景', png: omni('ref-watch', 'layer-0.png'), alpha: omni('ref-watch', 'alpha-0.png') }], thumbnail: omni('ref-watch', 'thumbnail.webp') },
      { id: 'ref-cockatoo', title: '肩上的白鹦鹉', task: 'refmatting', width: 864, height: 576, showAlpha: true, input: omni('ref-cockatoo', 'input.png'), note: '在鹦鹉与人物紧邻接触的场景中，精准提取画面上方白鹦鹉的喙、羽冠与尾羽。', outputs: [{ label: '指定前景', png: omni('ref-cockatoo', 'layer-0.png'), alpha: omni('ref-cockatoo', 'alpha-0.png') }], thumbnail: omni('ref-cockatoo', 'thumbnail.webp') },
      { id: 'ref-white-shirt', title: '双人画面选白衬衫', task: 'refmatting', width: 704, height: 736, showAlpha: true, input: omni('ref-white-shirt', 'input.png'), note: '依据位置与衣着描述精准分离双人合照中的左侧白衬衫人物。', outputs: [{ label: '指定前景', png: omni('ref-white-shirt', 'layer-0.png'), alpha: omni('ref-white-shirt', 'alpha-0.png') }], thumbnail: omni('ref-white-shirt', 'thumbnail.webp') },
      // ObjectClear
      { id: 'clear-tree', title: '移除草坡上的树', task: 'ObjectClear', width: 512, height: 512, showAlpha: false, input: omni('clear-tree', 'input.png'), mask: omni('clear-tree', 'mask.png'), note: '掩码仅覆盖树冠与树干，输出同步消除地面长树影并自然重建天空与草坡。', outputs: [{ label: '移除结果', png: omni('clear-tree', 'layer-0.png'), alpha: omni('clear-tree', 'alpha-0.png') }], thumbnail: omni('clear-tree', 'thumbnail.webp') },
      { id: 'clear-waterfowl', title: '移除近处的白鹅', task: 'ObjectClear', width: 512, height: 512, showAlpha: false, input: omni('clear-waterfowl', 'input.png'), mask: omni('clear-waterfowl', 'mask.png'), note: '精准擦除近景白鹅并重构自然水纹，远处水鸟与水面光影保持完整。', outputs: [{ label: '移除结果', png: omni('clear-waterfowl', 'layer-0.png'), alpha: omni('clear-waterfowl', 'alpha-0.png') }], thumbnail: omni('clear-waterfowl', 'thumbnail.webp') },
      { id: 'clear-chair', title: '移除户外折叠椅', task: 'ObjectClear', width: 512, height: 512, showAlpha: false, input: omni('clear-chair', 'input.png'), mask: omni('clear-chair', 'mask.png'), note: '同步消除折叠椅与右侧投影，精准衔接地面纹理与斜线结构。', outputs: [{ label: '移除结果', png: omni('clear-chair', 'layer-0.png'), alpha: omni('clear-chair', 'alpha-0.png') }], thumbnail: omni('clear-chair', 'thumbnail.webp') },
      { id: 'clear-kettle', title: '移除茶几上的水壶', task: 'ObjectClear', width: 512, height: 512, showAlpha: false, input: omni('clear-kettle', 'input.png'), mask: omni('clear-kettle', 'mask.png'), note: '移走遮挡茶几的水壶，自然补齐木纹桌面与靠垫线条，保留右侧红盒。', outputs: [{ label: '移除结果', png: omni('clear-kettle', 'layer-0.png'), alpha: omni('clear-kettle', 'alpha-0.png') }], thumbnail: omni('clear-kettle', 'thumbnail.webp') },
      // layerdecompose
      { id: 'layers-violin', title: '石廊中的小提琴', task: 'layerdecompose', width: 576, height: 576, showAlpha: true, input: omni('layers-violin', 'input.png'), note: '前景层完整提取琴身与琴颈，背景层重建被遮挡的石廊台阶，两层叠回可精确复原原图。', outputs: [{ label: '背景层', png: omni('layers-violin', 'layer-0.png'), alpha: omni('layers-violin', 'alpha-0.png') }, { label: '前景层', png: omni('layers-violin', 'layer-1.png'), alpha: omni('layers-violin', 'alpha-1.png') }], composite: { label: '两层合成', png: omni('layers-violin', 'composite.png'), alpha: omni('layers-violin', 'alpha-composite.png') }, thumbnail: omni('layers-violin', 'thumbnail.webp') },
      { id: 'layers-poster', title: '漫画海报的标题字', task: 'layerdecompose', width: 576, height: 576, showAlpha: true, input: omni('layers-poster', 'input.png'), note: '粗体标题文字与描边分离为独立前景层，爆炸底纹完整留在背景层便于二次排版。', outputs: [{ label: '背景层', png: omni('layers-poster', 'layer-0.png'), alpha: omni('layers-poster', 'alpha-0.png') }, { label: '前景层', png: omni('layers-poster', 'layer-1.png'), alpha: omni('layers-poster', 'alpha-1.png') }], composite: { label: '两层合成', png: omni('layers-poster', 'composite.png'), alpha: omni('layers-poster', 'alpha-composite.png') }, thumbnail: omni('layers-poster', 'thumbnail.webp') },
      { id: 'layers-courtyard', title: '童车与小水桶', task: 'layerdecompose', width: 576, height: 576, showAlpha: true, input: omni('layers-courtyard', 'input.png'), note: '前景层完整抽出童车与水桶，背景层补全树篱与地砖，支持自由移动或替换素材。', outputs: [{ label: '背景层', png: omni('layers-courtyard', 'layer-0.png'), alpha: omni('layers-courtyard', 'alpha-0.png') }, { label: '前景层', png: omni('layers-courtyard', 'layer-1.png'), alpha: omni('layers-courtyard', 'alpha-1.png') }], composite: { label: '两层合成', png: omni('layers-courtyard', 'composite.png'), alpha: omni('layers-courtyard', 'alpha-composite.png') }, thumbnail: omni('layers-courtyard', 'thumbnail.webp') },
      { id: 'layers-birthday', title: '灯光贺卡的祝福字', task: 'layerdecompose', width: 576, height: 576, showAlpha: true, input: omni('layers-birthday', 'input.png'), note: '双行祝福文字与彩色散景背景完全分离，方便灵活改字与多语言视觉排版复用。', outputs: [{ label: '背景层', png: omni('layers-birthday', 'layer-0.png'), alpha: omni('layers-birthday', 'alpha-0.png') }, { label: '前景层', png: omni('layers-birthday', 'layer-1.png'), alpha: omni('layers-birthday', 'alpha-1.png') }], composite: { label: '两层合成', png: omni('layers-birthday', 'composite.png'), alpha: omni('layers-birthday', 'alpha-composite.png') }, thumbnail: omni('layers-birthday', 'thumbnail.webp') }
    ]
  };

  /* ------------------------------------------------------------------------
     04. CrossID Data (5 Single Slider Scenarios + 4 Multi-ID Combos)
     ------------------------------------------------------------------------ */
  var CROSSID_DATA = {
    cases: [
      { id: 'light', labelZh: '光影与配饰', prompt: 'A person reading a book, wearing wire glasses, in a bedroom at dusk with lights on.', reference: '/demos/crossid/assets/paper/ref-light.webp', baseline: '/demos/crossid/assets/paper/baseline-light.webp', ours: '/demos/crossid/assets/paper/out-light.webp' },
      { id: 'expression', labelZh: '服饰与表情', prompt: 'Medium close-up, a person wearing police uniform, calm expression, sharp focus.', reference: '/demos/crossid/assets/paper/ref-expression.webp', baseline: '/demos/crossid/assets/paper/baseline-expression.webp', ours: '/demos/crossid/assets/paper/out-expression.webp' },
      { id: 'action', labelZh: '动作互动', prompt: 'Bust shot, a person holding up a slice of cake using both hands, wearing a subtle smile.', reference: '/demos/crossid/assets/paper/ref-action.webp', baseline: '/demos/crossid/assets/paper/baseline-action.webp', ours: '/demos/crossid/assets/paper/out-action.webp' },
      { id: 'pose', labelZh: '姿态与场景', prompt: 'A person looking back over her shoulder with a gentle smile, standing in front of the Eiffel Tower.', reference: '/demos/crossid/assets/paper/ref-pose.webp', baseline: '/demos/crossid/assets/paper/baseline-pose.webp', ours: '/demos/crossid/assets/paper/out-pose.webp' },
      { id: 'style', labelZh: '艺术风格化', prompt: 'GTA style, a gangster in a green hoodie, holding bat, leaning on a wall, bold outlines, low angle shot.', reference: '/demos/crossid/assets/paper/ref-style.webp', baseline: '/demos/crossid/assets/paper/baseline-style.webp', ours: '/demos/crossid/assets/paper/out-style.webp' }
    ],
    multiPairs: [
      { id: 'ab', label: 'A + B', firstLabel: '身份 A', secondLabel: '身份 B', refOne: '/demos/crossid/assets/paper/person-a.webp', refTwo: '/demos/crossid/assets/paper/person-b.webp', result: '/demos/crossid/assets/paper/pair-ab.webp', promptZh: '两位人物并肩而坐，自然微笑。', promptEn: 'Two people sitting together, smiling.' },
      { id: 'bc', label: 'B + C', firstLabel: '身份 B', secondLabel: '身份 C', refOne: '/demos/crossid/assets/paper/person-b.webp', refTwo: '/demos/crossid/assets/paper/person-c.webp', result: '/demos/crossid/assets/paper/pair-bc.webp', promptZh: '两位人物共进晚餐，面朝镜头。', promptEn: 'Two people at dinner, facing the camera.' },
      { id: 'cd', label: 'C + D', firstLabel: '身份 C', secondLabel: '身份 D', refOne: '/demos/crossid/assets/paper/person-c.webp', refTwo: '/demos/crossid/assets/paper/person-d.webp', result: '/demos/crossid/assets/paper/pair-cd.webp', promptZh: '两位人物半身同框合影构图。', promptEn: 'Two people sitting together in a bust-shot composition.' },
      { id: 'ad', label: 'A + D', firstLabel: '身份 A', secondLabel: '身份 D', refOne: '/demos/crossid/assets/paper/person-a.webp', refTwo: '/demos/crossid/assets/paper/person-d.webp', result: '/demos/crossid/assets/paper/pair-ad.webp', promptZh: '两位人物在餐桌前开怀相聚。', promptEn: 'Two people at dinner, looking happy.' }
    ],
    benchmarks: [
      { metric: 'Face Sim', ours: '0.6291', baseline: '0.6274', label: '身份相似度 #1' },
      { metric: 'CLIP-T', ours: '0.2508', baseline: '0.2422', label: '文本一致性 #1' },
      { metric: 'SC (1-5)', ours: '4.362', baseline: '4.094', label: '语义准确度 #1' },
      { metric: 'IQ (1-5)', ours: '4.316', baseline: '4.001', label: '图像质量 #1' }
    ]
  };

  /* ------------------------------------------------------------------------
     05. RAPID Data (5 Chapters + ACHR/PEAP/ARFG — ZERO authors!)
     ------------------------------------------------------------------------ */
  var RAPID_DATA = {
    videoUrl: '/demos/rapid/RAPID.mp4',
    pdfUrl: '/demos/rapid/RAPID.pdf',
    posterUrl: '/demos/rapid/cover.jpg',
    chapters: [
      { index: '01', title: '方法对照与物理效果', subtitle: '碗与蒸汽、灯源与局部照明、阴影与反射清除，对比 OmniPaint / ObjectClear', startSec: 3.5, timestampLabel: '0:04', thumb: '/demos/rapid/thumbs/ch01.jpg' },
      { index: '02', title: '密集相似物体', subtitle: '巧克力、蜡烛、甜点与青苹果等密集堆叠场景，精准消除且不发生物体复制', startSec: 31.5, timestampLabel: '0:32', thumb: '/demos/rapid/thumbs/ch02.jpg' },
      { index: '03', title: '同图/密集切换目标', subtitle: '固定指令 "remove the object." 仅替换 Mask，自由切换会议室与密集目标', startSec: 48.5, timestampLabel: '0:49', thumb: '/demos/rapid/thumbs/ch03.jpg' },
      { index: '04', title: '多目标同时移除', subtitle: '一次框选电脑+相机、挂画+盆栽+地面物品等室内多处目标并同步移除', startSec: 80.5, timestampLabel: '1:21', thumb: '/demos/rapid/thumbs/ch04.jpg' },
      { index: '05', title: '文字/动漫/绘画', subtitle: '招牌文字、杯身文字、动漫人物与油画路灯等跨视觉风格泛化移除', startSec: 89.2, timestampLabel: '1:29', thumb: '/demos/rapid/thumbs/ch05.jpg' }
    ],
    methods: [
      { acronym: 'ACHR', fullName: 'Asymmetric Clean-Handle Routing', titleZh: '非对称纯净句柄路由', description: '在固定指令 "remove the object." 下强化掩码内条件 Token 对 object 句柄的注意力，同时阻断反向吸收并抑制非目标竞争。' },
      { acronym: 'PEAP', fullName: 'Physical-Effect Affinity Propagation', titleZh: '物理效果亲和传播', description: '挖掘目标区域与外部区域的自注意力亲和力，无需预定义类别即可自动发现并清除掩码外的蒸汽、光照、阴影与倒影。' },
      { acronym: 'ARFG', fullName: 'Anchor-Referenced Regional Flow Guidance', titleZh: '锚点参考区域流引导', description: '以源图锚点速度调控目标区域生成轨迹，从源头避免密集相似物体场景中的上下文复制伪影，保持非目标区域零扰动。' }
    ]
  };

  /* ------------------------------------------------------------------------
     06. SMF Data (3 Tabs × 12 Local MP4s + NVIDIA PhysicalAI Attribution)
     ------------------------------------------------------------------------ */
  var SMF_DATA = {
    attribution:
      '3D 台球对比视频基于公开合成物理基准 NVIDIA PhysicalAI 评测生成；所有对比均采用相同观测历史帧与相同采样噪声。',
    tabs: [
      {
        id: 'impact-zone',
        label: '3D 台球多块滚动',
        shortLabel: '3D 台球',
        layoutTags: ['左 · Ground Truth (GT)', '中 · Flow Matching (FM)', '右 · SMF (Ours)'],
        phaseNote: '前 9 帧（t=0..8）为观测历史块，后 12 帧（t=9..20）为自回归生成未来块'
      },
      {
        id: 'multi-parabolic',
        label: '多视角与抛物线加速',
        shortLabel: '多视角/抛物线',
        layoutTags: ['左 · Ground Truth (GT)', '中 · Flow Matching (FM)', '右 · SMF (Ours)'],
        phaseNote: '抛物线前 5 帧（t=0..4）历史、后 4 帧预测；3D 台球前 9 帧历史、后 12 帧生成'
      },
      {
        id: 'kv-cache',
        label: 'KV 缓存机理干预实验',
        shortLabel: 'KV 缓存干预',
        layoutTags: ['上排 · Reference / Static / Moving', '下排 · 重置 L1–10 / L11–20 / L21–30'],
        phaseNote: '重置中间层 L11–20 会令被撞球运动显著停滞，直观证明中间层历史缓存承载核心运动信息'
      }
    ],
    scenes: [
      // Tab 1: 3D 台球 (5)
      { id: 'billiards-2k-8600', tabId: 'impact-zone', kind: 'billiards', title: '场景 8600 · 主视角（2k 步）', shortTitle: '场景 8600 · 2k 步', video: '/demos/smf/assets/videos/billiards_2k_8600_ImpactZone.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '终帧 t=20 时左上角浅色球在 FM 中飞出画面消失，SMF 与 GT 一致保留在框内', metricChip: 'ADE 24.61→11.33 px · FDE 64.12→6.72 px', compareMetrics: [{ label: 'ADE ↓', fm: '24.61 px', smf: '11.33 px' }, { label: 'FDE ↓', fm: '64.12 px', smf: '6.72 px' }, { label: '可见度召回 ↑', fm: '75.7%', smf: '94.2%' }, { label: 'Latent MSE ↓', fm: '0.0448', smf: '0.0309' }] },
      { id: 'billiards-6k-5853', tabId: 'impact-zone', kind: 'billiards', title: '场景 5853 · 主视角（6k 步）', shortTitle: '场景 5853 · 6k 步', video: '/demos/smf/assets/videos/billiards_6k_5853_ImpactZone.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '黄球左移速度对比：终帧时 GT 与 SMF 已达左边缘，FM 明显滞后', metricChip: 'ADE 18.93→9.80 px · FDE 34.20→14.89 px', compareMetrics: [{ label: 'ADE ↓', fm: '18.93 px', smf: '9.80 px' }, { label: 'FDE ↓', fm: '34.20 px', smf: '14.89 px' }, { label: '可见度召回 ↑', fm: '94.8%', smf: '96.8%' }, { label: 'Latent MSE ↓', fm: '0.0490', smf: '0.0356' }] },
      { id: 'billiards-6k-7229', tabId: 'impact-zone', kind: 'billiards', title: '场景 7229 · 主视角（6k 步）', shortTitle: '场景 7229 · 6k 步', video: '/demos/smf/assets/videos/billiards_6k_7229_ImpactZone.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '白球与右侧小灰球间距：GT 与 SMF 保持稳定，FM 白球向左上漂移', metricChip: 'ADE 15.67→8.71 px · FDE 41.39→11.57 px', compareMetrics: [{ label: 'ADE ↓', fm: '15.67 px', smf: '8.71 px' }, { label: 'FDE ↓', fm: '41.39 px', smf: '11.57 px' }, { label: '可见度召回 ↑', fm: '99.5%', smf: '99.6%' }, { label: 'Latent MSE ↓', fm: '0.0549', smf: '0.0303' }] },
      { id: 'billiards-6k-7922', tabId: 'impact-zone', kind: 'billiards', title: '场景 7922 · 主视角（6k 步）', shortTitle: '场景 7922 · 6k 步', video: '/demos/smf/assets/videos/billiards_6k_7922_ImpactZone.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '右侧斑点球穿越白球下方：终帧位置 SMF 贴近 GT，FM 停留在白球右下方', metricChip: 'ADE 23.12→14.99 px · FDE 46.33→24.84 px', compareMetrics: [{ label: 'ADE ↓', fm: '23.12 px', smf: '14.99 px' }, { label: 'FDE ↓', fm: '46.33 px', smf: '24.84 px' }, { label: '可见度召回 ↑', fm: '99.7%', smf: '100.0%' }, { label: 'Latent MSE ↓', fm: '0.0419', smf: '0.0350' }] },
      { id: 'billiards-6k-7074', tabId: 'impact-zone', kind: 'billiards', title: '场景 7074 · 主视角（6k 步）', shortTitle: '场景 7074 · 6k 步', video: '/demos/smf/assets/videos/billiards_6k_7074_ImpactZone.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '碰撞后黑球与透明玻璃球的分离间距更吻合真实物理轨迹', metricChip: 'ADE 13.95→9.98 px · FDE 21.93→12.32 px', compareMetrics: [{ label: 'ADE ↓', fm: '13.95 px', smf: '9.98 px' }, { label: 'FDE ↓', fm: '21.93 px', smf: '12.32 px' }, { label: '可见度召回 ↑', fm: '90.5%', smf: '94.6%' }, { label: 'Latent MSE ↓', fm: '0.0360', smf: '0.0308' }] },
      // Tab 2: 多视角与抛物线 (4)
      { id: 'parabolic-5ep-downward', tabId: 'multi-parabolic', kind: 'parabolic', title: '抛物线加速下落（5 轮 EMA）', shortTitle: '抛物线加速下落', video: '/demos/smf/assets/videos/parabolic_5ep_downward.mp4', width: 1152, height: 446, fps: 4, nbFrames: 9, duration: 2.25, obsLastFrame: 4, lookpoint: '过最高点 t=4 后，FM 中红/蓝球反向上飘，SMF 准确沿抛物线下落', metricChip: 'ADE 30.69→10.07 px · 成功率 25%→50%', compareMetrics: [{ label: 'ADE ↓', fm: '30.69 px', smf: '10.07 px' }, { label: '8px 成功率 ↑', fm: '25.0%', smf: '50.0%' }, { label: 'Latent MSE ↓', fm: '0.1617', smf: '0.0710' }] },
      { id: 'billiards-6k-7619-topdown', tabId: 'multi-parabolic', kind: 'billiards', title: '场景 7619 · 俯视角 TopDown', shortTitle: '7619 · TopDown', video: '/demos/smf/assets/videos/billiards_6k_7619_TopDown.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '终帧两颗蓝球间距：FM 明显过度分离，SMF 与 GT 高度一致', metricChip: 'ADE 11.69→5.21 px · FDE 21.12→8.98 px', compareMetrics: [{ label: 'ADE ↓', fm: '11.69 px', smf: '5.21 px' }, { label: 'FDE ↓', fm: '21.12 px', smf: '8.98 px' }, { label: '可见度召回 ↑', fm: '98.8%', smf: '99.3%' }, { label: 'Latent MSE ↓', fm: '0.0101', smf: '0.0061' }] },
      { id: 'billiards-6k-2790-behindcue', tabId: 'multi-parabolic', kind: 'billiards', title: '场景 2790 · 球杆后视角 BehindCue', shortTitle: '2790 · BehindCue', video: '/demos/smf/assets/videos/billiards_6k_2790_BehindCue.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '终帧黄球左侧小蓝球在 GT 与 SMF 中清晰可见，在 FM 中丢失', metricChip: 'ADE 16.36→6.72 px · FDE 24.88→10.45 px', compareMetrics: [{ label: 'ADE ↓', fm: '16.36 px', smf: '6.72 px' }, { label: 'FDE ↓', fm: '24.88 px', smf: '10.45 px' }, { label: '可见度召回 ↑', fm: '96.2%', smf: '98.5%' }, { label: 'Latent MSE ↓', fm: '0.0162', smf: '0.0132' }] },
      { id: 'billiards-6k-2158-behindcue', tabId: 'multi-parabolic', kind: 'billiards', title: '场景 2158 · 球杆后视角 BehindCue', shortTitle: '2158 · BehindCue', video: '/demos/smf/assets/videos/billiards_6k_2158_BehindCue.mp4', width: 1152, height: 446, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '碰撞后棕球与玻璃球左右次序：FM 出现次序反转，SMF 保持正确', metricChip: 'ADE 10.16→4.93 px · FDE 14.31→5.35 px', compareMetrics: [{ label: 'ADE ↓', fm: '10.16 px', smf: '4.93 px' }, { label: 'FDE ↓', fm: '14.31 px', smf: '5.35 px' }, { label: '可见度召回 ↑', fm: '98.0%', smf: '100.0%' }, { label: 'Latent MSE ↓', fm: '0.0134', smf: '0.0098' }] },
      // Tab 3: KV 缓存机理干预 (3)
      { id: 'cache-intervention-6558', tabId: 'kv-cache', kind: 'intervention', title: '场景 6558 · KV 缓存分层干预', shortTitle: '场景 6558', video: '/demos/smf/assets/videos/cache_intervention_6558.mp4', width: 720, height: 544, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '被撞球 t=12 位移：Moving 29.6 px → 重置 L11–20 骤降至 <0.1 px，重置 L21–30 仍为 23.4 px', metricChip: 'Moving 29.6 → L11–20 <0.1 px', interventionMetrics: [{ label: 'Static V', value: '<0.1 px' }, { label: 'Moving V', value: '29.6 px' }, { label: '重置 L1–10', value: '21.7 px' }, { label: '重置 L11–20', value: '<0.1 px', highlight: true }, { label: '重置 L21–30', value: '23.4 px' }] },
      { id: 'cache-intervention-4732', tabId: 'kv-cache', kind: 'intervention', title: '场景 4732 · KV 缓存分层干预', shortTitle: '场景 4732', video: '/demos/smf/assets/videos/cache_intervention_4732.mp4', width: 720, height: 544, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '被撞球 t=12 位移：Moving 59.4 px → 重置 L11–20 降至 27.7 px，重置 L21–30 保持 54.7 px', metricChip: 'Moving 59.4 → L11–20 27.7 px', interventionMetrics: [{ label: 'Static V', value: '3.4 px' }, { label: 'Moving V', value: '59.4 px' }, { label: '重置 L1–10', value: '40.5 px' }, { label: '重置 L11–20', value: '27.7 px', highlight: true }, { label: '重置 L21–30', value: '54.7 px' }] },
      { id: 'cache-intervention-7786', tabId: 'kv-cache', kind: 'intervention', title: '场景 7786 · KV 缓存分层干预', shortTitle: '场景 7786', video: '/demos/smf/assets/videos/cache_intervention_7786.mp4', width: 720, height: 544, fps: 6, nbFrames: 21, duration: 3.5, obsLastFrame: 8, lookpoint: '被撞球 t=12 位移：Moving 46.4 px → 重置 L11–20 降至 10.1 px，重置 L21–30 保持 44.1 px', metricChip: 'Moving 46.4 → L11–20 10.1 px', interventionMetrics: [{ label: 'Static V', value: '0.2 px' }, { label: 'Moving V', value: '46.4 px' }, { label: '重置 L1–10', value: '31.8 px' }, { label: '重置 L11–20', value: '10.1 px', highlight: true }, { label: '重置 L21–30', value: '44.1 px' }] }
    ]
  };

  global.CVML_SHOWCASE_DATA = {
    achievements: ACHIEVEMENTS,
    sgf: SGF_DATA,
    stylepilot: STYLEPILOT_DATA,
    alpha: ALPHA_DATA,
    crossid: CROSSID_DATA,
    rapid: RAPID_DATA,
    smf: SMF_DATA
  };
})(window);
