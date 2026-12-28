# Kanghui Hua · Academic Homepage

[English](https://huakh.github.io/) · [简体中文](https://huakh.github.io/zh/)

[英文主页](docs/index.html) 和 [中文主页](docs/zh/index.html) 是独立的静态页面。直接双击 `docs/index.html` 可以浏览。桌面端保留侧栏，手机端将资料放在正文之前。右上角可以切换语言和深色模式。

版式参考 [Likui Zhang 的学术主页](https://zhanglk9.github.io/) 和 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)。页面使用本地静态资源和系统字体。两幅项目图为流程示意图。教育经历中的[吉林大学校徽](https://www.jlu.edu.cn/info/1010/47825.m.htm)仅用来标识就读学校。

## 更新内容

在本目录打开终端。正文统一在 [content.mjs](content.mjs) 维护。双语字段的第一项是中文，第二项是英文。

| 位置 | 更新内容 |
| --- | --- |
| `profile` | 姓名、邮箱、照片路径、简介、个人账号和学校链接 |
| `news` | 按年月倒序排列的动态，每条包含年月、表情符号和中英文内容 |
| `papers` | 英文原题、论文配图、中英文简介，以及已确认的作者、会议信息和公开链接 |
| `projects` | 公开仓库、项目介绍、配图文件和仓库内的文档链接 |
| `education` | 学历和起止时间 |
| `internships` | 实习时间、岗位、公司名称、官网链接与工作内容 |
| `docs/assets/site.css` | 页面颜色、字体和响应式布局 |
| `docs/assets/print.css` | 一页简历的打印样式 |

保存后运行以下命令重新生成两种语言的 HTML。生成网页只用 Node.js 内置模块。直接编辑生成的 HTML 会在下一次运行时被覆盖。

```sh
node build.mjs
```

如果要通过本机 HTTP 预览，可运行以下命令并打开 [本地首页](http://127.0.0.1:8000/)。按 Ctrl+C 停止服务。

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## 同步更新 PDF 简历

页面上的 PDF 是单独导出的文件。若改动涉及简历信息，需要同步更新。先重新生成网页，再执行以下命令。导出需要本机有 Google Chrome，首次运行时安装 Playwright Core 即可。

```sh
npm install --no-save --package-lock=false playwright-core
node export-cv.cjs
```

也可在浏览器中分别打开两种语言的页面，选择打印，纸张选 A4，关闭页眉页脚，保存为 `docs/assets/cv-zh.pdf` 和 `docs/assets/cv-en.pdf`。导出后核对页数、题名、联系方式及链接。简历省去动态、配图和论文简介，保留研究题名及已确认的作者贡献。

## 更新线上主页

GitHub Pages 从 `main` 分支的 `/docs` 目录发布。英文主页使用根地址，中文主页使用 `/zh/`。更新文件并推送至同一仓库即可保留这两个地址。

发布前检查生成的网页、简历以及准备提交的改动。公开仓库的文件和历史均可查看。不要将本项目目录外的个人资料提交到仓库。

```sh
git add content.mjs build.mjs export-cv.cjs docs README.md
git diff --cached --stat
git commit -m "Update academic homepage"
git push origin main
```

完成后在 [Actions](https://github.com/huakh/huakh.github.io/actions) 查看本次发布状态。

## 资料核对

- 项目介绍依据 [Paper Radar](https://github.com/huakh/paper-radar) 和 [Research Frontier Discovery](https://github.com/huakh/research-frontier-discovery) 的公开说明。
- [课题组动态](https://sites.google.com/view/xungong-jlu-ai/home)列出了 ViLAR 的正式题名和录用时间。[ViLAR 项目页](https://github.com/huakh/ViLAR)提供公开补充材料。
- 研究条目的 `id` 用于页面内跳转，如 `#vilar`。`status` 填写已确认的会议名称或审稿状态，`role` 只写作者贡献。网页与简历会自动组合两项。作者名单和公开链接分别放入 `authors` 和 `links`。
- 每篇论文使用一张方法总览图。在 `figures` 中依次填写文件名、双语说明、宽度和高度，图片放在 `docs/assets/`。
