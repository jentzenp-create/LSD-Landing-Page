// All site copy and facts in one place. Anything marked `placeholder: true` is waiting on real
// material from Jentzen and must be replaced before launch (see README in /web).

export const site = {
  name: 'Local Sun Digital',
  short: 'Local Sun',
  url: 'https://localsundigital.com',
  role: 'AI growth systems for local businesses',
  description:
    'Local Sun Digital builds AI growth systems for local and service businesses: SEO, cold email and websites, with AI agents that follow up on every lead.',
  email: 'jentzen@localsundigital.com',
  phone: '775-362-8504',
  phoneHref: 'tel:+17753628504',
  founder: 'Jentzen Pepple',
  legalName: 'Jentz, LLC',
  city: 'Lake Tahoe',
  region: 'CA',
  // South Lake Tahoe, CA: used for the footer clock and today's sunrise and sunset.
  geo: { lat: 38.9399, lng: -119.9772, tz: 'America/Los_Angeles' },
  bookingUrl: 'https://api.leadconnectorhq.com/widget/booking/BaehU5q6Dx4fjczoZ9TF',
  formUrl: 'https://api.leadconnectorhq.com/widget/form/f5TyUxF9R367Ja44BfnX',
  formId: 'f5TyUxF9R367Ja44BfnX',
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/localsundigital/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61556689841330' },
  ],
  since: 2022,
};

export const nav = [
  { href: '/work', label: 'Work' },
  { href: '/ai-agents', label: 'AI agents' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
];

export type Capability = {
  slug: 'seo' | 'cold-email' | 'web-design' | 'ai-agents';
  name: string;
  title: string; // page <title>
  line: string; // one line for the index
  description: string; // meta description
  hero: string; // h1
  lede: string;
  problem: { heading: string; body: string };
  parts: { name: string; body: string }[];
  agent: string; // how AI agents plug in
  proof?: string; // slug of a case study
  faq: { q: string; a: string }[];
  post?: string; // related blog slug
};

export const capabilities: Capability[] = [
  {
    slug: 'seo',
    name: 'SEO',
    title: 'AI-assisted SEO for local businesses',
    line: 'Get found on Google, in the map pack and in AI answers.',
    description:
      'Local SEO built for Google and AI search: technical fixes, service and city pages, Google Business Profile work and reviews, run every month by Local Sun Digital.',
    hero: 'Show up where your customers are already looking.',
    lede:
      'People search Google, glance at the map pack, and now ask ChatGPT. We make sure your business is the answer in all three places, for the services and towns that pay your bills.',
    problem: {
      heading: 'Most local sites rank for their own name and nothing else.',
      body:
        'That traffic was already yours. The searches that bring new customers are "roof repair near me" or "Medicare agent in Bakersfield", and they need a page, a reason to trust you and a profile Google believes.',
    },
    parts: [
      { name: 'Technical base', body: 'Speed, indexing, schema and clean site structure, so Google can read every page we build.' },
      { name: 'Service and city pages', body: 'One page per service and per area you actually serve, written to answer the question behind the search.' },
      { name: 'Google Business Profile', body: 'Categories, services, photos and posts kept current, plus a steady flow of new reviews.' },
      { name: 'AI search', body: 'Content structured so ChatGPT, Perplexity and Google AI Overviews can quote you.' },
      { name: 'Monthly reporting', body: 'Rankings, calls and form fills in plain English, with what we are doing next.' },
    ],
    agent:
      'An AI agent drafts new pages and Google posts from your real jobs and reviews, and asks every happy customer for a review at the right moment. We edit, you approve.',
    proof: 'american-highland-roofing',
    faq: [
      { q: 'How long until SEO works?', a: 'Fixes to an existing site can move rankings within weeks. New pages for competitive services usually take three to six months to settle.' },
      { q: 'Do you write the content?', a: 'Yes. We draft with AI from interviews with you and your real job history, then edit by hand so it sounds like your business.' },
      { q: 'Can you work on my current website?', a: 'Usually, yes. If the platform blocks basic SEO, we will tell you and show you what a rebuild would change.' },
    ],
    post: 'ai-powered-seo',
  },
  {
    slug: 'cold-email',
    name: 'Cold email',
    title: 'Cold email systems that book sales calls',
    line: 'Start conversations with the buyers you want, every week.',
    description:
      'Cold email systems for service businesses: separate sending domains, verified lists, sequences written for your buyer, and AI reply handling that books calls.',
    hero: 'A steady stream of first conversations, without the cold calling.',
    lede:
      'We set up the infrastructure, build the list, write the sequence and handle replies, so qualified prospects land on your calendar and your main domain stays safe.',
    problem: {
      heading: 'Most cold email fails before anyone reads it.',
      body:
        'Sending from your main domain, buying a stale list or blasting one template lands you in spam, and it looks like the offer failed when the message never arrived.',
    },
    parts: [
      { name: 'Sending infrastructure', body: 'Separate domains and inboxes, warmed up and authenticated, so your main email is never at risk.' },
      { name: 'Lists', body: 'Built and verified for your exact buyer, by role, region and company size.' },
      { name: 'Sequences', body: 'Short, specific emails with follow-ups, written for one audience at a time and tested against each other.' },
      { name: 'Reply handling', body: 'Positive replies routed to you or booked straight onto your calendar. Opt-outs honored automatically.' },
      { name: 'Reporting', body: 'Deliverability, positive reply rate and meetings booked, every week.' },
    ],
    agent:
      'An AI agent reads every reply, sorts interested from not now from unsubscribe, answers common questions in your voice and offers times from your calendar.',
    proof: 'cold-email-campaigns',
    faq: [
      { q: 'Is cold email legal?', a: 'Yes, for business-to-business outreach that follows CAN-SPAM: honest subject lines, a real address and a working opt-out. We build all three in.' },
      { q: 'Will this hurt my email reputation?', a: 'No. Campaigns send from separate domains, so your main domain and inbox stay clean.' },
      { q: 'Who writes the emails?', a: 'We do, after a call about your best customers. You approve every sequence before it sends.' },
    ],
    post: 'cold-email-with-autoresponders',
  },
  {
    slug: 'web-design',
    name: 'Web design',
    title: 'Websites built to turn visitors into calls',
    line: 'A site that earns trust in five seconds and makes the next step obvious.',
    description:
      'Custom websites for local and service businesses: fast, mobile-first, built for SEO and wired into your CRM so every lead gets a follow-up.',
    hero: 'Your website should be your best salesperson.',
    lede:
      'We design and build fast, mobile-first sites that explain what you do, prove you are good at it and make it easy to call, book or ask for a quote.',
    problem: {
      heading: 'A pretty site that nobody contacts is an expensive brochure.',
      body:
        'Most visitors decide in seconds. If they cannot see what you do, where you work and how to reach you, they go back to Google and pick the next result.',
    },
    parts: [
      { name: 'Strategy and copy', body: 'We interview you, study your best customers and write the words before we design anything.' },
      { name: 'Design', body: 'A look that fits your business, with real photos of your team and work wherever possible.' },
      { name: 'Build', body: 'Fast on phones, accessible, with the SEO structure in place from launch day.' },
      { name: 'Lead capture', body: 'Forms, booking and click-to-call connected to your CRM, so no inquiry sits unanswered.' },
      { name: 'Care', body: 'Hosting, updates and small changes handled, so the site stays current.' },
    ],
    agent:
      'An AI assistant on your site answers questions, qualifies the visitor and books the appointment, day or night, then hands the conversation to your team.',
    proof: 'needmedicareplan',
    faq: [
      { q: 'How long does a new site take?', a: 'Most sites launch in four to eight weeks, depending on how many pages and how quickly we get photos and approvals.' },
      { q: 'Will I be able to edit it?', a: 'Yes. We set up the pages you change often, like services and team, so you can edit them yourself.' },
      { q: 'Do you redesign existing sites?', a: 'Yes, and we keep the URLs that already rank, so you do not lose search traffic in the move.' },
    ],
  },
  {
    slug: 'ai-agents',
    name: 'AI agents',
    title: 'AI agents for sales and marketing',
    line: 'The layer that runs through everything: follow-up, reviews, booking and reporting.',
    description:
      'AI agents for local businesses that answer leads, follow up, request reviews and book appointments, connected to your CRM and run by Local Sun Digital.',
    hero: 'The part of your team that never forgets to follow up.',
    lede:
      'SEO, cold email and your website all create conversations. AI agents make sure every one gets an answer: in seconds, in your voice, with a human stepping in when it matters.',
    problem: {
      heading: 'Leads do not go cold because of bad marketing. They go cold waiting.',
      body:
        'A form fill at 9 PM, a reply to a cold email on Saturday, a missed call during a job. Every hour without an answer makes it more likely the customer books someone else.',
    },
    parts: [
      { name: 'Speed to lead', body: 'New inquiries from any channel get a personal reply in seconds, by text or email.' },
      { name: 'Booking', body: 'Agents offer real times from your calendar and confirm the appointment.' },
      { name: 'Review automation', body: 'Happy customers are asked for a review at the right moment, and unhappy ones reach you first.' },
      { name: 'Follow-up', body: 'Quotes, no-shows and old leads get a polite nudge on a schedule you set.' },
      { name: 'Back office', body: 'Notes, CRM updates and weekly summaries written for you, not by you.' },
    ],
    agent:
      'Every agent runs on rules you approve, hands off to a person on anything sensitive, and logs each conversation in your CRM so you can see exactly what it said.',
    proof: 'louisville-hvac-pros',
    faq: [
      { q: 'Will customers know they are talking to AI?', a: 'We recommend being upfront, and we write agents to say so when asked. Most customers care far more about getting a fast, useful answer.' },
      { q: 'What tools does it work with?', a: 'We build on HighLevel and connect to the calendars, CRMs and inboxes you already use.' },
      { q: 'What if the agent gets something wrong?', a: 'Agents work from your approved answers and escalate anything outside them. We review conversations every week and tune them.' },
    ],
    post: 'what-is-an-ai-agent',
  },
];

export const capabilityBySlug = (slug: string) => capabilities.find((c) => c.slug === slug);

export type Project = {
  slug: string;
  client: string;
  title: string;
  location?: string;
  url?: string;
  year: string;
  services: string[];
  summary: string;
  description: string;
  cover?: { src: string; alt: string };
  mobile?: { src: string; alt: string };
  challenge: string;
  approach: string[];
  result: string;
  stat?: { value: string; label: string; placeholder?: boolean };
  quote?: Testimonial;
  /** Monthly figures drawn as a bar chart in the result section. */
  chart?: { title: string; caption: string; unit: '$'; points: { label: string; value: number; jobs: number }[] };
  /** A real screenshot shown as evidence in the result section. */
  evidence?: { src: string; alt: string; caption: string; width: number; height: number };
  placeholder?: boolean; // copy needs confirming
};

export type Testimonial = {
  quote: string;
  name?: string;
  role: string;
  company: string;
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'It has been really good. We are getting a lot more calls than when we started this month. We always ask callers how they found us, and a lot of them say the website or our Google listing.',
    role: 'Owner',
    company: 'American Highland Roofing',
  },
  {
    quote:
      'I appreciate Jentzen and the work he’s doing for us. Our new website looks fresh and clean. It’s so much cleaner than before. The systems he’s helping us build aren’t just for me; they’re intended to support the families on my team. I want to keep working together for a long time.',
    name: 'Sam Dugan',
    role: 'Owner',
    company: 'Dugan Insurance Services',
  },
  {
    quote:
      'Jentzen has always done right by me, and I trust him. He handles so much for my business that I never have to think about Facebook posts or the website. That is off my plate, so I can focus on running the company.',
    role: 'Owner',
    company: 'Louisville HVAC Pros',
  },
];

export const projects: Project[] = [
  {
    slug: 'american-highland-roofing',
    client: 'American Highland Roofing',
    title: 'A roofing site that books estimates from the first screen',
    location: 'Corona, CA',
    url: 'https://americanhighlandroofing.com',
    year: '2026',
    services: ['Web design', 'SEO'],
    summary: 'A local roofer with a strong reputation and a website that did not show it.',
    description: 'Website redesign and local SEO for American Highland Roofing, a roofing contractor serving Corona and Orange County.',
    cover: { src: '/work/american-highland-roofing-desktop.png', alt: 'American Highland Roofing homepage with a free estimate form beside the headline' },
    mobile: { src: '/work/american-highland-roofing-mobile.png', alt: 'American Highland Roofing homepage on a phone' },
    challenge:
      'Homeowners compare three or four roofers before they call anyone. The old site made them hunt for the phone number and said little about where the company works.',
    approach: [
      'Put the estimate form and click-to-call in the first screen, so the next step is never more than a tap away.',
      'Named the service area in the headline and built pages for the services and cities that bring the best jobs.',
      'Connected every form to the CRM, so each request gets a reply the same day.',
    ],
    result:
      'Within the first month the phones got busier. The team asks every caller how they found the company, and the answer keeps coming back to the website and the Google listing.',
    quote: testimonials[0],
  },
  {
    slug: 'needmedicareplan',
    client: 'Dugan Insurance Services',
    title: 'Medicare help that feels local and human',
    location: 'Bakersfield, CA',
    url: 'https://needmedicareplan.com',
    year: '2026',
    services: ['Web design', 'SEO', 'AI agents'],
    summary: 'An independent Medicare agency with 153 five-star reviews and a site that needed to earn the same trust.',
    description: 'NeedMedicarePlan.com redesign for Dugan Insurance Services: a clear, trustworthy Medicare site built for local search and booked reviews.',
    cover: { src: '/work/needmedicareplan-desktop.png', alt: 'NeedMedicarePlan.com homepage: Local Medicare help in Bakersfield, with reviews and a book a free review button' },
    mobile: { src: '/work/needmedicareplan-mobile.png', alt: 'NeedMedicarePlan.com homepage on a phone' },
    challenge:
      'People shopping for Medicare are wary of call centers. Dugan needed a site that showed a real local team, plain-English help and an easy way to book a review.',
    approach: [
      'Led with the Google rating and a real photo of the team helping clients, so trust comes before any sales copy.',
      'Organized plans, audiences and locations so each visitor finds their situation quickly.',
      'Made the free plan review bookable from every page, with the enrollment deadline shown when it matters.',
    ],
    result: 'A calm, credible site that matches the reputation Sam Dugan built in person, and the start of the systems his team will run on.',
    stat: { value: '5.0', label: 'Google rating across 153 reviews, shown on the site' },
    quote: testimonials[1],
  },
  {
    slug: 'louisville-hvac-pros',
    client: 'Louisville HVAC Pros',
    title: 'Four years with one HVAC company, and twice the revenue',
    location: 'Louisville, KY',
    url: 'https://louisvillehvacpros.com',
    year: '2022 to now',
    services: ['Web design', 'SEO', 'Google Business Profile'],
    summary: 'Our longest-running client. A 24/7 heating and cooling company that has doubled its revenue since we started together.',
    description:
      'Four years of website, local SEO and Google Business Profile work for Louisville HVAC Pros, a heating and air company in Louisville, KY that doubled its revenue.',
    cover: { src: '/work/louisville-hvac-pros-desktop.png', alt: 'Louisville HVAC Pros homepage with the Louisville skyline and the company mascot' },
    mobile: { src: '/work/louisville-hvac-pros-mobile.png', alt: 'Louisville HVAC Pros homepage on a phone' },
    challenge:
      'When the AC fails in July, people call the first company that looks reliable. The owner needed that company to be his, without spending his evenings on posts and web edits.',
    approach: [
      'A site built around the phone call: number and scheduling at the top of every page.',
      'Service and neighborhood pages for the searches that bring emergency calls.',
      'Google Business Profile and social posts every month, so the owner never has to write one.',
    ],
    result:
      'Revenue has doubled since we started in 2022. In 2024 alone the company invoiced about $694,000 across 430 jobs, with the biggest months in February, June and August.',
    stat: { value: '2x', label: 'revenue since we started together in 2022' },
    chart: {
      title: 'Revenue by month, 2024',
      caption: 'Invoiced job totals from the company’s field service software, January to December 2024.',
      unit: '$',
      points: [
        { label: 'Jan', value: 53449, jobs: 95 },
        { label: 'Feb', value: 94924, jobs: 46 },
        { label: 'Mar', value: 43203, jobs: 27 },
        { label: 'Apr', value: 58183, jobs: 41 },
        { label: 'May', value: 44813, jobs: 50 },
        { label: 'Jun', value: 93145, jobs: 31 },
        { label: 'Jul', value: 40541, jobs: 25 },
        { label: 'Aug', value: 117567, jobs: 34 },
        { label: 'Sep', value: 29642, jobs: 17 },
        { label: 'Oct', value: 58683, jobs: 25 },
        { label: 'Nov', value: 30029, jobs: 12 },
        { label: 'Dec', value: 30149, jobs: 27 },
      ],
    },
    quote: testimonials[2],
  },
  {
    slug: 'cold-email-campaigns',
    client: 'Cold email programs',
    title: 'Cold email that starts real conversations',
    year: '2025 to now',
    services: ['Cold email', 'AI agents'],
    summary: 'Outbound campaigns for service businesses, measured by replies and opportunities, not opens.',
    description: 'Results from a Local Sun Digital cold email campaign: about 12,000 sends, a 2.96% reply rate and 8 opportunities in under three weeks.',
    challenge:
      'Cold email only works if it lands in the inbox and reads like one person writing to another. Most campaigns fail on the first part and never find out.',
    approach: [
      'Separate sending domains, warmed and authenticated before the first send.',
      'Lists built and verified for one buyer at a time.',
      'Short sequences with AI reply handling that offers times from the calendar.',
    ],
    result:
      'One recent campaign sent about 12,000 emails between June 5 and June 23. It earned a 2.96% reply rate and 8 sales opportunities.',
    stat: { value: '2.96%', label: 'reply rate across about 12,000 sends' },
    evidence: {
      src: '/work/cold-email-analytics.png',
      alt: 'Campaign dashboard for June 5 to June 23: 12K sent, 3.41% open rate, 2.96% reply rate and 8 opportunities, with a chart of daily sends',
      caption: 'The campaign dashboard, June 5 to June 23.',
      width: 1471,
      height: 666,
    },
  },
];

/** Generated editorial photography (Gemini). Scenes only: no client work, no identifiable people. */
export const photos = {
  seo: { src: '/photos/seo.jpg', alt: 'A small-town main street of brick storefronts with striped awnings and flower pots in late afternoon sun' },
  'cold-email': { src: '/photos/cold-email.jpg', alt: 'Early morning at a wooden desk: coffee, an open laptop and a notebook of checked-off tasks in low sunlight' },
  'web-design': { src: '/photos/web-design.jpg', alt: 'A man on his porch at sunset, looking something up on his phone' },
  'ai-agents': { src: '/photos/ai-agents.jpg', alt: 'A phone lighting up on the dashboard of a work truck parked at a job site at dusk, gloves and wrenches on the seat' },
  tahoe: { src: '/photos/tahoe.jpg', alt: 'Sunrise over Lake Tahoe from the shore, granite boulders in clear water and the sun clearing the mountains' },
  home: { src: '/photos/home.jpg', alt: 'A shop owner unlocking the front door of a small-town business at sunrise, a work van parked at the curb' },
} as const;

export const projectBySlug =(slug: string) => projects.find((p) => p.slug === slug);

export const process = [
  { name: 'Audit', body: 'We look at where your leads come from today, where they slip away and what competitors do better. You get the findings whether or not we work together.' },
  { name: 'Build', body: 'We set up the pieces that matter most first: usually the website, tracking and fast follow-up, then SEO or cold email on top.' },
  { name: 'Run', body: 'Every month we report what came in, tune the agents and add the next piece. One team, one system, no hand-offs between vendors.' },
];
