# Resume PDF Generator

A streamlined version of best-resume-ever configured to generate only the `cool-rtl2.pdf` resume template.

## Prerequisites

- Node.js 18.20.0 (use `nvm use` to switch to the correct version)
- npm 6.0.0 or higher

## Setup

1. Install dependencies:
```bash
npm install
```

## Usage

### Preview your resume

Start the development server to preview changes in real-time:

```bash
npm run dev
```

Then open your browser to `http://localhost:8080/#/resume/cool-rtl2`

### Generate PDF

To generate the PDF file:

```bash
npm run pdf
```

This will create `pdf/cool-rtl2.pdf` with your resume.

## Editing Your Resume

Edit your resume data in `resume/data.yml`. The file contains all your personal information, experience, education, skills, and projects.

After making changes:
1. Run `npm run dev` to preview
2. Run `npm run pdf` to generate the updated PDF

## Tested Workflow

The following has been tested and confirmed working:

```bash
# 1. Install dependencies (one time)
npm install

# 2. Preview your resume in browser
npm run dev
# Visit: http://localhost:8080/#/resume/cool-rtl2

# 3. Generate PDF (in a new terminal or after stopping dev server)
npm run pdf
# Output: pdf/cool-rtl2.pdf (1 page, ~1MB)
```

## Notes

- This branch has been simplified to only support the `cool-rtl2` template
- All unnecessary templates, tests, and documentation have been removed
- Works with Node.js 18+ (including latest versions like v23)
- The `NODE_OPTIONS=--openssl-legacy-provider` flag is automatically applied to fix webpack 4 compatibility