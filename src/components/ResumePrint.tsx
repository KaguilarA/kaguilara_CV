import React from 'react';
import { CERTIFICATIONS, EXPERIENCES, OPEN_SOURCE_LIBRARIES, PERSONAL_INFO } from '../data/resumeData';
import printResume from '../data/printResume.json';
import { useLanguage, useTranslate } from '../i18n';

// The PDF is an edited selection document; the web portfolio keeps the full detail.
const employment = EXPERIENCES.filter(experience => experience.type !== 'Project Work' && experience.id in printResume.experienceHighlights);
const machetico = EXPERIENCES.find(experience => experience.id === 'machetico')!;
const library = machetico.projects?.find(project => project.id === 'machetico-ui');
const highlights = printResume.experienceHighlights;
type PrintExperienceId = keyof typeof highlights;

export const ResumePrint: React.FC = () => {
  const { language } = useLanguage();
  const t = useTranslate();
  const labels = language === 'es'
    ? { skills: 'COMPETENCIAS TÉCNICAS', experience: 'EXPERIENCIA PROFESIONAL', source: 'CÓDIGO ABIERTO', education: 'FORMACIÓN Y CERTIFICACIONES', languages: 'IDIOMAS', portfolio: 'Portafolio', docs: 'Documentación' }
    : { skills: 'TECHNICAL SKILLS', experience: 'PROFESSIONAL EXPERIENCE', source: 'OPEN SOURCE', education: 'EDUCATION & CERTIFICATIONS', languages: 'LANGUAGES', portfolio: 'Portfolio', docs: 'Documentation' };

  const renderExperience = (experience: typeof machetico) => (
    <div className="resume-experience" key={experience.id}>
      <div className="resume-entry-heading">
        <h3>{experience.company}</h3>
        <time>{t(experience.period)}</time>
      </div>
      <p className="resume-position">{t(experience.role)}{experience.id === 'machetico' && <span className="resume-project-type"> · {language === 'es' ? 'Desarrollo independiente' : 'Independent development'}</span>}</p>
      <ul>
        {highlights[experience.id as PrintExperienceId][language].map(highlight => <li key={highlight}>{highlight}</li>)}
      </ul>
      {experience.id === 'machetico' && library?.links && (
        <p className="resume-links"><strong>machetico-ui:</strong>{' '}
          {library.links.map((link, index) => <React.Fragment key={link.label}>
            {index > 0 && ' · '}<a href={link.url}>{link.label === 'Documentation' ? labels.docs : link.label}</a>
          </React.Fragment>)}
        </p>
      )}
    </div>
  );

  return (
    <article id="resume-print" aria-hidden="true">
      <header className="resume-header">
        <h1>{PERSONAL_INFO.name}</h1>
        <p className="resume-role">{printResume.title[language]}</p>
        <p className="resume-contact">San José, Costa Rica · {PERSONAL_INFO.phone} · <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a><br />
          <a href={PERSONAL_INFO.linkedin}>linkedin.com/in/kaguilara</a> · <a href={PERSONAL_INFO.github}>github.com/KaguilarA</a> · <a href="https://kaguilara.github.io/kaguilara_CV/">{labels.portfolio}</a>
        </p>
        <p className="resume-summary">{printResume.summary[language]}</p>
      </header>

      <section className="resume-section">
        <h2>{labels.skills}</h2>
        <div className="resume-competencies">
          {printResume.skills.map(group => <p key={group.label.en}><strong>{group.label[language]}:</strong> {language === 'es' && group.itemsEs ? group.itemsEs : group.items}</p>)}
        </div>
      </section>

      <section className="resume-section">
        <h2>{labels.experience}</h2>
        {renderExperience(machetico)}
        {employment.map(renderExperience)}
      </section>

      <section className="resume-section resume-open-source">
        <h2>{labels.source}</h2>
        <p>{language === 'es' ? 'Autor de ' : 'Author of '}
          {OPEN_SOURCE_LIBRARIES.map((item, index) => <React.Fragment key={item.id}>
            {index > 0 && ' · '}<a href={item.npmUrl}>{item.name}</a>{' '}
            ({item.id === 'owl-expressjs-utils' ? (language === 'es' ? 'utilidades Express/MongoDB' : 'Express/MongoDB utilities') : 'JavaScript/TypeScript signals'})
          </React.Fragment>)}.
        </p>
      </section>

      <section className="resume-section resume-education">
        <h2>{labels.education}</h2>
        <ul>{printResume.certificationTitles.map(title => {
          const certification = CERTIFICATIONS.find(item => item.title === title)!;
          return <li key={title}>{certification.credentialUrl ? <a href={certification.credentialUrl}>{t(title)}</a> : t(title)} · {certification.issuer} · {certification.year}</li>;
        })}</ul>
      </section>

      <section className="resume-section resume-languages">
        <h2>{labels.languages}</h2>
        <p>{PERSONAL_INFO.languages.map(item => `${language === 'es' ? (item.name === 'Spanish' ? 'Español' : 'Inglés') : item.name}: ${t(item.proficiency)}`).join(' · ')}</p>
      </section>
    </article>
  );
};
