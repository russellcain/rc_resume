# Quick Start Guide

## Initial Setup

1. **Switch to the correct Node version:**
   ```bash
   nvm use
   ```
   This will use Node.js 18.20.0 as specified in `.nvmrc`

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Usage

### Preview Your Resume

Start the dev server to see live changes:

```bash
npm run dev
```

Then open your browser to: `http://localhost:8080/#/resume/cool-rtl2`

The page will auto-reload when you make changes to `resume/data.yml`

### Generate PDF

To create the PDF file:

```bash
npm run pdf
```

This will:
1. Start a development server
2. Launch a headless browser
3. Generate `pdf/cool-rtl2.pdf`
4. Automatically shut down when complete

## Editing Your Resume

All resume content is in `resume/data.yml`. Edit this file to update:

- Personal information (name, contact, position)
- Work experience
- Education
- Skills
- Projects
- Hobbies

### Tips for Fitting on One Page

- Keep bullet points concise (1-2 lines each)
- Prioritize recent/relevant experience
- Use action verbs and quantify achievements when possible
- Remove optional sections if needed (hobbies, contributions)

## Troubleshooting

**Port 8080 already in use?**
```bash
# Kill the existing process
lsof -ti:8080 | xargs kill -9
```

**PDF generation hanging?**
- Make sure the dev server is fully started before running `npm run pdf`
- Try running `npm run dev` first, wait for it to fully load, then in another terminal run the pdf export

**Dependencies issues?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Branch Info

This is the `pdf-only-generator` branch - streamlined to only generate the cool-rtl2 template.