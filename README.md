# Margin · PDF worksheet maker

[**Open the live editor**](https://ayzonsmoke.github.io/margin-pdf/) · [Blank worksheet](Lined.pdf) · [Worked example](Completed.pdf) · [User guide](GUIDE.md)

Turn a cramped past paper into a worksheet with room to show your working. Tap between questions, drag to make space, then add writing lines or type your answers. Export a fresh copy for practice or take the completed PDF into your favourite notes app.

[![Margin showing two algebra questions with adjustable ruled answer spaces](Preview.png)](https://ayzonsmoke.github.io/margin-pdf/)

## Try it in a minute

1. Open the editor. A sample algebra worksheet is ready to edit.
2. Select a gap, choose **Add lines**, then **Type answer**. Try changing the line spacing or dragging the handle.
3. Choose **Download PDF**. To practise again, use the arrow beside Download PDF and select **Blank copy**.

## Working with past papers

- **Smart spacing** suggests cuts for numbered questions and can vary their height by mark value. Review the suggestions, especially on multi-column papers. For scans, try **Find gaps**.
- **Revision** collects tricky questions across worksheets and makes a practice booklet with up to four attempts per question.
- **Pages** lets you crop margins, add blank sheets, reorder pages or combine PDFs.
- **Export** supports expandable tablet pages, continuous layouts, A4 pagination and US Letter.

## Privacy and offline use

Margin processes PDFs locally in your browser. No sign-in or document upload is required. Projects autosave in browser storage where available. Download a .margin backup before clearing site data or changing devices. Anyone with access to the same browser profile may be able to open saved work.

For offline desktop use, download the repository ZIP, extract it and open index.html. On iPad, open the live editor in Safari and use Add to Home Screen. Handwriting uses your preferred PDF annotation app after export.

## Development and feedback

The editing source is in [template.txt](template.txt). Run `npm ci` and `node build.cjs` to rebuild the standalone HTML using PDF.js and pdf-lib. See the [test instructions](GUIDE.md) and [third-party notices](Notices.txt).

Tested in Microsoft Edge with touch emulation and a synthetic 100-page PDF. Physical iPad testing is still needed. [Report a bug or suggest a feature](https://github.com/ayzonsmoke/margin-pdf/issues/new) with your browser, device and steps to reproduce. Please use a synthetic example and keep private worksheets out of public issues.
