import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { STORY_PAGE_TRANSITION, StoryHero } from '../components/SiteStory';
import { LEGAL_PAGES, LEGAL_UPDATED, TO_CONFIRM } from '../data/legal';

/** One template for /privacy, /terms and /data-deletion. Copy lives in src/data/legal.js. */
export default function Legal() {
  const { pathname } = useLocation();
  const page = LEGAL_PAGES[pathname.replace(/\/+$/, '')] ?? LEGAL_PAGES['/privacy'];

  return (
    <motion.div {...STORY_PAGE_TRANSITION} className="legal-page">
      <StoryHero compact eyebrow={page.eyebrow} title={page.title} lead={page.lead} />

      <section className="site-story-section legal-page__body">
        <div className="site-story-section__inner legal-page__inner">
          {page.sections.map((section) => (
            <section key={section.heading} className="legal-page__section">
              <h2>{section.heading}</h2>
              {section.blocks.map((block, i) =>
                typeof block === 'string' ? (
                  <p key={i}>{mark(block)}</p>
                ) : (
                  <ul key={i}>
                    {block.list.map((item) => (
                      <li key={item}>{mark(item)}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <p className="legal-page__updated">Last updated {LEGAL_UPDATED}</p>
        </div>
      </section>
    </motion.div>
  );
}

/** Highlight anything still unknown so it is never mistaken for a final answer. */
function mark(text) {
  if (!text.includes(TO_CONFIRM)) return text;
  return text.split(TO_CONFIRM).flatMap((part, i) =>
    i === 0 ? [part] : [<mark key={i} className="legal-page__tbc">{TO_CONFIRM}</mark>, part],
  );
}
