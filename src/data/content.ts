export interface Template {
  slug: string
  title: string
  description: string
  sourceApp: string
  destApp: string
  action: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  lastTested: string
  version: string
  featured: boolean
  category: string
  tags: string[]
  estimatedTime: string
}

export interface Tutorial {
  slug: string
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  estimatedTime: string
  lastUpdated: string
  category: string
  tags: string[]
  steps: TutorialStep[]
  affiliateTools: AffiliateTool[]
  relatedTemplates: string[]
}

export interface TutorialStep {
  number: number
  title: string
  content: string
  tip?: string
}

export interface AffiliateTool {
  name: string
  description: string
  url: string
  logo?: string
}

export const templates: Template[] = [
  {
    slug: 'gmail-to-google-sheets-save-attachments',
    title: 'Gmail to Google Sheets: Auto-Save Attachments',
    description: 'Automatically extract email attachments from Gmail and log them to Google Sheets with download links. Perfect for operations teams and freelancers managing client deliverables.',
    sourceApp: 'Gmail',
    destApp: 'Google Sheets',
    action: 'save-attachments',
    difficulty: 'beginner',
    lastTested: '2026-05-28',
    version: 'n8n 1.48',
    featured: true,
    category: 'Email',
    tags: ['email', 'storage', 'automation', 'google'],
    estimatedTime: '15 min',
  },
  {
    slug: 'shopify-to-google-sheets-sync-orders',
    title: 'Shopify to Google Sheets: Real-Time Order Sync',
    description: 'Sync every new Shopify order to a Google Sheets spreadsheet in real-time. Track revenue, customer details, and product data in one centralized sheet for easy reporting.',
    sourceApp: 'Shopify',
    destApp: 'Google Sheets',
    action: 'sync-orders',
    difficulty: 'beginner',
    lastTested: '2026-05-25',
    version: 'n8n 1.48',
    featured: true,
    category: 'E-commerce',
    tags: ['shopify', 'ecommerce', 'reporting', 'orders'],
    estimatedTime: '20 min',
  },
  {
    slug: 'stripe-to-slack-payment-notifications',
    title: 'Stripe to Slack: Instant Payment Notifications',
    description: 'Get instant Slack notifications every time a Stripe payment comes in. Includes formatted messages with amount, customer info, and payment status for your sales channel.',
    sourceApp: 'Stripe',
    destApp: 'Slack',
    action: 'payment-notifications',
    difficulty: 'intermediate',
    lastTested: '2026-05-20',
    version: 'n8n 1.48',
    featured: true,
    category: 'Finance',
    tags: ['payments', 'notifications', 'slack', 'stripe'],
    estimatedTime: '25 min',
  },
  {
    slug: 'rss-to-telegram-daily-digest',
    title: 'RSS to Telegram: Automated Daily Digest',
    description: 'Aggregate multiple RSS feeds and send a curated daily digest to your Telegram channel. Filter by keywords and schedule delivery times for maximum engagement.',
    sourceApp: 'RSS',
    destApp: 'Telegram',
    action: 'daily-digest',
    difficulty: 'beginner',
    lastTested: '2026-05-18',
    version: 'n8n 1.47',
    featured: false,
    category: 'Content',
    tags: ['rss', 'telegram', 'content', 'scheduling'],
    estimatedTime: '15 min',
  },
  {
    slug: 'webform-to-crm-auto-reply',
    title: 'Webform to CRM + Auto-Reply Email',
    description: 'Capture web form submissions, add leads to your CRM, and send personalized auto-reply emails. Works with any CRM that has an API — HubSpot, Pipedrive, or custom solutions.',
    sourceApp: 'Webhook',
    destApp: 'CRM',
    action: 'auto-reply',
    difficulty: 'intermediate',
    lastTested: '2026-05-15',
    version: 'n8n 1.47',
    featured: false,
    category: 'Sales',
    tags: ['leads', 'crm', 'email', 'forms'],
    estimatedTime: '30 min',
  },
  {
    slug: 'youtube-to-social-media-crosspost',
    title: 'YouTube to X & LinkedIn: Auto Cross-Post',
    description: 'Automatically share your new YouTube videos on X (Twitter) and LinkedIn with optimized formatting for each platform. Includes thumbnail, title, and custom messaging.',
    sourceApp: 'YouTube',
    destApp: 'X / LinkedIn',
    action: 'cross-post',
    difficulty: 'intermediate',
    lastTested: '2026-05-12',
    version: 'n8n 1.48',
    featured: false,
    category: 'Social Media',
    tags: ['youtube', 'social', 'automation', 'content'],
    estimatedTime: '20 min',
  },
]

export const tutorials: Tutorial[] = [
  {
    slug: 'build-ai-agent-n8n-langchain',
    title: 'Build an AI Agent That Researches & Replies to Emails',
    description: 'Use n8n 2.0 with LangChain to build an AI agent that can search the web, analyze emails, and draft intelligent replies — with human approval before sending.',
    difficulty: 'intermediate',
    estimatedTime: '45 min',
    lastUpdated: '2026-05-28',
    category: 'AI Agents',
    tags: ['ai', 'langchain', 'agent', 'email'],
    steps: [
      { number: 1, title: 'Set Up n8n with AI Nodes', content: 'Install or access n8n 1.48+ which includes native LangChain support. Enable the AI nodes in your settings and verify the OpenAI credentials are configured.' },
      { number: 2, title: 'Create the Email Trigger', content: 'Add a Gmail trigger node that fires on new emails. Configure filters to only process emails from specific senders or with specific subjects.' },
      { number: 3, title: 'Build the AI Research Chain', content: 'Create a LangChain chain with a web search tool and a summarization prompt. The agent will research the email topic before drafting a response.' },
      { number: 4, title: 'Add Human-in-the-Loop Approval', content: 'Before sending any reply, add a human approval step using n8n wait nodes. The draft is sent to Slack for review before proceeding.' },
      { number: 5, title: 'Send the Approved Reply', content: 'Once approved, the Gmail node sends the AI-drafted reply. Add error handling for failed sends and logging for compliance.' },
    ],
    affiliateTools: [
      { name: 'n8n Cloud', description: 'Hosted n8n with AI nodes included. Start free.', url: '#' },
      { name: 'OpenAI API', description: 'Required for LangChain AI capabilities.', url: '#' },
    ],
    relatedTemplates: ['gmail-to-google-sheets-save-attachments'],
  },
  {
    slug: 'add-rag-memory-to-agent',
    title: 'Give Your n8n Agent Persistent Memory with RAG',
    description: 'Upgrade your n8n AI agent with a vector database for long-term memory. The agent will remember past conversations and use them to provide more contextual responses.',
    difficulty: 'advanced',
    estimatedTime: '60 min',
    lastUpdated: '2026-05-20',
    category: 'AI Agents',
    tags: ['ai', 'rag', 'vector-db', 'memory'],
    steps: [
      { number: 1, title: 'Set Up a Vector Database', content: 'Choose Pinecone, Qdrant, or Chroma as your vector store. Create a free account and get your API credentials ready.' },
      { number: 2, title: 'Create the Document Loader', content: 'Build a workflow that ingests documents (PDFs, web pages, notes) and splits them into chunks using LangChain text splitters.' },
      { number: 3, title: 'Embed and Store Documents', content: 'Use OpenAI embeddings to convert text chunks into vectors, then store them in your vector database for similarity search.' },
      { number: 4, title: 'Build the Retrieval Chain', content: 'Create a RAG chain that first searches the vector DB for relevant context, then passes it to the LLM for response generation.' },
    ],
    affiliateTools: [
      { name: 'Pinecone', description: 'Managed vector database with free tier.', url: '#' },
      { name: 'n8n Cloud', description: 'Run AI workflows without server management.', url: '#' },
    ],
    relatedTemplates: [],
  },
]

export function getTemplateBySlug(slug: string): Template | undefined {
  return templates.find(t => t.slug === slug)
}

export function getTutorialBySlug(slug: string): Tutorial | undefined {
  return tutorials.find(t => t.slug === slug)
}

export function getFeaturedTemplates(): Template[] {
  return templates.filter(t => t.featured)
}

export function getTemplatesByDifficulty(difficulty: string): Template[] {
  return templates.filter(t => t.difficulty === difficulty)
}
