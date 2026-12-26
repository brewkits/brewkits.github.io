import React, {useCallback, useEffect, useState} from 'react';
import {
  JD_STATUSES,
  JD_STATUS_LABEL,
  REGISTRY_EDIT_URL,
  copyText,
  cvLinks,
  effectiveStatus,
  overrideEntry,
  readStatusOverrides,
  registryWithOverrides,
  savedStatus,
  writeStatusOverrides,
  type JdLike,
  type JdStatus,
} from './jdStatus';

const CHANGE_EVENT = 'brewkits-prep-jd-status';

/** Status overrides kept in this browser, shared by every JdControls on the page. */
export function useJdStatusOverrides() {
  const [overrides, setOverrides] = useState<ReturnType<typeof readStatusOverrides>>({});
  useEffect(() => {
    const load = () => setOverrides(readStatusOverrides());
    load();
    window.addEventListener('storage', load);
    window.addEventListener(CHANGE_EVENT, load);
    return () => {
      window.removeEventListener('storage', load);
      window.removeEventListener(CHANGE_EVENT, load);
    };
  }, []);
  const setStatus = useCallback((jd: JdLike, status: JdStatus) => {
    const next = readStatusOverrides();
    if (status === savedStatus(jd)) delete next[jd.id];
    else next[jd.id] = overrideEntry(status);
    writeStatusOverrides(next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);
  return {overrides, setStatus};
}

interface Props {
  jd: JdLike;
  /** Show the CV download buttons (when the JD is active and has a CV version). */
  showCv?: boolean;
}

export default function JdControls({jd, showCv = true}: Props): React.ReactElement {
  const {overrides, setStatus} = useJdStatusOverrides();
  const status = effectiveStatus(jd, overrides);
  const pending = overrides[jd.id] !== undefined;
  const links = jd.cvVersion ? cvLinks(jd.cvVersion) : null;
  const cvLive = savedStatus(jd) === 'active';

  return (
    <div className={`prep-jd-controls prep-jd-controls--${status}`}>
      <div className="prep-jd-controls__row" role="group" aria-label="Trạng thái JD">
        {JD_STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            className={`prep-status-btn ${status === s ? 'is-active' : ''}`}
            aria-pressed={status === s}
            onClick={() => setStatus(jd, s)}
          >
            {JD_STATUS_LABEL[s]}
          </button>
        ))}
      </div>
      {showCv && links && (
        <div className="prep-jd-controls__row">
          {status === 'active' && cvLive ? (
            <>
              <a className="prep-mini-btn prep-mini-btn--primary" href={links.pdf} download>
                Tải CV cho JD này (PDF)
              </a>
              <a className="prep-mini-btn" href={links.docx} download>
                Word
              </a>
            </>
          ) : (
            <span className="prep-jd-controls__note">
              {status === 'active'
                ? 'CV cho JD này có sau lần deploy tới.'
                : 'JD không còn ở trạng thái đang ứng tuyển: lần deploy tới gỡ file CV riêng của JD này.'}
            </span>
          )}
        </div>
      )}
      {pending && <SavePanel />}
    </div>
  );
}

/** Explains that a change lives only in this browser and offers the GitHub step that saves it. */
function SavePanel(): React.ReactElement {
  const {overrides} = useJdStatusOverrides();
  const [copied, setCopied] = useState<boolean | null>(null);
  const save = async () => {
    const ok = await copyText(registryWithOverrides(overrides));
    setCopied(ok);
    window.open(REGISTRY_EDIT_URL, '_blank', 'noopener');
  };
  const discard = () => {
    writeStatusOverrides({});
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };
  return (
    <div className="prep-jd-controls__save">
      <span>
        Trạng thái mới mới chỉ lưu trong trình duyệt này. Để lưu cho mọi nơi, bấm nút dưới: trang sẽ chép
        <code> prep/registry.json </code>
        đã đổi và mở trình sửa của GitHub; dán đè nội dung cũ rồi commit vào <code>main</code>.
      </span>
      <div className="prep-jd-controls__row">
        <button type="button" className="prep-mini-btn prep-mini-btn--primary" onClick={save}>
          Chép &amp; mở GitHub
        </button>
        <button type="button" className="prep-mini-btn" onClick={discard}>
          Bỏ thay đổi
        </button>
      </div>
      {copied === false && <span className="prep-jd-controls__note">Không chép được tự động; hãy thử lại.</span>}
      {copied === true && <span className="prep-jd-controls__note">Đã chép. Dán vào trang GitHub vừa mở.</span>}
    </div>
  );
}
