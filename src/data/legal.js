/**
 * Privacy policy, terms of service and data deletion instructions.
 * Rendered by src/pages/Legal.jsx at /privacy, /terms and /data-deletion.
 *
 * These pages are linked from Renatus's Meta app (Instagram, Messenger, WhatsApp), so they must stay live and public.
 * Edit the copy here, not in JSX. Anything still unknown is TO_CONFIRM, which shows on the page as "To be confirmed".
 * Draft written 10 Dec 2026; not yet reviewed by a lawyer.
 */
import { CONTACT_EMAIL } from './content';

export const TO_CONFIRM = 'To be confirmed';

export const COMPANY = {
  legalName: 'Renatus Pty Ltd',
  abn: '66 665 657 349',
  address: '14 Larnock Avenue, Pymble NSW 2073',
  phone: '0418 267 573',
  email: CONTACT_EMAIL,
  website: 'https://www.renatusco.com',
};

export const LEGAL_UPDATED = '28 December 2026';

const who = `${COMPANY.legalName} (ABN ${COMPANY.abn}), trading as Renatus`;

/**
 * Each page: eyebrow, title, lead, then sections. A section has a heading and blocks.
 * A block is a paragraph (string) or a list ({ list: [...] }).
 */
export const LEGAL_PAGES = {
  '/privacy': {
    eyebrow: 'Privacy policy',
    title: 'How we handle your information.',
    lead: 'What we collect, why, who we share it with, and how to get it changed or deleted.',
    sections: [
      {
        heading: 'Who we are',
        blocks: [
          `This policy is from ${who}. We build and run business software for Australian companies. It covers renatusco.com, the forms on it, and the integrations we run for our clients, including the one that connects a business's Instagram, Facebook Page (Messenger) and WhatsApp Business accounts.`,
          'We follow the Australian Privacy Principles in the Privacy Act 1988.',
        ],
      },
      {
        heading: 'What we collect',
        blocks: [
          {
            list: [
              'Enquiries: your name, email, phone, company, the reason you are getting in touch and your message.',
              'Onboarding forms: your business details, branding files and app information, when a client fills in one of our intake forms.',
              'Connected business accounts: when a business connects its Instagram professional account, Facebook Page or WhatsApp Business account to Renatus, we receive the account and Page names and IDs, the access tokens Meta issues to us, and the messages sent to and from that account. A message includes the sender\'s ID, their name or username, the text and any attachments, and the time it was sent.',
              'Technical data: our hosting providers keep standard server logs, such as IP address and browser type, for security and to keep the site running.',
            ],
          },
          'We never see or store your Facebook, Instagram or WhatsApp password. This site does not use advertising or analytics cookies.',
        ],
      },
      {
        heading: 'How we use it',
        blocks: [
          {
            list: [
              'To answer your enquiry and deliver the work you engage us for.',
              'For a connected business account: to show its messages in that business\'s own inbox, and to send replies on its behalf, including replies drafted by an AI model when the business turns that on.',
              'To keep our systems secure and working.',
            ],
          },
          'We do not sell personal information, use it for advertising, or build profiles of the people who message our clients. Data from one client\'s accounts is only ever used for that client.',
        ],
      },
      {
        heading: 'AI replies',
        blocks: [
          'When a business turns on AI replies, a new message and some recent conversation history are sent to an AI model, which drafts a reply that is sent on the business\'s behalf. The business decides whether replies go out automatically or wait for a person to check them.',
          `AI model provider and where it processes data: ${TO_CONFIRM}. We will list it here before AI replies are switched on for any client. The provider may not use this data to train its models.`,
          'Automated replies answer questions and help with bookings. They do not make decisions that significantly affect a person\'s rights, such as refusing a service or setting a price. Ask for a person at any time and the business will reply directly.',
        ],
      },
      {
        heading: 'Who we share it with',
        blocks: [
          'We share personal information only with the service providers we need to run our services, and only for that purpose:',
          {
            list: [
              'Vercel (website and app hosting)',
              'Supabase (database and file storage)',
              'Resend (email delivery)',
              'Meta Platforms (Instagram, Messenger and WhatsApp, when a business connects them)',
              `The AI model provider named above (${TO_CONFIRM})`,
            ],
          },
          'Some of these providers store or process data outside Australia, including in the United States. We also disclose information when the law requires it.',
        ],
      },
      {
        heading: 'Data from Meta',
        blocks: [
          'Information we receive through Meta\'s platforms is used only to provide the messaging features the connected business asked for, in line with Meta\'s Platform Terms. We do not sell it, pass it to data brokers or use it for advertising.',
          'When a business disconnects its account, we delete its access tokens straight away and stop receiving new messages. We keep the earlier messages so the business can still read its history. When the business asks us to delete its data, we delete the messages and account details within 30 days. See our data deletion page.',
        ],
      },
      {
        heading: 'How long we keep it',
        blocks: [
          {
            list: [
              'Enquiries: up to 2 years after our last contact with you.',
              'Client project records: for as long as we work together, then as long as tax and business record laws require.',
              'Messages from connected accounts: until the business asks us to delete them, including after it disconnects the account. If you messaged the business, you can ask us to delete your messages at any time.',
              'Access tokens: until they expire or the account is disconnected.',
            ],
          },
        ],
      },
      {
        heading: 'Keeping it safe',
        blocks: [
          'Access tokens are encrypted before they are stored. Our databases use access rules so each client sees only its own data, and only our staff who need to can reach it. No system is perfectly secure, so if a breach is likely to cause serious harm we will tell you and the Office of the Australian Information Commissioner, as the law requires.',
        ],
      },
      {
        heading: 'Your choices',
        blocks: [
          `You can ask to see, correct or delete the personal information we hold about you by emailing ${COMPANY.email}. We will reply within 30 days. If you messaged a business that uses Renatus, you can also ask that business directly.`,
          'If you are not happy with how we handled a privacy concern, you can complain to the Office of the Australian Information Commissioner at oaic.gov.au.',
        ],
      },
      {
        heading: 'Children',
        blocks: ['Our services are for businesses and are not directed at anyone under 18.'],
      },
      {
        heading: 'Changes and contact',
        blocks: [
          'We will update this page when our practices change, and the date below will show the latest version.',
          `${COMPANY.legalName}, ABN ${COMPANY.abn}. Address: ${COMPANY.address}. Phone: ${COMPANY.phone}. Email: ${COMPANY.email}.`,
        ],
      },
    ],
  },

  '/terms': {
    eyebrow: 'Terms of service',
    title: 'The terms for using Renatus.',
    lead: 'The rules for using this website and the integrations we run for businesses, including Instagram, Messenger and WhatsApp.',
    sections: [
      {
        heading: 'Who these terms are with',
        blocks: [
          `These terms are between you and ${who}. By using renatusco.com or connecting an account to Renatus, you agree to them. If you use Renatus for a business, you agree on behalf of that business and confirm you are allowed to.`,
          'Paid work is also covered by the written agreement or proposal we sign with you. If that agreement and these terms disagree, the agreement wins.',
        ],
      },
      {
        heading: 'Using this website',
        blocks: [
          'You may browse this site and send us enquiries. Do not try to break, overload or get unauthorised access to the site or our systems, or use it for anything unlawful. The content and design are ours or used with permission.',
        ],
      },
      {
        heading: 'Connecting Instagram, Messenger and WhatsApp',
        blocks: [
          {
            list: [
              'You must own the accounts you connect, or be authorised by the business that does.',
              'You must follow Meta\'s terms and policies, including its messaging rules such as the 24-hour reply window.',
              'You are responsible for the messages your business sends through Renatus, including AI replies you choose to turn on. Check your settings and the replies your business sends.',
              'The integration depends on Meta\'s platforms. If Meta changes or limits them, features may change or stop working, and we are not responsible for that.',
              'You can disconnect at any time, from your Renatus settings or from your Facebook, Instagram or WhatsApp settings. Our data deletion page explains what happens next.',
            ],
          },
        ],
      },
      {
        heading: 'Fees',
        blocks: [
          'Fees for our services are set out in your agreement or proposal. Third-party costs, such as Meta\'s charges for WhatsApp business messages, are billed by that party to the business unless your agreement says otherwise.',
        ],
      },
      {
        heading: 'Your content',
        blocks: [
          'You keep ownership of the content and data you or your customers send through Renatus. You give us permission to store, process and send it only as needed to provide the service to you. Our privacy policy explains how we handle personal information.',
        ],
      },
      {
        heading: 'Liability',
        blocks: [
          'Nothing in these terms limits your rights under the Australian Consumer Law. Where the law allows, we are not liable for indirect or consequential loss, and our total liability for a claim is limited to supplying the service again or the fees you paid us for it in the 12 months before the claim.',
        ],
      },
      {
        heading: 'Suspending or ending access',
        blocks: [
          'We may suspend or disconnect an account that breaks these terms or Meta\'s policies, or that puts our systems or other clients at risk. We will tell you why unless the law or Meta stops us.',
        ],
      },
      {
        heading: 'Changes and governing law',
        blocks: [
          'We may update these terms and will change the date below when we do. These terms are governed by the laws of New South Wales, Australia.',
          `Questions: ${COMPANY.email}.`,
        ],
      },
    ],
  },

  '/data-deletion': {
    eyebrow: 'Data deletion',
    title: 'How to delete your data.',
    lead: 'Remove Renatus from your Instagram, Facebook or WhatsApp account, or ask us to delete everything we hold.',
    sections: [
      {
        heading: 'If your business connected an account',
        blocks: [
          'Disconnect it in any of these places. Each one stops Renatus receiving new data straight away:',
          {
            list: [
              'In your Renatus app: Settings, then Connected accounts, then Disconnect.',
              'Facebook: Settings and privacy, then Settings, then Business integrations. Find Renatus and choose Remove.',
              'Instagram: Settings, then Website permissions, then Apps and websites. Find Renatus and choose Remove.',
              'WhatsApp Business: in Meta Business Suite, Settings, then Integrations, remove Renatus.',
            ],
          },
          'When an account is disconnected, we delete its access tokens straight away. Disconnecting does not delete earlier messages: we keep them so the business can still read its history. To have them deleted, ask us as described below.',
        ],
      },
      {
        heading: 'Ask us to delete everything',
        blocks: [
          `Email ${COMPANY.email} with the subject "Data deletion request". Tell us the business name and the account or Page you connected. We will confirm by email, delete the data within 30 days, and send you a confirmation code you can quote if you follow up.`,
        ],
      },
      {
        heading: 'If you messaged a business that uses Renatus',
        blocks: [
          `Ask that business to delete your conversation, or email us at ${COMPANY.email} with your username or phone number and the business you messaged. We will remove your messages from that business's Renatus inbox within 30 days and tell you when it is done.`,
          'Deleting data from Renatus does not delete it from Instagram, Messenger or WhatsApp themselves. Use their own settings for that.',
        ],
      },
    ],
  },
};
