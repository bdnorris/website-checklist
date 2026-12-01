// Shared configuration for the checklist UI and store.

export const sections = [
  { key: 'seo', label: 'SEO Basics' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'domains', label: 'Domains, DNS, and SSL' },
  { key: 'security', label: 'Security' },
  { key: 'ux', label: 'User Experience' },
  { key: 'performance', label: 'Performance' },
  { key: 'browsers', label: 'Browsers and Devices' },
  { key: 'accessibility', label: 'Accessibility' },
  { key: 'javascript', label: 'JavaScript and Code Quality' },
  { key: 'forms', label: 'Forms' },
  { key: 'errors', label: 'Error Handling and Monitoring' },
  { key: 'content', label: 'Content' },
  { key: 'cms', label: 'Content Management System' },
  { key: 'operations', label: 'Hosting and Operations' },
]

export const phases = [
  { value: 'prelaunch', label: 'Pre-launch' },
  { value: 'launch', label: 'Launch day' },
  { value: 'postlaunch', label: 'Post-launch' },
]

export const projectTags = [
  { value: 'cms', label: 'Uses a CMS' },
  { value: 'forms', label: 'Has forms' },
  { value: 'redesign', label: 'Replaces an existing site' },
  { value: 'google-tags', label: 'Uses Google Tag Manager / GA4' },
  { value: 'multilingual', label: 'Multilingual' },
  { value: 'multidomain', label: 'Spans multiple domains' },
]
