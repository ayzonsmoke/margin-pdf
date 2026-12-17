# Margin 5 • Worksheet studio

Turn a PDF into a worksheet with room to write. The app processes documents in the browser. No account or API key is needed.

## Start here

1. Open index.html in a recent desktop browser. On an iPad use the hosted site in Safari. A sample worksheet opens on first use.
2. Choose Open PDF or drop one PDF onto the editor. Open PDF also accepts a .margin backup.
3. Try Smart spacing on a numbered paper. For a scan, choose Find gaps. You can always tap directly between questions.
4. Tap a gap or its number. Drag its lower handle, use the height controls or move the cut. The gap extends across the entire page.
5. Preview the expanded layout. Download PDF exports the full expanded worksheet. Page PDF exports just the current page. The adjacent arrow opens advanced settings.
6. Save an editable project for backup or transfer. A downloaded PDF alone does not retain the editing controls.

## Writing between questions

Tap a boundary to add a gap. Use **Add lines** and choose 6, 8, 10 or 12 mm spacing. The plus and minus controls beside the line count adjust the number of writing lines. **Line all spaces** applies the same ruling to every existing gap without replacing individual answers. Future cuts use the selected paper. Use **Remove lines** to keep a plain writing area.

Choose **Type answer** to view the question while writing. Use Previous or Next to move within the page. Choose an ink colour and font size. Done or Ctrl/Command + Enter returns to the worksheet. Tap existing text to edit it. Clear the field to remove the answer. Long replies expand the gap automatically. The height control sets a minimum, so shortening the reply can reduce the gap. Text is limited to 8,000 characters per space. The file uses fonts available on your device.

The main download includes typed responses. For a practice copy, choose the arrow beside Download PDF, then **Blank copy**. This hides answers entered in Margin and preserves space and ruling. It cannot remove content already present in an imported PDF. **Save editable project** includes your responses. In a PDF, typed responses are rendered as images and cannot be edited as PDF form fields. To handwrite on the lines with a stylus, open the exported PDF in a writing or annotation app.

Repeat and Copy layout reuse spacing without copying answers. Practice booklets omit typed answers for reattempts. Removing or replacing a gap removes its answer. Undo before navigating away. Keep a project backup before changing page content.

Run node writing.cjs and node more.cjs in the same disposable test directory for the writing and extended interaction tests.

## Smart spacing

Choose a subject preset or save a custom height and paper style. Use preset updates the selected gap and the default for new cuts. Snap looks for clear rows near manual cuts. Repeat captures the selected height, multiplier and paper. Tap on the PDF to place independent copies, then stop Repeat. Multipliers create one continuous gap. Copy layout and Paste layout transfer relative cut positions between pages or documents.

Find questions looks for numbered text and lettered parts toward the left margin. It can scan all pages. Bracketed marks can select the gap height using your editable table. Marks above eight use the last setting. Review results before export. The detector relies on visible text, with no OCR. Tables, columns, diagrams, equations, headers and scans can produce incorrect cuts. Find gaps uses blank rows. Page tools changes its minimum blank height. Undo before navigating away to reverse a batch. Undo history resets on page changes.

| Task | Suggested setup |
| --- | --- |
| Algebra or physics | 6–10 cm grid and expandable pages |
| Biology or English | 8–20 cm ruled paper |
| Diagrams | Blank or dotted space |
| Cornell notes | Cue column and summary area within each gap |
| Timed practice | Scan all pages and adjust marks-based spacing |
| Long scanned books | Compact image quality and smaller ranges |

## Page tools

Open Pages to move thumbnails, insert blanks, duplicate or delete pages. Drag on desktop or use arrow buttons on touchscreens. Create copy commits the arrangement as a separate project. Rotation, merge and crop act on the currently open worksheet. Commit pending arrangements first. Rotation omits gaps on the rotated page. Merge appends PDFs in file-picker order.

In Crop / remove rows drag a rectangle on the original. Keep selection removes surrounding margins. Remove rows closes up a full-width band, including old answer lines. Use the same selection on all pages only for consistent layouts. For recurring headers and footers keep the middle rectangle. Suggest margin trim estimates the visible content bounds. Changed pages become images and lose previous cuts. Review each copy before discarding any original.

## Revision

Each question runs from the previous cut or page top to the selected cut. Add a final space after the last question. Rate each section and collect it. Revision shows counts for the current worksheet. Choose the current question, all questions, difficult questions or a cross-project collection. Create up to four attempts per question. Each attempt becomes a new image-based page with its own adjustable space.

Append a mark scheme creates a new project with answers at the back. Optional question-number matching suggests whole answer pages. Verify the comma-separated list, especially continuation pages and reused numbers. Clear the list to include every answer page. The tool does not grade answers.

## Library and appearance

My PDFs offers autosave, resume, search, folder labels, favourites, rename, duplicate, local storage totals, Trash and Restore. Search a folder name to filter. The star marks favourites. Project downloads include the original source, gaps and ratings. Folders and favourites stay in this browser. Storage is per browser and origin, can be cleared or evicted and may be unavailable in private browsing. Other people who use this browser profile may be able to open saved projects. Save backups and use Trash then Delete forever to remove stored projects.

View offers zoom, left-handed controls, accents, focus and a comparison slider. Pinch to zoom uses browser gestures. The floating controls appear while scrolling on larger screens. Use My PDFs to retry the latest download or share it where the browser supports file sharing.

## Export choices

- Expandable preserves the selected physical dimensions. Very long pages can exceed PDF limits.
- A4 pagination breaks at the ends of inserted spaces when possible. Long uninterrupted sections may split. Preview shows the expanded worksheet. Check a downloaded print copy before printing.
- A4 and Letter fit shrink each expanded page to one sheet.
- Continuous stacks pages at a common width and starts a new roll at the PDF height limit.
- Original embeds PDF content where supported. Rotated, blank or annotated pages can fall back to images. Clipped text may appear more than once in extraction or search. Clipping is not redaction.
- Compact, Balanced and Fine flatten content to images. Large projects default to Compact above 40 pages or 25 MB. Password-protected PDFs are unsupported. Very large or complex documents can exceed device memory. Use ranges. Cancellation takes effect between steps.

## Hosting and development

Serve index.html, manifest.webmanifest, sw.js, 192.png, 512.png and Notices.txt together from a dedicated HTTPS origin or localhost. For GitHub Pages these can live at the project site root. Do not publish private samples or generated test files. Wait for Offline ready at the foot of the settings panel before disconnecting. On iPad use Safari Share, Add to Home Screen and Open as Web App. Local file previews do not install service workers.

Edit template.txt, run npm ci then node build.cjs. The generated HTML embeds PDF.js and pdf-lib. Keep Notices.txt with distributions. Test in a disposable copy on Windows with Edge installed. Run node features.cjs before node offline.cjs because the latter reads the generated exam.pdf and tall.pdf. Run node verify.cjs and node downloads.cjs for the larger regression suite. Tests write synthetic files to their working directory. Test on physical iPad hardware before public release.

