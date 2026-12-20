export interface LinkItem {
  name: string;
  href: string;
  description: string;
}

export interface LinkGroup {
  title: string;
  description: string;
  items: LinkItem[];
}

export const LINK_GROUPS: LinkGroup[] = [
  {
    title: '文档',
    description: '写这个博客时会用到的官方文档。',
    items: [
      {
        name: 'Astro 文档',
        href: 'https://docs.astro.build/',
        description: 'Astro 官方文档，包含组件、内容集合和部署说明。',
      },
      {
        name: 'GitHub Pages 文档',
        href: 'https://docs.github.com/en/pages',
        description: 'GitHub Pages 的配置、发布和自定义域名说明。',
      },
      {
        name: 'Markdown 指南',
        href: 'https://www.markdownguide.org/',
        description: 'Markdown 基础语法和扩展语法参考。',
      },
    ],
  },
  {
    title: '友链',
    description: '朋友和常读的站点，之后会慢慢补充。',
    items: [],
  },
];
