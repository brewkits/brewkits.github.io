import React, {useEffect, useState} from 'react';
import Head from '@docusaurus/Head';
import PrepThemeBar from './PrepThemeBar';
import registry from '@site/prep/registry.json';
import JdControls from './JdControls';

export const MASTERY_STORAGE_KEY = 'brewkits_prep_mastery_v1';

export type MasteryState = Record<string, boolean>;

export function readMastery(): MasteryState {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(MASTERY_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MasteryState) : {};
  } catch {
    return {};
  }
}

export function writeMastery(next: MasteryState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
}

type Level = 'Mid' | 'Senior' | 'Principal' | 'Mid → Principal' | 'Senior → Principal';
type Priority = 'P0 — Cốt lõi' | 'P1 — Điểm ăn tiền' | 'P2 — Mở rộng';

interface HeaderData {
  jdLabels: string[];
  roleLabels: string[];
  stacks: string[];
  level: Level;
  priority: Priority;
  readMinutes: number;
}

interface RegistryJdLite {
  id: string;
  shortName: string;
  status?: string;
  statusUpdatedAt?: string;
  cvVersion?: string | null;
  header?: {stacks: string[]; level: string; priority: string; readMinutes: number};
}

interface RegistryTopicLite {
  id: string;
  jds: string[];
  targetRoles?: string[];
  stacks: string[];
  level: string;
  priority: string;
  readMinutes: number;
}

const registryJds = registry.jds as RegistryJdLite[];
const registryTopics = registry.topics as RegistryTopicLite[];

/** Header data for a topic id, or for a JD page whose id is "jd-" + the JD's id. */
export function headerFromRegistry(id: string): HeaderData | null {
  const jdName = (jdId: string) => registryJds.find((j) => j.id === jdId)?.shortName ?? jdId;
  const topic = registryTopics.find((t) => t.id === id);
  if (topic) {
    return {
      jdLabels: topic.jds.map(jdName),
      roleLabels: topic.targetRoles ?? [],
      stacks: topic.stacks,
      level: topic.level as Level,
      priority: topic.priority as Priority,
      readMinutes: topic.readMinutes,
    };
  }
  const jd = registryJds.find((j) => `jd-${j.id}` === id);
  if (jd?.header) {
    return {
      jdLabels: [jd.shortName],
      roleLabels: [],
      stacks: jd.header.stacks,
      level: jd.header.level as Level,
      priority: jd.header.priority as Priority,
      readMinutes: jd.header.readMinutes,
    };
  }
  return null;
}

interface TopicHeaderProps {
  /** Topic id in prep/registry.json, or "jd-" + a JD id. The rest is read from the registry. */
  id: string;
  /** Overrides, for pages not in the registry yet. */
  jds?: string[];
  stacks?: string[];
  level?: Level;
  priority?: Priority;
  readMinutes?: number;
}

export default function TopicHeader({id, ...overrides}: TopicHeaderProps): React.ReactElement {
  const fromRegistry = headerFromRegistry(id);
  const jdLabels = overrides.jds ?? fromRegistry?.jdLabels ?? [];
  const roleLabels = overrides.jds ? [] : fromRegistry?.roleLabels ?? [];
  const stacks = overrides.stacks ?? fromRegistry?.stacks ?? [];
  const level = overrides.level ?? fromRegistry?.level ?? 'Senior → Principal';
  const priority = overrides.priority ?? fromRegistry?.priority ?? 'P0 — Cốt lõi';
  const readMinutes = overrides.readMinutes ?? fromRegistry?.readMinutes ?? 15;
  const pageJd = registryJds.find((j) => `jd-${j.id}` === id);
  const [mastered, setMastered] = useState(false);

  useEffect(() => {
    setMastered(Boolean(readMastery()[id]));
  }, [id]);

  const toggle = () => {
    const current = readMastery();
    const next = !Boolean(current[id]);
    current[id] = next;
    writeMastery(current);
    setMastered(next);
  };

  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow, noarchive" />
      </Head>
      <PrepThemeBar showBackToDashboard />
      <div className="prep-topic-header">
        <div className="prep-topic-meta">
          <span className="prep-badge prep-badge--priority">{priority}</span>
          <span className="prep-badge prep-badge--level">{level}</span>
          <span className="prep-badge prep-badge--time">~{readMinutes} phút ôn</span>
          {jdLabels.map((jd) => (
            <span key={jd} className="prep-badge prep-badge--jd">
              JD: {jd}
            </span>
          ))}
          {roleLabels.map((role) => (
            <span key={role} className="prep-badge prep-badge--jd">
              Vai trò: {role}
            </span>
          ))}
          {stacks.map((s) => (
            <span key={s} className="prep-badge prep-badge--stack">
              {s}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={toggle}
          className={`prep-mastery-btn ${mastered ? 'is-mastered' : ''}`}
          aria-pressed={mastered}
        >
          {mastered ? '✓ Đã nắm vững' : '○ Đánh dấu đã thuộc'}
        </button>
      </div>
      {pageJd && <JdControls jd={pageJd} />}
    </>
  );
}
