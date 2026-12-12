import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ProgressBar } from '../../components/ui/Progress';
import { ASSESSMENT_QUESTIONS, ASSESSMENT_MODULES } from '../../data/mockData';
import './AssessmentsPage.css';

export function AssessmentsPage() {
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(() => {
    const initial = {};
    ASSESSMENT_QUESTIONS.forEach((q) => {
      initial[q.id] = q.defaultSelected;
    });
    return initial;
  });
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const currentQuestion = ASSESSMENT_QUESTIONS[questionIndex];
  const selectedOption = answers[currentQuestion.id];

  const handleSelectOption = (optId) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optId }));
  };

  const handlePrev = () => {
    setQuestionIndex((prev) => Math.max(0, prev - 1));
    setFeedbackMessage('');
  };

  const handleNext = () => {
    if (questionIndex < ASSESSMENT_QUESTIONS.length - 1) {
      setQuestionIndex((prev) => prev + 1);
      setFeedbackMessage('');
    } else {
      setFeedbackMessage(
        'Answer saved! Complete all 15 questions to update your Readiness Score.'
      );
    }
  };

  return (
    <AppShell title="Skill Assessment">
      {/* Active Assessment Question Card */}
      <Card as="section" radius="xl" className="assess-quiz-card">
        <div className="assess-quiz-head">
          <div className="assess-quiz-head__left">
            <Badge variant="indigo">In Progress</Badge>
            <div>
              <h2 className="text-headline-sm">{currentQuestion.moduleTitle}</h2>
              <p className="text-body-sm assess-quiz-head__sub tabular-nums">
                Question {currentQuestion.number} of {currentQuestion.total} · ~
                {currentQuestion.remainingMinutes} min remaining
              </p>
            </div>
          </div>

          <div className="assess-quiz-progress">
            <div className="assess-quiz-progress__labels text-label-sm tabular-nums">
              <span>Progress</span>
              <span>{currentQuestion.progress}%</span>
            </div>
            <ProgressBar
              value={currentQuestion.progress}
              color="indigo"
              size="sm"
            />
          </div>
        </div>

        <div className="assess-question-wrap">
          <p className="text-body-lg assess-question-text">
            {currentQuestion.prompt}
          </p>

          <div className="assess-options">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              return (
                <label
                  key={opt.id}
                  className={`assess-option ${
                    isSelected ? 'assess-option--selected' : ''
                  }`}
                >
                  <input
                    type="radio"
                    name={currentQuestion.id}
                    checked={isSelected}
                    onChange={() => handleSelectOption(opt.id)}
                    className="assess-option__radio"
                  />
                  <span className="text-body-md assess-option__label">
                    {opt.parts.map((part, idx) =>
                      part.type === 'code' ? (
                        <code
                          key={idx}
                          className={
                            isSelected ? 'inline-code-light' : 'inline-code'
                          }
                        >
                          {part.value}
                        </code>
                      ) : (
                        <span key={idx}>{part.value}</span>
                      )
                    )}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {feedbackMessage && (
          <div className="assess-toast" role="status">
            {feedbackMessage}
          </div>
        )}

        <div className="assess-quiz-footer">
          <Button
            variant="secondary"
            onClick={handlePrev}
            disabled={questionIndex === 0}
          >
            Previous
          </Button>
          <Button variant="primary" onClick={handleNext}>
            <span>Next Question</span>
            <ArrowRight size={18} strokeWidth={1.9} aria-hidden="true" />
          </Button>
        </div>
      </Card>

      {/* Available Role Assessments */}
      <section className="assess-track-section">
        <div className="assess-track-head">
          <h2 className="text-headline-md">Frontend Engineer Assessment Track</h2>
          <span className="text-body-sm assess-quiz-head__sub tabular-nums">
            3 of 5 modules verified
          </span>
        </div>

        <div className="assess-modules-grid">
          {ASSESSMENT_MODULES.map((mod) => (
            <Card key={mod.id} as="article" fullHeight className="assess-module-card">
              <div className="assess-module-card__top">
                <header className="assess-module-card__head">
                  <div>
                    <h3 className="text-title-md">{mod.title}</h3>
                    <p className="text-body-sm assess-quiz-head__sub tabular-nums">
                      {mod.subtitle}
                    </p>
                  </div>
                  <Badge variant={mod.badgeVariant}>{mod.badge}</Badge>
                </header>
                <p className="text-body-md assess-quiz-head__sub">
                  {mod.description}
                </p>
              </div>
              <footer className="assess-module-card__foot">
                <Button
                  variant={mod.actionVariant}
                  onClick={() =>
                    setFeedbackMessage(
                      `Loaded "${mod.title}" module preview above.`
                    )
                  }
                >
                  {mod.actionLabel}
                </Button>
              </footer>
            </Card>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
