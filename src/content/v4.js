// Single source for public site copy (airbnb.tech-style redesign, December 2026).
// Facts follow Andrew's 3 Dec 2026 résumé and portfolio PDFs in public/documents.
// Aegon results are confidential under his NDA: direction only, never figures.
// Voice: story-led (Pixar story spine per case, reader's problem on the home page),
// balanced conversational tone, every claim with a figure, period or source. See docs/career-facts.md.

export const profile = {
  name: 'Andrew Fonseka',
  title: 'Paid Media Specialist',
  email: 'andrew@andrewfonseka.com',
  mailto: 'mailto:andrew@andrewfonseka.com?subject=Paid%20Media%20Specialist%20role%20%E2%80%93%20introduction',
  linkedin: 'https://www.linkedin.com/in/andrewfonseka/',
  recommendations: 'https://www.linkedin.com/in/andrewfonseka/details/recommendations/',
  site: 'https://andrewfonseka.com',
  resume: '/documents/Andrew_Fonseka_Resume.pdf',
  portfolio: '/documents/Andrew_Fonseka_Portfolio.pdf',
};

export const brand = (file) => `/images/brands/${file}.svg`;
export const caseUrl = (id) => `/case-studies/${id}/`;

export const metrics = [
  { value: '259', label: 'funded gold loans traced to ads', source: 'Pan Asia Bank, 2023', href: caseUrl('panasia') },
  { value: 'US$97', label: 'media cost per funded loan', source: 'Pan Asia Bank, 2023', href: caseUrl('panasia') },
  { value: '~US$350K', label: 'sales tracked by creator promo codes', source: 'Godrej, 2023, on US$30K media', href: caseUrl('godrej') },
  { value: '4:1', label: 'ROAS on Shopping and Performance Max', source: 'Petmart, 2023', href: caseUrl('petmart') },
];

// Case studies, most recent first. `card` is the home-page teaser; `spine` drives the article.
export const stories = [
  {
    id: 'aegon',
    number: 1,
    short: 'Aegon',
    client: 'Aegon',
    tags: ['Insurance', 'Google', 'Meta', 'LinkedIn'],
    meta: 'Canada and the U.S. · 2025–26',
    title: 'First, make the numbers match. Then make them grow.',
    excerpt: 'Three ad platforms counted leads three different ways, and none of them agreed with HubSpot. So before spending another dollar, I fixed the count.',
    lede: 'Three ad platforms counted leads three different ways, and none of them agreed with HubSpot. Before spending another dollar, I fixed the count.',
    description: 'How Andrew Fonseka connected HubSpot to Google, Meta and LinkedIn bidding at Aegon, lowering cost per lead at flat spend while lifting lead quality and applications.',
    cover: { kind: 'chart', chart: 'loop' },
    next: { id: 'panasia', teaser: 'When the scoreboard is a funded loan, not a lead' },
  },
  {
    id: 'panasia',
    number: 2,
    short: 'Pan Asia Bank',
    client: 'Pan Asia Bank',
    tags: ['Banking', 'Meta', 'Google'],
    meta: 'Sri Lanka · Feb–Jun 2023 · Kites Global',
    title: 'Gold in a drawer earns nothing. That was the idea.',
    excerpt: 'Weeks in, the bank asked why my leads cost so much. I showed them which leads were becoming loans, and held the targeting. 259 funded loans later, the numbers did the talking.',
    lede: 'The bank needed funded gold loans. Cost per lead was the easy scoreboard. But a lead isn’t a loan.',
    description: 'How Andrew Fonseka helped Pan Asia Bank fund 259 ad-traced gold loans at US$97 of media each, by moving budget toward the leads that became loans.',
    cover: { kind: 'image', src: '/images/campaigns/gold2cash.webp', w: 554, h: 554, alt: 'Pan Asia Bank Gold2Cash ad: gold jewellery in a cobwebbed drawer with the line Make your gold work for you' },
    next: { id: 'godrej', teaser: 'One joke on a crowded beauty shelf' },
  },
  {
    id: 'godrej',
    number: 3,
    short: 'Godrej',
    client: 'Godrej Expert Rich Crème',
    tags: ['Consumer goods', 'Meta', 'YouTube'],
    meta: 'India · 2023 · Kites Global',
    title: 'Error 404: grey hair not found.',
    excerpt: 'Every hair colour on India’s most crowded beauty shelf promised the same thing. So we made a joke people stopped scrolling for. 30 creators, US$30K of media, ~US$350K in tracked sales.',
    lede: 'Every brand on the shelf promised full grey coverage. Nobody stops scrolling for a promise they’ve heard a hundred times. So we told a joke.',
    description: 'How a 404 joke and 30 creators turned US$30K of paid media into about US$350K in promo-code-tracked sales for the Godrej Expert Rich Crème relaunch.',
    cover: { kind: 'image', src: '/images/campaigns/godrej.webp', w: 800, h: 800, alt: 'Godrej Expert Rich Crème ad: a pixelated Error 404 with the line Sorry, no grey hair found' },
    next: { id: 'petmart', teaser: 'The Valentine’s date where the dog was invited' },
  },
  {
    id: 'petmart',
    number: 4,
    short: 'Petmart',
    client: 'Petmart × Sugar Beach',
    tags: ['Pet retail', 'Instagram', 'Facebook', 'Google'],
    meta: 'Sri Lanka · Jan–May 2023 · Kites Global',
    title: 'Valentine’s date? Bring the dog.',
    excerpt: 'Every brand talks about love in February. We invited the one guest nobody else did. Then we built the Shopping engine that kept selling long after the roses wilted.',
    lede: 'Every brand talks about love in February. We invited the one guest nobody else did: the dog.',
    description: 'How a Valentine’s partnership with Sugar Beach drove US$25K in coupon-tracked sales for Petmart, followed by 4:1 ROAS on Shopping and Performance Max.',
    cover: { kind: 'image', src: '/images/campaigns/petmart.webp', w: 640, h: 800, alt: 'Petmart × Sugar Beach ad: a golden retriever wearing a heart garland under the line Pawfect Partner' },
    next: null,
  },
];

// "Explore by skill" tiles (airbnb.tech's topic grid).
export const skills = [
  { name: 'Paid search', icon: 'search', text: 'Search, Shopping and Performance Max, built around buying intent.', cases: ['aegon', 'petmart'] },
  { name: 'Paid social', icon: 'social', text: 'Meta, LinkedIn and YouTube, with concepts that earn the stop.', cases: ['aegon', 'panasia', 'godrej', 'petmart'] },
  { name: 'Measurement', icon: 'gauge', text: 'GA4, server-side GTM, Enhanced Conversions and Meta CAPI, so the numbers are true.', cases: ['aegon'] },
  { name: 'CRM to bidding', icon: 'loop', text: 'Lead stages and values sent back to the platforms, so bidding finds customers.', cases: ['aegon', 'panasia'] },
  { name: 'Automation and AI', icon: 'bolt', text: 'A campaign builder and agentic workflows that took the busywork off the team.', cases: ['aegon'] },
  { name: 'Creative concepts', icon: 'spark', text: 'Gold in a drawer. Error 404. A Valentine’s date with the dog.', cases: ['panasia', 'godrej', 'petmart'] },
  { name: 'Account ownership', icon: 'briefcase', text: 'Four agency accounts owned end to end, five more supported, client calls included.', cases: ['panasia', 'godrej', 'petmart'] },
];

// The approach, as airbnb.tech's two-column "More to read" list.
export const approach = {
  title: 'Follow an enquiry to its next step.',
  body: [
    'At Pan Asia Bank, an ad report could tell me the cost of an enquiry. The sales team could tell me whether the enquiry became a loan. That second answer changed how I split the budget.',
    'I start with the outcome the business needs and work back to what the ad platform can learn from it.',
  ],
  signalTitle: 'How a lead becomes a signal for bidding',
  signal: [
    { icon: 'target', title: 'An ad brings in an enquiry', text: 'Record the campaign and the form submission.' },
    { icon: 'check', title: 'The CRM records what happened', text: 'Follow the enquiry through qualification and application.' },
    { icon: 'loop', title: 'The result goes back to bidding', text: 'Use stages and values to help the platform learn which enquiries matter.' },
  ],
  link: { label: 'See how I set it up at Aegon', href: '/case-studies/aegon/' },
  decisionsTitle: 'How I make the next decision',
  decisions: [
    { icon: 'target', title: 'Agree on the outcome', text: 'Pick the business result the account needs to produce, whether that is a funded loan, an application or a sale.' },
    { icon: 'shield', title: 'Check the measurement', text: 'Make sure ad-platform events and customer records tell the same story before changing spend.' },
    { icon: 'loop', title: 'Send quality signals back', text: 'Share the stages and values that help bidding find prospects closer to the result.' },
    { icon: 'bars', title: 'Move the budget', text: 'Use the evidence to decide what to scale, what to revisit and where the next dollar goes.' },
  ],
  note: 'I review those signals at least monthly and come back sooner when the account needs it.',
};

// Toolkit in the live site's format: labelled groups in two columns (3 Dec 2026).
export const toolkit = {
  title: 'From the first ad to the next decision.',
  intro: 'I use Google Ads, Meta Ads, LinkedIn Ads and Google Analytics 4 to run campaigns and measure what happens after a click. At Aegon, connecting HubSpot to the ad platforms let me bid on completed applications.',
};

export const toolGroups = [
  [
    { name: 'Paid media platforms', tools: [['Google Ads', 'google-ads'], ['Meta Ads', 'meta-icon'], ['Microsoft Advertising', 'bing'], ['LinkedIn Ads', 'linkedin-icon'], ['TikTok Ads', 'tiktok-icon']] },
    { name: 'Productivity, project management and automation', tools: [['Microsoft 365', 'microsoft-365'], ['Google Workspace', 'google-icon'], ['Asana', 'asana-icon'], ['ClickUp', 'clickup'], ['Notion', 'notion-icon'], ['Jira', 'jira'], ['Zapier', 'zapier-icon'], ['Google Apps Script', 'google-apps-script'], ['Google Ads Scripts', 'google-ads']] },
    { name: 'CMS, e-commerce and design', tools: [['Shopify', 'shopify-symbol'], ['Canva', 'canva']] },
  ],
  [
    { name: 'Analytics and tracking', tools: [['Google Analytics 4', 'google-analytics'], ['Google Search Console', 'google-search-console'], ['Google Tag Manager', 'google-tag-manager'], ['Microsoft Clarity', 'microsoft-icon'], ['Looker Studio', 'looker-icon']] },
    { name: 'Email and CRM', tools: [['HubSpot', 'hubspot-symbol'], ['Mailchimp', 'mailchimp-freddie'], ['Klaviyo', 'klaviyo']] },
    { name: 'SEO and search research', tools: [['Ahrefs', 'ahrefs'], ['SEMrush', 'semrush'], ['Screaming Frog', 'screaming-frog']] },
  ],
];

export const certifications = [
  ['Google Ads Search', 'Google, 2026', 'google-icon'],
  ['Google Ads Measurement', 'Google, 2026', 'google-icon'],
  ['Meta Marketing Analytics', 'Professional Certificate, Coursera', 'meta-icon'],
  ['HubSpot Inbound Marketing', 'HubSpot, 2024', 'hubspot-symbol'],
];

export const about = {
  title: 'The brief changed. My question stayed the same.',
  body: [
    'One client in Colombo needed funded gold loans. Another wanted dog owners to visit a pet store. In both cases, I wanted to know what made someone take the next step.',
    'I moved to Vancouver for an MBA because I wanted to understand the business decisions behind a media brief. At Aegon, I put that to work in regulated finance, where campaigns had to move across products, markets and approvals.',
    'Building a launch tool my colleagues could rely on became my favourite part of that work. I’m drawn back to agency work for the variety and the chance to learn a client’s business well enough to own the acquisition decisions.',
  ],
  timelineTitle: 'From Colombo to Greater Vancouver',
};

export const career = [
  { when: 'January 2025 to October 2026', org: 'Aegon, Langley, BC', text: 'Intermediate Channel Marketing Specialist (Paid Media). Connected CRM data to bidding for the in-house paid media team.', icon: 'building', featured: true },
  { when: 'July 2023 to October 2024', org: 'University Canada West', text: 'I moved to Vancouver for an MBA to understand the business decisions behind a media brief.', icon: 'cap' },
  { when: 'January to August 2023', org: 'Kites Global', text: 'I owned four accounts and learned to explain what each client’s spend brought in.', icon: 'briefcase', featured: true },
  { when: 'July to December 2022', org: 'Enfection', text: 'My first agency role taught me to build campaigns and check the details across markets.', icon: 'spark' },
  { when: 'September 2019 to June 2022', org: 'University of London', text: 'BSc (Hons), Management and Digital Innovation.', icon: 'book' },
];

export const aiIntro = {
  title: 'How I use AI in paid media',
  text: 'AI speeds up the build and the routine work. A person stays accountable for every launch.',
};

export const ai = [
  { icon: 'spark', label: 'Build', title: 'An AI-assisted campaign builder', text: 'I used AI-assisted coding to build a Google Apps Script tool, linked to Google Ads and Sheets via API, that the team adopted for campaign launches.' },
  { icon: 'shield', label: 'Govern', title: 'Human sign-off before launch', text: 'Built-in compliance checks are signed off by the launcher and the compliance team before any campaign goes live.' },
  { icon: 'loop', label: 'Automate', title: 'Agentic workflows, in-house', text: 'Automation and agentic workflows helped move most paid media processes from an external agency in-house, for more control, lower cost and greater efficiency.' },
];

export const references = [
  { quote: 'Any task assigned to him, whether it was campaign execution, analytics reporting, or content creation, was always handled with remarkable attention to detail and delivered at an exceptional standard.', name: 'Don Chanaka Perera', role: 'Managed Andrew directly at Kites Global', initials: 'DP' },
  { quote: 'His creativity, analytical skills, and proactive approach consistently elevated our marketing campaigns.', name: 'Hashan Fernando', role: 'Performance Marketing Strategist, worked with Andrew at Enfection', initials: 'HF' },
  { quote: 'He showed great talent in learning Digital marketing and leveraging AI to refine the strategies, keywords, and tactics.', name: 'Nabi Zadeh', role: 'Senior Director, Analytics and Insights, Klick; Andrew’s MBA instructor', initials: 'NZ' },
];
