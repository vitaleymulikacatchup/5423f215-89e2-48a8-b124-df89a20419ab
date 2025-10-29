import React from 'react';
import { ChevronRight, ChevronDown } from 'lucide-react';

function Sidebar() {
  const sidebarItems = [
    {
      title: 'Overview',
      items: [
        'Introduction',
        'Authentication',
        'Testing',
        'Rate limiting',
        'Pagination',
        'Sorting',
        'Filtering',
        'Errors'
      ]
    },
    {
      title: 'Accounts',
      items: [
        'List accounts',
        'Get an account'
      ]
    },
    {
      title: 'Identity',
      items: [
        'Get the authenticated user'
      ]
    },
    {
      title: 'Domains',
      items: [
        'List domains',
        'Get a domain',
        'Create a domain',
        'Delete a domain',
        'Reset domain token',
        'Push domain',
        'List pushes',
        'Accept push',
        'Reject push'
      ]
    },
    {
      title: 'Domain Collaborators',
      items: [
        'List collaborators',
        'Add a collaborator',
        'Remove a collaborator'
      ]
    },
    {
      title: 'Domain Delegation',
      items: [
        'Get domain delegation',
        'Change domain delegation'
      ]
    },
    {
      title: 'Domain Services',
      items: [
        'List domain services',
        'Apply a service',
        'Unapply a service'
      ]
    },
    {
      title: 'Email Forwards',
      items: [
        'List email forwards',
        'Get an email forward',
        'Create an email forward',
        'Delete an email forward'
      ]
    },
    {
      title: 'Registrar',
      expanded: true,
      items: [
        'Check domain',
        'Get domain premium price',
        'Get domain prices',
        'Register domain',
        'Get domain registration',
        'Transfer domain',
        'Get domain transfer',
        'Cancel domain transfer',
        'Renew domain',
        'Get domain renewal',
        'Transfer domain out',
        'Enable auto-renewal',
        'Disable auto-renewal',
        'Get whois privacy',
        'Enable whois privacy',
        'Disable whois privacy',
        'Get domain delegation signer records',
        'Add delegation signer record',
        'Get delegation signer record',
        'Delete delegation signer record'
      ]
    },
    {
      title: 'Registrar - Auto-renewal',
      items: [
        'Enable auto-renewal',
        'Disable auto-renewal'
      ]
    },
    {
      title: 'Registrar - Whois Privacy',
      items: [
        'Get whois privacy',
        'Enable whois privacy',
        'Disable whois privacy'
      ]
    },
    {
      title: 'DNS Records',
      items: [
        'List records',
        'Get a record',
        'Create a record',
        'Update a record',
        'Delete a record'
      ]
    },
    {
      title: 'Zones',
      items: [
        'List zones',
        'Get a zone',
        'Get zone file',
        'Check zone distribution',
        'Check zone record distribution'
      ]
    },
    {
      title: 'Templates',
      items: [
        'List templates',
        'Get a template',
        'Create a template',
        'Update a template',
        'Delete a template',
        'Apply a template'
      ]
    },
    {
      title: 'Template Records',
      items: [
        'List template records',
        'Get a template record',
        'Create a template record',
        'Delete a template record'
      ]
    },
    {
      title: 'Vanity Name Servers',
      items: [
        'Enable vanity name servers',
        'Disable vanity name servers'
      ]
    },
    {
      title: 'Webhooks',
      items: [
        'List webhooks',
        'Get a webhook',
        'Create a webhook',
        'Delete a webhook'
      ]
    },
    {
      title: 'Certificates',
      items: [
        'List certificates',
        'Get a certificate',
        'Download a certificate',
        'Get certificate private key',
        'Purchase a Let\'s Encrypt certificate',
        'Issue a Let\'s Encrypt certificate',
        'Purchase a certificate',
        'Issue a certificate'
      ]
    },
    {
      title: 'Services',
      items: [
        'List services',
        'Get a service'
      ]
    },
    {
      title: 'TLDs',
      items: [
        'List TLDs',
        'Get a TLD',
        'Get TLD extended attributes'
      ]
    },
    {
      title: 'Contacts',
      items: [
        'List contacts',
        'Get a contact',
        'Create a contact',
        'Update a contact',
        'Delete a contact'
      ]
    }
  ];

  return (
    <aside className="w-80 bg-sidebar-bg border-r border-border-gray h-screen overflow-y-auto sidebar-scroll">
      <div className="p-4">
        <nav className="space-y-1">
          {sidebarItems.map((section, index) => (
            <div key={index} className="mb-4">
              <div className="flex items-center justify-between py-2 px-2 text-sm font-medium text-text-light hover:bg-dark-bg rounded cursor-pointer">
                <span>{section.title}</span>
                {section.expanded ? (
                  <ChevronDown className="w-4 h-4 text-text-gray" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-text-gray" />
                )}
              </div>
              {(section.expanded || section.title === 'Overview') && (
                <div className="ml-4 space-y-1">
                  {section.items.map((item, itemIndex) => (
                    <a
                      key={itemIndex}
                      href="#"
                      className="block py-1.5 px-2 text-sm text-text-gray hover:text-blue-link hover:bg-dark-bg rounded transition-colors"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;