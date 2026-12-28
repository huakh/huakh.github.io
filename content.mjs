// 首项为中文，次项为英文。正文可以使用简单 HTML，例如链接和强调。
export const profile = {
  name: ['滑康辉', 'Kanghui Hua'],
  role: ['硕士研究生', 'Master’s Student'],
  school: ['吉林大学人工智能学院', 'School of Artificial Intelligence'],
  university: ['吉林大学', 'Jilin University'],
  universityUrl: ['https://www.jlu.edu.cn/', 'https://global.jlu.edu.cn/'],
  schoolUrl: ['https://sai.jlu.edu.cn/', 'https://sai.jlu.edu.cn/en/'],
  location: ['中国，长春', 'Changchun, China'],
  email: 'huakh25@163.com',
  github: 'huakh',
  portrait: 'assets/new.jpg',
  description: [
    '滑康辉，吉林大学人工智能学院硕士研究生，研究自动驾驶、三维场景重建与闭环仿真。',
    'Kanghui Hua is a master’s student at Jilin University working on autonomous driving, 3D scene reconstruction and closed-loop simulation.'
  ],
  about: [
    [
      '我是滑康辉，在<a href="https://www.jlu.edu.cn/">吉林大学</a><a href="https://sai.jlu.edu.cn/">人工智能学院</a>攻读硕士学位，目前在<a href="https://sites.google.com/view/xungong-jlu-ai/home">宫洵教授课题组</a>研究自动驾驶。2025 年，我在吉林大学人工智能学院获得工学学士学位。',
      'I am Kanghui Hua (滑康辉), a master’s student at the <a href="https://sai.jlu.edu.cn/en/">School of Artificial Intelligence</a>, <a href="https://global.jlu.edu.cn/">Jilin University</a>. I work on autonomous driving in <a href="https://sites.google.com/view/xungong-jlu-ai/home">Prof. Xun Gong’s group</a>. I received my B.Eng. from the same school in 2025.'
    ],
    [
      '我研究自动驾驶中的三维场景重建、闭环仿真和模型后训练，也开发开源工具，帮助研究者跟踪新论文、发现研究问题。目前，我尤其关注如何用<strong>前馈式 3D 高斯泼溅（3DGS）</strong>重建驾驶场景，希望与对这一方向感兴趣的同行交流合作。',
      'I study 3D scene reconstruction, closed-loop simulation, and model post-training for autonomous driving. I also build open-source tools to track new papers and identify open questions. I’m currently interested in using <strong>feed-forward 3D Gaussian Splatting (3DGS)</strong> to reconstruct driving scenes and would love to collaborate on this topic.'
    ]
  ]
}

// 日期用 YYYY-MM。按月份倒序排列。
export const news = [
  ['2026-11', '🎉', [
    '我们的论文 <a href="#vilar">ViLAR</a> 被 <strong>AAAI 2027</strong> 主会接收！',
    'Our paper <a href="#vilar">ViLAR</a> was accepted to the <strong>AAAI 2027</strong> main track!'
  ]],
  ['2025-09', '🎓', [
    '在吉林大学人工智能学院开始硕士阶段的学习。',
    'I started my master’s studies at Jilin University.'
  ]]
]

// 两种语言均保留英文原题。只填写已确认的作者、会议信息和公开链接。
const underReview = ['审稿中', 'Under Review']
const firstAuthor = ['第一作者', 'First Author']
export const papers = [
  {
    id: 'vilar',
    title: 'ViLAR: Counterfactualizing Closed-Loop Driving Accidents with Heterogeneous Teachers',
    status: ['AAAI 2027', 'AAAI 2027'],
    authors: '<strong>KangHui Hua</strong>, Jiawei Liu, Xinyu Xia, Xun Gong',
    corresponding: true,
    role: firstAuthor,
    figures: [['vilar-overview.webp', ['ViLAR 方法总览，从闭环事故中提取关键片段、比较教师模型的修复结果并分配后训练预算', 'ViLAR overview showing accident windows, teacher policies and post-training budget allocation'], 2080, 781]],
    links: [
      ['globe', ['项目', 'Project'], 'https://github.com/huakh/ViLAR'],
      ['file', ['补充材料', 'Supplement'], 'https://github.com/huakh/ViLAR/blob/main/supplementary.pdf']
    ],
    text: [
      'ViLAR 让不同的教师模型重走事故前的关键路段，比较它们如何避险，并据此筛选适合自动驾驶模型后训练的片段。',
      'ViLAR compares how different teacher policies respond in the moments before a crash to identify which driving sequences are most useful for post-training.'
    ]
  },
  {
    id: 'grade',
    title: 'GRADE: Constrained Refinement of Language-Grounded Driving Tests with Multimodal Feedback',
    status: underReview,
    role: firstAuthor,
    figures: [['grade-overview.webp', ['GRADE 方法总览，语言引导的场景生成、闭环仿真与反馈优化', 'GRADE overview showing language-guided scenario generation, closed-loop simulation and feedback'], 2080, 1187]],
    text: [
      'GRADE 把自然语言指令转成驾驶测试，再根据自车的反应调整切入时机等细节，找出既符合原指令、又能暴露模型弱点的场景。',
      'GRADE turns a driving instruction into a simulation, then adjusts details such as merge timing to expose a policy’s weaknesses while preserving the requested maneuver.'
    ]
  },
  {
    id: 'fullsplat',
    title: 'Beyond Observed Rays: Query-Guided Completion of Layered Gaussian Driving Worlds',
    status: underReview,
    role: firstAuthor,
    figures: [['fullsplat-overview.webp', ['FullSplat 方法总览，查询引导的物体与背景补全及跨层场景融合', 'FullSplat overview showing query-guided object and background completion and cross-layer integration'], 2080, 824]],
    text: [
      'FullSplat 预测视角变化或车辆编辑会露出哪些区域，提前补全被遮挡的车身和背景，供后续仿真反复使用。',
      'FullSplat predicts what a new viewpoint or a vehicle edit will reveal and fills in hidden vehicle surfaces and backgrounds in the 3D scene.'
    ]
  },
  {
    id: 'flowrepairgs',
    title: 'FlowRepairGS: Explicit-Implicit Flow Guidance for Gaussian Splatting Scene Reconstruction',
    status: underReview,
    role: firstAuthor,
    figures: [['flowrepairgs-overview.webp', ['FlowRepairGS 论文中的 CoMend 方法总览，融合显式与隐式反馈以修复三维高斯场景', 'CoMend overview from FlowRepairGS showing how explicit and implicit feedback guide 3D Gaussian scene repair'], 2080, 723]],
    text: [
      'CoMend 结合交通参与者的空间关系与视觉、驾驶模型的反馈，逐步修复三维高斯场景中的几何错误和缺失细节。',
      'CoMend combines spatial relations in traffic with feedback from vision and driving models to correct geometry and fill gaps in 3D Gaussian scenes.'
    ]
  }
]

export const projects = [
  {
    name: 'Paper Radar', repo: 'paper-radar', image: 'paper-radar.svg',
    category: ['Python 工具', 'Python Tool'],
    subtitle: ['按研究兴趣定制的每日论文简报', 'A personalized daily digest of research papers'],
    links: [
      ['book', ['部署指南', 'Setup'], 'docs/DEPLOYMENT.md'],
      ['file', ['系统架构', 'Architecture'], 'docs/ARCHITECTURE.md']
    ],
    text: [
      '从 arXiv 和 OpenAlex 检索论文，去重后按兴趣排序，通过微信推送中文摘要、配图和原文链接。',
      'Searches arXiv and OpenAlex, removes duplicates, and ranks papers by topic. The WeChat digest includes Chinese summaries, figures, and links to the original papers.'
    ]
  },
  {
    name: 'Research Frontier Discovery', repo: 'research-frontier-discovery', image: 'frontier.svg',
    category: ['Codex 技能', 'Codex Skill'],
    subtitle: ['从文献证据中发现可检验的研究问题', 'Finding testable research questions in the literature'],
    links: [
      ['file', ['提示词', 'Prompt'], 'prompts/research-direction-discovery.zh-CN.md'],
      ['book', ['示例', 'Example'], 'examples/autonomous-driving.zh-CN.md']
    ],
    text: [
      '将研究想法与已有论文逐一对照，找出尚无定论的问题，并设计能验证假设的实验。也可以单独使用提示词。',
      'Compares an idea with prior work, identifies what remains unresolved, and suggests experiments to test the hypothesis. Also available as a standalone prompt.'
    ]
  }
]

export const education = [
  { degree: ['硕士研究生', 'Master’s student'], dates: ['2025.09 至今', 'Sep 2025 – Present'] },
  { degree: ['工学学士', 'Bachelor of Engineering'], dates: ['2021.09 – 2025.06', 'Sep 2021 – Jun 2025'] }
]

export const internships = [
  {
    dates: ['2026.07 – 2026.09', 'Jul 2026 – Sep 2026'],
    role: ['逐场景优化实习生', 'Per-Scene Optimization Intern'],
    company: ['苏州汤元科技', 'Yootta AI'],
    location: ['', 'Suzhou'],
    url: ['https://www.yootta.com/', 'https://www.yootta.com/index-en.html'],
    paragraphs: [
      [
        '针对夜间、恶劣天气等重建难度较高的驾驶场景，设计统一的评测基准。',
        'Designed a unified benchmark to evaluate driving scene reconstruction at night and in adverse weather.'
      ],
      [
        '制定资产插入与风格适配方案，使新增资产的视觉风格与原场景一致。',
        'Devised a method for inserting assets into scenes and matching their visual style to the surroundings.'
      ]
    ]
  }
]
