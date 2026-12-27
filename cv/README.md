# CV source

`cv.html` is the editable source of `public/Mochammad-Fani-Al-Gibran-CV.pdf`. After an edit, run this from the repository root (Google Chrome is required):

```bash
google-chrome --headless --no-pdf-header-footer --print-to-pdf=public/Mochammad-Fani-Al-Gibran-CV.pdf cv/cv.html
```

On macOS or Windows, replace `google-chrome` with the path to Chrome. You can also open `cv.html` in Chrome and print it to PDF, with headers and footers turned off.

Then check that the PDF is still two A4 pages. If it is not, shorten the text and keep the font at 10 pt. The public PDF has no phone number.
