import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Clock, Calendar, GitBranch, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CopyButton } from '@/components/shared/CopyButton'
import { TemplateCard } from '@/components/templates/TemplateCard'
import { getTemplateBySlug, templates } from '@/data/content'

const sampleWorkflowJson = JSON.stringify({
  "name": "Gmail to Google Sheets - Save Attachments",
  "nodes": [
    {
      "parameters": { "event": "messageReceived", "simple": true },
      "name": "Gmail Trigger",
      "type": "n8n-nodes-base.gmailTrigger",
      "position": [240, 300]
    },
    {
      "parameters": {
        "conditions": { "string": [{ "value1": "={{ $json.attachments.length }}", "operation": "isNotEmpty" }] }
      },
      "name": "Has Attachments?",
      "type": "n8n-nodes-base.if",
      "position": [460, 300]
    },
    {
      "parameters": {
        "operation": "upload",
        "inputDataFieldName": "attachments",
        "name": "={{ $json.attachments[0].filename }}",
        "driveId": "My Drive",
        "folderId": "Automated Uploads"
      },
      "name": "Upload to Drive",
      "type": "n8n-nodes-base.googleDrive",
      "position": [680, 200]
    },
    {
      "parameters": {
        "operation": "append",
        "documentId": "your-spreadsheet-id",
        "sheetName": "Sheet1",
        "values": "={{ $json.attachments[0].filename }},{{ $json.date }},{{ $json.webViewLink }}"
      },
      "name": "Log to Sheets",
      "type": "n8n-nodes-base.googleSheets",
      "position": [900, 200]
    }
  ],
  "connections": {
    "Gmail Trigger": { "main": [[{ "node": "Has Attachments?", "type": "main", "index": 0 }]] },
    "Has Attachments?": { "main": [[{ "node": "Upload to Drive", "type": "main", "index": 0 }]] },
    "Upload to Drive": { "main": [[{ "node": "Log to Sheets", "type": "main", "index": 0 }]] }
  }
}, null, 2)

const faqItems = [
  { q: 'Do I need an n8n Cloud account?', a: 'You can use either n8n Cloud (hosted) or self-hosted n8n. Both support this workflow. Self-hosted requires Docker or npm installation.' },
  { q: 'Can I customize the destination folder?', a: 'Yes. In the "Upload to Drive" node, change the folderId parameter to any Google Drive folder. You can also use dynamic folder names based on email labels.' },
  { q: 'What if multiple attachments come in one email?', a: 'The workflow processes all attachments by default. You can add a Split In Batches node to handle them individually, or filter by file type.' },
  { q: 'How do I set up Gmail credentials?', a: 'In n8n, go to Credentials > Add Gmail OAuth2. You will need a Google Cloud project with the Gmail API enabled. The tutorial covers this step by step.' },
]

export function TemplateDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const template = getTemplateBySlug(slug || '')

  if (!template) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Template not found</h1>
        <Link to="/templates" className="text-primary hover:underline">Back to templates</Link>
      </div>
    )
  }

  const relatedTemplates = templates.filter(t => t.slug !== template.slug).slice(0, 3)

  const steps = [
    { title: 'Set Up Credentials', content: `Connect your ${template.sourceApp} and ${template.destApp} accounts in n8n. Go to Credentials > Add Credential and authenticate both services.` },
    { title: 'Import the Workflow JSON', content: 'Copy the JSON below and paste it into n8n via Ctrl+V (or Cmd+V) on the workflow canvas. All nodes will appear with their connections.' },
    { title: 'Configure Node Parameters', content: 'Open each node and verify the parameters match your setup. Update spreadsheet IDs, folder names, and email filters as needed.' },
    { title: 'Test the Workflow', content: 'Click "Execute Workflow" and trigger a test event (e.g., send yourself an email with an attachment). Check that data flows correctly through each node.' },
    { title: 'Activate and Monitor', content: 'Once tested, toggle the workflow to Active. Monitor the first few executions via n8n\'s execution log to ensure everything runs smoothly.' },
  ]

  return (
    <article className="py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8 animate-fade-in">
          <Link to="/" className="hover:text-foreground transition-fast">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link to="/templates" className="hover:text-foreground transition-fast">Templates</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-foreground font-medium truncate">{template.title}</span>
        </nav>

        {/* Back link */}
        <Link to="/templates" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-fast mb-6 animate-fade-in">
          <ArrowLeft className="h-3.5 w-3.5" />
          All Templates
        </Link>

        {/* Hero */}
        <header className="mb-10 animate-fade-in-up">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant={template.difficulty}>{template.difficulty}</Badge>
            <Badge variant="category">{template.category}</Badge>
            <Badge variant="version">{template.version}</Badge>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground leading-tight mb-4">
            {template.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="font-medium text-foreground">{template.sourceApp}</span>
              <ArrowRight className="h-3.5 w-3.5 text-primary" />
              <span className="font-medium text-foreground">{template.destApp}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {template.estimatedTime}
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              Tested {template.lastTested}
            </div>
            <div className="flex items-center gap-1">
              <GitBranch className="h-3.5 w-3.5" />
              {template.version}
            </div>
          </div>
        </header>

        {/* Screenshot Placeholder */}
        <div className="rounded-xl border-2 border-dashed border-border bg-secondary/30 aspect-video flex items-center justify-center mb-10 animate-fade-in-up stagger-1">
          <div className="text-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary mb-3">
              <svg className="h-6 w-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" /></svg>
            </div>
            <p className="text-sm text-muted-foreground">Workflow screenshot placeholder</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Replace with actual n8n workflow screenshot</p>
          </div>
        </div>

        {/* Overview */}
        <section className="mb-12 animate-fade-in-up stagger-2">
          <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
            <p>{template.description}</p>
            <p className="mt-4">
              This workflow is designed for teams and individuals who want to automate their data pipeline without writing code. The template uses n8n&apos;s built-in nodes for {template.sourceApp} and {template.destApp}, making it compatible with both n8n Cloud and self-hosted instances.
            </p>
            <p className="mt-4">
              The workflow includes error handling, conditional logic, and clear node naming so you can easily understand and modify it. Common use cases include operations automation, data syncing between platforms, and reducing manual data entry tasks that consume hours every week.
            </p>
            <p className="mt-4">
              Before you start, make sure you have API access or OAuth credentials for both {template.sourceApp} and {template.destApp}. Most SaaS platforms offer free tiers that are sufficient for personal use and testing.
            </p>
          </div>
        </section>

        {/* Workflow JSON */}
        <section className="mb-12 animate-fade-in-up stagger-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground">Workflow JSON</h2>
            <CopyButton text={sampleWorkflowJson} />
          </div>
          <div className="rounded-xl border border-border bg-card overflow-hidden shadow-card">
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-secondary/30">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-destructive/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-warning/60" />
                <div className="h-2.5 w-2.5 rounded-full bg-success/60" />
              </div>
              <span className="text-xs text-muted-foreground font-mono ml-2">workflow.json</span>
            </div>
            <pre className="code-block p-4 text-xs leading-relaxed overflow-x-auto max-h-96 rounded-none">
              <code>{sampleWorkflowJson}</code>
            </pre>
          </div>
        </section>

        {/* Step by Step */}
        <section className="mb-12 animate-fade-in-up stagger-4">
          <h2 className="text-2xl font-bold text-foreground mb-6">Step-by-Step Build Guide</h2>
          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex-shrink-0 h-8 w-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground shadow-glow">
                  {i + 1}
                </div>
                <div className="pt-1">
                  <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.content}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12 animate-fade-in-up stagger-5">
          <h2 className="text-2xl font-bold text-foreground mb-6">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <details key={i} className="group rounded-lg border border-border bg-card overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 text-sm font-medium text-foreground hover:text-primary transition-fast">
                  {item.q}
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition-smooth group-open:rotate-90" />
                </summary>
                <div className="px-5 pb-4 pt-0">
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* Related Templates */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Related Templates</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTemplates.map((t, i) => (
              <TemplateCard key={t.slug} template={t} index={i} />
            ))}
          </div>
        </section>

        {/* Back to top */}
        <div className="text-center pt-8 border-t border-border">
          <Link to="/templates">
            <Button variant="outline">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              Back to All Templates
            </Button>
          </Link>
        </div>
      </div>
    </article>
  )
}
