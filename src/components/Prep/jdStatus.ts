import registry from '@site/prep/registry.json';

/** Where you stand with a JD. Only "active" JDs get a downloadable CV on the next deploy. */
export type JdStatus = 'active' | 'done' | 'withdrawn';

export const JD_STATUS_LABEL: Record<JdStatus, string> = {
  active: 'Đang ứng tuyển',
  done: 'Đã xong',
  withdrawn: 'Ngừng ứng tuyển',
};

export const JD_STATUSES: JdStatus[] = ['active', 'done', 'withdrawn'];

/** Status changes made in this browser and not yet saved to prep/registry.json. */
export const JD_STATUS_STORAGE_KEY = 'brewkits_prep_jd_status_v1';

export const REGISTRY_EDIT_URL =
  'https://github.com/brewkits/brewkits.github.io/edit/main/prep/registry.json';

export interface JdLike {
  id: string;
  status?: string;
  statusUpdatedAt?: string;
  cvVersion?: string | null;
}

type Overrides = Record<string, {status: JdStatus; at: string}>;

export function readStatusOverrides(): Overrides {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(JD_STATUS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Overrides) : {};
  } catch {
    return {};
  }
}

export function writeStatusOverrides(next: Overrides): void {
  if (typeof window === 'undefined') return;
  try {
    if (Object.keys(next).length === 0) window.localStorage.removeItem(JD_STATUS_STORAGE_KEY);
    else window.localStorage.setItem(JD_STATUS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota errors
  }
}

export function savedStatus(jd: JdLike): JdStatus {
  return (JD_STATUSES as string[]).includes(jd.status ?? '') ? (jd.status as JdStatus) : 'active';
}

export function effectiveStatus(jd: JdLike, overrides: Overrides): JdStatus {
  return overrides[jd.id]?.status ?? savedStatus(jd);
}

const FILE_BASE = 'Nguyen-Tuan-Viet-CV';

/** Download links for the CV version a JD uses; the deploy builds them into static/cv-jd/. */
export function cvLinks(cvVersion: string): {pdf: string; docx: string} {
  const base = `/cv-jd/${cvVersion}/${FILE_BASE}-${cvVersion}`;
  return {pdf: `${base}.pdf`, docx: `${base}.docx`};
}

function today(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function overrideEntry(status: JdStatus): {status: JdStatus; at: string} {
  return {status, at: today()};
}

/** registry.json as it would read with this browser's status changes applied. */
export function registryWithOverrides(overrides: Overrides): string {
  const copy = JSON.parse(JSON.stringify(registry)) as typeof registry & {jds: JdLike[]};
  for (const jd of copy.jds) {
    const o = overrides[jd.id];
    if (o && o.status !== savedStatus(jd)) {
      jd.status = o.status;
      jd.statusUpdatedAt = o.at;
    }
  }
  (copy as {updatedAt: string}).updatedAt = today();
  return JSON.stringify(copy, null, 2) + '\n';
}

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  }
}
