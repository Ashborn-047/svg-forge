# Contributing to SVG Forge Lab

Thank you for your interest in contributing! SVG Forge Lab is an open-source project and we welcome contributions of all kinds — new animation techniques, bug fixes, documentation improvements, and design enhancements.

## 🚀 Getting Started

1. **Fork** the repository.
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/Ashborn-047/svg-forge.git
   cd svg-forge
   ```
3. **Open** `index.html` in your browser — no build tools needed!
4. Optionally, run a local dev server:
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
├── css/styles.css      # Design system & all styles
├── js/data.js          # Animation definitions (CATEGORIES array)
├── js/lab.js           # Live Lab, editor, walkthrough logic
├── js/app.js           # Routing, home rendering, loader, command palette
├── index.html          # Main application entry
```

## 🎯 How to Add a New Animation

The easiest way to contribute is by adding a new animation technique:

1. Open `js/data.js`.
2. Find the appropriate category in the `CATEGORIES` array (e.g., `stroke`, `morph`, `motion`, `filters`, `text`, `loaders`, `logo`).
3. Add a new animation object following this schema:

```javascript
{
  id: 'unique-id',           // URL-safe unique identifier
  tag: 'TagName',            // Short category tag
  title: 'Animation Title',  // Display title
  desc: 'Description...',    // One-line description
  difficulty: 'beginner',    // beginner | intermediate | advanced
  labControls: [              // Interactive sliders
    { id: 'dur', label: 'Duration', min: 0.5, max: 5, step: 0.1, default: 2, unit: 's' },
  ],
  labColors: ['#3b82f6', '#8b5cf6'],  // Color palette swatches
  labDefault: '#3b82f6',               // Default color
  labSVG: (p) => `<svg>...</svg>`,     // SVG generator function (receives labState)
  labCode: (p) => `code snippet...`,   // Code preview generator
  preview: `<svg>...</svg>`,           // Card preview SVG (static)
  steps: [                             // Tutorial walkthrough
    {
      title: 'Step title',
      body: 'HTML explanation...',
      code: `code example`,
      preview: `<svg>...</svg>`        // Optional step preview
    },
  ],
  tip: 'Pro tip HTML string'           // Optional pro tip box
}
```

4. Test in the browser to make sure:
   - The card preview animates correctly on the home page.
   - The Live Lab renders and controls work.
   - The walkthrough steps are clear and educational.

## 🧪 Testing

Since this is a zero-dependency static site, testing is manual:

- Open `index.html` in Chrome, Firefox, and Safari.
- Verify the loader animation completes.
- Navigate to your new animation via the card grid.
- Test all Live Lab tabs: Preview, Controls, Code Editor, Walkthrough.
- Test the Command Palette (⌘K / Ctrl+K) search.
- Check responsive behavior at mobile widths.

## 📝 Pull Request Guidelines

1. **One feature per PR.** Keep changes focused.
2. **Write a clear PR title and description** explaining what the animation does and why it's valuable.
3. **Follow existing code style** — match the patterns in `data.js`, `lab.js`, and `app.js`.
4. **No new dependencies.** This project is intentionally zero-dependency.
5. **Test in at least 2 browsers** before submitting.

## 🐛 Reporting Bugs

Open an issue with:
- A clear title describing the problem.
- Steps to reproduce.
- Expected vs. actual behavior.
- Browser and OS version.
- Screenshots or screen recordings if applicable.

## 💡 Feature Requests

We love ideas! Open an issue tagged `enhancement` with:
- A description of the animation or feature.
- Why it would be useful for learning SVG animation.
- Reference links or examples if available.

## 📐 Code Style

- **No frameworks or build tools.** Pure HTML, CSS, and vanilla JavaScript.
- **Fonts:** Syne (display) and Space Mono (monospace) — do not change.
- **Color system:** Use the CSS custom properties defined in `:root`.
- **Follow existing patterns** — look at how existing animations are structured before adding new ones.

## 📄 License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).

---

Thank you for helping make SVG Forge Lab better! ⚡
