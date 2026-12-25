---
name: open-site
description: Turn the sample model agency into the owner's own site. Fits the name, logo text, colors, copy, models, photos, fields, about text, application rules, contact details, tab titles and share image to the agency, connects database and storage, copies the models, details and photos into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their details, asks to fit the site to their agency, connect a database or storage, edit the site in the admin, receive real casting inquiries or applications, or asks why the admin is closed or an inquiry did not arrive.
---

# Open the site

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and an inquiry
stays in the visitor's own browser. This skill makes that sample the owner's site, then
moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with their details, or "우리 에이전시에 맞게 바꿔 줘": fit the site first
  (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` succeeds with 0 new models (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still says
   Off Duty or a placeholder (`000-00-00000`). If the site is already live, change it in the admin instead of
   the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank lines,
   the footer details (대표, 사업자등록번호, 주소), each model's photos (one 4:5 portrait, one 2:3
   full-length, a few 3:2 casual frames) and sizes, one wide group or workplace photo, how long
   inquiries and applications are kept, whether the promises to applicants (no fees, no revealing
   photos, guardian consent) match their policy, and the admin login email and password (step 9).
   Ask the owner to confirm that every model agreed to have their photos, height and sizes shown.
   Do not ask again for what was given. If the owner says to decide or leaves something
   open, keep the sample there and list it at the end. Keep working on what is already known.
3. **Fit the site to the agency.** Change every place in the table below, then open the home
   (first screen, one circle, one filter), `/models`, one model, `/picks` with two people, `/about`,
   `/apply` and `/contact` at 1440px and 390px.
   `grep -rniE "off ?duty|오프 ?듀티" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public photo storage will be created, the site
   copied in, and switched to receive real inquiries at the end. The setup message or a request
   to connect is the approval for the remaining steps, migration included: go on without asking
   again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the site.** Run `pnpm seed:site`. It uploads every photo in two sizes and registers
   the models in the same order, the name and contact details, fields, about page and application rules.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one model and the shortlist form with what you
    checked in step 3 (or the sample). Send one test casting inquiry and one
    application with a photo, find them in the admin, then delete them. Run `pnpm run validate` and `pnpm test`, commit, push, publish and open the
    live site.

## What to change for the agency

Use only what the owner gave. Never invent careers, clients, campaigns, awards or a day-off line
for a real person; leave out what is unknown and list it at the end. Do not add weight.

| What | Where |
| --- | --- |
| Name, email, phone, Instagram, business number, address | `company` in `src/lib/sample-site/content.ts`. The header and footer follow it. Phone and Instagram may be empty and then disappear. |
| The sentence and group photo under the film | `hero` in the same file |
| Fields such as 화보 and 광고 | `fields` in the same file. They are the filter buttons, each model's fields and the answers of the casting form, so change all three together (a test checks). |
| About text, photos, how casting works | `about` in the same file |
| Application rules, contact message | `apply`, `contact` in the same file |
| Promises to applicants | `promise` in `src/lib/site/copy.ts`. Keep them true. |
| Models | `samples` in the same file, in the order they should appear. `sizes` follows `SIZES`; remove a size nobody uses. An empty `dayOff` disappears. Remove the made-up models; do not mix them with real ones. |
| The circle a first-time visitor sees | `MARK` in the same file: `{model id}-{frame number}` |
| Photos | Put originals in `{model id}/{portrait,full,1,2,3…}.png`, `crew/{wide,tall}.png`, `walk/{wide,tall}.png` and `studio/{empty,table,table-tall}.png` and run `node scripts/photos.mjs <folder>`. Portraits are 4:5, full-length 2:3, frames 3:2 with a large face. The sizes in `content.ts` must match the files (a test checks). Black and white suits the film best. Without photos, keep the sample ones and give the owner the list of what to replace. |
| How many frames | `FRAMES` in the same file is the sample's six per model. Forty to sixty frames fill the first screen; with fewer, the rest of the film stays blank. |
| Tab title, search and share text | `src/lib/seo/site-config.ts` |
| Colors | The `:root` block at the top of `src/app/globals.css`, `themeColor` in `src/app/layout.tsx` and `src/app/manifest.ts`. The film holes are drawn white inside `film.module.css`; change them with the paper colour. Keep text contrast at 4.5:1 or more. |
| Type | `src/app/layout.tsx` loads the fonts; `--thin` in `src/services/app/_components/site.module.css` is the weight of large text. |
| Mark in the admin, favicon, app icon | `src/lib/components/brand-mark.tsx`, `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `public/og.png` |
| Privacy consent | `consent` in `src/lib/site/copy.ts`: what is collected and how long it is kept, per form |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:site` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded photos. |
| Photos point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any model is registered. |
| "아직 사이트 정보를 넣지 않았어요" after switching | Step 7 did not finish. Take `NEXT_PUBLIC_SITE_MODE` out, publish, finish step 7, then switch again. |
| A rerun did not change something | Intended: saved details and existing models are never overwritten, and deleted models stay deleted. Edit them in the admin. |
| An application arrives without photos | The application is saved before its photos on purpose. Check the storage binding; the visitor was told how many photos failed. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live site looks like the one just checked. Give the full admin address and say where things
  are: 문의 for inquiries, 모델 for people, their order and which frames are on the first screen, 정보와 화면
  for everything else.
- New inquiries do not send a message anywhere. The owner opens 문의 to see them.
- Sample models that are still there are AI-made photos of made-up people. Replace or hide them
  before customers visit.

## Do not

- Do not switch to live before step 7 succeeds.
- Do not edit `src/lib/sample-site` to change a live site. Use the admin.
- Do not delete `src/lib/sample-site` or `public/site`: tests, stories and the seed use them.
