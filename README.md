# NBME / CBSE Rapid Review

A static rapid-review site built from the attached weak-topic list, the Form 33 CBSSA report, and the March CBSE question-level report.

**Live site:** https://fatgezimb.github.io/nbme-cbse-rapid-review/

## Open it

Fastest option: double-click `index.html`.

If your browser restricts local files, open Terminal in this folder and run:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8765/`. Stop the server with `Ctrl+C`.

No install, npm command, login, database, or internet connection is required.

## What is included

- 180 condensed review cards covering every distinct item from the supplied weak-topic lists, the two score reports, and the last-second CBSE checklist.
- 180 original single-best-answer practice questions—one for every review card—with five choices, a keyed answer, and an explanation for every distractor.
- Report-weighted “Review First” content for reproductive/endocrine, physiology, anatomy/embryology, genetics/biochemistry, pathology, GI/multisystem, and question-level miss clusters.
- Instant full-text search across names, mechanisms, stem clues, comparisons, traps, and memory hooks.
- Priority, report, NBME-pattern, formula/diagram, drug, micro/immunology, review-status, and system filters.
- Collapsible cards, compact comparison tables, arrow diagrams, and rapid one-card mode.
- Direct links between each rapid-review concept and its matching question; linked review cards open in a modal so question state stays in place.
- 42 original inline diagrams for calculations, curves, tracings, morphology, anatomy, and visual comparisons. No Anki or commercial-source images are republished.
- Local review and question tracking: **Know**, **Again**, **Confusing**, answered count, and correct count.
- Optional auto-move after a rating, enabled by default and independently controlled for review cards and questions.

Progress is stored only in that browser using `localStorage`. Clearing the browser's site data clears progress.

## Shortcuts

- `/` focuses search.
- Any arrow key moves through visible cards; `J` also moves forward.
- `Enter` opens or closes the selected card.
- `K`, `A`, and `C` mark **Know**, **Again**, or **Confusing** in both study modes. With auto-move on, the next item opens automatically.
- In rapid mode, all arrow keys change cards.
- In Question Bank, `1`–`5` selects an answer, `Enter` checks it, and all arrow keys change questions.

## Report basis

The priority order reflects the Form 33 discipline results (especially reproductive/endocrine, physiology, gross anatomy/embryology, biochemistry/nutrition, genetics, and pathology) plus repeated March CBSE misses in pituitary/adrenal/reproductive and pregnancy topics, hematology, cardio, GI/liver, neuro localization, renal inflammation, respiratory disease, nutrition, genetics, and study design.

The score-report PDFs are not copied into or required by the app. The app contains only derived study priorities, high-level score context, and review content.

## Accuracy note

This is an exam-review aid, not clinical guidance. High-risk tables were cross-checked against standard educational or public-health sources, including:

- [ACOG: Amenorrhea](https://www.acog.org/womens-health/faqs/amenorrhea-absence-of-periods)
- [NCBI Bookshelf: Renal Tubular Acidosis](https://www.ncbi.nlm.nih.gov/books/NBK519044/)
- [NCBI Bookshelf: Beta-Lactam Antibiotics](https://www.ncbi.nlm.nih.gov/books/NBK545311/)
- [NCBI Bookshelf: Oral Antidiabetic Medications](https://www.ncbi.nlm.nih.gov/books/NBK482386/)
- [NCBI Bookshelf: Calcineurin Inhibitors](https://www.ncbi.nlm.nih.gov/books/NBK558995/)
- [NCBI Bookshelf: Lysosomal Storage Disease](https://www.ncbi.nlm.nih.gov/books/NBK563270/)
- [NCBI Bookshelf: Acute Promyelocytic Leukemia](https://www.ncbi.nlm.nih.gov/books/NBK459352/)
- [NCBI Bookshelf: Thrombotic Thrombocytopenic Purpura](https://www.ncbi.nlm.nih.gov/books/NBK430721/)
- [NCBI Bookshelf: Visual Pathway](https://www.ncbi.nlm.nih.gov/books/NBK553189/)
- [CDC: Developmental Milestones](https://www.cdc.gov/ncbddd/actearly/milestones/index.html)
- [CDC Pink Book: Meningococcal Disease](https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-14-meningococcal-disease.html)
- [USMLE: Step 1 Formats & Questions](https://www.usmle.org/exam-resources/step-1-materials/step-1-test-question-formats)

Medical recommendations and guidelines change; verify management details against current course materials and clinical guidance.
