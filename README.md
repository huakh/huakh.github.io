# Kanghui Hua · Academic Homepage

[English](https://huakh.github.io/) · [简体中文](https://huakh.github.io/zh/)

[英文主页](docs/index.html) 和 [中文主页](docs/zh/index.html) 是独立的静态页面。直接双击 `docs/index.html` 可以浏览。桌面端保留侧栏，手机端将资料放在正文之前。右上角可以切换语言和深色模式。

布局参考 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)，页面、样式和脚本独立实现。页面不加载远程字体、统计脚本或引用计数服务。浏览器只在点击外部链接时访问相应网站。点云街景为原创示意图，不代表实验数据。Inter 字体按 [SIL OFL 1.1](docs/assets/inter-license.txt) 随站点分发。

## 更新内容

在本目录打开终端。正文统一在 [content.mjs](content.mjs) 维护。双语字段的第一项是中文，第二项是英文。

| 位置 | 更新内容 |
| --- | --- |
| `profile` | 姓名、邮箱、照片路径、简介、个人账号和学校链接 |
| `news` | 按年月倒序排列的中英文动态 |
| `papers` | 每行一条英文原题。主页与两份 PDF 都只显示题名 |
| `projects` | 公开仓库名称、项目名和简介 |
| `education` | 学历和起止时间 |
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

也可在浏览器中分别打开两种语言的页面，选择打印，纸张选 A4，关闭页眉页脚，保存为 `docs/assets/cv-zh.pdf` 和 `docs/assets/cv-en.pdf`。导出后核对页数、题名、联系方式及链接。简历来自网页的打印样式，省去动态和装饰图，研究部分只列题名。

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
- 研究部分仅展示三项工作的原题。网页与 PDF 不列作者名单、投稿去向、评审进度、论文摘要、实验数据或论文链接。
