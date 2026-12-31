import React, { useEffect, useState } from 'react';
import {
  FaBolt,
  FaBookOpen,
  FaBrain,
  FaBullseye,
  FaClipboardList,
  FaDumbbell,
  FaFire,
  FaFistRaised,
  FaHandPaper,
  FaHandRock,
  FaHands,
  FaRunning,
  FaShieldAlt,
  FaShoePrints,
  FaUsers,
  FaWind,
} from 'react-icons/fa';
import './GradePage.css';

const SECTION_META = {
  fitness: { icon: FaDumbbell, tone: 'crimson' },
  movement: { icon: FaShoePrints, tone: 'blue' },
  technique: { icon: FaBolt, tone: 'amber' },
  hyungs: { icon: FaBookOpen, tone: 'violet' },
  steps: { icon: FaUsers, tone: 'crimson' },
  selfDefence: { icon: FaShieldAlt, tone: 'green' },
  tertiary: { icon: FaClipboardList, tone: 'slate' },
  grappling: { icon: FaHandRock, tone: 'violet' },
  knowledge: { icon: FaBrain, tone: 'teal' },
  breaking: { icon: FaFire, tone: 'red' },
  sparring: { icon: FaFistRaised, tone: 'red' },
  selection: { icon: FaBullseye, tone: 'blue' },
  breathing: { icon: FaWind, tone: 'teal' },
  grapplingSelections: { icon: FaHands, tone: 'violet' },
};

const WIDE_TYPES = new Set([
  'steps',
  'selfDefence',
  'tertiary',
  'grappling',
  'knowledge',
  'breathing',
  'grapplingSelections',
]);

const ordinal = (n) => {
  if (n === 1) return '1st';
  if (n === 2) return '2nd';
  if (n === 3) return '3rd';
  return `${n}th`;
};

function BeltSwatch({ belt, small = false }) {
  const style = {
    '--belt-base': belt.base,
    '--belt-stripe': belt.stripe || belt.base,
  };
  return (
    <span
      className={`belt-swatch${belt.stripe ? ' belt-swatch--striped' : ''}${small ? ' belt-swatch--small' : ''}`}
      style={style}
      aria-hidden="true"
    />
  );
}

function BulletList({ items, multi = false }) {
  return (
    <ul className={`grade-bullet-list${multi ? ' is-multi' : ''}`}>
      {items.map((item, index) => (
        <li key={`${item}-${index}`}>
          <span className="bullet-dot" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function FitnessBody({ section }) {
  return (
    <>
      <p className="grade-card-note">{section.note}</p>
      <div className="fitness-grid">
        {section.items.map((item) => (
          <div className="fitness-item" key={item.name}>
            <span className="fitness-value">{item.value}</span>
            <span className="fitness-name">{item.name}</span>
          </div>
        ))}
      </div>
    </>
  );
}

function KnowledgeBody({ items }) {
  return (
    <div className="knowledge-grid">
      {items.map((item, index) => (
        <article className="knowledge-item" key={`${item.q}-${index}`}>
          <div className="knowledge-q">
            <span className="knowledge-index">{String(index + 1).padStart(2, '0')}</span>
            <h4>{item.q}</h4>
          </div>
          <div className="knowledge-a">
            {Array.isArray(item.a) ? (
              <ul>
                {item.a.map((line, i) => (
                  <li key={`${line}-${i}`}>{line}</li>
                ))}
              </ul>
            ) : (
              <p>{item.a}</p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function StepsBody({ items }) {
  return (
    <div className="steps-list">
      {items.map((item, index) => {
        const isString = typeof item === 'string';
        const title = isString ? null : item.title;
        const text = isString ? item : item.text;
        return (
          <article className="step-item" key={`${text.slice(0, 30)}-${index}`}>
            <span className="step-number">{index + 1}</span>
            <div className="step-content">
              {title && <h4>{title}</h4>}
              <p>{text}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function SelfDefenceBody({ items }) {
  return (
    <div className="detail-grid">
      {items.map((item) => (
        <article className="detail-item" key={item.title}>
          <h4>{item.title}</h4>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

function TertiaryBody({ groups }) {
  return (
    <div className="tertiary-grid">
      {groups.map((group) => (
        <div className="tertiary-group" key={group.title}>
          <h4>{group.title}</h4>
          <ul>
            {group.items.map((item, index) => (
              <li key={`${item}-${index}`}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function GrapplingBody({ items }) {
  return (
    <div className="detail-grid">
      {items.map((item) => (
        <article className="detail-item" key={item.title}>
          <h4>{item.title}</h4>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

function BreathingBody({ items }) {
  return (
    <div className="breathing-grid">
      {items.map((item, index) => (
        <article className="breathing-item" key={item.title}>
          <span className="breathing-number">{index + 1}</span>
          <div>
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function SectionBody({ section }) {
  switch (section.type) {
    case 'fitness':
      return <FitnessBody section={section} />;
    case 'knowledge':
      return <KnowledgeBody items={section.items} />;
    case 'steps':
      return <StepsBody items={section.items} />;
    case 'selfDefence':
      return <SelfDefenceBody items={section.items} />;
    case 'tertiary':
      return <TertiaryBody groups={section.groups} />;
    case 'grappling':
      return <GrapplingBody items={section.items} />;
    case 'breathing':
      return <BreathingBody items={section.items} />;
    case 'grapplingSelections':
      return (
        <ul className="selection-list">
          {section.items.map((item) => (
            <li key={item}>
              <FaHandPaper aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'sparring':
    case 'selection':
      return <p className="selection-callout">{section.note || section.text}</p>;
    case 'movement':
    case 'technique':
    case 'hyungs':
    case 'breaking':
      return <BulletList items={section.items} multi={section.items.length > 10} />;
    default:
      return null;
  }
}

function SectionCard({ section }) {
  const meta = SECTION_META[section.type] || { icon: FaRunning, tone: 'slate' };
  const Icon = meta.icon;
  const isWide = WIDE_TYPES.has(section.type);
  return (
    <section
      className={`grade-card grade-card--${section.type}${isWide ? ' grade-card--wide' : ''}`}
    >
      <header className="grade-card-head">
        <span className={`grade-card-icon tone-${meta.tone}`}>
          <Icon aria-hidden="true" />
        </span>
        <div className="grade-card-heading">
          <h3>{section.title}</h3>
          {section.timeLimit && (
            <span className="grade-card-badge">{section.timeLimit}</span>
          )}
        </div>
      </header>
      <SectionBody section={section} />
    </section>
  );
}

export default function GradePage({ grade }) {
  const [optionIndex, setOptionIndex] = useState(0);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    setOptionIndex(0);
    setStageIndex(0);
  }, [grade.id]);

  const currentOption = grade.options[optionIndex] || grade.options[0];
  const currentStage =
    currentOption.stages[stageIndex] || currentOption.stages[0];

  const selectOption = (index) => {
    setOptionIndex(index);
    setStageIndex(0);
  };

  return (
    <article className="grade-page">
      <header className="grade-hero">
        <div className="grade-hero-main">
          <div>
            <p className="grade-eyebrow">
              Worldwide Tang Soo (Soo Bahk) Do Union
            </p>
            <h1>
              {ordinal(grade.fromGup)} Gup <span className="grade-arrow">→</span>{' '}
              {ordinal(grade.toGup)} Gup
            </h1>
            <p className="grade-hero-subtitle">Promotion Requirements</p>
          </div>
          <div className="grade-session-badge">
            <strong>{grade.sessions}</strong>
            <span>hour-sessions</span>
          </div>
        </div>

        <div className="grade-belt-path" aria-label="Belt progression">
          <div className="grade-belt-step">
            <BeltSwatch belt={grade.beltFrom} />
            <span>{grade.beltFrom.name}</span>
          </div>
          <span className="grade-belt-arrow" aria-hidden="true">
            →
          </span>
          <div className="grade-belt-step grade-belt-step--target">
            <BeltSwatch belt={grade.beltTo} />
            <span>{grade.beltTo.name}</span>
          </div>
        </div>

        <div className="grade-info-grid">
          <p className="grade-info-eligibility">
            To qualify for this grading, candidates must have attended class for
            a period of not less than{' '}
            <strong>{grade.sessions} hour-sessions</strong> before taking their
            next grading.
          </p>
          <p className="grade-info-muted">{grade.uniformNote}</p>
          <p className="grade-info-pathway">{grade.pathwayNote}</p>
        </div>
      </header>

      <div className="grade-controls">
        {grade.options.length > 1 ? (
          <div
            className="option-switch"
            role="tablist"
            aria-label="Assessment pathway"
          >
            {grade.options.map((option, index) => {
              const active = index === optionIndex;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`option-switch-btn${active ? ' is-active' : ''}`}
                  onClick={() => selectOption(index)}
                >
                  <span className="option-switch-kicker">{option.label}</span>
                  <span className="option-switch-title">{option.title}</span>
                  <span className="option-switch-summary">{option.summary}</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="option-single">
            <span className="option-switch-kicker">{currentOption.label}</span>
            <strong>{currentOption.title}</strong>
            <span>{currentOption.summary}</span>
          </div>
        )}

        <div
          className="stage-stepper"
          role="tablist"
          aria-label={`${currentOption.label} stages`}
        >
          {currentOption.stages.map((stage, index) => {
            const active = index === stageIndex;
            return (
              <button
                key={`${stage.label}-${index}`}
                type="button"
                role="tab"
                aria-selected={active}
                className={`stage-tab${active ? ' is-active' : ''}`}
                onClick={() => setStageIndex(index)}
              >
                <span className="stage-tab-number">{index + 1}</span>
                <span className="stage-tab-text">
                  <span className="stage-tab-label">{stage.label}</span>
                  <span className="stage-tab-sub">{stage.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="grade-stage-content"
        key={`${grade.id}-${currentOption.id}-${stageIndex}`}
      >
        {currentStage.sections.map((section, index) => (
          <SectionCard key={`${section.type}-${section.title}-${index}`} section={section} />
        ))}
      </div>

      <details className="grading-order-details">
        <summary>
          <span className="grading-order-icon" aria-hidden="true">
            <FaClipboardList />
          </span>
          <span>
            <strong>Order of Grading</strong>
            <small>{grade.orderOfGrading.length} steps</small>
          </span>
        </summary>
        <ol className="grading-order-list">
          {grade.orderOfGrading.map((item, index) => (
            <li key={item}>
              <span>{index + 1}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </details>
    </article>
  );
}
