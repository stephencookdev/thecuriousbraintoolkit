#!/usr/bin/env python3
"""Render the supplied toolkit PDFs for the Playwright preview generator."""
import json
import sys
from pathlib import Path
import pypdfium2 as pdfium

config = json.loads((Path(__file__).parent / 'toolkits.json').read_text())
source_dir = Path(sys.argv[1]).expanduser()
output_dir = Path(sys.argv[2])
for slug, toolkit in config.items():
    path = source_dir / toolkit['file']
    if not path.is_file():
        raise SystemExit(f'Missing source PDF: {path}')
    doc = pdfium.PdfDocument(str(path))
    dest = output_dir / slug
    dest.mkdir(parents=True, exist_ok=True)
    for page_no in toolkit['pages']:
        if page_no > len(doc):
            raise SystemExit(f'{path} has no page {page_no}')
        doc[page_no - 1].render(scale=2).to_pil().convert('RGB').save(dest / f'{page_no}.png')
    print(f'{slug}: {len(doc)} pages; rendered {toolkit["pages"]}', flush=True)
