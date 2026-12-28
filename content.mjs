// 首项为中文，次项为英文。正文可以使用简单 HTML，例如链接和强调。
export const profile = {
  name: ['滑康辉', 'Kanghui Hua'],
  role: ['硕士研究生', 'Master’s Student'],
  school: ['吉林大学人工智能学院', 'School of Artificial Intelligence'],
  university: ['吉林大学', 'Jilin University'],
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
      '我是滑康辉，吉林大学<a href="https://sai.jlu.edu.cn/">人工智能学院</a>硕士研究生，2025 年在这里获得工学学士学位。目前在<a href="https://sites.google.com/view/xungong-jlu-ai/home">宫洵教授课题组</a>研究自动驾驶。',
      'I’m a master’s student in the <a href="https://sai.jlu.edu.cn/en/">School of Artificial Intelligence</a> at Jilin University, where I work in <a href="https://sites.google.com/view/xungong-jlu-ai/home">Prof. Xun Gong’s group</a>. I received my B.Eng. here in 2025.'
    ],
    [
      '我关注<strong>三维场景重建</strong>、<strong>闭环仿真</strong>和自动驾驶模型的后训练。我也开发开源工具，帮助自己和同行跟踪研究进展。',
      'My research interests include <strong>3D scene reconstruction</strong>, <strong>closed-loop simulation</strong> and post-training for autonomous driving. I also build open-source tools for tracking new research.'
    ]
  ]
}

// 日期用 YYYY-MM。按月份倒序排列。
export const news = [
  ['2026-09', [
    '开源了 <a href="https://github.com/huakh/paper-radar">Paper Radar</a>，每天按研究兴趣筛选论文并推送中文摘要。',
    'I released <a href="https://github.com/huakh/paper-radar">Paper Radar</a>, a daily paper digest with Chinese summaries.'
  ]],
  ['2026-08', [
    '发布 <a href="https://github.com/huakh/research-frontier-discovery">Research Frontier Discovery</a> 的 Codex 技能版本。',
    '<a href="https://github.com/huakh/research-frontier-discovery">Research Frontier Discovery</a> is now available as a Codex skill.'
  ]],
  ['2025-09', [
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
    name: 'Paper Radar', repo: 'paper-radar', icon: 'radar',
    text: [
      '从多个来源检索论文，按研究兴趣去重、排序，把中文摘要、论文配图和原文链接整理成微信日报。',
      'Searches several paper indexes, removes duplicates and ranks papers by research interest. The daily WeChat digest includes Chinese summaries, figures and links to the papers.'
    ]
  },
  {
    name: 'Research Frontier Discovery', repo: 'research-frontier-discovery', icon: 'network',
    text: [
      '对照已有论文，区分已有结论和仍待验证的问题，帮助研究者设计能检验假设的实验。提供 Codex 技能和独立提示词。',
      'A Codex skill and standalone prompt for checking an idea against prior work, identifying open questions and designing experiments to test them.'
    ]
  }
]

export const education = [
  { degree: ['硕士研究生', 'Master’s student'], dates: ['2025.09 至今', 'Sep 2025 – Present'] },
  { degree: ['工学学士', 'Bachelor of Engineering'], dates: ['2021.09 – 2025.06', 'Sep 2021 – Jun 2025'] }
]
