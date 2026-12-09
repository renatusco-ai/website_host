import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { STORY_PAGE_TRANSITION, StoryHero } from '../components/SiteStory';
import TodoMark from '../components/TodoMark';
import { AI_DECISIONS, AI_DECISIONS_ANCHOR, CONTACT_EMAIL, DISAMBIGUATION, LEGAL_LINE } from '../data/content';

const PRIVACY_LEAD =
  'This note covers enquiries sent through this website. It is not a description of data inside a client product.';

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

          <h2 id={AI_DECISIONS_ANCHOR}>{AI_DECISIONS.heading}</h2>
          <p>
            {AI_DECISIONS.intro} Last reviewed {/* TODO(shaun): date */}
            <TodoMark>{AI_DECISIONS.lastReviewedTodo}</TodoMark>.
          </p>

          <h3>{AI_DECISIONS.enquiryHeading}</h3>
          {/* TODO(shaun): keep ONE paragraph, after checking how enquiries are really handled today. */}
          <p>
            <TodoMark>{AI_DECISIONS.enquiryChoiceTodo}</TodoMark>
          </p>
          <p>Option A (no AI or automated scoring touches enquiries). {AI_DECISIONS.enquiryOptionA}</p>
          <p>
            Option B (AI or automation is used). We use {/* TODO(shaun): kind of tool */}
            <TodoMark>{AI_DECISIONS.enquiryToolTodo}</TodoMark>
            {' to '}
            {/* TODO(shaun): what it does */}
            <TodoMark>{AI_DECISIONS.enquiryDoesTodo}</TodoMark>
            {'. It uses '}
            {/* TODO(shaun): which fields */}
            <TodoMark>{AI_DECISIONS.enquiryFieldsTodo}</TodoMark>
            {'. '}
            {AI_DECISIONS.enquiryPersonSentence}{' '}
            {/* TODO(shaun): delete this sentence unless it is true in practice. */}
            <TodoMark>{AI_DECISIONS.enquiryPersonTodo}</TodoMark>
          </p>

          <h3>{AI_DECISIONS.ownWorkHeading}</h3>
          {/* TODO(shaun): list only kinds of tools actually used. */}
          <p>
            We use AI tools in our work, including <TodoMark>{AI_DECISIONS.ownWorkToolsTodo}</TodoMark>
          </p>
          {/* TODO(shaun): keep only a sentence that is true and written down as a rule. Example: "Our rule is not to enter personal information from enquiries or client systems into public AI tools." */}
          <p>
            <TodoMark>{AI_DECISIONS.ownWorkRuleTodo}</TodoMark>
          </p>

          <h3>{AI_DECISIONS.outreachHeading}</h3>
          {/* TODO(shaun): publish this section only if outreach happens; adjust to the real sources. */}
          <p>
            <TodoMark>{AI_DECISIONS.outreachPublishTodo}</TodoMark>
          </p>
          <p>
            We research businesses that might benefit from our work, using {/* TODO(shaun): public sources and, if true, commercial data providers */}
            <TodoMark>{AI_DECISIONS.outreachSourcesTodo}</TodoMark>
            {'. We '}
            {/* TODO(shaun): use AI to help prioritise which businesses to contact / delete if not true */}
            <TodoMark>{AI_DECISIONS.outreachAiTodo}</TodoMark>
            {'. '}
            {AI_DECISIONS.outreachBodyAfter}{' '}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>

          <h3>{AI_DECISIONS.clientHeading}</h3>
          <p>
            {AI_DECISIONS.clientIntro}{' '}
            {/* TODO(shaun): publish the next sentence only once the decision register is a standard deliverable. */}
            <TodoMark>{AI_DECISIONS.clientRegisterTodo}</TodoMark>
            {' '}
            {AI_DECISIONS.clientSummary} {AI_DECISIONS.clientPolicy}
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
