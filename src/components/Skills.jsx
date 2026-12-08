import { skills } from '../data/content';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="section border-t border-line" aria-labelledby="skills-title">
      <div className="container-page">
        <h2 id="skills-title" className="section-title">Skills</h2>

        <Reveal as="dl" className="mt-14 divide-y divide-line border-y border-line">
          {skills.map(({ group, items }) => (
            <div key={group} className="grid gap-4 py-6 md:grid-cols-[14rem_1fr] md:items-center md:gap-8">
              <dt className="font-display text-xl font-semibold tracking-tight">{group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="chip !text-ink hover:border-signal hover:text-signal"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
