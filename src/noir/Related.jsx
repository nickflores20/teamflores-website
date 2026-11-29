// Article cards and the "Related articles" section: used under every loan page and calculator page and on the Learn hub.
// Kept small and in the main bundle; the Learn pages themselves load as their own chunk.
import { Link } from 'react-router-dom';
import { LEARN, LEARN_CATEGORIES, learnPath, readMinutes } from '../content/learn';

export const catName = (k) => (LEARN_CATEGORIES.find(([c]) => c === k) || [k, k])[1];

// Three article cards: title, one line, read time. Used under every loan page and calculator page, and on the hub.
export function ArticleCards({ slugs, headingLevel = 'h3' }) {
  const H = headingLevel;
  return (
    <ul className="r-acards">
      {slugs.filter((x) => LEARN[x]).map((x) => (
        <li key={x}>
          <Link className="r-acard" to={learnPath(x)}>
            <span className="r-acard__cat">{catName(LEARN[x].category)}</span>
            <H className="r-acard__t">{LEARN[x].title}</H>
            <span className="r-acard__line">{LEARN[x].line}</span>
            <span className="r-acard__time">{readMinutes(x)}-minute read</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function RelatedArticles({ slugs }) {
  if (!slugs || !slugs.length) return null;
  return (
    <section className="n-section r-sec r-sec--gray" aria-labelledby="h-related">
      <div className="n-wrap">
        <h2 id="h-related">Related articles</h2>
        <ArticleCards slugs={slugs.slice(0, 3)} />
      </div>
    </section>
  );
}
