/*
 * Checklist item fields
 * ---------------------
 * id:        Stable, unique key. Use this (not the title) to look items up.
 * section:   Topic group. One of: seo, analytics, domains, security, ux,
 *            performance, browsers, accessibility, javascript, forms, errors,
 *            content, cms, operations.
 * phase:     When the item is done. One of: prelaunch, launch, postlaunch.
 * priority:  required | recommended
 * appliesTo: Tags describing which projects the item applies to. 'all' means
 *            every project. The other tags are defined in projectTags below.
 * title:     Checkbox label (rendered as text).
 * info:      Supporting HTML (rendered with v-html).
 *
 * Checked state is stored separately (state.checked, a list of item ids) so
 * that editing an item's title or info never breaks saved progress.
 */

import { projectTags } from '~/config/checklist'

const defaultProjectTags = () => projectTags.map(t => t.value)

export const state = () => ({
  siteName: '',
  checked: [],
  projectTags: defaultProjectTags(),
  phaseFilter: 'all',
  lists: [
    // ------------------------------------------------------------------ SEO
    {
      id: 'seo-xml-sitemap',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'XML Sitemap is being generated and is correct',
      info: `
        <p>XML Sitemaps help search engines index your entire site without relying only on crawling. Most platforms can generate one automatically (WordPress core, Yoast or Rank Math, HubSpot, and sitemap modules for Nuxt, Astro, Next, etc.). If you have to build one manually, a tool like <a href="https://www.xml-sitemaps.com/">this one</a> can help. On a rebuild, submitting the sitemap to Google Search Console gets old URLs replaced with new ones in the index much faster.</p>
        <ul>
          <li><a href="https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview">Google: Sitemaps overview</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-robots-noindex',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Robots.txt and noindex directives are correct for production',
      info: `
        <p>From Google: "A robots.txt file tells search engine crawlers which URLs the crawler can access on your site. This is used mainly to avoid overloading your site with requests; it is not a mechanism for keeping a web page out of Google. To keep a web page out of Google, block indexing with noindex or password-protect the page."</p>
        <ul>
          <li><a href="https://developers.google.com/search/docs/crawling-indexing/robots/intro">Google: Introduction to robots.txt</a></li>
          <li><a href="https://www.robotstxt.org/robotstxt.html">Robots.txt Site</a></li>
          <li><a href="https://developers.google.com/search/docs/crawling-indexing/block-indexing">Google: Block indexing with noindex</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-staging-noindex-removed',
      section: 'seo',
      phase: 'launch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Staging blocks (noindex, Disallow: /, password protection) are removed in production',
      info: `
        <p>Staging sites are usually hidden from search engines with a <code>noindex</code> meta tag or header, a <code>Disallow: /</code> rule in robots.txt, or basic auth. These settings often get copied to production by accident, which can quietly drop the new site out of search results.</p>
        <p>On WordPress, make sure <strong>Settings &gt; Reading &gt; Discourage search engines from indexing this site</strong> is unchecked. Check the live site's robots.txt, page source, and response headers (<code>X-Robots-Tag</code>).</p>
      `,
    },
    {
      id: 'seo-ai-crawlers',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'A deliberate decision has been made about AI crawlers in robots.txt',
      info: `
        <p>AI companies crawl the web with their own user agents (for example GPTBot, ClaudeBot, and Google-Extended). Decide with the client whether to allow or block them, and add the matching robots.txt rules. Blocking Google-Extended does not affect normal Google Search indexing.</p>
        <ul>
          <li><a href="https://platform.openai.com/docs/bots">OpenAI crawlers</a></li>
          <li><a href="https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers">Google crawlers and user agents</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-meta-descriptions',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Unique Meta descriptions are included on each page',
      info: `
        <p>
          From Moz: "The meta description is an HTML attribute that provides a brief summary of a web page. Search engines such as Google often display the meta description in search results, which can influence click-through rates."
        </p>
        <ul>
          <li><a href="https://moz.com/learn/seo/meta-description">MOZ Meta Descriptions</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-page-titles',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Page Titles are descriptive, SEO friendly, and unique',
      info: `
        <p>
          From Moz: "A title tag is an HTML element that specifies the title of a web page. Title tags are displayed on search engine results pages (SERPs) as the clickable headline for a given result, and are important for usability, SEO, and social sharing. The title tag of a web page is meant to be an accurate and concise description of a page's content."
        </p>
        <ul>
          <li><a href="https://moz.com/learn/seo/title-tag">MOZ Titles</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-headings',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Heading tags used appropriately (ideally, one H1 per page)',
      info: `
        <p>Headings should describe the content that follows and be nested in order (don't skip from an H2 to an H4 for styling reasons).</p>
        <ul>
          <li><a href="https://www.w3.org/WAI/tutorials/page-structure/headings/">W3C Heading Documentation</a></li>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html">WCAG 2.2: Headings and Labels</a></li>
          <li><a href="https://usability.yale.edu/web-accessibility/articles/headings">Yale Headings &amp; Accessibility</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-canonical',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Canonical tags are present and point to the correct production URLs',
      info: `
        <p>Each page should have a <code>&lt;link rel="canonical"&gt;</code> pointing to its preferred URL. Watch for canonicals that still point to the staging domain, or that point every page to the home page.</p>
        <ul>
          <li><a href="https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls">Google: Consolidate duplicate URLs</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-structured-data',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Structured data (schema.org) is added where useful and validates',
      info: `
        <p>Structured data (Organization, LocalBusiness, Article, Product, FAQ, Breadcrumb, etc.) helps search engines understand your content and can enable rich results. Validate it before launch.</p>
        <ul>
          <li><a href="https://search.google.com/test/rich-results">Google Rich Results Test</a></li>
          <li><a href="https://validator.schema.org/">Schema.org Validator</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-hreflang',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['multilingual'],
      title: 'hreflang tags are set up for multilingual or multi-regional content',
      info: `
        <p>If the site has multiple languages or regional versions, use hreflang annotations so search engines serve the right version to each audience. Every version should reference all the others, including itself.</p>
        <ul>
          <li><a href="https://developers.google.com/search/docs/specialty/international/localized-versions">Google: Localized versions of your pages</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-redirects',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['redesign'],
      title: 'Permanent redirects are in place for old URLs (if this site replaces an old one)',
      info: `
        <p>
          From Moz: "A redirect is a way to send both users and search engines to a different URL from the one they originally requested. The three most commonly used redirects are 301, 302, and Meta Refresh."
        </p>
        <p>Use permanent redirects (301 or 308) for URLs that have moved for good. Only use temporary redirects (302 or 307) when the old URL will come back. Build a redirect map from the old site's sitemap, analytics, and Search Console data.</p>
        <ul>
          <li><a href="https://moz.com/learn/seo/redirection">MOZ Redirects</a></li>
        </ul>
      `,
    },
    {
      id: 'seo-redirect-map-tested',
      section: 'seo',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Redirects are tested: no chains or loops, and URL patterns are consistent',
      info: `
        <p>Run the old URL list through a crawler and confirm each one lands on the right page in a single hop. Also make sure URL patterns are consistent (trailing slash or not, lowercase, no duplicate paths), and the inconsistent version redirects to the preferred one.</p>
        <ul>
          <li><a href="https://www.screamingfrog.co.uk/seo-spider/">Screaming Frog SEO Spider</a> (list mode)</li>
        </ul>
      `,
    },
    {
      id: 'seo-sitemap-submitted',
      section: 'seo',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Sitemap is submitted and Search Console is monitored for 2 to 4 weeks',
      info: `
        <p>Submit the production sitemap in Google Search Console and Bing Webmaster Tools. For the next few weeks, check the Pages (indexing) report and crawl errors for new 404s, redirect errors, and pages that are unexpectedly excluded.</p>
      `,
    },
    {
      id: 'seo-redirect-hits-checked',
      section: 'seo',
      phase: 'postlaunch',
      priority: 'recommended',
      appliesTo: ['redesign'],
      title: 'Traffic to old URLs is checked and missing redirects are added',
      info: `
        <p>Review server logs, 404 reports in analytics, or Search Console for old URLs that still get traffic but aren't redirected, and add redirects for them.</p>
      `,
    },

    // ------------------------------------------------------------ Analytics
    {
      id: 'analytics-gtm',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['google-tags'],
      title: 'GTM is set up and ready to push to the live analytics property',
      info: `
        <p>
          If you have a testing GTM container and a production container, double-check that when you launch your site, it will use the production GTM key. Additionally, make sure the production GTM container has been published.
        </p>
      `,
    },
    {
      id: 'analytics-internal-traffic',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Internal and developer traffic is excluded from production analytics',
      info: `
        <p>Excluding your team's traffic keeps data from being polluted by testing. GA4 doesn't have Views; instead, define internal traffic (by IP) in the data stream settings, then activate an internal traffic data filter in the property's admin settings.</p>
        <ul>
          <li><a href="https://support.google.com/analytics/answer/10104470">GA4: Filter out internal traffic</a></li>
        </ul>
      `,
    },
    {
      id: 'analytics-staging-isolated',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Staging does not send data to the production analytics property',
      info: `
        <p>Staging and local environments should use a separate property or container, or have tracking disabled entirely, so test sessions and test conversions don't end up in the client's reports.</p>
      `,
    },
    {
      id: 'analytics-site-search',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Site search is tracked in analytics (if the site has search)',
      info: `
        <p>GA4's enhanced measurement detects common search query parameters (like <code>q</code>, <code>s</code>, and <code>search</code>) automatically. If your site uses a different parameter, add it in the enhanced measurement settings, then run a search and confirm the <code>view_search_results</code> event fires.</p>
        <ul>
          <li><a href="https://support.google.com/analytics/answer/9216061">GA4: Enhanced measurement events</a></li>
        </ul>
      `,
    },
    {
      id: 'analytics-key-events',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Key events (conversions) are defined and firing',
      info: `
        <p>Agree with the client on which actions count as conversions (form submissions, purchases, sign-ups, phone clicks, etc.). Set those events up, mark them as key events in GA4, and confirm they fire using GTM Preview mode or GA4 DebugView.</p>
      `,
    },
    {
      id: 'analytics-cross-domain',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['multidomain'],
      title: 'Cross-domain tracking is set up (if users move between domains)',
      info: `
        <p>If a user journey crosses domains (for example, a marketing site to a separate checkout or booking domain), configure cross-domain measurement so sessions aren't split and conversions are attributed correctly.</p>
        <ul>
          <li><a href="https://support.google.com/analytics/answer/10071811">GA4: Set up cross-domain measurement</a></li>
        </ul>
      `,
    },
    {
      id: 'analytics-consent-mode',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['google-tags'],
      title: 'Google Consent Mode v2 is configured with the consent banner (if required)',
      info: `
        <p>If the site needs consent for tracking (for example, it serves EU or UK visitors), Google tags should respect the user's choice through Consent Mode v2. Most consent management platforms can set this up. Test that tags behave correctly before and after consent is given.</p>
        <ul>
          <li><a href="https://developers.google.com/tag-platform/security/guides/consent">Google: Set up consent mode</a></li>
        </ul>
      `,
    },
    {
      id: 'analytics-search-console',
      section: 'analytics',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Site is added to Google Search Console (and Bing, if needed) and linked with analytics',
      info: `
        <p>Ideally, you will submit your XML sitemap to <a href="https://search.google.com/search-console/about">Google Search Console</a> and <a href="https://www.bing.com/webmasters">Bing Webmaster Tools</a>. This will alert you to issues with the crawlability of your site early, and provide valuable metrics to the analytics team. Google Search Console <a href="https://support.google.com/analytics/answer/10737381">can also be linked to Google Analytics</a>.</p>
        <p>Note: Both services require some kind of verification to prove you are the owner. A DNS TXT record verifies the whole domain and survives redesigns.</p>
      `,
    },
    {
      id: 'analytics-verify',
      section: 'analytics',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Verify analytics',
      info: `
        <p>Verify analytics are working AND going to the correct Google Analytics account and property. Check the Realtime report while browsing the live site, and confirm key events show up.</p>
      `,
    },

    // -------------------------------------------------- Domains, DNS, and SSL
    {
      id: 'domains-www',
      section: 'domains',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'www and non-www both work, and one forwards to the other',
      info: `
        <p>
          The domain should work both with "www" and without "www", and one should forward to the other with a permanent redirect to avoid duplicate content issues with SEO.
        </p>
      `,
    },
    {
      id: 'domains-ssl-staging',
      section: 'domains',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'SSL works in staging and there are no non-HTTPS references (no mixed-content errors)',
      info: `
        <p>So that you can be sure there are no issues in production with its SSL, your staging site should also be secured. Check the console and the network developer tools in your browser to make sure there are no SSL related errors.</p>
      `,
    },
    {
      id: 'domains-ssl-renewal',
      section: 'domains',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'The SSL certificate renews automatically',
      info: `
        <p>Confirm the production certificate is set to auto-renew (most hosts and CDNs handle this through Let's Encrypt or their own certificates). If it's a manually purchased certificate, put the expiration date on someone's calendar.</p>
      `,
    },
    {
      id: 'domains-dns-ttl',
      section: 'domains',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'DNS TTLs are lowered a day or two before cutover',
      info: `
        <p>Lowering the TTL on the records you'll change (for example, to 300 seconds) at least one full TTL period before launch means the switch to the new server spreads quickly, and you can roll back quickly if needed. Raise it again after launch is stable.</p>
        <ul>
          <li><a href="https://www.cloudflare.com/learning/cdn/glossary/time-to-live-ttl/">Cloudflare: What is TTL?</a></li>
        </ul>
      `,
    },
    {
      id: 'domains-email-dns',
      section: 'domains',
      phase: 'launch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Email DNS records (MX, SPF, DKIM, DMARC) are preserved when DNS moves',
      info: `
        <p>If DNS is moving to a new provider (Cloudflare, a new host, etc.), copy over every existing record, not only the website ones. Missing MX, SPF, DKIM, or DMARC records will break or degrade the client's email. Export the old zone before making changes, and check the result afterward.</p>
        <ul>
          <li><a href="https://mxtoolbox.com/">MxToolbox</a></li>
        </ul>
      `,
    },
    {
      id: 'domains-transactional-email',
      section: 'domains',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['forms'],
      title: 'Transactional email is sent from an authenticated domain',
      info: `
        <p>Form notifications and other site emails should be sent through a proper email service (SMTP or an API like Postmark, SendGrid, or Mailgun) with SPF and DKIM set up for the sending domain. Emails sent from the web server without authentication often land in spam.</p>
      `,
    },
    {
      id: 'domains-registration',
      section: 'domains',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'The domain is on auto-renew and registered in the client\'s own account',
      info: `
        <p>Confirm who owns the domain registration, that the contact email is one the client still monitors, and that auto-renew is on. Domains registered in an agency or former employee's account are a common source of problems later.</p>
      `,
    },
    {
      id: 'domains-verify-ssl',
      section: 'domains',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Verify SSL is working in all browsers',
      info: `
        <p>Load the live site in each browser in your support matrix and check for certificate warnings. Run the domain through SSL Labs to catch chain or configuration issues.</p>
        <ul>
          <li><a href="https://www.ssllabs.com/ssltest/">SSL Labs Server Test</a></li>
        </ul>
      `,
    },
    {
      id: 'domains-verify-www',
      section: 'domains',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Verify www and non-www are both working and one forwards to the other',
      info: `
        <p>Test all four combinations (http and https, with and without www) and confirm each one ends up on the preferred URL in a single redirect.</p>
      `,
    },

    // -------------------------------------------------------------- Security
    {
      id: 'security-csp',
      section: 'security',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Your site has a Content Security Policy header',
      info: `
        <p>You should have a Content Security Policy on your site. This is especially important on sites that allow user input. Consider starting with <code>Content-Security-Policy-Report-Only</code> to find violations before enforcing it.</p>
        <p>From MDN: "The HTTP Content-Security-Policy response header allows website administrators to control resources the user agent is allowed to load for a given page. With a few exceptions, policies mostly involve specifying server origins and script endpoints. This helps guard against cross-site scripting attacks (XSS)."</p>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">MDN on Content-Security-Policy</a></li>
        </ul>
      `,
    },
    {
      id: 'security-headers',
      section: 'security',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Security headers are set (HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors)',
      info: `
        <p>Along with a CSP, set these response headers:</p>
        <ul>
          <li><code>Strict-Transport-Security</code> (HSTS) to force HTTPS</li>
          <li><code>X-Content-Type-Options: nosniff</code></li>
          <li><code>Referrer-Policy</code> (for example, <code>strict-origin-when-cross-origin</code>)</li>
          <li><code>Permissions-Policy</code> to turn off browser features you don't use</li>
          <li><code>frame-ancestors</code> in the CSP (or <code>X-Frame-Options</code>) to prevent clickjacking</li>
        </ul>
        <ul>
          <li><a href="https://securityheaders.com/">Security Headers scanner</a></li>
          <li><a href="https://developer.mozilla.org/en-US/observatory">MDN HTTP Observatory</a></li>
        </ul>
      `,
    },
    {
      id: 'security-debug-off',
      section: 'security',
      phase: 'launch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Debug mode and verbose error output are turned off in production',
      info: `
        <p>Make sure framework and CMS debug settings are off in production (for example, <code>WP_DEBUG</code> in WordPress, or a <code>NODE_ENV</code> other than production). Debug output and stack traces can reveal file paths, versions, and other details attackers can use.</p>
      `,
    },
    {
      id: 'security-exposed-files',
      section: 'security',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: '.env, .git, backups, and directory listings are not publicly accessible',
      info: `
        <p>Try loading <code>/.env</code>, <code>/.git/config</code>, and any folders without an index file on the live domain. They should return a 403 or 404. Also check for leftover database dumps, zip backups, or <code>phpinfo</code> files in the web root.</p>
      `,
    },
    {
      id: 'security-spam-protection',
      section: 'security',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['forms'],
      title: 'Forms have spam protection',
      info: `
        <p>Public forms will get spam within days of launch. Add protection like Cloudflare Turnstile, reCAPTCHA, hCaptcha, a honeypot field, or server-side rate limiting, and make sure it doesn't block real submissions or keyboard and screen reader users.</p>
        <ul>
          <li><a href="https://developers.cloudflare.com/turnstile/">Cloudflare Turnstile</a></li>
        </ul>
      `,
    },
    {
      id: 'security-updates',
      section: 'security',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['cms'],
      title: 'CMS core, themes, and plugins are up to date, and unused ones are removed',
      info: `
        <p>Update everything before launch and delete (don't just deactivate) plugins and themes you aren't using. Decide who is responsible for ongoing updates after launch.</p>
      `,
    },
    {
      id: 'security-admin-users',
      section: 'security',
      phase: 'launch',
      priority: 'required',
      appliesTo: ['cms'],
      title: 'Test and default admin users are removed, and 2FA is enabled',
      info: `
        <p>Remove test accounts and default usernames like "admin", make sure every remaining account uses a strong password, and turn on two-factor authentication for anyone with admin access.</p>
      `,
    },

    // -------------------------------------------------------- User Experience
    {
      id: 'ux-empty-states',
      section: 'ux',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'There are empty states for all interactive items that could return no results',
      info: `
        <p>Make sure all of your empty states have appropriate messaging. If not, include a copywriter and designer to work on those states.</p>
      `,
    },
    {
      id: 'ux-loading-success-states',
      section: 'ux',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Loading and success states exist for interactive features',
      info: `
        <p>Anything that loads asynchronously should show a loading state, and every action a user takes (submitting a form, adding to a cart, saving settings) should confirm that it worked. Make sure success messages are also announced to screen reader users.</p>
      `,
    },

    // ----------------------------------------------------------- Performance
    {
      id: 'perf-core-web-vitals',
      section: 'performance',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Core Web Vitals (LCP, INP, CLS) have been tested and major issues fixed',
      info: `
        <p>Test your key templates for the three Core Web Vitals: Largest Contentful Paint (loading), Interaction to Next Paint (responsiveness), and Cumulative Layout Shift (visual stability). Not every recommendation will be fixable, but address the worst problems. Lighthouse is built into Chrome DevTools.</p>
        <ul>
          <li><a href="https://web.dev/articles/vitals">web.dev: Web Vitals</a></li>
          <li><a href="https://pagespeed.web.dev/">PageSpeed Insights</a></li>
          <li><a href="https://developer.chrome.com/docs/lighthouse/overview">Lighthouse</a></li>
        </ul>
      `,
    },
    {
      id: 'perf-fonts',
      section: 'performance',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Only necessary fonts, weights, and character sets are installed or requested from a font service',
      info: `
        <p>When in development, we sometimes install more fonts than we need. Make sure you are only requesting or only have installed font files that are actually used. Prefer WOFF2, subset fonts where possible, preload the most important file, and set <code>font-display</code> to avoid invisible text while fonts load.</p>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display">MDN: font-display</a></li>
        </ul>
      `,
    },
    {
      id: 'perf-images',
      section: 'performance',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Images are optimized, responsive, and lazy-loaded where appropriate',
      info: `
        <p>Make sure all of your images were optimized at some step in the workflow. The technique you use may depend on your frameworks, CDNs, etc. In general:</p>
        <ul>
          <li>Use modern formats (AVIF or WebP) with fallbacks where needed.</li>
          <li>Serve appropriately sized images with <code>srcset</code> and <code>sizes</code>.</li>
          <li>Add <code>loading="lazy"</code> to images below the fold (but not to the main hero or LCP image).</li>
          <li>Set <code>width</code> and <code>height</code> attributes so the layout doesn't shift as images load.</li>
        </ul>
        <ul>
          <li><a href="https://web.dev/learn/design/responsive-images">web.dev: Responsive images</a></li>
          <li><a href="https://squoosh.app/">Squoosh</a></li>
          <li><a href="https://tinypng.com/">TinyPNG</a></li>
        </ul>
      `,
    },
    {
      id: 'perf-caching-compression',
      section: 'performance',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Caching and compression (Brotli or gzip) are configured',
      info: `
        <p>Check response headers on HTML, CSS, JS, and images. Text assets should be compressed with Brotli or gzip, and static assets with hashed filenames should have long <code>Cache-Control</code> lifetimes. Configure page caching (server, plugin, or CDN) where appropriate.</p>
      `,
    },

    // -------------------------------------------------------------- Browsers
    {
      id: 'browsers-matrix',
      section: 'browsers',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'The site works in every browser in the agreed support matrix',
      info: `
        <p>Agree on a supported browser list in the scope of work. A common baseline is the latest two versions of Chrome, Edge, Firefox, and Safari, plus iOS Safari and Android Chrome. Test basic functions and layout in each, and note any issues found in browsers outside the matrix so fixes can be estimated if needed.</p>
        <ul>
          <li><a href="https://web.dev/baseline">Baseline</a></li>
          <li><a href="https://caniuse.com/">Can I use</a></li>
          <li><a href="https://www.browserstack.com/">BrowserStack</a></li>
        </ul>
      `,
    },
    {
      id: 'browsers-ios-previous',
      section: 'browsers',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Your site works in a previous version of iOS',
      info: `
        <p>Make sure your site works in the previous version of iOS's Safari browser. Many users don't update right away, and Safari's features are tied to the iOS version.</p>
      `,
    },
    {
      id: 'browsers-real-devices',
      section: 'browsers',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'The site is tested on real devices at key breakpoints, including touch and landscape',
      info: `
        <p>Device emulation in DevTools doesn't catch everything. Test on at least one real phone and tablet: check touch targets, menus, form inputs and on-screen keyboards, sticky elements, and both portrait and landscape orientation.</p>
      `,
    },
    {
      id: 'browsers-verify-webfonts',
      section: 'browsers',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Verify webfonts are loading',
      info: `
        <p>Use BrowserStack or another computer to test this. If the webfonts are failing, but you have the fonts installed on your computer, you won't notice the failure. Font services often need the production domain added to an allowed list.</p>
      `,
    },

    // --------------------------------------------------------- Accessibility
    {
      id: 'a11y-automated-testing',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'No major issues found via automated testing (Axe, WAVE, or Pa11y)',
      info: `
        <p>Check the major pages and templates of the site with an automated tool and fix any errors. This may require further copywriting or design, so make sure to do this early. Automated tools only catch part of the problems, so the manual checks below still matter. Whether you need to fix ALL errors or just the worst ones may depend on the scope of work.</p>
        <ul>
          <li><a href="https://www.deque.com/axe/">Axe</a></li>
          <li><a href="https://wave.webaim.org/">WAVE</a></li>
          <li><a href="https://pa11y.org/">Pa11y</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-aria',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'ARIA attributes have been added where applicable',
      info: `
        <p>
          Review your site for any "custom widgets": anything that updates, closes, expands, etc. that is not using native HTML functionality. Add appropriate ARIA attributes, and prefer native elements (<code>button</code>, <code>details</code>, <code>dialog</code>) when they'll do the job.
        </p>
        <ul>
          <li><a href="https://www.w3.org/WAI/ARIA/apg/">ARIA Authoring Practices Guide</a></li>
          <li><a href="https://developer.mozilla.org/en-US/docs/Learn/Accessibility/WAI-ARIA_basics">WAI-ARIA Basics</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-alt-text',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Image ALT attributes set appropriately',
      info: `
        <p>Make sure content images have appropriate ALT attributes set, and decorative images have empty ALT attributes.</p>
        <ul>
          <li><a href="https://www.w3.org/WAI/tutorials/images/decision-tree/">W3C alt Decision Tree</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-form-labels',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['forms'],
      title: 'All form fields have associated <label> elements',
      info: `
        <p>
          All form fields must have associated labels. Placeholder text is not a substitute for a label.
        </p>
        <ul>
          <li><a href="https://www.w3.org/WAI/tutorials/forms/labels/">W3C: Labeling Controls</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-form-errors',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['forms'],
      title: 'All form fields have clear input error states',
      info: `
        <p>
          Make sure your forms have either native or custom validation and you're using the appropriate input types. Make sure invalid fields have clear error states that don't rely on color alone, and that error messages are associated with their fields and announced to screen readers.
        </p>
        <ul>
          <li><a href="https://www.w3.org/WAI/tutorials/forms/notifications/">W3C: User Notifications</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-html-lang',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'The <html> tag has a language set',
      info: `
        <p>The HTML tag should have an appropriate language set, <a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/lang">according to the specifications</a>.</p>
      `,
    },
    {
      id: 'a11y-keyboard',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'All parts of a site are accessible via keyboard',
      info: `
        <p>Test your site for keyboard accessibility: everything should be reachable and usable with Tab, Shift+Tab, Enter, Space, Escape, and arrow keys where expected, with no keyboard traps. You may find <a href="https://accessibilityinsights.io/">the Microsoft Accessibility Insights Tool</a> useful for walking you through these specifications.</p>
      `,
    },
    {
      id: 'a11y-pause-stop-hide',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Moving, blinking, scrolling or auto-updating can be user paused, stopped, or hidden',
      info: `
        <p>Check your site according to <a href="https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html">the specifications</a>.</p>
      `,
    },
    {
      id: 'a11y-reduced-motion',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Animations respect prefers-reduced-motion',
      info: `
        <p>Users who have turned on "reduce motion" in their operating system should get minimal or no non-essential animation (parallax, large transitions, auto-playing motion).</p>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion">MDN: prefers-reduced-motion</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-skip-links',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Skip-to-Content links are provided (if necessary)',
      info: `
        <p>If deemed necessary, provide skip-to-content or skip navigation links.</p>
        <ul>
          <li><a href="https://webaim.org/techniques/skipnav/">Skip navigation technique</a></li>
          <li><a href="https://www.a11yproject.com/posts/skip-nav-links/">Skip nav links at A11y Project</a></li>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html">WCAG 2.2: Bypass Blocks</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-focus-visible',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Keyboard focus is clearly visible and not hidden behind other content',
      info: `
        <p>
          Make sure your focus indicators are visible and haven't been turned off, whether they are browser defaults or styled via CSS. WCAG 2.2 also requires that the focused element isn't completely hidden behind sticky headers, footers, cookie banners, or chat widgets.
        </p>
        <ul>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html">WCAG 2.2: Focus Visible</a></li>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html">WCAG 2.2: Focus Not Obscured</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-target-size',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Interactive targets are large enough (WCAG 2.2 target size)',
      info: `
        <p>Buttons, links, and other controls should be at least 24 by 24 CSS pixels, or have enough spacing around them, so they're easy to hit. Watch out for small icon buttons and tightly packed inline links in navigation.</p>
        <ul>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html">WCAG 2.2: Target Size (Minimum)</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-color-contrast',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Text and UI elements meet color contrast requirements',
      info: `
        <p>Normal text needs a contrast ratio of at least 4.5:1, large text 3:1, and UI components and meaningful graphics 3:1. Check text over images and gradients, placeholder text, and hover and focus states too.</p>
        <ul>
          <li><a href="https://webaim.org/resources/contrastchecker/">WebAIM Contrast Checker</a></li>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html">WCAG 2.2: Contrast (Minimum)</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-zoom-reflow',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'The page works when zoomed to 200% and reflows at 400% (320px wide)',
      info: `
        <p>Zoom the browser to 200% and make sure no content or functionality is lost. At 400% (equivalent to a 320px wide viewport), content should reflow into a single column without horizontal scrolling.</p>
        <ul>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html">WCAG 2.2: Resize Text</a></li>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/reflow.html">WCAG 2.2: Reflow</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-screen-reader',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Key pages have had a quick pass with a screen reader',
      info: `
        <p>Spend a few minutes on the main templates with VoiceOver (macOS and iOS) or NVDA (Windows). Navigate by headings, landmarks, and links, and complete the main tasks, like submitting a form or using the menu.</p>
        <ul>
          <li><a href="https://webaim.org/articles/voiceover/">WebAIM: Using VoiceOver</a></li>
          <li><a href="https://webaim.org/articles/nvda/">WebAIM: Using NVDA</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-link-text',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Link text is descriptive',
      info: `
        <p>Avoid vague link text like "click here" or "read more" when it's repeated or out of context. If the design needs short visible text, add context for screen readers.</p>
        <ul>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html">WCAG 2.2: Link Purpose (In Context)</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-captions',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Videos have captions (and transcripts for audio-only content)',
      info: `
        <p>Prerecorded video with audio needs accurate captions (auto-generated captions usually need editing). Audio-only content like podcasts needs a transcript.</p>
        <ul>
          <li><a href="https://www.w3.org/WAI/WCAG22/Understanding/captions-prerecorded.html">WCAG 2.2: Captions (Prerecorded)</a></li>
        </ul>
      `,
    },
    {
      id: 'a11y-statement',
      section: 'accessibility',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'An accessibility statement is published (if appropriate)',
      info: `
        <p>An accessibility statement describes the site's conformance goal, known limitations, and how users can report problems. It's increasingly expected, especially for public sector sites and businesses serving EU customers under the European Accessibility Act.</p>
        <ul>
          <li><a href="https://www.w3.org/WAI/planning/statements/">W3C: Developing an Accessibility Statement</a></li>
        </ul>
      `,
    },

    // ------------------------------------------------- JavaScript / Code Quality
    {
      id: 'js-third-party-scripts',
      section: 'javascript',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Critical scripts are self-hosted, or third-party scripts use Subresource Integrity (SRI)',
      info: `
        <p>Bundling or self-hosting important libraries removes a dependency on someone else's CDN. When you do load a script from a third-party CDN, add an <code>integrity</code> hash and <code>crossorigin</code> attribute so the browser refuses a file that has been tampered with.</p>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity">MDN: Subresource Integrity</a></li>
        </ul>
      `,
    },
    {
      id: 'js-console-logs',
      section: 'javascript',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Console.logs have been removed',
      info: `
        <p>Remove console.log and console.dir from your javascript. Otherwise you might reveal data you don't want to, and a clean console also helps when you need to ask a user what they see in their console (or for a screenshot). Leave your console.error statements though. Many build tools can strip these automatically in production builds (for example, the <code>drop</code> option in esbuild or <code>drop_console</code> in Terser).</p>
      `,
    },
    {
      id: 'js-console-errors',
      section: 'javascript',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'There are no errors in the console',
      info: `
        <p>Make sure you've eliminated any errors, and for that matter, warnings, from the console log as much as possible.</p>
      `,
    },
    {
      id: 'js-html-validated',
      section: 'javascript',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'HTML has been validated',
      info: `
        <p>Run your major template pages through the W3C's HTML Validator to catch markup errors that can cause rendering, parsing, or accessibility issues. A CLI or CI tool is also an option.</p>
        <ul>
          <li><a href="https://validator.w3.org/">W3C Validator</a></li>
          <li><a href="https://html-validate.org/">html-validate</a></li>
        </ul>
      `,
    },
    {
      id: 'js-licenses',
      section: 'javascript',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Required licenses have been acquired',
      info: `
        <p>If you've used a 3rd party plugin, library, font, or image that requires a commercial license, make sure you're paid up and have the documentation saved in an appropriate place.</p>
      `,
    },

    // ----------------------------------------------------------------- Forms
    {
      id: 'forms-emails',
      section: 'forms',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['forms'],
      title: 'Server generated emails are working and the recipients are correct',
      info: `
        <p>Verify server-generated emails, like form notifications and auto-replies, are working, are sent to the right people, and don't land in spam.</p>
      `,
    },
    {
      id: 'forms-analytics',
      section: 'forms',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['forms'],
      title: 'Form submissions can be tracked with analytics',
      info: `
        <p>Ideally, successful form submissions and errors can be tracked with analytics, alerting the analytics team to possible problems.</p>
      `,
    },
    {
      id: 'forms-verify',
      section: 'forms',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['forms'],
      title: 'Verify forms are working and sending correct notifications to the correct people',
      info: `
        <p>Submit every form on the live site. Confirm the notification arrives at the right inbox, any CRM or HubSpot integration receives the entry, and spam protection isn't blocking real submissions.</p>
      `,
    },

    // ---------------------------------------------------------------- Errors
    {
      id: 'errors-custom-pages',
      section: 'errors',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'There is a custom 404 page (and 500 error page if possible)',
      info: `
        <p>A good 404 page matches the site's design and helps people find their way, with navigation, a search box, or links to popular pages. Make sure it returns an actual <code>404</code> status code. A "not found" page that returns <code>200</code> is treated as a soft 404 by search engines.</p>
      `,
    },
    {
      id: 'errors-monitoring',
      section: 'errors',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Error monitoring is set up',
      info: `
        <p>Front-end and server errors in production should be reported somewhere you'll see them, rather than relying on users to tell you. Configure alerts and filter out noise from browser extensions.</p>
        <ul>
          <li><a href="https://sentry.io/">Sentry</a></li>
        </ul>
      `,
    },

    // --------------------------------------------------------------- Content
    {
      id: 'content-favicons',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Favicons and other device icons are loading',
      info: `
        <p>A small set of files covers most needs: a <code>favicon.ico</code>, an SVG favicon, a 180px <code>apple-touch-icon</code>, and 192px and 512px icons referenced in a web app manifest.</p>
        <ul>
          <li><a href="https://evilmartians.com/chronicles/how-to-favicon-in-2021-six-files-that-fit-most-needs">How to Favicon (Evil Martians)</a></li>
          <li><a href="https://realfavicongenerator.net/">RealFaviconGenerator</a></li>
        </ul>
      `,
    },
    {
      id: 'content-social-meta',
      section: 'content',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Social meta tags (Open Graph, etc.) are included and tested',
      info: `
        <p>
          If you think it will, or you want to encourage, social media sharing, make sure to include tags according to the <a href="https://ogp.me/">Open Graph Protocol</a>, including an <code>og:image</code> with an absolute production URL. Test the preview with the platforms' own tools, which also clear their cached previews.
        </p>
        <ul>
          <li><a href="https://developers.facebook.com/tools/debug/">Facebook Sharing Debugger</a></li>
          <li><a href="https://www.linkedin.com/post-inspector/">LinkedIn Post Inspector</a></li>
        </ul>
      `,
    },
    {
      id: 'content-spelling',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Check spelling',
      info: `
        <p>Check the spelling, either in your <a href="https://marketplace.visualstudio.com/items?itemName=streetsidesoftware.code-spell-checker">code editor</a> or in the browser. Running <code>document.designMode = 'on'</code> in the console makes the page editable, which turns on the browser's spell checker (<a href="https://developer.mozilla.org/en-US/docs/Web/API/Document/designMode">MDN: designMode</a>).</p>
      `,
    },
    {
      id: 'content-no-placeholders',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'There is no placeholder content',
      info: `
        <p>Check the site and make sure there is no placeholder text, like lorem ipsum, or placeholder images.</p>
      `,
    },
    {
      id: 'content-broken-links',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'There are no broken links',
      info: `
        <p>Use some kind of scanner to make sure you don't have any 404 errors on pages or assets. Also check for links that still point to the staging domain.</p>
        <ul>
          <li><a href="https://apps.apple.com/us/app/integrity/id513610341?mt=12">Integrity App</a></li>
          <li><a href="https://www.screamingfrog.co.uk/seo-spider/">Screaming Frog SEO Spider</a></li>
          <li><a href="https://app.dynomapper.com/">DynoMapper</a></li>
        </ul>
      `,
    },
    {
      id: 'content-links-tel-mailto',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Phone and email links work (tel: and mailto:)',
      info: `
        <p>Phone numbers should use <code>tel:</code> links in international format (for example, <code>tel:+14175550100</code>) so they work on mobile. Check that every <code>mailto:</code> address is correct.</p>
      `,
    },
    {
      id: 'content-contact-info',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Contact and business info is correct everywhere it appears',
      info: `
        <p>Check the business name, address, phone, email, hours, and social links in the header, footer, contact page, structured data, and any maps. They should match each other and the client's Google Business Profile.</p>
      `,
    },
    {
      id: 'content-legal-pages',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'There are links to a Privacy Policy and/or Terms of Service',
      info: `
        <p>Most sites that collect any data (forms, analytics, cookies) need a privacy policy, and it should be linked from every page, usually in the footer. The content should come from the client or their legal counsel and accurately describe the tools the new site uses.</p>
      `,
    },
    {
      id: 'content-privacy-consent',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Privacy and cookie consent requirements are met for the site\'s audience',
      info: `
        <p>Depending on where visitors are, privacy laws (such as GDPR in the EU and UK, and a growing number of US state laws) may require a consent banner, a cookie declaration, or an opt-out link. Confirm the requirements with the client.</p>
        <p>If a consent banner is used, make sure it actually blocks non-essential tags until the visitor consents, not just displays a notice. Check this in the browser's network tab with a fresh session. See also Google Consent Mode in the Analytics section.</p>
      `,
    },
    {
      id: 'content-copyright',
      section: 'content',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Footer copyright year is generated dynamically',
      info: `
        <p>Generate the year in code (or with a CMS shortcode) instead of hard-coding it, so it doesn't go out of date every January.</p>
      `,
    },
    {
      id: 'content-print-styles',
      section: 'content',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Print Stylesheets (if necessary)',
      info: `
        <p>If certain pages of your site are likely to be printed, or you encourage printing, make sure they print well by including a print stylesheet.</p>
        <ul>
          <li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Printing">MDN: Printing</a></li>
        </ul>
      `,
    },
    {
      id: 'content-client-signoff',
      section: 'content',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'The client has signed off on the final content',
      info: `
        <p>Get written approval of the final content and the staging site before launch, so there's a clear record of what was approved.</p>
      `,
    },

    // ---------------------------------------------- Content Management System
    {
      id: 'cms-login-hidden',
      section: 'cms',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['cms'],
      title: 'The CMS login is hidden or protected in production',
      info: `
        <p>Ideally, you either can't get to the production admin, or it's at least not called "admin" or "wp-admin". Other options include limiting login attempts, or putting the admin behind an access layer like Cloudflare Access or an IP allow list.</p>
      `,
    },
    {
      id: 'cms-default-content',
      section: 'cms',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['cms'],
      title: 'Default and sample content is removed',
      info: `
        <p>Remove default content like the "Hello world!" post, "Sample Page", sample comments, and demo content from themes or page builders. Turn off comments if the site doesn't use them.</p>
      `,
    },
    {
      id: 'cms-user-roles',
      section: 'cms',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['cms'],
      title: 'User roles and permissions are set correctly',
      info: `
        <p>Give each client user the lowest role that lets them do their job. Not everyone who edits content needs to be an administrator.</p>
      `,
    },
    {
      id: 'cms-training',
      section: 'cms',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['cms'],
      title: 'The client has been trained and has documentation',
      info: `
        <p>Walk the client's editors through common tasks (editing pages, adding posts, managing media, handling form entries) and leave written or recorded documentation they can refer back to.</p>
      `,
    },

    // ------------------------------------------------------------ Operations
    {
      id: 'ops-env-keys',
      section: 'operations',
      phase: 'launch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Environment variables and API keys are switched to production',
      info: `
        <p>Make sure production uses production credentials: payment providers in live mode, production API keys, and the correct database and mail settings. Remove any staging or test keys from the production environment.</p>
      `,
    },
    {
      id: 'ops-third-party-domains',
      section: 'operations',
      phase: 'launch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Third-party services are configured for the production domain',
      info: `
        <p>Many services restrict use to approved domains. Add the production domain to things like Google Maps API key referrer restrictions, reCAPTCHA or Turnstile site settings, OAuth redirect URIs, font services, and embedded HubSpot or other marketing forms.</p>
      `,
    },
    {
      id: 'ops-backups',
      section: 'operations',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Backups are configured, stored off-server, and a restore has been tested',
      info: `
        <p>Set up automatic backups of files and the database, stored somewhere other than the production server. A backup you've never restored is a guess, so test a restore before launch.</p>
      `,
    },
    {
      id: 'ops-uptime-monitoring',
      section: 'operations',
      phase: 'prelaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Uptime monitoring is set up',
      info: `
        <p>Use an uptime service to alert the right people when the site goes down or the SSL certificate is about to expire.</p>
        <ul>
          <li><a href="https://uptimerobot.com/">UptimeRobot</a></li>
        </ul>
      `,
    },
    {
      id: 'ops-rollback-plan',
      section: 'operations',
      phase: 'prelaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'There is a rollback plan, and launch is scheduled for a sensible time',
      info: `
        <p>Know exactly how you'd revert to the old site or previous deploy if something goes wrong. Schedule the launch when the team is available to respond for the next several hours, which usually means not late on a Friday or right before a holiday.</p>
      `,
    },
    {
      id: 'ops-cdn-purge',
      section: 'operations',
      phase: 'launch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'CDN and server caches are purged on launch',
      info: `
        <p>Purge any CDN (for example, Cloudflare) and server-side caches after the final deploy so visitors don't get stale or mixed versions of the site.</p>
      `,
    },
    {
      id: 'ops-first-backup-verified',
      section: 'operations',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'The first scheduled backup has run successfully',
      info: `
        <p>A day or so after launch, confirm the first automatic backup of the production site actually completed and is stored where you expect.</p>
      `,
    },
    {
      id: 'ops-cron-verified',
      section: 'operations',
      phase: 'postlaunch',
      priority: 'recommended',
      appliesTo: ['all'],
      title: 'Cron jobs and scheduled tasks are running',
      info: `
        <p>Check that scheduled tasks (scheduled posts, imports, cleanup jobs, email digests, WP-Cron or a real system cron) are running in production.</p>
      `,
    },
    {
      id: 'ops-old-site-archived',
      section: 'operations',
      phase: 'postlaunch',
      priority: 'recommended',
      appliesTo: ['redesign'],
      title: 'The old site is archived before it is decommissioned',
      info: `
        <p>Keep a full backup of the old site's files, database, and URL list before shutting down its hosting. It's often needed later for content, redirects, or reference.</p>
      `,
    },
    {
      id: 'ops-credentials-handoff',
      section: 'operations',
      phase: 'postlaunch',
      priority: 'required',
      appliesTo: ['all'],
      title: 'Credentials and access are handed off',
      info: `
        <p>Make sure the client has (or knows who holds) access to the hosting, domain registrar, DNS, CMS, analytics, Search Console, and any third-party services. Share credentials securely, such as through a password manager, not plain email.</p>
      `,
    },
  ]
})

export const mutations = {
  setChecked (state, { id, checked }) {
    const has = state.checked.includes(id)
    if (checked && !has) {
      state.checked.push(id)
    } else if (!checked && has) {
      state.checked = state.checked.filter(c => c !== id)
    }
  },
  changeSiteName (state, payload) {
    state.siteName = payload
  },
  setProjectTags (state, payload) {
    state.projectTags = payload
  },
  setPhaseFilter (state, payload) {
    state.phaseFilter = payload
  },
  resetData (state) {
    state.siteName = ''
    state.checked = []
    state.projectTags = defaultProjectTags()
    state.phaseFilter = 'all'
  }
}

export const actions = {
  check (context, payload) {
    context.commit('setChecked', payload)
  },
  siteName (context, payload) {
    context.commit('changeSiteName', payload)
  },
  projectTags (context, payload) {
    context.commit('setProjectTags', payload)
  },
  phaseFilter (context, payload) {
    context.commit('setPhaseFilter', payload)
  },
  reset (context) {
    context.commit('resetData')
  },
}

export const getters = {
  // Items that apply to this project, based on the selected project tags.
  applicableItems: (state) => {
    return state.lists.filter(item => item.appliesTo.some(tag => tag === 'all' || state.projectTags.includes(tag)))
  },
  // Applicable items, further narrowed by the phase filter.
  visibleItems: (state, getters) => {
    return getters.applicableItems.filter(item => state.phaseFilter === 'all' || item.phase === state.phaseFilter)
  },
  itemsBySection: (state, getters) => (section) => {
    return getters.visibleItems.filter(item => item.section === section)
  },
  isChecked: state => (id) => {
    return state.checked.includes(id)
  },
  // Progress across every item that applies to this project (all phases).
  percentage: (state, getters) => {
    const items = getters.applicableItems
    if (!items.length) { return 0 }
    return (items.filter(item => state.checked.includes(item.id)).length / items.length) * 100
  },
}
