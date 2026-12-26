import React, {useState} from 'react';

export interface ProofItem {
  project: string;
  category: 'LAM' | 'BrewKits OSS' | 'Base Project' | 'Dự án cty cũ';
  visibility: 'OSS Public' | 'Sanitized';
  refPath: string;
  publicUrl?: string;
  problem: string;
  solution: string;
  impact?: string;
  snippet?: string;
}

interface ProjectProofProps {
  title?: string;
  items: ProofItem[];
}

export default function ProjectProof({
  title = 'Kinh nghiệm thực tế & Đối chiếu Code dự án của bạn',
  items,
}: ProjectProofProps): React.ReactElement {
  const [active, setActive] = useState(0);
  const current = items[active] ?? items[0];

  if (!current) return <></>;

  return (
    <section className="prep-proof">
      <div className="prep-proof__top">
        <span className="prep-proof__eyebrow">REAL PROJECT PROOF</span>
        <h3 className="prep-proof__title">{title}</h3>
      </div>

      {items.length > 1 && (
        <div className="prep-proof__tabs" role="tablist">
          {items.map((item, idx) => (
            <button
              key={`${item.project}-${idx}`}
              type="button"
              role="tab"
              aria-selected={idx === active}
              className={`prep-proof__tab ${idx === active ? 'is-active' : ''}`}
              onClick={() => setActive(idx)}
            >
              <span className="prep-proof__tab-cat">{item.category}</span>
              <span>{item.project}</span>
            </button>
          ))}
        </div>
      )}

      <div className="prep-proof__body">
        <div className="prep-proof__header">
          <div className="prep-proof__meta">
            <span
              className={`prep-badge ${
                current.visibility === 'OSS Public'
                  ? 'prep-badge--oss'
                  : 'prep-badge--sanitized'
              }`}
            >
              {current.visibility === 'OSS Public' ? 'OSS Public' : 'Sanitized (IP/NDA Safe)'}
            </span>
            <code className="prep-proof__ref">{current.refPath}</code>
          </div>
          {current.publicUrl && (
            <a
              href={current.publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="prep-proof__link"
            >
              Xem trên GitHub →
            </a>
          )}
        </div>

        <div className="prep-proof__grid">
          <div className="prep-proof__box">
            <strong>Bài toán thực tế gặp phải</strong>
            <p>{current.problem}</p>
          </div>
          <div className="prep-proof__box">
            <strong>Giải pháp đã triển khai</strong>
            <p>{current.solution}</p>
          </div>
        </div>

        {current.impact && (
          <div className="prep-proof__impact">
            <strong>Kết quả / Bài học rút ra:</strong> {current.impact}
          </div>
        )}

        {current.snippet && (
          <pre className="prep-proof__code">
            <code>{current.snippet}</code>
          </pre>
        )}
      </div>
    </section>
  );
}
