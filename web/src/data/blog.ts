// Post metadata. Article bodies come from Wordform AI and live in web/content/blog/<slug>.html.
import fs from 'node:fs';
import path from 'node:path';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  pillar: string;
  date: string; // ISO date
  metaDescription: string;
  keyword: string;
  relatedServiceId?: 'seo' | 'cold-email' | 'web-design' | 'ai-agents';
  image?: string; // featured image URL from Wordform
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'cold-email-with-autoresponders',
    title: 'Cold Email with Autoresponders: How to Book More Sales Calls on Autopilot',
    excerpt: "Most replies come from the second, third, or fourth email, not the first. Here's how to build an autoresponder sequence that books calls while you run your business.",
    pillar: 'Automation in Practice',
    date: '2026-10-30',
    metaDescription: 'How to build a cold email autoresponder sequence that books sales calls on autopilot: timing, copy, exit rules, metrics, and the mistakes that kill reply rates.',
    keyword: 'cold email autoresponders',
    relatedServiceId: 'cold-email',
    image: 'https://storage.googleapis.com/wordformai-images/dimg/50bd2bab-7865-4374-9eff-42d0893aa2de.jpg',
  },
  {
    slug: 'ai-powered-seo',
    title: 'AI-Powered SEO: How Small Businesses Get Found on Google and in AI Search',
    excerpt: 'Your next customer might ask ChatGPT instead of Google. Here are seven AI-powered SEO strategies that help small businesses show up in both.',
    pillar: 'AI-Powered Marketing',
    date: '2026-10-28',
    metaDescription: 'Seven AI-powered SEO strategies that help small businesses get found on Google, in Google AI Overviews, and in AI search tools like ChatGPT and Perplexity.',
    keyword: 'AI-powered SEO',
    relatedServiceId: 'seo',
    image: 'https://storage.googleapis.com/wordformai-images/dimg/554870bd-0fd4-43da-baf7-00b8c5853c3c.jpg',
  },
  {
    slug: 'ai-powered-marketing-campaigns',
    title: 'AI-Powered Marketing Campaigns: A Practical Guide for Service Businesses',
    excerpt: 'AI marketing is now affordable for a five-truck plumbing company. Here is a four-step way to launch your first AI campaign and the mistakes that waste money.',
    pillar: 'AI-Powered Marketing',
    date: '2026-10-26',
    metaDescription: 'A practical guide to AI-powered marketing campaigns for service businesses: the core tools, a four-step launch plan, costly mistakes, and the metrics that matter.',
    keyword: 'AI-powered marketing campaigns',
    relatedServiceId: 'ai-agents',
    image: 'https://storage.googleapis.com/wordformai-images/dimg/c753432a-be70-4885-bd89-a4f154588011.jpg',
  },
  {
    slug: 'what-is-an-ai-agent',
    title: 'What Is an AI Agent? A Plain-English Guide for Business Owners',
    excerpt: "A chatbot answers questions. An AI agent gets things done. Here's how agents work, the five common types, and how to start with one safely.",
    pillar: 'AI Demystified',
    date: '2026-11-02',
    metaDescription: 'A plain-English guide to AI agents for business owners: what they are, how they differ from chatbots and automation, common types, and how to get started.',
    keyword: 'what is an AI agent',
    relatedServiceId: 'ai-agents',
    image: 'https://storage.googleapis.com/wordformai-images/dimg/0cf7b302-2359-4546-96b2-4c2b6812015d.jpg',
  },
  {
    slug: 'automate-front-desk-tasks',
    title: '7 Front Desk Tasks Your Service Business Can Automate This Month',
    excerpt: 'Every missed call is a customer calling your competitor next. Here are seven front desk tasks to automate, and the order to roll them out in.',
    pillar: 'Automation in Practice',
    date: '2026-11-05',
    metaDescription: 'Seven front desk tasks service businesses can automate this month, from booking and call handling to reminders, payments, and intake, plus a four-week rollout plan.',
    keyword: 'automate front desk tasks',
    relatedServiceId: 'ai-agents',
    image: 'https://storage.googleapis.com/wordformai-images/dimg/440c4a9c-c3d3-4d4f-aba2-91136918a5bb.jpg',
  },
];

// Posts go live on their date (Pacific, at build or revalidate time).
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' });

export const getPublishedPosts = (): BlogPost[] =>
  blogPosts.filter((p) => p.date <= today()).sort((a, b) => (a.date < b.date ? 1 : -1));

export const getPostBySlug = (slug: string) => getPublishedPosts().find((p) => p.slug === slug);

export function getPostHtml(slug: string): string | null {
  const file = path.join(process.cwd(), 'content', 'blog', `${slug}.html`);
  if (!fs.existsSync(file)) return null;
  let html = fs.readFileSync(file, 'utf8');
  // Wordform bodies open with an <h3> ("Key Takeaways"). Under the page <h1>, a heading that comes
  // before any <h2> must be an <h2> to keep the outline in order.
  const firstH2 = html.indexOf('<h2');
  const firstH3 = html.indexOf('<h3');
  if (firstH3 >= 0 && (firstH2 < 0 || firstH3 < firstH2)) {
    html = html.replace(/<h3([^>]*)>([\s\S]*?)<\/h3>/, '<h2$1>$2</h2>');
  }
  return html;
}

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
