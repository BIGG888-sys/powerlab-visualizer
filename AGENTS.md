<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application architecture
- Keep a landing page on `/` and the laboratory on `/lab` with browser-only central simulation state; this is a standalone educational exhibit without backend dependencies.
- Store equipment descriptions and conceptual topology in typed data modules, separate from reusable SVG equipment illustrations and inspection UI; this keeps engineering content and energy state consistent.
- Use scalable SVG equipment and cutaways with CSS motion and semantic palette tokens; this supports recognition, mobile inspection and reduced-motion accessibility without a heavy rendering engine.
Always review the about-this-app.md before starting work. Updatye that MD file as a working document if you make changes that would impact the truthfulness of that document
