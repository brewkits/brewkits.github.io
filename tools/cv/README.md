# CV pages (brewkits.dev/cv and CV Studio)

`cv.json` in this folder is the one source for the CV. `build.py` turns it into:

- `static/cv.html`, the public CV at brewkits.dev/cv, with the PDF and Word files embedded;
- `static/cv-studio.html`, the CV editor, with `cv.json` as its starting data (`studio.html` here is its source).

```
pip install python-docx        # LibreOffice (soffice) is also needed, for the PDF
python3 tools/cv/build.py       # from the repo root
```

Do not edit `static/cv.html` or `static/cv-studio.html` by hand: the next build overwrites them.

## How cv.json is organised

- **Master content** (`profile`, `highlights`, `employment` with its `bullets`, `projects`, `skills`,
  `education`, `languages`, `courses`, `extra`). Every item and every bullet has an `id`. Bullets, highlights and
  projects can carry `tags` (for example `kmp`, `lead`, `sdk`) for quick selection in CV Studio.
- **Versions** (`versions`). A version keeps only what differs from the master: its `title` and `summary`,
  `template` and `theme`, `layout` (section order and hidden sections), `off` (ids of items or bullets left out),
  `rewrite` (bullet id → wording used only in this version) and the `jd` it was matched against.
  Fixing a sentence in the master fixes it in every version. New master items show in every version until a
  version turns them off.
- Exactly one version has `"publish": true`; that one becomes brewkits.dev/cv.

## Editing

Either edit `cv.json` directly, or edit in CV Studio and choose **Xuất / Sao lưu → Tải cv.json**, replace
`tools/cv/cv.json` with the downloaded file, and run the build. CV Studio keeps its working data only in the
browser (`localStorage`); nothing is sent anywhere.

CV Studio data saved by the earlier editor (one full copy of the CV per role or company, key `cvstudio.v11:`) is
not overwritten: on first open it is offered in **Lịch sử phiên bản**, where any of it can be restored.

The older copies `cv-studio/cv.json`, `cv-studio/NguyenTuanViet_CV_Studio.html` and
`static/r/viet-7e4b92/` are not built from here and were left untouched; they are no longer the source.
