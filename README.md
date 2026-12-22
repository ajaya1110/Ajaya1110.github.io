# Ajay A: portfolio

## 1. Add your certificates
Copy your real PDFs into `certificates/` using these exact names (lowercase):

| Certificate | File name |
|---|---|
| Introduction to Data Science and AI | data-science-ai.pdf |
| AI Fluency for Students | ai-fluency.pdf |
| AI Python for Beginners | ai-python.pdf |
| Introduction to Generative AI Studio | generative-ai-studio.pdf |
| Introduction to Cybersecurity | cybersecurity.pdf |
| AI Internship (Marcello Tech) | ai-internship.pdf |

Preview images are created from the PDFs automatically.

## 2. Test on your computer
Opening index.html by double-click will not load PDFs. In this folder run
`python -m http.server` and open http://localhost:8000

## 3. Host free on GitHub Pages
1. Sign in at github.com and create a **public** repository named `YOUR-USERNAME.github.io`.
2. Choose "uploading an existing file", drag in the **contents** of this folder (including `certificates` and `assets`), then commit.
3. Open Settings > Pages. Source: "Deploy from a branch", Branch: `main`, folder `/ (root)`. Save.
4. After a few minutes, visit https://YOUR-USERNAME.github.io

Anything uploaded is public. Check the PDFs and resume for details you don't want shared.

## Editing
Text: `index.html`. Colors: top of `style.css`. Certificates: top of `script.js`.
Resume: replace `assets/Ajay_A_Resume.pdf` (keep the name).
