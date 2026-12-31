import React, { useEffect, useRef, useState } from 'react';
import Grade10to9 from './Grades/Grade_Gup_10to9';
import Grade9to8 from './Grades/Grade_Gup_9to8';
import Grade8to7 from './Grades/Grade_Gup_8to7';
import Grade7to6 from './Grades/Grade_Gup_7to6';
import Grade6to5 from './Grades/Grade_Gup_6to5';
import Grade5to4 from './Grades/Grade_Gup_5to4';
import Grade4to3 from './Grades/Grade_Gup_4to3';
import Grade3to2 from './Grades/Grade_Gup_3to2';
import Grade2to1 from './Grades/Grade_Gup_2to1';
import { grades, gradeOrder } from './Grades/gradeData';
import './Gradings.css';

const GRADE_COMPONENTS = {
  '10to9': Grade10to9,
  '9to8': Grade9to8,
  '8to7': Grade8to7,
  '7to6': Grade7to6,
  '6to5': Grade6to5,
  '5to4': Grade5to4,
  '4to3': Grade4to3,
  '3to2': Grade3to2,
  '2to1': Grade2to1,
};

const ordinal = (n) => {
  if (n === 1) return '1st';
  if (n === 2) return '2nd';
  if (n === 3) return '3rd';
  return `${n}th`;
};

function Gradings() {
  const [activeId, setActiveId] = useState('10to9');
  const activeIndex = gradeOrder.indexOf(activeId);
  const ActiveGrade = GRADE_COMPONENTS[activeId];
  const railRef = useRef(null);
  const itemRefs = useRef({});

  useEffect(() => {
    const rail = railRef.current;
    const item = itemRefs.current[activeId];
    if (!rail || !item) return;

    const railRect = rail.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();
    const target =
      rail.scrollLeft +
      (itemRect.left - railRect.left) -
      (rail.clientWidth - itemRect.width) / 2;

    rail.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }, [activeId]);

  const goToPrevious = () => {
    if (activeIndex > 0) {
      setActiveId(gradeOrder[activeIndex - 1]);
    }
  };

  const goToNext = () => {
    if (activeIndex < gradeOrder.length - 1) {
      setActiveId(gradeOrder[activeIndex + 1]);
    }
  };

  return (
    <div className="sectionPage gradings-page">
      <div className="gradings-shell">
        <div className="gradings-rail-head">
          <h2 className="gradings-rail-title">Gup Progression Pathway</h2>
          <div className="gradings-rail-nav">
            <button
              type="button"
              onClick={goToPrevious}
              disabled={activeIndex <= 0}
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={goToNext}
              disabled={activeIndex >= gradeOrder.length - 1}
            >
              Next →
            </button>
          </div>
        </div>

        <nav
          className="grade-rail"
          aria-label="Gup grading pathway"
          ref={railRef}
        >
          {gradeOrder.map((id) => {
            const grade = grades[id];
            const active = id === activeId;
            const railStyle = {
              '--rail-base': grade.beltTo.base,
              '--rail-stripe': grade.beltTo.stripe || grade.beltTo.base,
            };
            return (
              <button
                key={id}
                type="button"
                ref={(node) => {
                  itemRefs.current[id] = node;
                }}
                className={`grade-rail-item${active ? ' is-active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => setActiveId(id)}
              >
                <span
                  className={`grade-rail-belt${grade.beltTo.stripe ? ' is-striped' : ''}`}
                  style={railStyle}
                  aria-hidden="true"
                />
                <span className="grade-rail-text">
                  <strong>
                    {ordinal(grade.fromGup)} → {ordinal(grade.toGup)} Gup
                  </strong>
                  <small>{grade.beltTo.name}</small>
                </span>
              </button>
            );
          })}
        </nav>

        <ActiveGrade key={activeId} />
      </div>
    </div>
  );
}

export default Gradings;
