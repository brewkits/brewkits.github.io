# CV pages (brewkits.dev/cv and CV Studio)

`cv.json` in this folder is the one source for the CV. `build.py` turns it into:

- `static/cv.html`, the public CV at brewkits.dev/cv, with the PDF and Word files embedded;
- `static/cv-studio.html`, the CV editor, with `cv.json` as its starting data (`studio.html` here is its source).

The phone number in `profile.phone` goes only into the PDF and Word files. Neither web page shows it, and the
starting data in CV Studio leaves it empty: type it in CV Studio once and it stays in that browser.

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
  `rewrite` (bullet id → wording used only in this version), the `jd` it was matched against, the date it was
  `sent` (YYYY-MM-DD) and its cover `letter`.
  Fixing a sentence in the master fixes it in every version. New master items show in every version until a
  version turns them off.
- Exactly one version has `"publish": true`; that one becomes brewkits.dev/cv.

## What CV Studio does besides editing

- **Click to edit.** Click any line in the preview (a bullet, a job, a skill group, the summary, the name) and the
  editor opens on that field. A bullet rewritten for one version opens its rewrite for that version.
- **Undo and redo** (Hoàn tác / Làm lại, or Ctrl+Z and Ctrl+Shift+Z outside a text box). Each change is a step, and
  typing in one field counts as one step until you pause. Deleting an item or a bullet no longer asks for
  confirmation, since it can be undone. The undo steps last until the page is closed.
- **Gõ trực tiếp.** With this switch on, click a bullet, the summary, the title, a highlight, a skill list, a note or
  the name and type on the preview itself; Enter or a click outside finishes (Shift+Enter adds a line in the summary
  and project descriptions). Parts made of several fields, such as a job's title line or dates, still open the editor.
  A bullet rewritten for one version changes only that version's rewrite.
- **Trang A4.** Shows the CV at A4 width with the print styles, scaled to fit, with − / Vừa / + zoom. The dashed lines
  mark where pages break. It is on by default on a phone.
- **Tabs.** Every section is a button in three rows (this version, the master CV, other), instead of a dropdown.
- **Drag to reorder.** Drag the ⠿ handle of a job, a bullet, any list item or a section in Bố cục, with a mouse or a
  finger. The Lên / Xuống buttons still work. Moving keeps the item open.
- **On a phone** the page shows one pane at a time, with a Sửa / Xem trước switch at the top. It opens on the preview;
  tapping a line switches to the editor on that field.
- New jobs, education and courses are added at the top, since a CV lists them newest first. The Trang A4, zoom and
  Gõ trực tiếp choices are remembered in the browser.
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
- **Cover letter** (Thư xin việc, or open `cv-studio.html#letter`). Each version can have its own letter: recipient,
  company, role, date, greeting, body and closing, saved as `letter` in that version. It uses the same header and
  colour as the CV in the BrewKits 2026 look. **Tạo bản nháp từ CV** builds a starting draft only from sentences
  already in the CV (the version's summary and the highlights, or with a JD the bullets that name the most JD terms),
  with `[role]` and `[company]` left to fill in; the rest is for you to write. In the body, an empty line starts a new
  paragraph and lines starting with `- ` become a list. Print it as PDF, or download it as Word or plain text.
- **Export.** PDF (print), Word built the same way as the /cv Word file, plain text, Markdown,
  [JSON Resume](https://jsonresume.org/schema) and `cv.json`. A JSON Resume file can also be imported; it replaces
  the data after a confirmation, and the previous data stays in **Lịch sử phiên bản**.

## A CV for one job description

A job gets its own version of `cv.json`. Like any version, it keeps only what differs from the master CV, so a fix to
the master changes every JD's CV too.

- The private prep site (repo `brewkits/brewkits-prep`, served at https://prep.brewkits.dev) reads a pasted JD and opens CV Studio with a version for it:
  `cv-studio.html#jd=...` carries the version id (`jd-...`), its name (`JD · <company> <role>`), a title, the items to
  switch on and the JD text. The part after `#` never reaches a server, and the JD stays in that browser.
- On every deploy, `build.py` writes a PDF and a Word file for each version whose name starts with `JD`, to
  `static/cv-jd/<version id>/` (not committed). The prep site links to them while the JD is active.
- Delete a version in CV Studio when you stop applying; its files go away on the next deploy.
- These files are public like `/cv`: anyone with the link can download them, and `cv.json` shows the version names.

A version you want to keep out of the public repo can still go in `tools/cv/versions.private.json` (git-ignored) and be
built with `python3 tools/cv/build.py --version ID` into `tools/cv/out/`. That file holds `{"versions": [...]}` in
the same shape, may add skill items with `addSkills`, and every id it names must exist in `cv.json`. The deploy cannot see
that file, so a CV you want downloadable must be a version in `cv.json`.

## Editing

Edit in CV Studio and press **Đăng lên /cv**. It copies `cv.json` and opens `tools/cv/cv.json` in GitHub's web
editor; paste over the old content and commit to `main` while signed in to GitHub. The deploy workflow then
rebuilds `static/cv.html` and `static/cv-studio.html` from `cv.json` and publishes them, so nothing has to be
built by hand. CV Studio holds no GitHub token; it only copies text and opens a link. If the phone number is
empty in CV Studio, the dialog says so, because the PDF and Word files would then go out without it.

Because `cv.json` is public, what CV Studio copies leaves out each version's cover letter, pasted JD and send
notes; those stay in the browser. Version names are copied, and the dialog lists them. The dialog also compares
this browser's CV with the one on /cv: if /cv changed since this browser last loaded or sent it (for example
through a pull request), it warns before you overwrite that and offers **Nạp bản trên web**, which keeps the
phone number and puts the current data in **Lịch sử phiên bản**. On a phone, downloading `cv.json` and using
GitHub's upload page is easier than pasting.

The deploy rebuilds the CV pages whenever `cv.json`, `build.py` or `studio.html` is newer than the committed
`static/cv.html` or `static/cv-studio.html`. It uses LibreOffice with Carlito and Caladea, which have the same
metrics as Calibri and Cambria, and adds a warning to the run if the PDF is not 2 pages.

Editing `cv.json` directly and running the build locally still works. CV Studio keeps its working data only in
the browser (`localStorage`); nothing is sent anywhere.

CV Studio data saved by the earlier editor (one full copy of the CV per role or company, key `cvstudio.v11:`) is
not overwritten: on first open it is offered in **Lịch sử phiên bản**, where any of it can be restored.

The older copies `cv-studio/cv.json` and `cv-studio/NguyenTuanViet_CV_Studio.html` are not built from here and
are no longer the source. The old public pages under `/r/viet-7e4b92/` were removed.
