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
  portrait: 'assets/kanghui-hua.jpg',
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
      '我的研究方向包括<strong>三维场景重建</strong>、<strong>闭环仿真</strong>和<strong>自动驾驶模型后训练</strong>。我也开发开源工具，帮助研究者跟踪新论文，从已有文献中找到值得进一步探索的问题。',
      'My research focuses on <strong>3D scene reconstruction</strong>, <strong>closed-loop simulation</strong>, and <strong>post-training for autonomous driving</strong>. I also build open-source tools to help researchers keep up with new papers and identify open questions in the literature.'
    ]
  ]
}

// 日期用 YYYY-MM。按月份倒序排列。
export const news = [
  ['2026-09', '🚀', [
    '开源了 <a href="https://github.com/huakh/paper-radar">Paper Radar</a>，每天按研究兴趣筛选论文并推送中文摘要。',
    'I released <a href="https://github.com/huakh/paper-radar">Paper Radar</a>, a daily paper digest with Chinese summaries.'
  ]],
  ['2026-08', '🔍', [
    '发布 <a href="https://github.com/huakh/research-frontier-discovery">Research Frontier Discovery</a> 的 Codex 技能版本。',
    '<a href="https://github.com/huakh/research-frontier-discovery">Research Frontier Discovery</a> is now available as a Codex skill.'
  ]],
  ['2025-09', '🎓', [
    '在吉林大学人工智能学院开始硕士阶段的学习。',
    'I started my master’s studies at Jilin University.'
  ]]
]

// 两种语言均使用相同的英文原题。研究列表只展示题名。
export const papers = [
  'Beyond Observed Rays: Query-Guided Completion of Layered Gaussian Driving Worlds',
  'Controllable Generation of Challenging Driving Scenes with Closed-Loop Refinement',
  'ViLAR: Counterfactualizing Closed-Loop Driving Accidents with Heterogeneous Teachers'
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
