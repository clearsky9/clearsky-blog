# 个人博客搭建方案

- 技术路线：Astro + Markdown + GitHub Actions + GitHub Pages
- 文档日期：2026-12-20
- 当前状态：初版已按本方案搭建，使用说明和线上地址见 [README](../README.md)。
- 站点定位：作者一个人维护、访客只读的个人文章展示博客。
- 设备范围：面向桌面浏览器，不要求兼容手机。

## 1. 定位和首版范围

这个博客只展示作者自己写的文章。发布内容的人只有作者，访客打开链接阅读即可，不需要注册、登录或参与互动。

首版只包含：

- 首页：站点名称、一句简短介绍，以及按发布日期从新到旧排列的文章列表。
- 文章页：一篇完整文章，带标题和发布日期。
- 关于页：一小段作者介绍，内容由作者自己维护。
- 一个简单的 404 页面。
- RSS 和 sitemap，方便订阅和搜索引擎收录。

明确不做：用户注册、登录、作者后台、评论、留言板、站内搜索、标签、分类、独立归档页、访问统计、订阅推送、在线编辑器和数据库。这些都不属于本项目，也不作为后续预留功能。

首版要满足的验收目标：

- 发布一篇新文章只需要新增一个 Markdown 文件并推送。
- 访客只看到文章内容，页面上没有与阅读无关的入口。
- 线上地址能通过 HTTPS 访问，桌面浏览器里排版正常，文章链接可以直接打开和分享。
- 构建失败时保留上一个线上版本，能从 Git 历史恢复。
- 内容、主题和部署配置都在自己的仓库里，以后可以整体迁到别的静态托管。

## 2. GitHub Pages 的边界

GitHub Pages 托管的是构建后的 HTML、CSS、JavaScript 和图片。它不运行后台程序，也没有数据库。这个博客只需要展示静态文章，刚好适合。因为不需要账号、评论和在线发布，所以不需要服务器。

使用 GitHub Free 时，Pages 需要公开仓库。想让私有仓库也发布 Pages，需要 GitHub Pro 等付费计划。按 GitHub 的说明，发布后的站点不能超过 1 GB，每月 100 GB 流量是软上限；它面向个人、组织和项目展示，不适合以交易为主的商业站，也不能处理密码或支付信息。

## 3. 技术选型

| 项目 | 选择 | 说明 |
| --- | --- | --- |
| 托管 | GitHub Pages | 免费、和仓库直接集成，适合纯静态博客 |
| 站点生成器 | Astro 当前稳定版 | 默认输出静态页面，Markdown 支持好，页面结构容易改 |
| 内容格式 | Markdown | 文件可读、可迁移，适合长期积累 |
| 自动部署 | GitHub Actions | 推送后构建并发布，不提交构建产物 |
| 主题 | 自写的轻量阅读主题 | 只有文章、导航和少量页面，不引入前端框架或交互组件 |
| 域名 | 首版使用 GitHub Pages 地址 | 自定义域名等站点稳定后再单独配置 |

备选方案里，Hugo 构建很快，单个可执行文件就能运行；如果主要精力放在写文章、几乎不改模板，它很合适。它的模板语法对第一次做网站的人没有 Astro 直观。Hexo 的主题选择多，但插件和依赖链更杂，长期维护成本更高。

WordPress、需要服务端渲染的 Next.js 站点都要运行环境，GitHub Pages 不能直接承担，而且它们对这个站点的功能来说过于复杂。

本地环境用 Node、npm 和 Git 即可。2026-12-20 检查到本机已有 Node 24.14、npm 11.9 和 Git 2.45，满足当时最新稳定版 Astro 7.5.2 对 Node 的最低要求。没有安装 `gh` CLI 不影响搭建，推送用 Git 命令即可。

## 4. 整体流程

```text
作者写 Markdown
    ↓
本地预览与检查
    ↓
git push 到 main
    ↓
GitHub Actions：安装依赖 → 内容与类型检查 → 构建 → 部署
    ↓
GitHub Pages 上线
```

`main` 分支保存源码和文章，不保存构建结果。需要发布的文件由 Actions 临时生成并部署，不另建保存构建产物的 `gh-pages` 分支。

站点全部预渲染成静态页面，读者访问时不需要客户端路由，也不依赖 JavaScript 框架。读文章本身不需要运行任何前端脚本。

## 5. 页面和界面

首版页面和地址安排如下：

| 地址 | 内容 |
| --- | --- |
| `/` | 站点名称、简短介绍、全部已发布文章，按发布日期从新到旧排列 |
| `/posts/<slug>/` | 文章标题、发布日期、正文，以及返回首页的链接 |
| `/about/` | 作者简介和可选的联系方式 |
| `/404.html` | 带返回首页链接的 404 页面 |
| `/rss.xml` | RSS 订阅 |
| sitemap | 供搜索引擎使用的站点地图 |

首页的每篇文章显示标题和日期，有摘要时一并显示。首版不设分页，也不单独做归档页。页头只有站点名称和“首页”“关于”“RSS”几个链接，页脚只放版权信息。

界面采用阅读优先的布局。首页保持简单，把注意力留给文章标题和摘要。正文限制行宽，中文每行约 34 字，行距、段间距和标题层级清楚。代码块有语法高亮和横向滚动，过宽的表格在自身区域横向滚动。

字体使用系统中文字体栈，深浅色跟随系统设置，不做手动切换按钮。颜色要满足正文和背景的对比度要求，键盘焦点要看得见。文章里的图片在进入仓库前压缩，页面上写明宽高，避免内容加载时跳动，并为内容图片写替代文字。首版不设计封面图。

## 6. 文章格式

文章放在 `src/content/posts/`，一篇一个 `.md` 文件。frontmatter 只保留展示文章需要的字段：

```yaml
---
title: 文章标题
description: 可选，列表里的一句话摘要或分享时的描述
pubDate: 2026-12-20
updatedDate: 2026-12-21
draft: true
---
```

`title` 和 `pubDate` 必填。`description`、`updatedDate`、`draft` 选填。`draft: true` 的文章不进入生产构建，未写 `draft` 时视为已发布。构建时用内容集合的 schema 校验字段，必填字段缺失或日期格式不对就让检查失败。

不设置标签、分类和封面字段。`description` 没写时，首页只显示标题和日期。

文章地址由文件名生成。文件名用英文、数字和连字符，例如 `my-first-post.md` 对应 `/posts/my-first-post/`，以后改标题不用改链接。不要随意改已发布文章的文件名；如果确实要改，需要给旧地址做跳转。

仓库公开后，已经提交过的草稿即使标了 `draft`，仍然留在 Git 历史里。真正的私稿不要推送到公开仓库，可以单独放在私有仓库或本地。

## 7. 目标目录

搭建完成后的结构大致如下，目前仓库里只有 `docs/`：

```text
personal-blog/
├─ .github/workflows/deploy.yml   # 构建和发布
├─ docs/
│  └─ personal-blog-plan.md      # 本方案
├─ public/                        # 图标、文章图片等原样复制的文件
├─ src/
│  ├─ components/                 # 页头和页脚
│  ├─ content/posts/              # 文章
│  ├─ layouts/                    # 页面骨架和 SEO 信息
│  ├─ pages/                      # 首页、文章页、关于、404 和 RSS
│  ├─ styles/                     # 设计变量和全局样式
│  └─ content.config.ts           # 内容集合与字段校验
├─ astro.config.mjs               # 站点地址、base、集成配置
├─ package.json
├─ package-lock.json
└─ README.md                      # 写作、发布和排错说明
```

本地脚本约定为 `npm run dev`、`npm run check`、`npm run build` 和 `npm run preview`。部署时用 `npm ci` 按锁文件安装依赖，保证 GitHub Actions 和本地使用同一组版本。

## 8. 仓库命名和站点地址

建议使用 `<GitHub用户名>.github.io` 作为仓库名。这是用户站点，地址是 `https://<GitHub用户名>.github.io/`，直接位于域名根路径，不用处理子路径。

如果这个名字不能用，可以建名为 `blog` 的项目仓库，地址会变成 `https://<GitHub用户名>.github.io/blog/`。这时 Astro 的 `site` 和 `base` 都要相应配置，站内链接和图片地址必须通过统一的路径辅助生成。`base` 漏配通常表现为首页能开，但样式、图片或文章链接返回 404。

仓库地址、站点名称、作者名和简介在正式搭建前填写。后续绑定自定义域名时，要把站点公开地址一并改成新域名，让 canonical、RSS 和 sitemap 都使用新地址。

## 9. 自动部署

在仓库的 Settings → Pages → Build and deployment 中，把发布来源设为 GitHub Actions。

工作流监听推送到 `main` 和手动触发。PR 只运行内容和构建检查，不发布。部署步骤使用 GitHub 官方 Pages actions，并设置 `github-pages` 环境、最小权限和并发控制，避免两次部署互相覆盖。

一次部署依次做这些事：

1. 检出源码，安装 Node 24 并按 `package-lock.json` 安装依赖。
2. 运行 `npm run check` 和 `npm run build`。
3. 上传构建生成的静态文件。
4. 部署到 GitHub Pages，并输出线上地址。

构建失败时不会替换已上线的站点。要回滚，就撤销或回退出问题的提交，再推送到 `main`，让 Actions 重新部署。需要的操作和排查方法写进 README，避免以后上线只能靠记忆。

## 10. 自定义域名

首版先不绑定域名。需要时，推荐用 `blog.example.com` 这样的子域名，配置比较直接：

1. 先在仓库的 Pages 设置里填写自定义域名，保存后再改 DNS。
2. 在 DNS 服务商处添加 CNAME，把 `blog.example.com` 指向 `<GitHub用户名>.github.io`。这里不要带仓库名。
3. 等 DNS 生效后，在 Pages 设置里开启 Enforce HTTPS。
4. 把 Astro 的站点地址改成新域名，重新部署，检查旧链接和 RSS。

如果要绑定 `example.com` 这样的根域名，需要按 GitHub 文档配置 A 和 AAAA 记录。使用自定义 Actions 工作流发布时，域名由 Pages 设置管理，不需要在仓库里放 CNAME 文件。按照 GitHub 的建议，可以验证域名归属，降低域名被其他仓库占用的风险。

## 11. 实施顺序和验收

| 阶段 | 要做的事 | 完成标准 |
| --- | --- | --- |
| 1. 本地基础 | 初始化 Astro 工程，配置检查、构建脚本和忽略文件 | 本地开发和构建都能启动，生成页面位于 `dist/` |
| 2. 内容和主题 | 内容 schema、首页、文章页、关于、404、RSS、sitemap | 示例文章和草稿表现正确，公开页面和地址齐全 |
| 3. 自动发布 | 部署工作流、Pages 发布来源、仓库地址配置 | 推送到 `main` 后 Actions 成功，线上地址可通过 HTTPS 访问 |
| 4. 质量检查 | 桌面排版、键盘操作、对比度、图片、链接和 Lighthouse 检查 | 关键页面没有明显问题，验收清单全部通过 |
| 5. 使用说明 | README 和上线检查清单 | 按文档能独立完成新建文章、预览、发布、回滚和排查 404 |

具体验收项：

- `npm run check` 和 `npm run build` 通过，错误字段会阻止构建。
- 构建结果里没有 `draft: true` 的文章。
- 首页文章按发布日期从新到旧排列，标题、日期和摘要显示正确。
- 线上首页、文章深链、关于页、RSS 和 404 都能打开，样式和图片路径正确。
- 页面没有登录、注册、评论、搜索、统计等入口，也没有为此加载脚本。
- 在常见桌面宽度下没有横向溢出，导航和文章链接可以用键盘操作。
- 图片有替代文字，正文对比度足够，桌面端 Lighthouse 的性能、无障碍和 SEO 目标都达到 90 分以上。
- Actions 失败时不更新线上版本，撤销提交后可以恢复。
- 按 README 的步骤能让一篇新文章从本地预览走到线上发布。

## 12. 上线后的写文章流程

1. 在 `src/content/posts/` 新建 Markdown 文件，写好标题、日期和正文。
2. 本地运行 `npm run dev` 预览，再运行 `npm run check` 和 `npm run build`。
3. 只把准备公开的内容提交并推送到 `main`。
4. 看 Actions 是否成功，再打开线上文章检查链接和图片。

站点只有作者一个人使用，不需要审批流程。依赖和工具链不需要频繁追新，可以偶尔看一次安全更新和 Astro 的大版本说明，检查通过后再合并。

## 13. 风险和注意事项

- 在中国大陆访问 `github.io` 可能不稳定。绑定自定义域名不会改变站点仍托管在 GitHub 这个事实。如果大陆访问稳定是硬要求，需要另选托管或加 CDN，并遵守当地对域名、备案等要求。
- 公开仓库会公开全部已提交的内容和历史。不要在仓库里写密码、访问令牌或私人草稿。
- 页面不依赖外部字体和脚本 CDN。必须引入第三方资源时，要评估失败时页面是否还能正常阅读。
- GitHub Pages 有容量、流量和用途限制，不适合电商、支付或其他以交易为主的站点。
- 自定义域名、DNS 和仓库权限都在自己的账号下管理，不要把账号密码交给别人。

## 14. 参考

- [GitHub Pages 简介](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [GitHub Pages 使用限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [管理 GitHub Pages 的自定义域名](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)
- [Astro 官方文档：部署到 GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
