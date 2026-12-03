# ArCon Studio

## Run locally
1. Extract this ZIP.
2. Open the `arcon-react` folder itself in VS Code (the folder containing `package.json`).
3. Open Terminal in that folder.
4. Run `npm install`.
5. Run `npm run dev`.
6. Open the exact local URL printed by Vite in the terminal.

If the page is blank, stop any old server with `Ctrl+C`, confirm the terminal path is the `arcon-react` folder, then run `npm install` and `npm run dev` again. The app now shows a visible error panel if React fails while rendering.

Update the WhatsApp number and official contact URLs near the top of `src/App.jsx` before launch.

## Visual update (v1.1.0)
- Parallax: background orbs/rings drift with scroll (`data-fly`), and sections shift subtly against the scroll (`data-depth`, `data-max`). Disabled when the visitor prefers reduced motion.
- Glass/mirror effect: frosted panels (backdrop blur), edge highlights, a diagonal mirror streak, and a reflection that follows the pointer. All styles are at the end of `src/styles.css`.

## Permanent comments (v1.5.0)
Comments need a small database so they stay forever for every visitor.
1. Create a free project at supabase.com and run `supabase-comments.sql` in the SQL editor.
2. Copy `.env.example` to `.env` and fill in the project URL and anon key (also add them in your hosting provider's environment settings).
3. Rebuild/redeploy. Without these variables, comments are saved only in the visitor's own browser.
