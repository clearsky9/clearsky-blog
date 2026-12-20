# Clear Sky

一个人的文章展示博客。首页按日期列出文章，访客只读；可以按分类、年份或全文搜索找文章。没有登录、评论、统计或数据库。

线上地址：<https://clearsky9.github.io/clearsky-blog/>

站点面向桌面浏览器，不要求兼容手机。

站点使用 Astro 生成静态页面，内容写在 Markdown 里，推送到 `main` 后由 GitHub Actions 自动发布到 GitHub Pages。搜索索引由 Pagefind 在构建时生成。

## 本地运行

需要 Node 24 和 npm。首次运行先安装依赖：

```powershell
npm install
```

常用命令：

```powershell
npm run dev       # 本地预览：http://localhost:4321/clearsky-blog/
npm run check     # 检查内容字段和类型
npm run build     # Astro 构建，然后运行 Pagefind 生成搜索索引
npm run preview   # 预览构建结果（测试搜索用这个）
```

本地预览地址带 `/clearsky-blog/`，因为这是 GitHub Pages 上的项目站点，不是用户名站点。

`npm run dev` 不会生成搜索索引。要检查搜索，先运行 `npm run build`，再用 `npm run preview` 打开 `/clearsky-blog/search/`。

## 写一篇文章

1. 在 `src/content/posts/` 新建 `.md` 文件。
2. 按下面的格式写 frontmatter 和正文。
3. 运行 `npm run dev` 看效果，再运行 `npm run check` 和 `npm run build`。
4. 提交并推送到 `main`。

```md
---
title: 文章标题
description: 可选，首页列表里的一句话摘要
pubDate: 2026-12-20
categories:
  - 随笔
---

正文从这里开始。
```

frontmatter 只接受这六个字段：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题，不能为空 |
| `pubDate` | 是 | 发布日期，写成 `YYYY-MM-DD` |
| `categories` | 是 | 分类列表，至少一个；重复项会自动去重 |
| `description` | 否 | 首页摘要和分享描述，不能是空字符串 |
| `updatedDate` | 否 | 更新日期，写成 `YYYY-MM-DD` |
| `draft` | 否 | `true` 时不进入生产构建、分类、归档和搜索，默认视为已发布 |

不要加标签或封面字段。多出来的字段、空分类或写错的日期会让检查失败。

分类页面会根据已发布文章自动生成，不需要另外维护分类清单。中文分类地址会做 URL 编码，例如“写作”对应 `/categories/%E5%86%99%E4%BD%9C/`。

文件名就是文章地址里的 slug。用英文、数字和连字符，例如 `my-first-post.md` 对应 `/posts/my-first-post/`。文章发布后尽量不要再改文件名；如果必须改，要自己给旧地址做跳转。

仓库是公开的。标了 `draft: true` 的文章虽然不会出现在网站上，但提交后仍然留在 Git 历史里。私人草稿不要推送到这个仓库。

### 在文章里放图片

把图片放在 `src/assets/`，在 Markdown 里用相对路径引用：

```md
![图片的替代文字](../../assets/example.svg)
```

Astro 会处理图片地址、尺寸和 `base` 路径。图片本身尽量先压缩，并给有内容的图片写替代文字。

## 导航和页面

侧栏有六个图标入口：主页、分类、归档、搜索、链接、关于。文章页会继续高亮“主页”，分类详情页高亮“分类”。侧栏底部保留 RSS 入口。

- `/categories/`：所有分类和各自文章数
- `/categories/<分类>/`：该分类的已发布文章
- `/archives/`：按年份分组的已发布文章
- `/search/`：Pagefind 全文搜索，关键词写入 `?q=`
- `/links/`：分组链接页

### 头像和社交链接占位

侧栏默认显示太阳头像占位和三个社交链接占位，不包含任何真实个人信息。要换成自己的内容，编辑 `src/lib/site.ts` 里的 `PROFILE`：

```ts
export const PROFILE = {
  avatar: '/images/avatar.webp', // 图片放在 public/images/ 后填写
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/your-name' },
  ],
};
```

`avatar` 留空时显示太阳图标占位。`socialLinks` 为空时显示三个虚线圆占位；填写后改为可点击的圆按钮，按钮内显示标签首字母。头像和社交链接只在确认内容后填写，不要写私人信息。

### 维护链接页

编辑 `src/data/links.ts`。每个分组有 `title`、`description` 和 `items`，每个条目有 `name`、`href`、`description`。`items` 为空时页面显示预留说明；外链会在新标签页打开，并带上 `rel="noopener noreferrer"`。

当前默认只放了 Astro、GitHub Pages 和 Markdown 的官方文档，友链组留空。没有确认过的友链或工具不要写进去。

## 搜索

搜索由 Pagefind 提供。`npm run build` 在 Astro 构建后扫描 `dist/`，只索引带 `data-pagefind-body` 的文章正文，所以草稿、首页、分类页、搜索页和 404 不会被索引。搜索页才加载 Pagefind 的资源，其他页面不加载。

部署时 GitHub Actions 会运行同一个 `npm run build`，线上索引随文章自动更新。搜索词写入 `/search/?q=关键词`，刷新和分享链接能恢复结果。

## 发布和回滚

工作流在 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)。推送到 `main` 后，它会安装锁定依赖、运行检查、构建（含搜索索引）并部署。PR 只运行检查，不发布。手动触发也只会在 `main` 上部署。

仓库的 Settings → Pages → Build and deployment 里，Source 是 **GitHub Actions**。`main` 保存源码和文章，不保存 `dist/`；不要提交 `node_modules/`、`.astro/`、`dist/pagefind/` 或任何访问令牌。

查看发布结果：打开仓库的 Actions 页面，确认最新一次运行是绿色，再访问线上地址。

需要回滚时，撤销有问题的提交再推送，让 Actions 重新部署。推荐在本地执行：

```powershell
git revert <有问题的提交>
git push
```

构建或检查失败的工作流运行不会替换已经上线的版本。首页或样式 404 时，先检查 `astro.config.mjs` 的 `base` 是否仍是 `/clearsky-blog`，以及有没有把项目误配成根域名站点。

## 改站点名字、简介和地址

- 站点名、简介、侧栏文案在 `src/lib/site.ts`、`src/pages/index.astro`。
- 关于页在 `src/pages/about.astro`。
- 仓库地址和子路径在 `astro.config.mjs` 的 `site`、`base`。
- 颜色、字体和排版在 `src/styles/global.css`。

目前的名称、简介和文章都是通用占位内容，没有填写真实姓名、私人邮箱、所在地、头像或联系方式。要改成自己的正式内容，直接改对应文件，不要写密码或令牌。

以后若要换自定义域名，先在 Pages 设置里配置域名和 HTTPS，再把 `astro.config.mjs` 的 `site` 换成新地址、`base` 改成 `'/'`，重新构建和部署。

## 目录结构

```text
src/
├─ assets/            图片等由 Astro 处理的资源
├─ components/        侧栏、导航图标、文章列表、页脚
├─ content/posts/     Markdown 文章
├─ data/              links.ts 等页面数据
├─ layouts/           页面骨架和 SEO 信息
├─ lib/               站点地址、文章排序、分类、归档和日期工具
├─ pages/             首页、文章页、分类、归档、搜索、链接、关于、404、RSS
├─ styles/            全局样式
└─ content.config.ts  文章字段校验
```

规划文档：

- [个人博客搭建方案](docs/personal-blog-plan.md)
- [个人博客实施计划](docs/personal-blog-implementation-plan.md)
- [参考站功能分析与功能完善计划](docs/feature-enhancement-plan.md)
