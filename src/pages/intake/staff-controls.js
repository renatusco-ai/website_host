// The wizard renders these controls and keeps their option keys in the existing tab draft.
export const supplementalStages = {
  'personal-data-kickoff': 'kickoff',
  'data-purposes': 'kickoff',
  'data-verification': 'build',
  'build-tests': 'build',
  'listing-assets': 'listing',
  'release-blockers': 'review',
};

export function getStructuredControls({ selectedKeys, selected, detailValue, dateOrder, paidAppsRequired }) {
  return {
    'personal-data-kickoff': { mirror: 'user-data-nutrition-labels' },
    'data-purposes': {
      label: 'Personal information, purpose and recipients',
      previous: 'usage',
      options: {
        signin: 'Sign-in', bookings: 'Bookings', support: 'Support',
        analytics: 'Analytics', personalisation: 'Personalisation', payments: 'Payments',
      },
      other: 'Other purpose',
      dataDetails: true,
      validate: () => {
        const types = selectedKeys('user-data-nutrition-labels');
        const usesData = types.some(key => key !== 'none');
        const purposes = selectedKeys('data-purposes');
        if (usesData && !purposes.length) return 'Select the purposes for collecting personal information.';
        if (purposes.length && !usesData) return 'Select the types of personal information used for these purposes.';
        return '';
      },
    },
    'target-devices': {
      label: 'Targets', options: { iphone: 'iPhone', ipad: 'iPad' },
      hint: 'Selected devices determine which screenshot references are needed.',
    },
    platforms: { mirror: 'target-devices' },
    'content-rights': {
      label: 'Content ownership and licences',
      options: {
        client: 'Client-owned content', renatus: 'Renatus-created content',
        licensed: 'Licensed assets', openSource: 'Open-source assets',
        user: 'User-generated content', pending: 'Permission pending',
      },
      other: 'Other content source',
      details: [{
        key: 'reference', label: 'Licence or permission reference',
        when: () => ['licensed', 'openSource', 'user', 'other'].some(key => selected('content-rights', key)),
        required: true,
      }],
      validate: () => selected('content-rights', 'pending') ? 'Confirm the outstanding content permission.' : '',
    },
    'distribution-method': {
      label: 'Distribution goal and method',
      options: { pilot: 'TestFlight pilot' },
      details: [
        {
          key: 'channel', label: 'Release channel', required: true,
          choices: { public: 'Public App Store', unlisted: 'Unlisted App Store', private: 'Private or custom distribution' },
        },
        {
          key: 'instructions', label: 'Distribution details',
          when: () => detailValue('distribution-method', 'channel') === 'private', required: true,
        },
      ],
    },
    'monetization-price-schedule': {
      label: 'Monetisation and store price', none: 'none',
      options: {
        digital: 'One-time digital purchases', subscription: 'Subscriptions', physical: 'Physical goods',
        services: 'In-person services', membership: 'External digital memberships', ads: 'Advertising',
        none: 'No additional monetisation',
      },
      other: 'Other monetisation model',
      details: [
        { key: 'price', label: 'Store price', type: 'number', min: '0', step: 'any', required: true },
        { key: 'currency', label: 'Currency', type: 'text', maxLength: 3, pattern: '[A-Za-z]{3}', required: true },
        { key: 'effective', label: 'Price effective date', type: 'date', required: true },
        { key: 'end', label: 'Price end date', type: 'date' },
      ],
      validate: () => dateOrder('monetization-price-schedule', 'effective', 'end', 'The price end date must be on or after the effective date.'),
    },
    'paid-apps-tax-banking': {
      label: 'Paid Apps Agreement, tax, banking and finance contact',
      options: { agreement: 'Paid Apps Agreement active', tax: 'Tax setup complete', banking: 'Banking setup complete' },
      optionWhen: () => paidAppsRequired(),
      details: [
        {
          key: 'status', label: 'Setup status', when: () => paidAppsRequired(), required: true,
          choices: { active: 'Active', ready: 'Ready to complete with the client', advice: 'Needs advice' },
        },
        { key: 'evidence', label: 'Setup evidence', when: () => paidAppsRequired(), required: true },
        { key: 'name', label: 'Finance contact name', type: 'text', maxLength: 200 },
        { key: 'email', label: 'Finance contact email', type: 'email' },
      ],
      hint: 'Enter tax identifiers and bank details in App Store Connect.',
      validate: () => paidAppsRequired() && (
        detailValue('paid-apps-tax-banking', 'status') !== 'active' ||
        !['agreement', 'tax', 'banking'].every(key => selected('paid-apps-tax-banking', key))
      ) ? 'Confirm the active agreement and completed tax and banking setup.' : '',
    },
    'data-verification': {
      label: 'Verified data, sharing, retention and deletion',
      previous: 'verification',
      options: {
        inventory: 'Data inventory checked', sharing: 'Sharing recipients checked',
        retention: 'Retention checked', deletion: 'Deletion checked',
        backups: 'Backups checked', sdk: 'SDK collection checked',
      },
      details: [
        { key: 'findings', label: 'Verified findings', name: 'verification', id: 'verification',
          when: () => selectedKeys('data-verification').length > 0, required: true },
        { key: 'retention', label: 'Retention periods', when: () => selected('data-verification', 'retention'), required: true },
        { key: 'proof', label: 'Verification evidence', when: () => selectedKeys('data-verification').length > 0, required: true },
      ],
      validate: () => selectedKeys('data-verification').length ? '' : 'Select the data checks that apply to the release build.',
    },
    'build-tests': {
      label: 'SDKs, account flows, permissions, tracking and health evidence',
      previous: 'buildEvidence',
      options: {
        sdk: 'SDKs reviewed', signin: 'Sign-in tested', deletion: 'Deletion tested',
        permissions: 'Permissions tested', tracking: 'Tracking checked', health: 'Health flows tested',
      },
      evidencePerOption: 'Release build evidence',
      permissions: true,
      validate: () => {
        const checks = [
          ['signin', selectedKeys('social-login-siwa').some(key => key !== 'none'), 'sign-in'],
          ['deletion', selected('user-accounts-deletion', 'account'), 'account deletion'],
          ['permissions', selectedKeys('purpose-strings').length > 0, 'permissions'],
          ['tracking', selectedKeys('in-app-tracking-att').some(key => key !== 'none'), 'tracking'],
          ['health', selectedKeys('health-fitness-medical').some(key => key !== 'noHealthFeatures'), 'health flows'],
        ];
        const missing = checks.find(([key, applies]) => applies && !selected('build-tests', key));
        return missing ? `Verify ${missing[2]} on the release build.` : '';
      },
    },
    'user-accounts-deletion': {
      label: 'Account, guest browsing and deletion',
      options: {
        account: 'Account creation', signin: 'Sign-in for protected features', guest: 'Guest browsing',
        inApp: 'In-app deletion', web: 'Web deletion', support: 'Support-assisted deletion',
      },
      optionWhen: key => !['inApp', 'web', 'support'].includes(key) || selected('user-accounts-deletion', 'account'),
      other: 'Other account, browsing or deletion flow',
      details: [
        { key: 'steps', label: 'Tested deletion steps', when: () => selected('user-accounts-deletion', 'account'), required: true },
        {
          key: 'evidence', label: 'Account flow evidence',
          when: () => selectedKeys('user-accounts-deletion').length > 0, required: true,
        },
      ],
      validate: () => selected('user-accounts-deletion', 'account') &&
        !['inApp', 'web', 'support', 'other'].some(key => selected('user-accounts-deletion', key))
        ? 'Select the tested account deletion path.' : '',
    },
    'social-login-siwa': {
      label: 'Sign-in providers', none: 'none',
      options: {
        password: 'Email and password', passwordless: 'Passwordless email', apple: 'Apple',
        google: 'Google', facebook: 'Facebook', sso: 'Organisation SSO', none: 'No sign-in',
      },
      otherOption: 'Other provider', other: 'Other provider name',
    },
    'in-app-tracking-att': {
      label: 'Advertising and tracking', none: 'none',
      options: {
        analytics: 'Internal analytics', firstParty: 'First-party ads', thirdParty: 'Third-party ads',
        tracking: 'Cross-app tracking', att: 'ATT prompt', attribution: 'Attribution SDK', none: 'None',
      },
      other: 'Other advertising or tracking practice',
      details: [
        {
          key: 'sdks', label: 'SDK names',
          when: () => ['analytics', 'thirdParty', 'tracking', 'attribution'].some(key => selected('in-app-tracking-att', key)),
        },
        {
          key: 'behaviour', label: 'Observed build behaviour',
          when: () => selectedKeys('in-app-tracking-att').some(key => key !== 'none'), required: true,
        },
      ],
    },
    'privacy-manifest': {
      label: 'Privacy manifest checks',
      options: { app: 'App manifest', sdk: 'SDK manifests', reasons: 'Documented API reasons' },
      evidencePerOption: 'Manifest path or verification reference',
    },
    'listing-assets': {
      label: 'Listing copy and screenshot references',
      options: {
        copy: 'Listing copy', iphone: 'iPhone screenshots', ipad: 'iPad screenshots',
        icon: 'App icon', preview: 'App previews', localised: 'Localised assets',
      },
      optionWhen: key => !['iphone', 'ipad'].includes(key) || selected('target-devices', key),
      links: { description: 'Open listing copy', 'iphone-screenshots': 'Open iPhone screenshot reference',
        'ipad-screenshots': 'Open iPad screenshot reference', 'app-icon': 'Open app icon reference',
        'app-previews': 'Open App Preview reference' },
      details: [{
        key: 'package', label: 'Listing package reference', name: 'listingAssets',
        when: () => selectedKeys('listing-assets').length > 0 ||
          Boolean(detailValue('listing-assets', 'package')),
        required: () => selected('listing-assets', 'localised'),
      }],
    },
    'eu-dsa': {
      label: 'EU trader status and disclosure',
      options: {
        disclosure: 'Disclosure completed', contact: 'Contact verified', accessibility: 'Accessibility checked',
      },
      optionWhen: key => key === 'accessibility' || detailValue('eu-dsa', 'status') === 'trader',
      details: [
        { key: 'status', label: 'EU trader status', choices: { trader: 'Trader', nonTrader: 'Non-trader' }, required: true },
        {
          key: 'evidence', label: 'Disclosure or verification reference',
          when: () => selectedKeys('eu-dsa').length > 0, required: true,
        },
      ],
      validate: () => detailValue('eu-dsa', 'status') === 'trader' &&
        !['disclosure', 'contact'].every(key => selected('eu-dsa', key))
        ? 'Complete the trader disclosure and contact verification.' : '',
    },
    'china-compliance': {
      label: 'China Mainland filing and declarations',
      options: { filing: 'Filing completed', ai: 'AI declaration completed', security: 'Security declaration completed' },
      details: [
        { key: 'filing', label: 'Filing identifier', type: 'text', when: () => selected('china-compliance', 'filing'), required: true },
        {
          key: 'declarations', label: 'Declaration references',
          when: () => selected('china-compliance', 'ai') || selected('china-compliance', 'security'), required: true,
        },
      ],
    },
    'iap-subscriptions': {
      label: 'In-app purchases, subscriptions and multiseat settings',
      options: {
        consumable: 'Consumable purchase', durable: 'Non-consumable purchase',
        renewing: 'Auto-renewing subscription', nonRenewing: 'Non-renewing subscription',
      },
      details: [{
        key: 'multiseat', label: 'Multiseat access',
        choices: { enabled: 'Enabled', disabled: 'Disabled' }, required: true,
      }],
      records: {
        item: 'product',
        fields: [
          { key: 'reference', label: 'Reference name', type: 'text' },
          { key: 'id', label: 'Product ID', type: 'text' },
          { key: 'price', label: 'Price', type: 'number', min: '0', step: 'any' },
          { key: 'name', label: 'Display name', type: 'text' },
          { key: 'description', label: 'Description' },
          { key: 'screenshot', label: 'Review screenshot reference', type: 'text' },
        ],
      },
      validate: () => selectedKeys('iap-subscriptions').length ? '' : 'Select the applicable purchase or subscription types.',
    },
    'pre-order': {
      label: 'Pre-order window', options: { enabled: 'Enable pre-order' },
      details: [
        { key: 'start', label: 'Pre-order opening date', type: 'date', when: () => selected('pre-order', 'enabled'), required: true },
        { key: 'end', label: 'Pre-order closing date', type: 'date', when: () => selected('pre-order', 'enabled'), required: true },
      ],
      validate: () => selected('pre-order', 'enabled')
        ? dateOrder('pre-order', 'start', 'end', 'The closing date must be on or after the opening date.') : '',
    },
    'review-notes': {
      label: 'Review notes and access prerequisites',
      options: {
        login: 'Demo login', seeded: 'Seeded data', transaction: 'Sample transaction',
        flags: 'Feature flags', location: 'Location requirements', attachment: 'Reviewer attachment',
      },
      other: 'Other review prerequisite',
      hint: 'Enter demo credentials in App Store Connect. Record walkthrough instructions here.',
      details: [{ key: 'notes', label: 'Review walkthrough and access instructions', name: 'notes', id: 'notes', required: true }],
      links: { 'review-attachment': 'Open App Review attachment reference' },
    },
    'release-blockers': {
      label: 'Release blockers and owners',
      previous: 'blockers',
      options: {
        account: 'Account access', build: 'Build', legal: 'Legal', privacy: 'Privacy',
        listing: 'Listing', review: 'Reviewer access',
      },
      other: 'Other blocker category',
      records: { item: 'blocker', fields: [{ key: 'blocker', label: 'Blocker' }, { key: 'owner', label: 'Owner', type: 'text' }] },
    },
  };
}
