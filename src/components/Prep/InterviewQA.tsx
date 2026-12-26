import React from 'react';

export interface QAItem {
  level: 'Mid' | 'Senior' | 'Principal';
  questionEn: string;
  questionVi: string;
  answer: string;
  trap?: string;
}

interface InterviewQAProps {
  items: QAItem[];
}

export default function InterviewQA({items}: InterviewQAProps): React.ReactElement {
  return (
    <div className="prep-qa-list">
      {items.map((item, idx) => (
        <details key={idx} className="prep-qa">
          <summary className="prep-qa__summary">
            <span className={`prep-qa__lvl prep-qa__lvl--${item.level.toLowerCase()}`}>
              {item.level}
            </span>
            <div className="prep-qa__questions">
              <div className="prep-qa__en">{item.questionEn}</div>
              <div className="prep-qa__vi">{item.questionVi}</div>
            </div>
          </summary>
          <div className="prep-qa__body">
            <p className="prep-qa__answer">{item.answer}</p>
            {item.trap && (
              <div className="prep-qa__trap">
                <strong>Bẫy follow-up hay gặp:</strong> {item.trap}
              </div>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
