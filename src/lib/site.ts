export const SITE = {
  name: 'Clear Sky',
  description: '记录技术、阅读与日常里值得留下的想法。',
  tagline: '把想记住的，写在这里。',
  language: 'zh-CN',
} as const;

export interface SocialLink {
  label: string;
  href: string;
}

export const PROFILE: {
  avatar: string;
  socialLinks: SocialLink[];
} = {
  // 头像和社交链接先留空，侧栏会显示占位。填写示例见 README。
  avatar: '',
  socialLinks: [],
};

function normalizedBase(): string {
  const base = import.meta.env.BASE_URL;
  return base.endsWith('/') ? base : `${base}/`;
}

export function withBase(path = ''): string {
  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(path) || path.startsWith('#') || path.startsWith('mailto:')) {
    return path;
  }

  return `${normalizedBase()}${path.replace(/^\/+/, '')}`;
}

export function stripBase(pathname: string): string {
  const base = normalizedBase();
  if (pathname === base.slice(0, -1)) return '/';
  if (pathname.startsWith(base)) return `/${pathname.slice(base.length)}`;
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function canonicalUrl(path = '/'): string {
  return new URL(withBase(path), import.meta.env.SITE).href;
}
