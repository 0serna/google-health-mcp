// Static legal pages required by the Google OAuth consent screen (Branding).

const SERVICE_NAME = 'google-health-mcp';

function renderPage(title: string, body: string): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title} - ${SERVICE_NAME}</title>
    <style>
      body { font-family: system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; line-height: 1.6; color: #1f2328; background: #fff; }
      h1 { font-size: 1.6rem; }
      h2 { font-size: 1.15rem; margin-top: 1.6rem; }
      @media (prefers-color-scheme: dark) { body { color: #e6edf3; background: #0d1117; } a { color: #58a6ff; } }
    </style>
  </head>
  <body>
    <h1>${title}</h1>
    ${body}
  </body>
</html>`;
}

export function renderPrivacyPolicy(): string {
  return renderPage(
    'Privacy Policy',
    `<p>${SERVICE_NAME} is a personal, single-user service. It connects the owner's Google Health data to the owner's own AI assistant through the Model Context Protocol (MCP). Only one pre-approved Google account can authorize it.</p>

    <h2>Data we access</h2>
    <p>With your consent, the service reads Google Health data through read-only OAuth scopes: activity and fitness, health metrics and measurements, sleep, profile and settings. It also reads your Google account email to check that you are the allowed user.</p>

    <h2>How we use the data</h2>
    <p>The data is used only to answer the owner's own questions about their health data through MCP tools. The data is not used for advertising, is not sold, and is not used to train AI models.</p>

    <h2>Storage</h2>
    <p>Daily summaries, sleep sessions and workouts are cached in a private Cloudflare D1 database. OAuth tokens are stored in a private Cloudflare KV namespace. Only the owner has access to this infrastructure.</p>

    <h2>Sharing</h2>
    <p>The data is not shared with third parties. It is only returned to the authenticated owner's MCP client.</p>

    <h2>Google API Services User Data Policy</h2>
    <p>The use and transfer of information received from Google APIs by this service adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>

    <h2>Revoking access and deleting data</h2>
    <p>You can revoke access at any time at <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>. The owner can delete the cached data by clearing the D1 database and the KV namespace.</p>`,
  );
}

export function renderTermsOfService(): string {
  return renderPage(
    'Terms of Service',
    `<p>${SERVICE_NAME} is a personal, single-user service. It is not offered to the public. Only the pre-approved Google account can use it.</p>

    <h2>No medical advice</h2>
    <p>The service shows data and summaries from Google Health. It does not give medical advice, diagnosis or treatment.</p>

    <h2>No warranty</h2>
    <p>The service is provided "as is", without warranty of any kind. Data can be incomplete, delayed or incorrect.</p>

    <h2>Changes</h2>
    <p>These terms can change at any time. The current version is always available at this address.</p>`,
  );
}
