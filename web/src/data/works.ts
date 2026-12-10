// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
  /** labelled lines shown on the card, e.g. { label: 'Question', text: '…' } */
  details?: { label: string; text: string }[]
  /** a plain paragraph shown on the card (used by the "How I think" and "Let's talk" cards) */
  note?: string
  /** one large highlighted number or phrase with a small caption, shown instead of the cover box */
  highlight?: { value: string; caption: string }
  /** links shown under the note (used by the "Let's talk" card) */
  links?: { label: string; href: string }[]
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

// Works (English only), shared by both UI languages: one card per project, then the
// "How I think" and "Let's talk" cards. Each project card shows labelled lines (Question, Approach,
// Finding, Recommendation); a line is left out when there is nothing to say.
const SECTIONS: WorkSection[] = [
  {
    id: 'customer-retention',
    no: '01',
    title: 'Customer Retention Analysis',
    tagline: 'SQL',
    highlight: { value: '27% to 77%', caption: 'return rate by week-one activity' },
    details: [
      { label: 'Question', text: 'Which viewers stay on a streaming platform after their first month?' },
      {
        label: 'Approach',
        text: 'Used SQL on 600+ users and 100K ratings, comparing users by how active they were in week one.',
      },
      {
        label: 'Finding',
        text: 'Only 27% of viewers return after month one, but 77% return if they were active 3+ days in week one.',
      },
      { label: 'Recommendation', text: 'Focus onboarding on the first week.' },
    ],
  },
  {
    id: 'banking-transactions',
    no: '02',
    title: 'Banking Transactions and Payments Analytics',
    tagline: 'SQL',
    highlight: { value: '42 flagged', caption: 'transactions above 3x average debit' },
    details: [
      { label: 'Question', text: 'How can a bank spot unusual transactions?' },
      {
        label: 'Approach',
        text: "Designed a normalized database with 50 customers, 71 accounts, 1,240 transactions and 4 payment channels. Wrote a CTE query comparing each debit to its account's average.",
      },
      { label: 'Finding', text: "42 transactions flagged as above 3x the account's average debit." },
    ],
  },
  {
    id: 'chipmit-tracker',
    no: '03',
    title: 'ChipMIT Programme Tracker',
    tagline: 'Excel',
    highlight: { value: '14 roles', caption: 'tracked across 5 events and 10 milestones' },
    details: [
      { label: 'Question', text: "How do you keep a new club's first year organised?" },
      { label: 'Approach', text: 'Built an Excel tracker covering 5 events, 10 milestones and 14 roles.' },
      { label: 'Finding', text: 'One status dashboard for the whole year.' },
    ],
  },
  {
    id: 'how-i-think',
    no: '04',
    title: 'How I think',
    tagline: '',
    note: 'Engineers break a messy problem into parts, test each part and trust evidence over guesses. I use the same habit on business questions. In the retention project, I compared users by week-one activity and let the numbers point to the answer.',
  },
  {
    id: 'lets-talk',
    no: '05',
    title: "Let's talk",
    tagline: '',
    note: 'Open to analytics and consulting roles.',
    links: [
      { label: 'ramdasani.pearl@gmail.com', href: 'mailto:ramdasani.pearl@gmail.com' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pearlramdasani1905' },
    ],
  },
]

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works',
    closeLabel: '返回',
    openLabel: '展开作品',
    hint: '继续下滑',
    awardsLabel: '获奖',
    visitLabel: '访问作品',
    detailPlaceholder: '你的作品介绍',
    phImageLabel: '图片 / 视频',
    phButtonLabel: '跳转按钮',
    countLabel: (n) => `${n} 件作品`,
    sections: SECTIONS,
  },
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Your work description',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: SECTIONS,
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下，按板块 id 登记，例如：
//   'section-1': `${import.meta.env.BASE_URL}works/covers/section-1.jpg`,
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
export const SECTION_COVERS: Record<string, string> = {}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
