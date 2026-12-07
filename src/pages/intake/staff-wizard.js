import { APP_STORE_CONNECT_SECTIONS } from './app-store-connect-fields.js';
import { getStructuredControls, supplementalStages } from './staff-controls.js';

const stages = [
  {
    id: 'kickoff', label: 'Kickoff and Apple account', navLabel: 'Kickoff',
    fields: ['publishing-account', 'org-enrollment-status', 'account-holder-team-duns', 'registration-country',
      'business-reg-number', 'regulated-industries', 'target-devices', 'content-rights', 'health-fitness-medical',
      'distribution-method', 'availability', 'monetization-price-schedule', 'paid-apps-tax-banking'],
  },
  {
    id: 'build', label: 'Build verification', navLabel: 'Build',
    fields: ['build', 'user-accounts-deletion', 'social-login-siwa', 'social-ugc-ai-features',
      'in-app-tracking-att', 'privacy-manifest', 'export-compliance', 'purpose-strings'],
  },
  {
    id: 'legal', label: 'Legal approval', navLabel: 'Legal',
    fields: ['privacy-policy-url', 'eula-terms', 'privacy-choices-url'],
  },
  {
    id: 'listing', label: 'App Store listing', navLabel: 'Listing',
    fields: ['platforms', 'store-app-name', 'primary-language', 'bundle-id', 'sku', 'user-access',
      'subtitle', 'primary-category', 'secondary-category', 'age-rating', 'kids-category', 'eu-dsa',
      'china-compliance', 'icon-background', 'brand-fonts', 'app-icon', 'iphone-screenshots',
      'ipad-screenshots', 'app-previews', 'promotional-text', 'description', 'keywords', 'support-url',
      'support-email', 'marketing-url', 'whats-new', 'version-number', 'copyright',
      'release-option-launch-window', 'routing-coverage', 'user-data-nutrition-labels',
      'iap-subscriptions', 'pre-order'],
  },
  {
    id: 'review', label: 'App Review and handoff', navLabel: 'App Review',
    fields: ['review-contact-name', 'review-contact-phone', 'review-contact-email',
      'demo-account', 'review-notes', 'review-attachment'],
  },
];

const verifyOnBuild = new Set([
  'age-rating', 'app-icon', 'iphone-screenshots', 'ipad-screenshots', 'app-previews', 'whats-new',
  'build', 'routing-coverage', 'user-accounts-deletion', 'demo-account', 'social-login-siwa',
  'review-notes', 'review-attachment', 'user-data-nutrition-labels', 'health-fitness-medical',
  'social-ugc-ai-features', 'in-app-tracking-att', 'privacy-manifest', 'iap-subscriptions',
  'export-compliance', 'purpose-strings',
]);
const fieldBindings = {
  'publishing-account': ['account'],
  'org-enrollment-status': ['enrolment'],
  'account-holder-team-duns': ['account-holder', 'team-id', 'duns-number'],
  build: ['build'],
  'support-url': ['support'],
  'demo-account': ['signin', 'review-tested'],
};
const choiceGroups = {
  'regulated-industries': {
    label: 'Regulated industries and features', other: 'Other regulated industry or feature', none: 'none',
    options: {
      healthcare: 'Healthcare', finance: 'Finance or crypto', gaming: 'Real-money gaming',
      cannabis: 'Cannabis', devices: 'VPN or device management', none: 'None',
    },
  },
  'health-fitness-medical': {
    label: 'Health and fitness features', other: 'Other health or fitness feature', none: 'noHealthFeatures',
    options: {
      generalFitness: 'General fitness or workouts', healthKit: 'Apple Health or Watch',
      wearableSync: 'Third-party wearable sync', healthData: 'Health or biometric data',
      clinical: 'Clinical or medical features', noHealthFeatures: 'None',
    },
  },
  availability: {
    label: 'Target storefronts', other: 'Other countries or regions',
    options: {
      au: 'Australia', nz: 'New Zealand', us: 'United States',
      uk: 'United Kingdom', eu: 'European Union', cn: 'China Mainland',
    },
  },
  'social-ugc-ai-features': {
    label: 'Social and interactive features', other: 'Other interactive feature', none: 'none',
    options: {
      social: 'Social or messaging', ugc: 'User-generated content', ai: 'AI features',
      location: 'Live location sharing', dating: 'Dating or relationships', none: 'None',
    },
  },
  'user-data-nutrition-labels': {
    label: 'Personal data collected', other: 'Other types of personal data collected', none: 'none',
    options: {
      contact: 'Contact information', health: 'Health and fitness data', purchases: 'Purchase history',
      ugc: 'User content', analytics: 'Analytics or crash reports', none: 'None',
    },
  },
  'purpose-strings': {
    label: 'App permissions', other: 'Other permission and its purpose',
    evidence: 'Purpose strings or build evidence for the selected permissions',
    options: {
      camera: 'Camera', microphone: 'Microphone', photos: 'Photo library',
      location: 'Location', motion: 'Motion and fitness', healthkit: 'Apple Health',
    },
  },
};
const fieldLabels = {
  'age-rating': 'Age rating result or questionnaire reference',
  'kids-category': 'Kids Category selection',
  'content-rights': 'Content ownership or licence reference',
  'eula-terms': 'EULA selection or terms URL',
  'eu-dsa': 'EU trader status or disclosure reference',
  'china-compliance': 'China Mainland filing or declaration reference',
  'app-icon': 'App icon file or asset reference',
  'iphone-screenshots': 'iPhone screenshot files or folder',
  'ipad-screenshots': 'iPad screenshot files or folder',
  'app-previews': 'App preview videos or file references',
  'review-attachment': 'App Review attachment or file reference',
  'privacy-manifest': 'Privacy manifest or verification evidence',
  'export-compliance': 'Encryption and export compliance evidence',
};
const shortFields = {
  'registration-country': 100, 'business-reg-number': 80, 'store-app-name': 30, sku: 100,
  subtitle: 30, 'promotional-text': 170, 'review-contact-name': 200,
};
const fieldHints = {
  'app-icon': 'Record where the approved asset is stored or how it was verified in the build.',
  'iphone-screenshots': 'Record the screenshot folder or App Store Connect upload.',
  'ipad-screenshots': 'Record the screenshot folder or App Store Connect upload for iPad.',
  'review-attachment': 'Record the attachment location or App Store Connect upload.',
  'paid-apps-tax-banking': 'Record the agreement status and finance contact. Enter tax and banking information in App Store Connect.',
  'privacy-policy-url': 'Record the published URL for the approved version.',
  'eula-terms': 'Record the standard or custom EULA choice and where it is configured.',
};
const requirements = { required: 'Required', conditional: 'Conditional', optional: 'Optional' };
const catalogue = APP_STORE_CONNECT_SECTIONS;
const fields = new Map(catalogue.flatMap(section => section.fields)
  .filter(field => field.source !== 'intake')
  .map(field => [field.id, field]));
const owners = new Map(stages.flatMap(stage => stage.fields.map(id => [id, stage])));
const catalogueReady = fields.size > 0 && owners.size === fields.size && [...fields.keys()].every(id => owners.has(id));

// React owns the page shell. The controller owns the generated fields and draft state.
export function mountStaffWizard(root) {
  const lifetime = new AbortController();
  const { signal } = lifetime;
  const listen = (target, event, handler) => target.addEventListener(event, handler, { signal });
  const $ = id => root.querySelector('#' + id);
  const form = $('step-2');
  const status = $('status');
  const catalogueControls = new Map();
  const checklistRows = new Map();
  const storageKey = 'renatus-step2-wizard';
  const legacyKey = 'renatus-step2-prototype';
  const controlsVersion = 1;
  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const localDrafts = new Map();
  let activeStage = 0;
  let checklistOpen = false;
  let activeReference = '';
  let previousBuild = '';
  let staffUser = null;
  let serverState = null;
  let pendingLocalRecovery = null;
  let pendingSaveOwner = null;
  let savingDraft = false;
  let openingIntake = false;
  let signingOut = false;

  const structuredControls = getStructuredControls({ selectedKeys, selected, detailValue, dateOrder, paidAppsRequired });

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function button(text, handler, className = 'metadata-jump') {
    const node = element('button', text, className);
    node.type = 'button';
    node.addEventListener('click', handler);
    return node;
  }

  function addQuestion(saved = {}, focus = false) {
    const question = element('div', '', 'question grid');
    const text = element('input');
    text.value = saved.text || '';
    const owner = element('input');
    owner.value = saved.owner || '';
    const due = element('select');
    due.add(new Option('Choose a stage', ''));
    for (const stage of stages) due.add(new Option(stage.label, stage.id));
    due.value = saved.due || '';
    for (const [label, control] of [['Question', text], ['Owner', owner], ['Due stage', due]]) {
      const field = element('label', label, label === 'Question' ? 'wide' : '');
      field.append(control);
      question.append(field);
    }
    const remove = button('Remove question', () => {
      question.remove();
      status.textContent = '';
      $('add-question').focus();
    });
    question.append(remove);
    $('questions').append(question);
    if (focus) text.focus();
  }

  function captureQuestions() {
    return [...$('questions').querySelectorAll('.question')].map(row => {
      const [text, owner, due] = [...row.querySelectorAll('input,select')].map(controlValue);
      return { text, owner, due };
    }).filter(row => row.text || row.owner || row.due);
  }

  function checkbox(name, text, className = '') {
    const input = element('input');
    input.name = name;
    input.id = name;
    input.type = 'checkbox';
    const label = element('label', '', className);
    label.append(input, element('span', text));
    return { input, label };
  }

  function textInput(name, maxLength) {
    const input = element(maxLength ? 'input' : 'textarea');
    if (maxLength) input.maxLength = maxLength;
    else input.rows = 2;
    input.name = name;
    input.id = name;
    return input;
  }

  function fieldInputLabel(field) {
    return choiceGroups[field.id]?.label || fieldLabels[field.id] || field.name;
  }

  function structuredInput(spec, name) {
    const input = spec.choices
      ? element('select')
      : spec.type ? element('input') : element('textarea');
    if (spec.choices) {
      input.add(new Option('Choose an option', ''));
      for (const [value, label] of Object.entries(spec.choices)) input.add(new Option(label, value));
    } else if (spec.type) {
      input.type = spec.type;
      for (const attribute of ['min', 'step', 'pattern', 'maxLength']) {
        if (spec[attribute] !== undefined) input[attribute] = spec[attribute];
      }
    } else {
      input.rows = 2;
    }
    if (name) input.name = name;
    if (spec.id) input.id = spec.id;
    const label = element('label', spec.label);
    label.append(input);
    return { label, input };
  }

  function addDetail(control, parent, spec) {
    const name = spec.name || `metadata-detail-${control.id}-${spec.key}`;
    const detail = { ...spec, ...structuredInput(spec, name) };
    control.details.set(spec.key, detail);
    control.inputs.push(detail.input);
    parent.append(detail.label);
    return detail;
  }

  function markRecordsChanged(control) {
    status.textContent = '';
    if (control.id === 'release-blockers') $('blockers-state').value = 'open';
    refreshHandoff();
  }

  function addRecord(control, section, saved = {}, focus = false) {
    const row = element('div', '', 'structured-record grid');
    const { item, fields } = control.group.records;
    for (const spec of fields) {
      const { label, input } = structuredInput(spec);
      input.dataset.recordKey = spec.key;
      input.value = saved[spec.key] ?? '';
      row.append(label);
    }
    row.append(button(`Remove ${item}`, () => {
      row.remove();
      section.add.focus();
      markRecordsChanged(control);
    }));
    section.rows.append(row);
    if (focus) {
      row.querySelector('input,textarea').focus();
      markRecordsChanged(control);
    }
  }

  function renderRecords(control) {
    for (const [key, option] of control.options) {
      const panel = element('fieldset', '', 'structured-fields');
      const label = option.label.textContent;
      const title = element('legend', label);
      const rows = element('div');
      const section = { panel, rows };
      section.add = button(`Add ${control.group.records.item}`, () => addRecord(control, section, {}, true), 'secondary');
      panel.append(title, rows, section.add);
      control.recordSections.set(key, section);
      control.content.append(panel);
    }
  }

  function renderChoices(id, group, control, mirror) {
    const choices = element('div', '', 'choice-grid');
    const inputs = [];
    let none;
    function option(key, text, name, className) {
      const entry = checkbox(name, text, className);
      if (mirror) {
        entry.input.id = `mirror-${id}-${key}`;
        entry.input.dataset.sharedName = name;
        entry.input.removeAttribute('name');
      }
      control.options.set(key, entry);
      return entry;
    }
    const source = mirror || id;
    for (const [key, text] of Object.entries(group.options)) {
      const name = source === 'health-fitness-medical' ? key : `metadata-choice-${source}-${key}`;
      const { input, label } = option(key, text, name, 'choice');
      if (id === 'review-notes' && key === 'login') input.removeAttribute('name');
      if (key === group.none) none = input;
      inputs.push(input);
      choices.append(label);
    }
    control.choice = { inputs, none };
    control.inputs = [...inputs];
    control.content.dataset.choiceGroup = id;
    if (inputs.length > 1) control.content.append(element('p', 'Select all that apply.', 'hint'));
    control.content.append(choices);

    if (group.other) {
      const other = option('other', group.otherOption || 'Other', `metadata-other-${source}`, 'choice choice-other');
      const otherText = textInput(`metadata-value-${source}`);
      if (mirror) {
        otherText.id = `mirror-${id}-other-text`;
        otherText.dataset.sharedName = otherText.name;
        otherText.removeAttribute('name');
      }
      const otherLabel = element('label', group.other, 'choice-detail');
      otherLabel.append(otherText);
      other.input.setAttribute('aria-controls', otherText.id);
      choices.append(other.label);
      control.content.append(otherLabel);
      control.inputs.push(other.input, otherText);
      Object.assign(control.choice, { other: other.input, otherText, otherLabel });
    }

    if (group.evidence) {
      const evidence = textInput(`metadata-evidence-${id}`);
      const evidenceLabel = element('label', group.evidence, 'choice-detail');
      evidenceLabel.append(evidence);
      control.content.append(evidenceLabel);
      control.inputs.push(evidence);
      Object.assign(control.choice, { evidence, evidenceLabel });
    }

    if (group.details) {
      const details = element('div', '', 'grid structured-fields');
      for (const spec of group.details) addDetail(control, details, spec);
      control.content.append(details);
    }
    if (group.dataDetails) {
      const types = { ...choiceGroups['user-data-nutrition-labels'].options, other: 'Other personal data' };
      delete types.none;
      for (const [key, label] of Object.entries(types)) {
        const details = element('fieldset', '', 'structured-fields');
        details.append(element('legend', label));
        const grid = element('div', '', 'grid');
        for (const [suffix, title] of [['purpose', 'Purpose details'], ['recipients', 'Recipients']]) {
          addDetail(control, grid, {
            key: `${key}-${suffix}`, label: title, when: () => selected('user-data-nutrition-labels', key), required: true,
          });
        }
        details.append(grid);
        control.content.append(details);
        control.sections.set(details, () => selected('user-data-nutrition-labels', key));
      }
    }
    if (group.evidencePerOption) {
      for (const [key, label] of Object.entries(group.options)) {
        const detail = addDetail(control, control.content, {
          key: `${key}-evidence`, label: `${group.evidencePerOption} for ${label.toLowerCase()}`,
          when: () => selected(id, key), required: true,
        });
        detail.label.classList.add('choice-detail');
      }
    }
    if (group.permissions) {
      const link = button('Open app permissions and evidence', () => jumpToField('purpose-strings'), 'metadata-jump structured-link');
      control.content.append(link);
    }
    for (const [target, label] of Object.entries(group.links || {})) {
      const link = button(label, () => jumpToField(target), 'metadata-jump structured-link');
      control.links.set(target, link);
      control.content.append(link);
    }
    if (group.records) renderRecords(control);
  }

  function renderField(field, supplemental = false) {
    const { id } = field;
    const spec = structuredControls[id];
    const mirror = spec?.mirror;
    const group = mirror ? (structuredControls[mirror] || choiceGroups[mirror]) : (spec || choiceGroups[id]);
    const slotType = supplemental ? 'data-intake-slot' : 'data-field-slot';
    const slot = form.querySelector(`[${slotType}="${id}"]`);
    const item = slot || element('section');
    item.classList.add('metadata-item');
    if (!supplemental) item.dataset.fieldId = id;
    item.dataset.intakeControl = id;
    if (slot && !group) {
      slot.hidden = true;
      catalogueControls.set(id, { id, inputs: fieldBindings[id].map($) });
      return item;
    }

    const label = group?.label || fieldInputLabel(field);
    const heading = element('h3');
    heading.id = 'metadata-heading-' + id;
    item.setAttribute('aria-labelledby', heading.id);
    const content = element('fieldset', '', group ? 'choice-field' : 'metadata-entry');
    content.setAttribute('aria-labelledby', heading.id);
    const control = { id, item, content, group, mirror, options: new Map(), details: new Map(),
      sections: new Map(), recordSections: new Map(), links: new Map() };
    item.append(heading);
    if (!supplemental) {
      item.append(element('p', requirements[field.req] +
        (verifyOnBuild.has(id) ? ' · Verify on the release build' : ''), 'metadata-tags'));
    }
    if (field.req === 'conditional' && !automaticApplicability.has(id) && id !== 'social-login-siwa') {
      const option = checkbox(`metadata-na-${id}`, 'Does not apply', 'applicability');
      option.input.setAttribute('aria-label', `${label} does not apply`);
      control.notApplicable = option.input;
      item.append(option.label);
    }
    item.append(content);
    if (group) {
      heading.textContent = label;
      if (group.hint) content.append(element('p', group.hint, 'hint'));
      renderChoices(id, group, control, mirror);
      if (spec && (!mirror || id === 'platforms') && id !== 'listing-assets') {
        const previous = element('details', '', 'prior-answer');
        const answer = element('pre');
        previous.append(element('summary', 'Previous answer'), answer);
        item.append(previous);
        control.previous = { panel: previous, answer, name: `metadata-previous-${id}` };
      }
    } else {
      const input = textInput(`metadata-value-${id}`, shortFields[id]);
      const title = element('label', label);
      title.htmlFor = input.id;
      heading.append(title);
      const limit = element('p', '', 'hint');
      limit.id = 'metadata-limit-' + id;
      // Reference formatting is bundled with the prototype. Draft values use DOM properties.
      limit.innerHTML = field.limit;
      const guidance = element('p', '', 'hint');
      guidance.innerHTML = fieldHints[id] || field.notes;
      input.setAttribute('aria-describedby', limit.id);
      content.append(limit, guidance, input);
      control.inputs = [input];
    }
    catalogueControls.set(id, control);
    return item;
  }

  function renderForms() {
    for (const id of Object.keys(supplementalStages)) renderField({ id }, true);
    for (const [index, stage] of stages.entries()) {
      const stepButton = button(`${index + 1}. ${stage.navLabel}`, () => navigate(index), '');
      stepButton.id = 'step-button-' + stage.id;
      stepButton.setAttribute('aria-controls', stage.id + '-panel');
      const li = element('li');
      li.append(stepButton);
      $('wizard-progress').append(li);

      const section = form.querySelector(`[data-fields="${stage.id}"]`);
      for (const category of catalogue) {
        const fieldsGroup = element('details', '', 'metadata-group');
        fieldsGroup.append(element('summary', category.title));
        for (const field of category.fields) {
          if (owners.get(field.id) !== stage) continue;
          const view = renderField(field);
          if (!view.parentElement) fieldsGroup.append(view);
        }
        if (fieldsGroup.childElementCount > 1) section.append(fieldsGroup);
      }
    }
  }

  function renderChecklist() {
    $('catalog-coverage').textContent = catalogueReady
      ? `${catalogue.flatMap(section => section.fields).length - fields.size} client fields in Step 1 and ${fields.size} staff fields in Step 2.`
      : 'The field inventory is incomplete. Keep the shared metadata catalogue with the wizard.';
    for (const section of catalogue) {
      const group = element('details', '', 'metadata-group');
      group.append(element('summary', section.title));
      for (const field of section.fields) {
        const owner = owners.get(field.id);
        if (!owner) continue;
        const item = element('section', '', 'metadata-item');
        const timing = verifyOnBuild.has(field.id) ? 'Verify on the release build' : 'Plan before the build';
        const info = `${owner.label} · ${requirements[field.req]} · ${timing}`;
        const label = fieldInputLabel(field);
        const action = button('Open field', () => jumpToField(field.id));
        action.setAttribute('aria-label', 'Open ' + label);
        item.append(element('h3', label), element('p', info, 'metadata-tags'), action);
        group.append(item);
        checklistRows.set(field.id, { item, group, info });
      }
      if (group.childElementCount > 1) $('metadata-fields').append(group);
    }
    const firstGroup = $('metadata-fields').querySelector('details');
    if (firstGroup) firstGroup.open = true;
  }

  function isCheckedValue(val) {
    return val === true || val === 'on';
  }

  function controlValue(input) {
    return input.type === 'checkbox' ? Boolean(input.checked) : input.value.trim();
  }

  function editableControls() {
    return [...form.elements].filter(input => input.name && input.matches('input,select,textarea'));
  }

  function staffValueControls() {
    return editableControls().filter(input => input.name !== 'reference');
  }

  function captureValues() {
    // Include organisation and other hidden fields so switching paths preserves prior work.
    return Object.fromEntries(staffValueControls().map(input => [input.name, controlValue(input)]));
  }

  const value = id => controlValue($(id));
  const verifiedFindings = 'Verified against release build';
  const openAccess = 'No, open access';
  const demoAccess = 'Yes, demo login required';
  const organisationFields = new Set(['org-enrollment-status', 'account-holder-team-duns']);
  const automaticApplicability = new Map([
    ['iphone-screenshots', { when: () => selected('target-devices', 'iphone'), source: 'platforms' }],
    ['ipad-screenshots', { when: () => selected('target-devices', 'ipad'), source: 'platforms' }],
    ['eu-dsa', { when: () => storefrontApplies('eu'), source: 'availability' }],
    ['china-compliance', { when: () => storefrontApplies('cn'), source: 'availability' }],
    ['paid-apps-tax-banking', {
      when: () => paidAppsRequired() || selected('monetization-price-schedule', 'membership'),
      source: 'monetization-price-schedule',
    }],
    ['review-attachment', { when: () => selected('review-notes', 'attachment'), source: 'review-notes' }],
  ]);
  const assetOptions = {
    description: 'copy', 'iphone-screenshots': 'iphone', 'ipad-screenshots': 'ipad',
    'app-icon': 'icon', 'app-previews': 'preview',
  };

  function selected(id, key) {
    const control = catalogueControls.get(id);
    return Boolean(control?.options?.get(key)?.input.checked && !control.notApplicable?.checked &&
      (key === 'other' || !control.group.optionWhen || control.group.optionWhen(key)));
  }

  function selectedKeys(id) {
    return [...(catalogueControls.get(id)?.options?.keys() || [])].filter(key => selected(id, key));
  }

  function detailValue(id, key) {
    const input = catalogueControls.get(id)?.details?.get(key)?.input;
    return input ? controlValue(input) : '';
  }

  function dateOrder(id, start, end, message) {
    const first = detailValue(id, start);
    const last = detailValue(id, end);
    return first && last && last < first ? message : '';
  }

  function paidAppsRequired() {
    const id = 'monetization-price-schedule';
    return ['digital', 'subscription'].some(key => selected(id, key)) || Number(detailValue(id, 'price')) > 0;
  }

  function storefrontApplies(key) {
    if (selected('availability', key)) return true;
    if (!selected('availability', 'other')) return false;
    const note = catalogueControls.get('availability').choice.otherText.value.trim().toLowerCase();
    const recognised = key === 'eu' ? ['eu', 'european union'] : ['china', 'china mainland', 'mainland china'];
    return [...recognised, 'worldwide', 'all storefronts'].includes(note);
  }

  function applicable(id) {
    const organisationApplies = !organisationFields.has(id) || value('account') === 'client_org';
    const demoApplies = id !== 'demo-account' || value('signin') !== openAccess;
    return organisationApplies && demoApplies && (automaticApplicability.get(id)?.when() ?? true);
  }

  function showInput(label, input, show) {
    label.hidden = !show;
    input.disabled = !show;
  }

  function showSection(section, show) {
    section.hidden = !show;
    section.disabled = !show;
  }

  function updateFieldVisibility(control) {
    if (!control.content) return;
    const skipped = Boolean(control.notApplicable?.checked);
    const applies = applicable(control.id);
    showSection(control.content, !skipped && applies);
    if (automaticApplicability.has(control.id)) {
      const hasPrior = Boolean(control.previous?.answer.textContent);
      control.item.hidden = !applies && !hasPrior;
    }
    const choice = control.choice;
    if (choice) {
      if (choice.other) showInput(choice.otherLabel, choice.otherText, choice.other.checked);
      if (choice.evidence) {
        const hasPreset = choice.inputs.some(input => input.checked);
        showInput(choice.evidenceLabel, choice.evidence, hasPreset);
      }
    }
    for (const [key, { label, input }] of control.options) {
      showInput(label, input, key === 'other' || !control.group.optionWhen || control.group.optionWhen(key));
    }
    for (const detail of control.details.values()) {
      showInput(detail.label, detail.input, !detail.when || Boolean(detail.when()));
    }
    for (const [section, when] of control.sections) showSection(section, when());
    for (const [key, section] of control.recordSections) showSection(section.panel, selected(control.id, key));
    for (const [target, link] of control.links) {
      const key = control.id === 'listing-assets' ? assetOptions[target] : 'attachment';
      link.hidden = !selected(control.id, key);
    }
    if (control.previous) control.previous.panel.hidden = !control.previous.answer.textContent;
  }

  function updateLaunchScope() {
    for (const entry of form.querySelectorAll('[data-scope-summary]')) {
      const id = entry.dataset.scopeSummary;
      const control = catalogueControls.get(id);
      if (!control) continue;
      const labels = selectedKeys(id).map(key => key === 'other'
        ? controlValue(control.choice.otherText) || 'Other'
        : control.options.get(key).label.textContent);
      const channel = control.details.get('channel')?.input;
      if (channel?.value) labels.unshift(channel.selectedOptions[0].textContent);
      if (id === 'monetization-price-schedule') {
        const price = detailValue(id, 'price');
        if (price !== '') labels.unshift([detailValue(id, 'currency'), price].filter(Boolean).join(' '));
      }
      entry.textContent = labels.join(' · ') || 'To be confirmed';
    }
  }

  function updateConditions() {
    const organisation = $('organisation');
    showSection(organisation, value('account') === 'client_org');
    const reviewLogin = catalogueControls.get('review-notes')?.options.get('login').input;
    if (reviewLogin) reviewLogin.checked = value('signin') === demoAccess;
    for (const control of catalogueControls.values()) {
      if (!control.mirror) continue;
      for (const input of control.inputs) {
        const source = form.elements.namedItem(input.dataset.sharedName);
        if (input.type === 'checkbox') input.checked = source.checked;
        else input.value = source.value;
      }
    }
    for (const control of catalogueControls.values()) updateFieldVisibility(control);
    updateLaunchScope();
  }

  function fieldValues(control) {
    return control.inputs.map(input => input.matches(':disabled') ? '' : controlValue(input));
  }

  function captureRecords(control) {
    return Object.fromEntries([...control.recordSections].map(([key, { rows }]) => [
      key, [...rows.children].map(row => Object.fromEntries(
        [...row.querySelectorAll('[data-record-key]')].map(input => [input.dataset.recordKey, controlValue(input)])
      )),
    ]));
  }

  function structuredIssue(control) {
    if (control.notApplicable?.checked || !applicable(control.id)) return '';
    const { choice, group } = control;
    if (choice?.other?.checked && !controlValue(choice.otherText)) return `Enter ${choice.otherLabel.textContent.toLowerCase()}.`;
    if (choice?.evidence && !choice.evidence.matches(':disabled') && !controlValue(choice.evidence)) {
      return 'Record the purpose strings or build evidence for the selected permissions.';
    }
    const defect = group.validate?.();
    if (defect) return defect;
    for (const detail of control.details.values()) {
      if (detail.input.matches(':disabled')) continue;
      const required = typeof detail.required === 'function' ? detail.required() : detail.required;
      if (required && !controlValue(detail.input)) return `Enter ${detail.label.firstChild.textContent.toLowerCase()}.`;
      if (!detail.input.validity.valid) return `Check ${detail.label.firstChild.textContent.toLowerCase()}.`;
    }
    if (group.records) {
      for (const [key, { rows }] of control.recordSections) {
        if (!selected(control.id, key)) continue;
        const label = control.options.get(key).label.textContent.toLowerCase();
        if (!rows.children.length) return `Add a ${group.records.item} for ${label}.`;
        if ([...rows.querySelectorAll('[data-record-key]')].some(input => !controlValue(input) || !input.validity.valid)) {
          return `Complete every ${group.records.item} field for ${label}.`;
        }
      }
    }
    return '';
  }

  function isHttpUrl(text) {
    try { return ['http:', 'https:'].includes(new URL(text).protocol); }
    catch { return false; }
  }

  function fieldIssue(field) {
    const { id, req } = field;
    if (id === 'platforms' || !applicable(id)) return '';
    const required = req !== 'optional' || id === 'review-attachment' ||
      (id === 'app-previews' && selected('listing-assets', 'preview'));
    if (!required && !structuredControls[id]) return '';
    const control = catalogueControls.get(id);
    if (!control) return 'Open the field inventory to assign this item a stage.';
    if (control.notApplicable?.checked) return '';
    if (required && verifyOnBuild.has(id) && !value('build')) return 'Awaiting build.';
    const defect = control.group && structuredIssue(control);
    if (defect) return defect;
    if (!required || (id === 'paid-apps-tax-banking' && !paidAppsRequired())) return '';
    const entry = fieldValues(control);
    if (id === 'demo-account' && !value('review-tested')) return 'Test the demo login on the release build.';
    const answered = control.choice && control.options.size > 1
      ? selectedKeys(id).length > 0 : entry.some(Boolean);
    if (!answered) return control.choice ? 'Select at least one option.' : 'Record the value or evidence.';
    if (id === 'org-enrollment-status' && entry[0] !== 'Active organisation') return 'Confirm active organisation enrolment.';
    if (['privacy-policy-url', 'support-url'].includes(id) && !isHttpUrl(entry[0])) return 'Enter a live HTTP or HTTPS URL.';
    return '';
  }

  function getIssues() {
    const issues = [];
    function require(check, stage, target, label, reason) {
      if (!check) issues.push({ stage, target, label, reason });
    }

    require(catalogueReady, 'review', 'open-checklist', 'Field inventory', 'Load the shared metadata catalogue.');
    require(value('project-ref'), 'kickoff', 'project-ref', 'Intake reference', 'Enter the client’s Step 1 reference.');
    require(value('owner'), 'kickoff', 'owner', 'Renatus owner', 'Assign someone to this intake.');
    require(value('findings') === verifiedFindings && value('verification'),
      'build', 'findings', 'Verified data use', 'Record what the release build does and verify the findings.');

    for (const [doc, label] of [['privacy', 'Privacy policy'], ['terms', 'Terms of service']]) {
      const version = value(doc + '-version');
      const evidence = value(doc + '-approval-evidence') || value('approval');
      require(version && version === value(doc + '-approved-version') && value(doc + '-approved-date') &&
        evidence && !value(doc + '-reapproval'),
        'legal', doc + '-version', label + ' approval', 'Record client approval and evidence for the current version.');
    }
    require(isHttpUrl(value('terms-url')), 'legal', 'terms-url', 'Published terms', 'Enter the live terms URL.');
    require(['Completed', 'Not applicable'].includes(value('health-declarations')),
      'listing', 'health-declarations', 'Health declarations', 'Complete the applicable declarations or confirm they do not apply.');
    require(value('signin'), 'review', 'signin', 'Reviewer access', 'Choose how reviewers can access the app.');
    require(value('signin') !== openAccess || value('review-tested'),
      'review', 'review-tested', 'Open-access walkthrough', 'Test the walkthrough on the release build.');
    require(value('blockers-state') === 'cleared', 'review', 'blockers-state', 'Release blockers', 'Confirm that all applicable blockers are cleared.');
    require(value('signoff-owner'), 'review', 'signoff-owner', 'Submission owner', 'Assign a submission owner.');

    for (const field of fields.values()) {
      const stage = owners.get(field.id);
      if (!stage) continue;
      const reason = fieldIssue(field);
      if (reason) issues.push({ stage: stage.id, field: field.id, label: fieldInputLabel(field), reason });
    }
    for (const [id, stage] of Object.entries(supplementalStages)) {
      if (structuredControls[id].mirror) continue;
      const control = catalogueControls.get(id);
      const reason = structuredIssue(control);
      if (reason) issues.push({ stage, field: id, label: control.group.label, reason });
    }
    return issues;
  }

  function refreshHandoff() {
    if (!checklistOpen && stages[activeStage].id === 'review') renderHandoff(getIssues());
  }

  function renderHandoff(issues) {
    $('handoff-state').textContent = issues.length
      ? 'Review the outstanding items before handoff.'
      : 'All handoff checks complete.';

    const target = $('handoff-issues');
    const previouslyOpen = new Set([...target.querySelectorAll('details[open]')].map(group => group.dataset.stage));
    target.replaceChildren();
    for (const stage of stages) {
      const pending = issues.filter(issue => issue.stage === stage.id);
      if (!pending.length) continue;
      const group = element('details');
      group.dataset.stage = stage.id;
      group.open = previouslyOpen.has(stage.id);
      group.append(element('summary', stage.label));
      const list = element('ul');
      for (const issue of pending) {
        const item = element('li');
        item.append(button(issue.label, () => {
          if (issue.field) jumpToField(issue.field);
          else jumpToControl(issue.stage, issue.target);
        }));
        item.append(document.createTextNode(' — ' + issue.reason));
        list.append(item);
      }
      group.append(list);
      target.append(group);
    }
  }

  function searchText(text) {
    return text.trim().toLowerCase().replace(/[\u2010-\u2015\u2212]/g, '-');
  }

  function filterChecklist() {
    const query = searchText(value('metadata-search'));
    const timing = value('metadata-timing');
    const totals = new Map();
    let visible = 0;
    for (const [id, row] of checklistRows) {
      const field = fields.get(id);
      const search = searchText([row.info, fieldInputLabel(field), field.name, field.limit, field.notes].join(' '));
      const matches = search.includes(query) &&
        (timing === 'all' || timing === (verifyOnBuild.has(id) ? 'build' : 'plan'));
      row.item.hidden = !matches;
      totals.set(row.group, (totals.get(row.group) || 0) + Number(matches));
      visible += Number(matches);
    }
    for (const [group, count] of totals) {
      group.hidden = count === 0;
      if (count && (query || timing !== 'all')) group.open = true;
    }
    $('metadata-results').textContent = visible
      ? `${visible} staff ${visible === 1 ? 'field' : 'fields'}`
      : 'No matching fields.';
  }

  function showStage(index, focus = true) {
    activeStage = index;
    checklistOpen = false;
    for (const [position, stage] of stages.entries()) {
      const selected = position === index;
      $(stage.id + '-panel').hidden = !selected;
      const stepButton = $('step-button-' + stage.id);
      if (selected) stepButton.setAttribute('aria-current', 'step');
      else stepButton.removeAttribute('aria-current');
    }
    $('metadata-panel').hidden = true;
    $('open-checklist').hidden = false;
    $('back').disabled = index === 0;
    $('continue').hidden = index === stages.length - 1;
    refreshHandoff();
    if (focus) $(stages[index].id + '-heading').focus();
  }

  function openChecklist(focus = true) {
    checklistOpen = true;
    for (const stage of stages) {
      $(stage.id + '-panel').hidden = true;
      $('step-button-' + stage.id).removeAttribute('aria-current');
    }
    $('metadata-panel').hidden = false;
    $('open-checklist').hidden = true;
    $('back').disabled = false;
    $('continue').hidden = true;
    filterChecklist();
    if (focus) $('metadata-heading').focus();
  }

  function focusControl(target) {
    let container = target.parentElement;
    while (container && container !== form) {
      if (container.tagName === 'DETAILS') container.open = true;
      container = container.parentElement;
    }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'center' });
  }

  function jumpToControl(stageId, id) {
    navigate(stages.findIndex(stage => stage.id === stageId), false);
    focusControl($(id));
  }

  function jumpToField(id) {
    const stageId = owners.get(id)?.id || supplementalStages[id];
    const control = catalogueControls.get(id);
    if (!control) return;
    const prerequisite = automaticApplicability.get(id)?.source;
    if (prerequisite && !applicable(id) && !control.previous?.answer.textContent) return jumpToField(prerequisite);
    navigate(stages.findIndex(stage => stage.id === stageId), false);
    const choice = control.choice;
    let target = control.inputs.find(input => !input.matches(':disabled'));
    if (control.notApplicable?.checked) target = control.notApplicable;
    else if (choice?.other?.checked && !controlValue(choice.otherText)) target = choice.otherText;
    if (!applicable(id)) {
      target = prerequisite ? control.previous.panel.querySelector('summary') : $(organisationFields.has(id) ? 'account' : 'signin');
    }
    if (target) focusControl(target);
  }

  function setReferenceError(message) {
    const error = $('reference-error');
    error.hidden = !message;
    error.textContent = message || '';
    if (message) {
      $('project-ref').setAttribute('aria-invalid', 'true');
      focusControl($('project-ref'));
    } else {
      $('project-ref').removeAttribute('aria-invalid');
    }
  }

  function validateReference() {
    const missing = !value('project-ref');
    setReferenceError(missing ? 'Enter the Step 1 intake reference.' : '');
    return !missing;
  }

  function captureAllRecords() {
    const records = {};
    for (const control of catalogueControls.values()) {
      if (control.recordSections?.size) records[control.id] = captureRecords(control);
    }
    return records;
  }

  function buildStaffDraftPayload() {
    const values = captureValues();
    for (const control of catalogueControls.values()) {
      if (control.previous?.answer.textContent) {
        values[control.previous.name] = control.previous.answer.textContent;
      }
    }
    return {
      controlsVersion,
      stage: stages[activeStage].id,
      values,
      records: captureAllRecords(),
      questions: captureQuestions(),
    };
  }

  function writeSessionStorage(lastRef = activeReference) {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({
        lastReference: lastRef || '',
        drafts: Object.fromEntries(localDrafts),
      }));
      return true;
    } catch {
      return false;
    }
  }

  function persistLocalDraft(announce = false) {
    if (!activeReference) return false;
    const payload = buildStaffDraftPayload();
    localDrafts.set(activeReference, {
      ...localDrafts.get(activeReference),
      ...payload,
    });
    const ok = writeSessionStorage(activeReference);
    if (ok) {
      if (location.hash === '#metadata-panel') openChecklist(announce);
      if (announce) status.textContent = 'Draft saved in this tab.';
      return true;
    }
    status.textContent = 'This browser could not save the draft for reload.';
    return false;
  }

  function exactChoices(answer, aliases) {
    const text = answer.trim().toLowerCase();
    const keys = text.split(/\s*(?:,|&|\/|\+|\band\b)\s*/).map(label => Object.hasOwn(aliases, label) ? aliases[label] : '');
    return keys.every(Boolean) ? [...new Set(keys)].sort() : [];
  }

  function upgradeStructuredAnswers(saved, values) {
    const devices = { iphone: 'iphone', ipad: 'ipad', ios: 'iphone', ipados: 'ipad' };
    const providers = {
      'email/password': 'password', 'email and password': 'password', 'passwordless email': 'passwordless',
      apple: 'apple', 'sign in with apple': 'apple', google: 'google', facebook: 'facebook',
      'organisation sso': 'sso', 'no sign-in': 'none', none: 'none',
    };
    const targetIds = ['target-devices', 'platforms'];
    const existingTargets = targetIds.map(id => saved[`metadata-value-${id}`]).filter(Boolean);
    const mappedTargets = existingTargets.map(answer => exactChoices(answer, devices).join(','));
    const sharedTargets = mappedTargets[0] && mappedTargets.every(keys => keys === mappedTargets[0])
      ? mappedTargets[0].split(',') : [];
    for (const key of sharedTargets) values[`metadata-choice-target-devices-${key}`] = true;

    const signIn = saved['metadata-value-social-login-siwa'] || '';
    const providerLabel = signIn.toLowerCase().trim();
    const wholeProvider = Object.hasOwn(providers, providerLabel) ? providers[providerLabel] : '';
    const mappedProviders = wholeProvider ? [wholeProvider] : exactChoices(signIn, providers);
    const safeProviders = mappedProviders.includes('none') && mappedProviders.length > 1 ? [] : mappedProviders;
    for (const key of safeProviders) values[`metadata-choice-social-login-siwa-${key}`] = true;

    for (const [id, spec] of Object.entries(structuredControls)) {
      const control = catalogueControls.get(id);
      if (!control?.previous) continue;
      if ((targetIds.includes(id) && sharedTargets.length) || (id === 'social-login-siwa' && safeProviders.length)) continue;
      const previous = saved[spec.previous || `metadata-value-${id}`];
      if (previous) values[control.previous.name] = previous;
    }
    if (saved['metadata-value-review-attachment'] &&
        !isCheckedValue(saved['metadata-na-review-attachment']) && saved['metadata-status-review-attachment'] !== 'not-applicable') {
      values['metadata-choice-review-notes-attachment'] = true;
    }
    if (saved.findings === verifiedFindings) values.findings = 'Pending verification';
    if (saved.blockers) values.blockersState = 'open';
  }

  function emptyRecords() {
    const records = {};
    for (const control of catalogueControls.values()) {
      if (!control.recordSections?.size) continue;
      records[control.id] = Object.fromEntries([...control.recordSections.keys()].map(key => [key, []]));
    }
    return records;
  }

  function normalizeDraft(rawDraft, handoff = null, { preserveHandoffWhenBlank = false } = {}) {
    const handoffValues = handoff ? {
      appName: handoff.appName || '',
      brandName: handoff.brandName || '',
      contactName: handoff.contactName || '',
    } : {};
    const saved = { ...rawDraft?.values };
    if (preserveHandoffWhenBlank && handoff) {
      for (const key of ['appName', 'brandName', 'contactName']) {
        if (!saved[key] && handoffValues[key]) saved[key] = handoffValues[key];
      }
    }
    const merged = { ...defaults, ...handoffValues, ...saved };
    if (rawDraft && rawDraft.controlsVersion !== controlsVersion) {
      upgradeStructuredAnswers(saved, merged);
    }
    for (const [id, control] of catalogueControls) {
      const skip = control.notApplicable;
      if (skip && !Object.hasOwn(saved, skip.name) && saved[`metadata-status-${id}`] === 'not-applicable') {
        merged[skip.name] = true;
      }
      const choice = control.choice;
      if (choice?.other?.name && choiceGroups[id] && !Object.hasOwn(saved, choice.other.name) && saved[choice.otherText.name]) {
        merged[choice.other.name] = true;
      }
    }

    const values = {};
    for (const field of staffValueControls()) {
      if (field.type === 'checkbox') values[field.name] = isCheckedValue(merged[field.name]);
      else values[field.name] = typeof merged[field.name] === 'string' ? merged[field.name].trim() : '';
    }
    for (const control of catalogueControls.values()) {
      if (!control.previous) continue;
      const prev = merged[control.previous.name];
      if (typeof prev === 'string' && prev.trim()) values[control.previous.name] = prev.trim();
    }

    const records = emptyRecords();
    for (const control of catalogueControls.values()) {
      if (!control.recordSections?.size) continue;
      for (const key of control.recordSections.keys()) {
        const list = rawDraft?.records?.[control.id]?.[key];
        if (!Array.isArray(list)) continue;
        records[control.id][key] = list.map(row => {
          const clean = {};
          for (const spec of control.group.records.fields) {
            clean[spec.key] = typeof row?.[spec.key] === 'string' ? row[spec.key].trim() : '';
          }
          return clean;
        });
      }
    }

    const stageIds = new Set(stages.map(stage => stage.id));
    const questions = Array.isArray(rawDraft?.questions)
      ? rawDraft.questions.map(q => ({
          text: typeof q?.text === 'string' ? q.text.trim() : '',
          owner: typeof q?.owner === 'string' ? q.owner.trim() : '',
          due: typeof q?.due === 'string' && stageIds.has(q.due.trim()) ? q.due.trim() : '',
        })).filter(q => q.text || q.owner || q.due)
      : [];

    const stage = stageIds.has(rawDraft?.stage) ? rawDraft.stage : 'kickoff';
    return { controlsVersion, stage, values, records, questions };
  }

  function applyNormalizedDraft(reference, normalized) {
    for (const [id, control] of catalogueControls) {
      if (control.previous) control.previous.answer.textContent = normalized.values[control.previous.name] || '';
      for (const [key, section] of control.recordSections || []) {
        section.rows.replaceChildren();
        for (const record of normalized.records?.[id]?.[key] || []) addRecord(control, section, record);
      }
    }
    $('project-ref').value = reference;
    for (const field of staffValueControls()) {
      if (field.type === 'checkbox') field.checked = Boolean(normalized.values[field.name]);
      else field.value = normalized.values[field.name] ?? '';
    }
    $('questions').replaceChildren();
    for (const question of normalized.questions || []) addQuestion(question);
    activeReference = reference;
    previousBuild = value('build');
    updateConditions();
    const savedStage = stages.findIndex(stage => stage.id === normalized.stage);
    showStage(Math.max(0, savedStage), false);
  }

  function restoreLocalDraft(reference) {
    const draft = localDrafts.get(reference);
    const normalized = normalizeDraft(draft);
    applyNormalizedDraft(reference, normalized);
  }

  function formatDiffValue(val) {
    if (typeof val === 'boolean') return val ? 'Yes' : 'No';
    if (val === '' || val === undefined || val === null) return '(empty)';
    return String(val);
  }

  function controlLabelMap() {
    const labels = new Map();
    for (const field of staffValueControls()) {
      const label = field.closest('label')?.firstChild?.textContent?.trim() || field.name;
      labels.set(field.name, label);
    }
    for (const control of catalogueControls.values()) {
      if (control.previous) labels.set(control.previous.name, `Previous answer (${control.id})`);
    }
    return labels;
  }

  function diffDrafts(baseDraft, candidateDraft) {
    const diffs = [];
    const labels = controlLabelMap();
    if (baseDraft.stage !== candidateDraft.stage) {
      diffs.push({
        label: 'Current stage',
        base: baseDraft.stage,
        candidate: candidateDraft.stage,
      });
    }
    const allKeys = new Set([...Object.keys(baseDraft.values || {}), ...Object.keys(candidateDraft.values || {})]);
    for (const key of allKeys) {
      const a = baseDraft.values?.[key];
      const b = candidateDraft.values?.[key];
      if (a !== b) {
        diffs.push({
          label: labels.get(key) || key,
          base: formatDiffValue(a),
          candidate: formatDiffValue(b),
        });
      }
    }
    if (JSON.stringify(baseDraft.questions || []) !== JSON.stringify(candidateDraft.questions || [])) {
      diffs.push({
        label: 'Open questions',
        base: `${(baseDraft.questions || []).length} item(s)`,
        candidate: `${(candidateDraft.questions || []).length} item(s)`,
      });
    }
    if (JSON.stringify(baseDraft.records || {}) !== JSON.stringify(candidateDraft.records || {})) {
      diffs.push({
        label: 'Repeatable records (products / blockers)',
        base: 'Server records',
        candidate: 'Different records',
      });
    }
    return diffs;
  }

  function renderDiffList(listNode, diffs, leftLabel, rightLabel) {
    listNode.replaceChildren();
    for (const diff of diffs.slice(0, 40)) {
      const item = element('li');
      item.textContent = `${diff.label}: ${leftLabel} ${diff.base} → ${rightLabel} ${diff.candidate}`;
      listNode.append(item);
    }
    if (diffs.length > 40) {
      listNode.append(element('li', `And ${diffs.length - 40} more field(s).`));
    }
  }

  function hideRecoveryBanner() {
    pendingLocalRecovery = null;
    $('draft-recovery-banner').hidden = true;
    $('recovery-diff-list').replaceChildren();
  }

  function showRecoveryBanner(isEmptyServerDraft, revision, diffs, parsedLocal) {
    pendingLocalRecovery = parsedLocal;
    $('recovery-message').textContent = isEmptyServerDraft
      ? 'A local draft saved in this browser tab matches this intake. Review the local answers before applying them to this empty server draft.'
      : `Loaded the latest server draft (revision ${revision}). This browser tab also has a local draft with different answers. Review the local answers before applying or saving any changes.`;
    renderDiffList($('recovery-diff-list'), diffs, 'Server:', 'Local:');
    $('draft-recovery-banner').hidden = false;
  }

  function hideSaveBanner() {
    $('save-feedback-banner').hidden = true;
    $('save-feedback-message').textContent = '';
    $('conflict-details').hidden = true;
    $('conflict-actions').hidden = true;
    $('conflict-diff-list').replaceChildren();
  }

  function showSaveError(message) {
    $('save-feedback-message').textContent = message;
    $('conflict-details').hidden = true;
    $('conflict-actions').hidden = true;
    $('conflict-diff-list').replaceChildren();
    $('save-feedback-banner').hidden = false;
  }

  function showConflictBanner(conflictData, currentEditorDraft) {
    const serverDraft = normalizeDraft(conflictData.staffDraft, serverState?.handoff || null);
    const diffs = diffDrafts(serverDraft, currentEditorDraft);
    $('save-feedback-message').textContent =
      `A newer revision (revision ${conflictData.currentRevision}) was saved while you were editing. Your unsaved changes remain in the editor. Review the differences or reload the latest revision before saving again.`;
    renderDiffList($('conflict-diff-list'), diffs, `Server rev ${conflictData.currentRevision}:`, 'Your editor:');
    $('conflict-details').hidden = diffs.length === 0;
    $('conflict-actions').hidden = false;
    $('save-feedback-banner').hidden = false;
  }

  function renderClientHandoff(handoff, revision, savedAt) {
    const details = $('client-submission');
    const list = $('client-submission-list');
    const revNode = $('revision-meta');
    if (!handoff) {
      details.hidden = true;
      list.replaceChildren();
      revNode.hidden = true;
      revNode.textContent = '';
      return;
    }

    revNode.textContent = revision > 0
      ? `Saved revision ${revision}${savedAt ? ` · ${new Date(savedAt).toLocaleString()}` : ''}`
      : 'No staff draft saved yet (revision 0).';
    revNode.hidden = false;

    const answers = handoff.answers || {};
    const entries = [
      ['Legal business name', handoff.legalName],
      ['Brand name', handoff.brandName],
      ['Brand matches legal name', typeof answers.brandNameMatchesLegalName === 'boolean'
        ? (answers.brandNameMatchesLegalName ? 'Yes' : 'No') : 'Not recorded'],
      ['Primary contact', handoff.contactName],
      ['Contact email', handoff.contactEmail],
      ['Contact phone', handoff.contactPhone + (answers.phoneCountryCode ? ` (${answers.phoneCountryCode})` : '')],
      ['Website', handoff.websiteUrl || 'Not provided'],
      ['Brand kit link', answers.brandKitUrl || 'Not provided'],
      ['Brand colours', answers.brandColors || 'Not provided'],
      ['Uploaded assets', handoff.assets?.length
        ? handoff.assets.map(asset => asset.name || asset.path).join(', ')
        : 'None'],
      ['Preferred app name', handoff.appName],
      ['Short description', answers.appSummary || 'Not provided'],
      ['Send client copy', typeof answers.sendClientCopy === 'boolean'
        ? (answers.sendClientCopy ? 'Yes' : 'No') : 'Not recorded'],
    ];

    list.replaceChildren();
    for (const [label, text] of entries) {
      list.append(element('dt', label), element('dd', text));
    }
    details.hidden = false;
  }

  function updateAuthUI() {
    const signedIn = Boolean(staffUser);
    $('staff-signin-form').hidden = signedIn || signingOut;
    $('staff-signed-in').hidden = !signedIn && !signingOut;
    $('instructions-checklist').hidden = !signedIn || signingOut;
    form.hidden = !signedIn || signingOut;
    $('staff-session-note').hidden = signedIn;
    $('staff-identity').textContent = signedIn ? `Signed in as ${staffUser.email || staffUser.id}` : '';
    if (signedIn) {
      $('staff-auth-error').hidden = true;
      $('staff-auth-error').textContent = '';
    }
  }

  function setAuthError(message) {
    const node = $('staff-auth-error');
    node.hidden = !message;
    node.textContent = message || '';
  }

  async function staffApiRequest(path, { method = 'GET', body } = {}) {
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const response = await fetch(path, {
      method,
      headers,
      credentials: 'same-origin',
      signal,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const data = await response.json().catch(() => ({}));
    signal.throwIfAborted();
    return { ok: response.ok, status: response.status, data };
  }

  function updateUrlReference(reference) {
    const url = new URL(location.href);
    if (reference) url.searchParams.set('reference', reference);
    else url.searchParams.delete('reference');
    history.replaceState(history.state, '', url.pathname + url.search + url.hash);
  }

  async function openServerIntake(reference, { announce = true } = {}) {
    if (!staffUser || openingIntake || savingDraft || signingOut) return false;
    openingIntake = true;
    updateBusyActions();
    setReferenceError('');
    try {
      const result = await staffApiRequest(`/api/app-store-intake/staff?reference=${encodeURIComponent(reference)}`);
      if (!result.ok) {
        const message = result.data?.error || 'Could not load that intake reference.';
        if (result.status === 401) {
          staffUser = null;
          updateAuthUI();
          setAuthError(message);
        }
        setReferenceError(message);
        status.textContent = message;
        return false;
      }

      const { intake } = result.data;
      hideSaveBanner();
      hideRecoveryBanner();
      serverState = {
        id: intake.id,
        revision: Number(intake.staffRevision || 0),
        savedAt: intake.staffSavedAt || null,
        savedBy: intake.staffSavedBy || null,
        draft: intake.staffDraft || null,
        handoff: intake.handoff || null,
      };
      const isEmptyServer = !serverState.draft;
      const serverNormalized = normalizeDraft(serverState.draft, serverState.handoff);
      applyNormalizedDraft(intake.id, serverNormalized);
      renderClientHandoff(serverState.handoff, serverState.revision, serverState.savedAt);
      updateUrlReference(intake.id);
      writeSessionStorage(intake.id);

      const matchingLocal = localDrafts.get(intake.id);
      if (matchingLocal) {
        const parsedLocal = normalizeDraft(matchingLocal, serverState.handoff, { preserveHandoffWhenBlank: true });
        const diffs = diffDrafts(serverNormalized, parsedLocal);
        if (diffs.length > 0) {
          showRecoveryBanner(isEmptyServer, serverState.revision, diffs, parsedLocal);
        }
      }

      if (location.hash === '#metadata-panel') openChecklist(announce);
      if (announce) status.textContent = 'Intake opened · ' + intake.id;
      return true;
    } catch {
      if (signal.aborted) return false;
      const message = 'Could not reach the intake service. Check your connection and try again.';
      setReferenceError(message);
      status.textContent = message;
      return false;
    } finally {
      openingIntake = false;
      if (!signal.aborted) updateBusyActions();
    }
  }

  async function saveServerDraft() {
    if (!staffUser || savingDraft || openingIntake || signingOut) return false;
    const reference = value('project-ref');
    if (!validateReference()) return false;

    // Preserve authenticated staff access to earlier tab-only drafts.
    if (!serverState && !UUID_RE.test(reference) && localDrafts.has(reference)) {
      activeReference = reference;
      return persistLocalDraft(true);
    }

    if (reference !== serverState?.id) {
      setReferenceError('Open this intake reference before saving changes to it.');
      return false;
    }

    const payload = buildStaffDraftPayload();
    const expectedRevision = serverState ? serverState.revision : 0;

    savingDraft = true;
    updateBusyActions();
    hideSaveBanner();
    status.textContent = 'Saving draft…';
    try {
      const result = await staffApiRequest('/api/app-store-intake/staff', {
        method: 'PUT',
        body: {
          reference,
          expectedRevision,
          staffDraft: payload,
        },
      });

      if (result.ok) {
        serverState = {
          ...(serverState || { id: reference, handoff: null }),
          id: result.data.id || reference,
          revision: Number(result.data.staffRevision),
          savedAt: result.data.staffSavedAt || null,
          savedBy: result.data.staffSavedBy || null,
          draft: result.data.staffDraft || payload,
        };
        activeReference = serverState.id;
        pendingSaveOwner = null;
        localDrafts.delete(serverState.id);
        writeSessionStorage(serverState.id);
        hideRecoveryBanner();
        hideSaveBanner();
        renderClientHandoff(serverState.handoff, serverState.revision, serverState.savedAt);
        status.textContent = 'Draft saved to Supabase.';
        return true;
      }

      if (result.status === 409 && result.data?.code === 'REVISION_CONFLICT') {
        showConflictBanner(result.data, payload);
        status.textContent = 'Save blocked: a newer revision exists. Review changes or reload the latest revision.';
        return false;
      }

      const message = result.data?.error || 'Could not save your draft. Your changes are still in the editor — retry Save.';
      if (result.status === 401) {
        pendingSaveOwner = staffUser.id;
        staffUser = null;
        updateAuthUI();
        setAuthError(message);
      }
      showSaveError(`${message} Your unsaved changes remain in the editor.`);
      status.textContent = 'Could not save draft. Retry Save when ready.';
      return false;
    } catch {
      if (signal.aborted) return false;
      showSaveError('Could not reach the intake service to save. Your unsaved changes remain in the editor — click Save to retry.');
      status.textContent = 'Could not save draft. Retry Save when ready.';
      return false;
    } finally {
      savingDraft = false;
      if (!signal.aborted) updateBusyActions();
    }
  }

  function updateBusyActions() {
    const busy = openingIntake || savingDraft || signingOut;
    for (const id of ['open-intake', 'save-draft', 'staff-signout-button', 'reload-latest-revision']) {
      $(id).disabled = busy;
    }
  }

  async function resumeIntake(reference) {
    $('project-ref').value = reference;
    if (UUID_RE.test(reference)) {
      await openServerIntake(reference, { announce: false });
    } else if (reference && localDrafts.has(reference)) {
      restoreLocalDraft(reference);
    }
    if (!signal.aborted && staffUser && location.hash === '#metadata-panel') openChecklist(false);
  }

  async function checkInitialSession(initialReference) {
    $('staff-auth-status').textContent = 'Checking staff session…';
    try {
      const result = await staffApiRequest('/api/app-store-intake/staff/session');
      if (result.ok && result.data?.authenticated) {
        staffUser = result.data.user;
      } else if (result.status !== 401) {
        setAuthError(result.data?.error || 'Could not check staff access. Try signing in.');
      }
    } catch {
      if (signal.aborted) return;
      setAuthError('Could not check staff access. Try signing in.');
    }
    $('staff-auth-status').textContent = '';
    updateAuthUI();
    if (staffUser) await resumeIntake(initialReference);
  }

  function navigate(index, focus = true) {
    if (!value('project-ref') && activeReference) $('project-ref').value = activeReference;
    if (location.hash === '#metadata-panel') history.replaceState(history.state, '', location.pathname + location.search);
    showStage(index, focus);
    if (!serverState && activeReference && !UUID_RE.test(activeReference) && localDrafts.has(activeReference)) {
      return persistLocalDraft();
    }
    return true;
  }

  function reopenBuildChecks() {
    const next = value('build');
    if (next === previousBuild) return;
    previousBuild = next;
    if (value('findings') === verifiedFindings) $('findings').value = 'Pending verification';
    for (const id of ['review-tested', 'listing', 'age', 'disclosures']) $(id).checked = false;
    if (value('health-declarations') === 'Completed') $('health-declarations').value = 'Pending';
  }

  const buildEvidenceControls = new Set([
    'data-verification', 'build-tests', 'user-accounts-deletion', 'social-login-siwa', 'in-app-tracking-att',
    'privacy-manifest', 'purpose-strings', 'health-fitness-medical', 'user-data-nutrition-labels',
  ]);

  // These containers are owned by the controller. Reset them when React replays the effect in development.
  for (const node of root.querySelectorAll('[data-fields], [data-field-slot], [data-intake-slot], #wizard-progress, #metadata-fields')) {
    node.replaceChildren();
  }
  renderForms();
  renderChecklist();
  const defaults = captureValues();
  let lastLocalReference = '';
  try {
    const stored = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
    if (stored) {
      for (const [reference, draft] of Object.entries(stored.drafts || {})) localDrafts.set(reference, draft);
      if (typeof stored.lastReference === 'string' && stored.lastReference.trim()) {
        lastLocalReference = stored.lastReference.trim();
      }
    }
    const legacy = JSON.parse(sessionStorage.getItem(legacyKey) || 'null');
    if (typeof legacy?.reference === 'string' && legacy.reference.trim()) {
      const legacyRef = legacy.reference.trim();
      if (!localDrafts.has(legacyRef)) {
        localDrafts.set(legacyRef, { stage: 'kickoff', values: legacy });
      }
      if (!lastLocalReference) lastLocalReference = legacyRef;
    }
  } catch {
    status.textContent = 'Browser draft storage is unavailable.';
  }

  const urlReference = (new URLSearchParams(location.search).get('reference') || '').trim();
  const initialReference = urlReference || lastLocalReference;
  applyNormalizedDraft('', normalizeDraft(null));
  if (matchMedia('(max-width: 750px)').matches) $('project-summary').open = false;
  listen(window, 'hashchange', () => {
    if (staffUser && location.hash === '#metadata-panel') openChecklist();
  });
  checkInitialSession(initialReference);

  listen($('staff-signin-form'), 'submit', async event => {
    event.preventDefault();
    setAuthError('');
    const email = $('staff-email').value.trim();
    const password = $('staff-password').value;
    if (!email || !password) {
      setAuthError('Enter your Renatus staff email and password.');
      return;
    }
    $('staff-signin-button').disabled = true;
    try {
      const result = await staffApiRequest('/api/app-store-intake/staff/session', {
        method: 'POST',
        body: { email, password },
      });
      if (!result.ok) {
        setAuthError(result.data?.error || 'Could not sign in.');
        return;
      }
      $('staff-password').value = '';
      const user = result.data.user;
      const reference = value('project-ref') || (new URLSearchParams(location.search).get('reference') ?? lastLocalReference);
      let canRetry = false;
      if (pendingSaveOwner === user.id && serverState) {
        const reopened = await staffApiRequest(`/api/app-store-intake/staff?reference=${encodeURIComponent(serverState.id)}`);
        canRetry = reopened.ok;
      }
      if (!canRetry) clearEditor();
      pendingSaveOwner = null;
      staffUser = user;
      updateAuthUI();
      $('staff-auth-status').textContent = '';
      if (canRetry) {
        status.textContent = 'Signed in. Click Save to retry saving your changes.';
      } else {
        await resumeIntake(reference);
      }
    } catch {
      if (!signal.aborted) setAuthError('Could not reach the sign-in service.');
    } finally {
      if (!signal.aborted) $('staff-signin-button').disabled = false;
    }
  });

  function clearEditor() {
    serverState = null;
    applyNormalizedDraft('', normalizeDraft(null));
    hideRecoveryBanner();
    hideSaveBanner();
    setReferenceError('');
    renderClientHandoff(null, 0, null);
    status.textContent = '';
  }

  listen($('staff-signout-button'), 'click', async () => {
    if (openingIntake || savingDraft || signingOut) return;
    signingOut = true;
    staffUser = null;
    pendingSaveOwner = null;
    lastLocalReference = '';
    clearEditor();
    writeSessionStorage('');
    const url = new URL(location.href);
    url.searchParams.delete('reference');
    url.hash = '';
    history.replaceState(history.state, '', url.pathname + url.search);
    setAuthError('');
    updateAuthUI();
    updateBusyActions();

    try {
      const result = await staffApiRequest('/api/app-store-intake/staff/session', { method: 'DELETE' });
      if (!result.ok) throw new Error('Could not close staff session.');
      $('staff-auth-status').textContent = 'Signed out.';
      signingOut = false;
      updateAuthUI();
      $('staff-email').focus();
    } catch {
      if (signal.aborted) return;
      signingOut = false;
      setAuthError('Could not close the staff session. Select Sign out to retry.');
    } finally {
      if (!signal.aborted) updateBusyActions();
    }
  });

  listen($('apply-local-draft'), 'click', () => {
    if (!pendingLocalRecovery || !serverState) return;
    applyNormalizedDraft(serverState.id, pendingLocalRecovery);
    hideRecoveryBanner();
    status.textContent = 'Local draft applied to the editor. Review and click Save to sync to Supabase.';
  });

  listen($('dismiss-local-draft'), 'click', () => {
    if (serverState) {
      localDrafts.delete(serverState.id);
      writeSessionStorage(serverState.id);
    }
    hideRecoveryBanner();
    status.textContent = 'Local draft dismissed.';
  });

  listen($('reload-latest-revision'), 'click', async () => {
    if (!serverState) return;
    const reloaded = await openServerIntake(serverState.id, { announce: false });
    if (reloaded) status.textContent = `Loaded latest revision (${serverState.revision}).`;
  });

  listen($('open-intake'), 'click', async () => {
    if (!validateReference()) return;
    await openServerIntake(value('project-ref'));
  });
  listen($('back'), 'click', () => navigate(checklistOpen ? activeStage : activeStage - 1));
  listen($('continue'), 'click', () => navigate(activeStage + 1));
  listen($('open-checklist'), 'click', () => openChecklist());
  listen($('instructions-checklist'), 'click', () => openChecklist());
  listen($('return-stage'), 'click', () => navigate(activeStage));
  listen($('metadata-search'), 'input', filterChecklist);
  listen($('metadata-timing'), 'change', filterChecklist);
  listen($('add-question'), 'click', () => addQuestion({}, true));
  listen($('questions'), 'input', () => { status.textContent = ''; });

  listen(form, 'input', event => {
    let { target } = event;
    if (target.dataset.sharedName) {
      const source = form.elements.namedItem(target.dataset.sharedName);
      if (target.type === 'checkbox') source.checked = target.checked;
      else source.value = target.value;
      target = source;
    }
    const id = target.closest('[data-intake-control]')?.dataset.intakeControl;
    const control = catalogueControls.get(id);
    if (target.dataset.recordKey) {
      markRecordsChanged(control);
      return;
    }
    const reviewLogin = control?.id === 'review-notes' && target === control.options.get('login').input;
    if (reviewLogin) {
      $('signin').value = target.checked ? demoAccess : openAccess;
      $('review-tested').checked = false;
    }
    if (!target.name && !reviewLogin) return;
    status.textContent = '';
    if (target.id === 'project-ref' && value('project-ref')) {
      $('reference-error').hidden = true;
      target.removeAttribute('aria-invalid');
    }
    if (target.id === 'build') reopenBuildChecks();
    if (target.id === 'signin') $('review-tested').checked = false;
    if (buildEvidenceControls.has(id) && value('findings') === verifiedFindings) $('findings').value = 'Pending verification';
    if (id === 'review-notes' || id === 'review-attachment' || target.id === 'review-evidence') $('review-tested').checked = false;
    if (id === 'release-blockers' && target.type === 'checkbox') $('blockers-state').value = 'open';
    if (control?.choice && target.type === 'checkbox') {
      const { choice } = control;
      if (choice.none && target.checked && target !== control.notApplicable) {
        if (target === choice.none) {
          for (const { input } of control.options.values()) {
            if (input !== choice.none) input.checked = false;
          }
        } else choice.none.checked = false;
      }
    }
    updateConditions();
    refreshHandoff();
  });

  listen(form, 'submit', async event => {
    event.preventDefault();
    await saveServerDraft();
  });


  return () => lifetime.abort();
}
