import { Link } from 'react-router-dom'
import { Workflow } from 'lucide-react'

const footerLinks = {
  content: [
    { label: 'Templates', path: '/templates' },
    { label: 'Tutorials', path: '/tutorials' },
    { label: 'AI Agent Guides', path: '/tutorials' },
  ],
  company: [
    { label: 'About', path: '/about' },
    { label: 'Privacy Policy', path: '#' },
    { label: 'Terms of Service', path: '#' },
    { label: 'Contact', path: '#' },
  ],
  popular: [
    { label: 'Gmail to Google Sheets', path: '/templates/gmail-to-google-sheets-save-attachments' },
    { label: 'Shopify Order Sync', path: '/templates/shopify-to-google-sheets-sync-orders' },
    { label: 'Stripe Notifications', path: '/templates/stripe-to-slack-payment-notifications' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                <Workflow className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-foreground">AgentRecipes</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Copy-ready n8n workflow templates and AI agent tutorials. Automate your business with real, tested workflows.
            </p>
          </div>

          {/* Content */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Content</h4>
            <ul className="space-y-3">
              {footerLinks.content.map(link => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-fast">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Templates */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Popular Templates</h4>
            <ul className="space-y-3">
              {footerLinks.popular.map(link => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-fast">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map(link => (
                <li key={link.label}>
                  <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-fast">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} AgentRecipes.shop. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Not affiliated with n8n. All trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  )
}
