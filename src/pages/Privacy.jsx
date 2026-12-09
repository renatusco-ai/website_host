import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { STORY_PAGE_TRANSITION, StoryHero } from '../components/SiteStory';
import TodoMark from '../components/TodoMark';
import { AI_DECISIONS, AI_DECISIONS_ANCHOR, CONTACT_EMAIL, DISAMBIGUATION, LEGAL_LINE } from '../data/content';

const PRIVACY_LEAD =
  'This note covers enquiry data sent through the contact form on this marketing site. It is not a description of data inside a client product.';

export default function Privacy() {
  return (
    <motion.div {...STORY_PAGE_TRANSITION} className="privacy-story">
      <StoryHero
        compact
        eyebrow="Privacy"
        title={
          <>
            A plain-English <em>privacy note.</em>
          </>
        }
        lead={`${PRIVACY_LEAD} ${AI_DECISIONS.leadAddition}`}
      />

      <section className="site-story-section site-story-section--paper">
        <div className="site-story-section__inner legal-copy">
          <h2>Who holds it</h2>
          <p>{LEGAL_LINE}</p>
          <p>{DISAMBIGUATION}</p>

          <h2>What we collect</h2>
          <p>When you send an enquiry we collect:</p>
          <ul>
            <li>Name</li>
            <li>Email</li>
            <li>Phone</li>
            <li>Company</li>
            <li>Message</li>
            <li>The page you sent it from, the referring page, and your browser user agent</li>
          </ul>
          <p>
            The form also has a honeypot field named website. If it is filled in, the submission is rejected and is not stored.
          </p>

          <h2>Why</h2>
          <p>
            We use this information to reply to your enquiry and to decide whether a conversation or a piece of work is a fit.
          </p>

          <h2>Where it is kept</h2>
          <p>
            Enquiry records are stored in Renatus&apos;s own database. When email delivery is configured, a copy is also emailed to the Renatus team.
          </p>
          <p>
            The enquiry form is handled by a serverless function in Vercel&apos;s iad1 region (US East). Static pages for visitors in Australia are served from Sydney (syd1). Function compute is not hosted in Australia.
          </p>

          {/* Best-practice note for readers. It does not say Renatus or a client meets a legal test. */}
          <h2 id={AI_DECISIONS_ANCHOR}>{AI_DECISIONS.heading}</h2>
          <p>{AI_DECISIONS.intro}</p>

          <h3>{AI_DECISIONS.enquiryHeading}</h3>
          {/* TODO(shaun): confirm which is true, then keep one paragraph. */}
          <p>
            <TodoMark>{AI_DECISIONS.enquiryChoiceTodo}</TodoMark>
          </p>
          <p>Option A. {AI_DECISIONS.enquiryOptionA}</p>
          {/* TODO(shaun): confirm the tool, what it does, which enquiry fields it uses, and that a person decides the reply. */}
          <p>
            Option B. We use <TodoMark>{AI_DECISIONS.enquiryToolTodo}</TodoMark>
            {' to '}
            <TodoMark>{AI_DECISIONS.enquiryDoesTodo}</TodoMark>
            {'. It uses '}
            <TodoMark>{AI_DECISIONS.enquiryFieldsTodo}</TodoMark>
            {'. '}
            {AI_DECISIONS.enquiryPersonSentence}{' '}
            <TodoMark>{AI_DECISIONS.enquiryPersonTodo}</TodoMark>
          </p>

          <h3>{AI_DECISIONS.ownWorkHeading}</h3>
          {/* TODO(shaun): list the kinds of AI tools actually used, e.g. drafting, research, coding, internal assistants. */}
          <p>
            We use AI tools in our work, including <TodoMark>{AI_DECISIONS.ownWorkToolsTodo}</TodoMark>.
          </p>
          {/* TODO(shaun): confirm policy on personal information in AI tools, keep one. */}
          <p>
            <TodoMark>{AI_DECISIONS.personalInfoTodo}</TodoMark>
          </p>
          <p>Option 1. {AI_DECISIONS.personalInfoOption1}</p>
          <p>
            Option 2. <TodoMark>{AI_DECISIONS.personalInfoOption2Todo}</TodoMark>
          </p>
          {/* TODO(shaun): confirm, including hiring or contractor screening; delete if not accurate. */}
          <p>
            {AI_DECISIONS.noDecisions} <TodoMark>{AI_DECISIONS.noDecisionsTodo}</TodoMark>
          </p>

          <h3>{AI_DECISIONS.clientHeading}</h3>
          <p>{AI_DECISIONS.clientIntro}</p>
          <ul>
            {AI_DECISIONS.clientBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {/* TODO(shaun): confirm this is current or committed practice; do not describe a process that does not exist. */}
          <p>
            {AI_DECISIONS.clientPolicy} <TodoMark>{AI_DECISIONS.clientPolicyTodo}</TodoMark>
          </p>
          {/* TODO(shaun): confirm oversight features that actually exist in the Renatus build template (approval steps, audit logs, override), or leave this sentence out. */}
          <p>
            {AI_DECISIONS.oversight} <TodoMark>{AI_DECISIONS.oversightTodo}</TodoMark>
          </p>

          <h3>{AI_DECISIONS.questionsHeading}</h3>
          <p>
            {AI_DECISIONS.questionsBeforeEmail}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>{' '}
            {AI_DECISIONS.questionsAfterEmail}
          </p>

          <h2>How long, and overseas disclosure</h2>
          {/* TODO(shaun): confirm the retention period for enquiry records. */}
          <p>
            <TodoMark>retention period for enquiry records</TodoMark>
          </p>
          {/* TODO(shaun): confirm overseas disclosure detail under APP 8, including where the database and email provider store and process enquiry data. */}
          <p>
            <TodoMark>overseas disclosure detail under APP 8</TodoMark>
          </p>

          <h2>Contact</h2>
          <p>
            Questions about this information:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
          <p>
            <Link to="/trust">Trust</Link>
            {' · '}
            <Link to={`/privacy#${AI_DECISIONS_ANCHOR}`}>{AI_DECISIONS.heading}</Link>
            {' · '}
            <Link to="/contact">Contact</Link>
          </p>
        </div>
      </section>
    </motion.div>
  );
}
