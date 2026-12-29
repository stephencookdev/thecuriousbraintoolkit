# Toolkit preview generator

Creates transparent PNG fans from selected pages of the original PDFs. It does not update the website. Page numbers and their back-to-front order are in `toolkits.json`; the first cover and last activity are in front. Welcome and licensing pages are omitted.

Install Node dependencies with `npm ci`, install the Playwright Chromium browser with `npx playwright install chromium`, and install `pypdfium2` and `Pillow` in a Python environment. Then run:

```sh
PREVIEW_PYTHON=/path/to/python node tools/toolkit-previews/generate.mjs /path/to/pdf-directory output/toolkit-previews
```

The PDF directory must contain the filenames listed in `toolkits.json`. The outputs are review drafts; inspect page selection and legibility before publishing.
