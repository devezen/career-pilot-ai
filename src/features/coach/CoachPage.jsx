import { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { AppShell } from '../../components/layout/AppShell';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { Avatar } from '../../components/ui/Avatar';
import {
  STUDENT_PROFILE,
  INITIAL_COACH_MESSAGES,
  QUICK_COACH_PROMPTS,
} from '../../data/mockData';
import './CoachPage.css';

const COACH_AUTO_REPLIES = {
  'Draft resume bullet for this repo':
    'Here is an ATS-ready bullet: "Engineered campus-map-ui in React and TypeScript with modular route state and Vitest + MSW integration tests, improving UI search reliability across 38+ student workflows."',
  'Start 15-min mock interview':
    'Mock Interview Question 1/3: In campus-map-ui, how did you structure state between the search filter bar and map canvas so re-renders stayed fast as listings grew?',
};

export function CoachPage() {
  const [messages, setMessages] = useState(INITIAL_COACH_MESSAGES);
  const [draft, setDraft] = useState('');
  const nextIdRef = useRef(3);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userSeq = nextIdRef.current++;
    const botSeq = nextIdRef.current++;

    const userMsg = {
      id: `user-${userSeq}`,
      sender: 'user',
      text: trimmed,
    };

    const replyText =
      COACH_AUTO_REPLIES[trimmed] ||
      `Based on your ${STUDENT_PROFILE.readinessScore}% Readiness Score and @${STUDENT_PROFILE.githubHandle} activity, focus next on adding Vitest integration tests and highlighting measurable impact in your bullet points.`;

    const botMsg = {
      id: `coach-${botSeq}`,
      sender: 'coach',
      paragraphs: [replyText],
      actions: [],
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setDraft('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(draft);
  };

  return (
    <AppShell title="AI Career Coach">
      <div className="coach-grid">
        {/* Chat Area */}
        <section className="coach-chat-col coach-chat-card">
          <header className="coach-chat-head">
            <div className="coach-chat-head__left">
              <Avatar
                src={STUDENT_PROFILE.coachAvatarUrl}
                alt="CareerPilot AI Coach"
                fallback="AI"
                size="lg"
                shape="square"
              />
              <div>
                <h2 className="text-title-md">Pilot Coach · Frontend Track</h2>
                <p className="text-body-sm coach-sub">
                  Context: @{STUDENT_PROFILE.githubHandle} GitHub ·{' '}
                  {STUDENT_PROFILE.readinessScore}% Readiness Score
                </p>
              </div>
            </div>
            <Badge variant="indigo">Resume &amp; Repo Mode</Badge>
          </header>

          <div className="coach-messages">
            {messages.map((msg) =>
              msg.sender === 'user' ? (
                <div key={msg.id} className="coach-msg-user-wrap">
                  <div className="coach-msg-user">
                    <p className="text-body-md">{msg.text}</p>
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="coach-msg-bot-wrap">
                  <Avatar
                    src={STUDENT_PROFILE.coachAvatarUrl}
                    alt="Coach"
                    fallback="AI"
                    size="sm"
                    shape="square"
                  />
                  <div className="coach-msg-bot">
                    {msg.id === 'msg-2' ? (
                      <>
                        <p className="text-body-md">
                          Your <span className="inline-code-light">campus-map-ui</span>{' '}
                          repo already shows strong React &amp; TypeScript fundamentals,
                          which puts you at a{' '}
                          <strong className="tabular-nums">92% match</strong>.
                        </p>
                        <p className="text-body-md">
                          The fastest win before applying is adding{' '}
                          <strong>5 integration tests</strong> for your search filter
                          and route state using Vitest + MSW. That directly addresses
                          your <span className="tabular-nums">52%</span> Testing score
                          and gives interviewers a concrete quality signal.
                        </p>
                      </>
                    ) : (
                      msg.paragraphs.map((p, idx) => (
                        <p key={idx} className="text-body-md">
                          {p}
                        </p>
                      ))
                    )}

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="coach-msg-bot__actions">
                        {msg.actions.map((action) => (
                          <button
                            key={action}
                            type="button"
                            onClick={() => sendMessage(action)}
                            className="coach-chip-btn"
                          >
                            {action}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            )}
          </div>

          <form className="coach-composer" onSubmit={handleSubmit}>
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask about resume bullets, GitHub feedback, or interview prep..."
              className="coach-composer__input"
              aria-label="Message AI Career Coach"
            />
            <Button type="submit" variant="indigo">
              <Send size={18} strokeWidth={1.9} aria-hidden="true" />
              <span>Send</span>
            </Button>
          </form>
        </section>

        {/* Coach Prompts & Session Context */}
        <aside className="coach-aside-col coach-aside">
          <Card compact radius="xl" className="coach-prompts-card">
            <h2 className="text-title-md">Quick Coaching Prompts</h2>
            {QUICK_COACH_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="coach-prompt-btn"
              >
                {prompt}
              </button>
            ))}
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
