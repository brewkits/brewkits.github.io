import React, {useEffect, useMemo, useState} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {readMastery, writeMastery, type MasteryState} from './TopicHeader';
import PrepThemeBar from './PrepThemeBar';
import JdControls, {useJdStatusOverrides} from './JdControls';
import {JD_STATUS_LABEL, effectiveStatus} from './jdStatus';
import registry from '@site/prep/registry.json';

interface RegistryJD {
  id: string;
  company: string;
  role: string;
  location: string;
  addedAt: string;
  docPath: string;
  topicIds: string[];
  shortName: string;
  cvVersion?: string | null;
  gaps?: string[];
  status?: string;
  statusUpdatedAt?: string;
}

interface RegistryTopic {
  id: string;
  title: string;
  pillar: string;
  path: string;
  jds: string[];
  stacks: string[];
  projects: string[];
  priority: string;
  status: 'deep' | 'planned';
  level: string;
  readMinutes: number;
  targetRoles?: string[];
}

const jds = registry.jds as RegistryJD[];
const topics = registry.topics as RegistryTopic[];

export default function PrepDashboard(): React.ReactElement {
  const [mastery, setMastery] = useState<MasteryState>({});
  const [selectedJd, setSelectedJd] = useState<string>('ALL');
  const [selectedStack, setSelectedStack] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const {overrides} = useJdStatusOverrides();
  const orderedJds = useMemo(
    () => [...jds].sort((a, b) => Number(effectiveStatus(b, overrides) === 'active') - Number(effectiveStatus(a, overrides) === 'active')),
    [overrides],
  );
  const activeJds = jds.filter((jd) => effectiveStatus(jd, overrides) === 'active').length;

  useEffect(() => {
    setMastery(readMastery());
  }, []);

  const allStacks = useMemo(() => {
    const s = new Set<string>();
    topics.forEach((t) => t.stacks.forEach((st) => s.add(st)));
    return ['ALL', ...Array.from(s)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return topics.filter((t) => {
      if (selectedJd !== 'ALL' && !t.jds.includes(selectedJd)) return false;
      if (selectedStack !== 'ALL' && !t.stacks.includes(selectedStack)) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.pillar.toLowerCase().includes(q) ||
        t.stacks.some((s) => s.toLowerCase().includes(q)) ||
        t.projects.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [selectedJd, selectedStack, query]);

  const masteredCount = topics.filter((t) => mastery[t.id]).length;
  const pct = topics.length > 0 ? Math.round((masteredCount / topics.length) * 100) : 0;

  const toggleTopic = (id: string) => {
    const next = {...mastery, [id]: !mastery[id]};
    writeMastery(next);
    setMastery(next);
  };

  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow, noarchive" />
      </Head>

      <PrepThemeBar showBackToDashboard={false} />

      <div className="prep-dash">
        <div className="prep-dash__hero">
          <div className="prep-dash__stats">
            <div className="prep-stat">
              <span className="prep-stat__val">{topics.length}</span>
              <span className="prep-stat__lbl">Chuyên đề chuyên sâu</span>
            </div>
            <div className="prep-stat">
              <span className="prep-stat__val">
                {activeJds}/{jds.length}
              </span>
              <span className="prep-stat__lbl">JD đang ứng tuyển</span>
            </div>
            <div className="prep-stat">
              <span className="prep-stat__val">
                {masteredCount}/{topics.length} ({pct}%)
              </span>
              <span className="prep-stat__lbl">Tiến độ đã nắm vững</span>
            </div>
          </div>

          <div className="prep-progress-bar" aria-label="Mastery progress">
            <div className="prep-progress-bar__fill" style={{width: `${pct}%`}} />
          </div>
        </div>

        <section className="prep-dash__cv">
          <h2>CV</h2>
          <p>
            Một nguồn duy nhất là <code>tools/cv/cv.json</code>. Mỗi JD dùng một phiên bản chỉ ghi phần khác với CV chung
            (tiêu đề, tóm tắt, ý bật/tắt, câu viết lại), nên sửa CV chung là mọi bản theo JD đổi theo ở lần deploy sau. File
            PDF và Word của từng JD chỉ được build khi JD đang ở trạng thái <strong>Đang ứng tuyển</strong>.
          </p>
          <div className="prep-jd-card__actions">
            <a className="prep-mini-btn prep-mini-btn--primary" href="/cv">
              CV chung (/cv)
            </a>
            <a className="prep-mini-btn" href="/cv-studio.html">
              Sửa trong CV Studio
            </a>
          </div>
        </section>

        <section className="prep-dash__jds">
          <h2>Kho JD đã nạp (Incremental Roadmap)</h2>
          <div className="prep-jd-grid">
            {orderedJds.map((jd) => {
              const jdTopics = topics.filter((t) => jd.topicIds.includes(t.id));
              const jdDone = jdTopics.filter((t) => mastery[t.id]).length;
              const status = effectiveStatus(jd, overrides);
              return (
                <div key={jd.id} className={`prep-jd-card prep-jd-card--${status}`}>
                  <div className="prep-jd-card__head">
                    <strong>
                      {jd.company} — {jd.role}
                    </strong>
                    <span className={`prep-badge prep-badge--status prep-badge--${status}`}>{JD_STATUS_LABEL[status]}</span>
                  </div>
                  <div className="prep-jd-card__sub">
                    {jd.location} · nạp {jd.addedAt}
                  </div>
                  {status === 'active' && jd.gaps && jd.gaps.length > 0 && (
                    <ul className="prep-jd-card__gaps">
                      {jd.gaps.map((g) => (
                        <li key={g}>{g}</li>
                      ))}
                    </ul>
                  )}
                  <JdControls jd={jd} />
                  <div className="prep-jd-card__foot">
                    <span>
                      Độ phủ: <strong>{jdTopics.length}</strong> bài · Đã thuộc{' '}
                      <strong>
                        {jdDone}/{jdTopics.length}
                      </strong>
                    </span>
                    <div className="prep-jd-card__actions">
                      <button
                        type="button"
                        className="prep-mini-btn"
                        onClick={() => setSelectedJd(selectedJd === jd.id ? 'ALL' : jd.id)}
                      >
                        {selectedJd === jd.id ? 'Bỏ lọc' : 'Lọc theo JD này'}
                      </button>
                      <Link to={jd.docPath} className="prep-mini-btn prep-mini-btn--primary">
                        Xem Gap Analysis →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="prep-dash__filters">
          <input
            id="prep-search"
            name="prep-search"
            type="search"
            className="prep-search"
            placeholder="Tìm theo chủ đề, công nghệ (Compose, Media3, GLSL, WorkManager...) hoặc tên project (LAM, KRelay, kmp_base...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <div className="prep-pill-row">
            <span className="prep-pill-label">Lọc theo JD:</span>
            <button
              type="button"
              className={`prep-pill ${selectedJd === 'ALL' ? 'is-active' : ''}`}
              onClick={() => setSelectedJd('ALL')}
            >
              Tất cả ({topics.length})
            </button>
            {jds.map((jd) => (
              <button
                key={jd.id}
                type="button"
                className={`prep-pill ${selectedJd === jd.id ? 'is-active' : ''}`}
                onClick={() => setSelectedJd(jd.id)}
              >
                {jd.company} ({jd.topicIds.length})
              </button>
            ))}
          </div>

          <div className="prep-pill-row">
            <span className="prep-pill-label">Lọc theo Stack:</span>
            {allStacks.map((st) => (
              <button
                key={st}
                type="button"
                className={`prep-pill ${selectedStack === st ? 'is-active' : ''}`}
                onClick={() => setSelectedStack(st)}
              >
                {st === 'ALL' ? 'Tất cả Stack' : st}
              </button>
            ))}
          </div>
        </section>

        <section className="prep-topic-grid">
          {filtered.map((t) => {
            const done = Boolean(mastery[t.id]);
            return (
              <div key={t.id} className={`prep-card ${done ? 'is-done' : ''}`}>
                <div className="prep-card__top">
                  <span className="prep-card__pillar">{t.pillar}</span>
                  <button
                    type="button"
                    className={`prep-check ${done ? 'is-done' : ''}`}
                    onClick={() => toggleTopic(t.id)}
                    title="Đánh dấu đã nắm vững"
                  >
                    {done ? '✓ Đã thuộc' : '○ Đang ôn'}
                  </button>
                </div>
                <Link to={t.path} className="prep-card__title">
                  {t.title}
                </Link>
                <div className="prep-card__tags">
                  {t.stacks.map((s) => (
                    <span key={s} className="prep-badge prep-badge--stack">
                      {s}
                    </span>
                  ))}
                </div>
                <div className="prep-card__projects">
                  <span>Ánh xạ dự án: </span>
                  <strong>{t.projects.join(' · ')}</strong>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </>
  );
}
