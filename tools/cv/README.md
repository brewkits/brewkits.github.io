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
  `rewrite` (bullet id → wording used only in this version), the `jd` it was matched against and the date it was
  `sent` (YYYY-MM-DD).
  Fixing a sentence in the master fixes it in every version. New master items show in every version until a
  version turns them off.
- Exactly one version has `"publish": true`; that one becomes brewkits.dev/cv.

## What CV Studio does besides editing

- **Templates.** `brewkits` (BrewKits 2026) matches brewkits.dev/cv: navy and brass, serif name, highlights as cards.
  `classic`, `modern` and `compact` are also available. The preview marks where A4 pages break and shows the page
  count, with a note when a version runs past 2 pages. The count is measured by the browser, so it is close to the
  printed PDF but not exact.
- **JD matching** (Đối chiếu JD). Paste the job description: CV Studio finds the technologies and practices it names
  (a mobile-focused list with aliases such as KMM for Kotlin Multiplatform) and the phrases it repeats, then splits
  them into what this version already shows, what the master has but this version leaves out (one click turns it
  on), and what is not in the CV at all. It never adds wording by itself. **Lưu bản đã gửi vào Lịch sử** keeps a
  snapshot of the version as sent, with its JD and date.
- **ATS thấy gì.** The plain text an applicant tracking system reads, with checks for contact details in the body,
  standard section names, the same date format everywhere, length and bullet length.
- **Export.** PDF (print), Word built the same way as the /cv Word file, plain text, Markdown,
  [JSON Resume](https://jsonresume.org/schema) and `cv.json`. A JSON Resume file can also be imported; it replaces
  the data after a confirmation, and the previous data stays in **Lịch sử phiên bản**.

## Editing

Either edit `cv.json` directly, or edit in CV Studio and choose **Xuất / Sao lưu → Tải cv.json**, replace
`tools/cv/cv.json` with the downloaded file, and run the build. CV Studio keeps its working data only in the
browser (`localStorage`); nothing is sent anywhere.

CV Studio data saved by the earlier editor (one full copy of the CV per role or company, key `cvstudio.v11:`) is
not overwritten: on first open it is offered in **Lịch sử phiên bản**, where any of it can be restored.

The older copies `cv-studio/cv.json`, `cv-studio/NguyenTuanViet_CV_Studio.html` and
`static/r/viet-7e4b92/` are not built from here and were left untouched; they are no longer the source.
