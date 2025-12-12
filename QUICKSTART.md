# Quick Start Guide

## Initial Setup

1. **Node.js version:**
   - This project works with Node.js 18+ (including the latest versions)
   - The legacy OpenSSL provider is automatically configured in package.json scripts
   - If you have `nvm` installed, you can run `nvm use` to use Node 18.20.0
   - Otherwise, any Node.js 18+ version should work fine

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

## Editor Configuration

### Zed Editor

This project includes `.zed/settings.json` which automatically configures Zed to:
- Use single quotes for JavaScript and Vue files
- Format on save with Prettier
- Apply ESLint fixes automatically

No additional setup needed - just open the project in Zed!

### Other Editors (VS Code, etc.)

The project includes `.prettierrc` for consistent formatting:

```json
{
  "singleQuote": true,
  "trailingComma": "none",
  "semi": true,
  "tabWidth": 4
}
```

**VS Code Setup:**
1. Install the Prettier extension
2. Enable "Format on Save" in settings
3. The `.prettierrc` file will be automatically detected

**Manual Formatting:**
You can also run Prettier manually if it's installed:
```bash
npx prettier --write "**/*.{js,vue}"
```

## Troubleshooting

**"digital envelope routines::unsupported" error?**
- This has been fixed! The package.json now includes `NODE_OPTIONS=--openssl-legacy-provider` flag
- If you still see this error, make sure you've run `npm install` after pulling the latest changes

**Port 8080 already in use?**
```bash
# Kill the existing process
lsof -ti:8080 | xargs kill -9
# On macOS, you might need:
pkill -f "dev-server"
```

**PDF generation hanging?**
- Make sure the dev server is fully started before running `npm run pdf`
- Wait for "Compiled with warnings" message before the PDF export begins
- The `npm run pdf` command handles starting/stopping the server automatically

**Dependencies issues?**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

**ESLint warnings about quotes?**
- Single quotes are preferred but not required (changed from error to warning)
- The build will succeed with either quote style
- Configure your editor (see "Editor Configuration" section above) to auto-format with single quotes
- Warnings are informational only and won't break the build

## Branch Info

This is the `pdf-only-generator` branch - streamlined to only generate the cool-rtl2 template.