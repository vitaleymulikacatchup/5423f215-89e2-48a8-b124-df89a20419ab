import React from 'react';
import CodeBlock from './CodeBlock';

function MainContent() {
  return (
    <main className="flex-1 p-8 max-w-4xl">
      <div className="space-y-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text-light mb-2">Registrar API</h1>
          <p className="text-text-gray text-lg">The registrar API allows you to register, transfer, and manage domains.</p>
        </div>

        {/* Check Domain */}
        <section>
          <h2 className="text-2xl font-semibold text-text-light mb-4">Check domain</h2>
          <p className="text-text-gray mb-4">
            Check if a domain is available for registration.
          </p>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">HTTP Request</h3>
            <CodeBlock language="http">
              {`GET /{account}/registrar/domains/{domain}/check`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Parameters</h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-border-gray rounded-lg">
                <thead className="bg-darker-bg">
                  <tr>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Name</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Type</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-gray">
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:account</td>
                    <td className="py-3 px-4 text-text-gray text-sm">integer</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The account ID</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:domain</td>
                    <td className="py-3 px-4 text-text-gray text-sm">string</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The domain name</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Example</h3>
            <CodeBlock language="bash">
              {`curl -H 'Authorization: Bearer <token>' \
     -H 'Accept: application/json' \
     https://api.dnsimple.com/v2/1010/registrar/domains/example.com/check`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Response</h3>
            <p className="text-text-gray mb-3">Responds with HTTP 200 on success.</p>
            <CodeBlock language="json">
              {`{
  "data": {
    "domain": "example.com",
    "available": true,
    "premium": false
  }
}`}
            </CodeBlock>
          </div>
        </section>

        {/* Get Domain Premium Price */}
        <section>
          <h2 className="text-2xl font-semibold text-text-light mb-4">Get domain premium price</h2>
          <p className="text-text-gray mb-4">
            Get the premium price for a domain.
          </p>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">HTTP Request</h3>
            <CodeBlock language="http">
              {`GET /{account}/registrar/domains/{domain}/premium_price`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Parameters</h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-border-gray rounded-lg">
                <thead className="bg-darker-bg">
                  <tr>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Name</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Type</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-gray">
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:account</td>
                    <td className="py-3 px-4 text-text-gray text-sm">integer</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The account ID</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:domain</td>
                    <td className="py-3 px-4 text-text-gray text-sm">string</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The domain name</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">action</td>
                    <td className="py-3 px-4 text-text-gray text-sm">string</td>
                    <td className="py-3 px-4 text-text-gray text-sm">Required. The action you want to perform. Valid actions are registration, renewal, and transfer.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Example</h3>
            <CodeBlock language="bash">
              {`curl -H 'Authorization: Bearer <token>' \
     -H 'Accept: application/json' \
     https://api.dnsimple.com/v2/1010/registrar/domains/example.com/premium_price?action=registration`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Response</h3>
            <p className="text-text-gray mb-3">Responds with HTTP 200 on success.</p>
            <CodeBlock language="json">
              {`{
  "data": {
    "premium_price": "100.00",
    "action": "registration"
  }
}`}
            </CodeBlock>
          </div>
        </section>

        {/* Get Domain Prices */}
        <section>
          <h2 className="text-2xl font-semibold text-text-light mb-4">Get domain prices</h2>
          <p className="text-text-gray mb-4">
            Get prices for a domain.
          </p>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">HTTP Request</h3>
            <CodeBlock language="http">
              {`GET /{account}/registrar/domains/{domain}/prices`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Parameters</h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-border-gray rounded-lg">
                <thead className="bg-darker-bg">
                  <tr>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Name</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Type</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-gray">
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:account</td>
                    <td className="py-3 px-4 text-text-gray text-sm">integer</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The account ID</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:domain</td>
                    <td className="py-3 px-4 text-text-gray text-sm">string</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The domain name</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Example</h3>
            <CodeBlock language="bash">
              {`curl -H 'Authorization: Bearer <token>' \
     -H 'Accept: application/json' \
     https://api.dnsimple.com/v2/1010/registrar/domains/example.com/prices`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Response</h3>
            <p className="text-text-gray mb-3">Responds with HTTP 200 on success.</p>
            <CodeBlock language="json">
              {`{
  "data": {
    "domain": "example.com",
    "premium": false,
    "registration_price": 14.50,
    "renewal_price": 14.50,
    "transfer_price": 14.50
  }
}`}
            </CodeBlock>
          </div>
        </section>

        {/* Register Domain */}
        <section>
          <h2 className="text-2xl font-semibold text-text-light mb-4">Register domain</h2>
          <p className="text-text-gray mb-4">
            Register a domain name with DNSimple.
          </p>
          
          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">HTTP Request</h3>
            <CodeBlock language="http">
              {`POST /{account}/registrar/domains/{domain}/registrations`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Parameters</h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-border-gray rounded-lg">
                <thead className="bg-darker-bg">
                  <tr>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Name</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Type</th>
                    <th className="text-left py-3 px-4 text-text-light font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-gray">
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:account</td>
                    <td className="py-3 px-4 text-text-gray text-sm">integer</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The account ID</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">:domain</td>
                    <td className="py-3 px-4 text-text-gray text-sm">string</td>
                    <td className="py-3 px-4 text-text-gray text-sm">The domain name</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">registrant_id</td>
                    <td className="py-3 px-4 text-text-gray text-sm">integer</td>
                    <td className="py-3 px-4 text-text-gray text-sm">Required. The ID of an existing contact in your account.</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">auto_renew</td>
                    <td className="py-3 px-4 text-text-gray text-sm">boolean</td>
                    <td className="py-3 px-4 text-text-gray text-sm">Set to true to enable auto-renewal of the domain. Default: true</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">whois_privacy</td>
                    <td className="py-3 px-4 text-text-gray text-sm">boolean</td>
                    <td className="py-3 px-4 text-text-gray text-sm">Set to true to enable whois privacy protection. Default: false</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 text-blue-link font-mono text-sm">premium_price</td>
                    <td className="py-3 px-4 text-text-gray text-sm">string</td>
                    <td className="py-3 px-4 text-text-gray text-sm">Required as confirmation of the price, only if the domain is premium.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Example</h3>
            <CodeBlock language="bash">
              {`curl -H 'Authorization: Bearer <token>' \
     -H 'Accept: application/json' \
     -H 'Content-Type: application/json' \
     -X POST \
     -d '{
       "registrant_id": 2715
     }' \
     https://api.dnsimple.com/v2/1010/registrar/domains/example.com/registrations`}
            </CodeBlock>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-medium text-text-light mb-3">Response</h3>
            <p className="text-text-gray mb-3">Responds with HTTP 201 on success.</p>
            <CodeBlock language="json">
              {`{
  "data": {
    "id": 1,
    "domain_id": 999,
    "registrant_id": 2715,
    "period": 1,
    "state": "registering",
    "auto_renew": true,
    "whois_privacy": false,
    "created_at": "2016-12-09T19:35:31Z",
    "updated_at": "2016-12-09T19:35:31Z"
  }
}`}
            </CodeBlock>
          </div>
        </section>
      </div>
    </main>
  );
}

export default MainContent;