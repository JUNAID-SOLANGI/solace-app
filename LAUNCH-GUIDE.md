# Solace: from this project to the two stores

## Where things stand

**Done and tested in a simulated phone browser:** your screens, AI consent, chat through the new server code, daily limits, report buttons, terms box on Friends signup, privacy and terms pages, delete all data. The new database script ran correctly on a local Postgres.

**Written but not yet run:**
- No APK or IPA has been built from this new project. The build happens on GitHub (step 3).
- The Android code (widgets, timer notification, friend alerts) was only compile-checked against stand-in libraries.
- Nothing has been tried on a real phone, and the server function has not been deployed to your Supabase.

Expect to fix a few things after the first build.

## Step 1: Server (Supabase)

1. **Save a backup first** if the database has real users.
2. SQL Editor: run the files in `server/sql` in number order. Skip 1 and 2 if you already ran them for Friends; run `3-launch.sql`.
3. Authentication settings: turn on **anonymous sign-ins**.
4. Edge Functions: create a function named **ai** with the two files in `server/supabase/functions/ai` (`index.ts` and `core.ts`). Turn **Verify JWT** off; the function checks the sign-in itself.
5. Edge Function secrets: add `FIREWORKS_API_KEY` and `SERPER_API_KEY`. Use new keys that have never been inside an app, and set a spending limit at both providers.

Default limits (change them with secrets of the same name):

| Secret | Default per day |
|---|---|
| AI_DAILY_PER_USER | 60 |
| SEARCH_DAILY_PER_USER | 12 |
| AI_DAILY_TOTAL | 3000 |
| SEARCH_DAILY_TOTAL | 600 |

The totals are your cost ceiling. Start lower if money is tight.

## Step 2: Support email and web pages

1. Open `app.config.json` and fill `supportEmail` and `siteUrl` (the web address where the pages will live). The store builds stop with a message while these are empty.
2. Run `npm ci` then `python3 scripts/web.py`, or ask me to do it. Upload the folder `site/dist` to any free static host (Netlify Drop, Cloudflare Pages, GitHub Pages).
3. Open the three pages once: privacy, terms, delete account. Both stores ask for these links. Read the privacy policy and terms; they are drafts written for you, not legal advice.

## Step 3: Build on GitHub

1. Create a **private** repository and upload this project (GitHub Desktop keeps the hidden `.github` folder). Or connect GitHub in claude.ai settings and I can push it and fix build errors with you.
2. Repository Settings → Secrets and variables → Actions: add the two signing secrets from your private signing zip.
3. Actions tab: run **Android**. You get a test APK, and a signed `.aab` for Google Play once step 2 is filled in.
4. Run **iPhone**. Without Apple secrets you get an unsigned IPA, which you can sideload for testing but cannot submit.

Private repositories have limited free build minutes, and Mac minutes use them up much faster than Linux ones.

**Test on your own phones before anything else:** opening animation, keyboard in chat, timer notification with the screen locked, both widgets, reminders, Back up and Restore, friend nudge between two phones, Delete all my data.

**Moving your own data:** this is a new app ID, so it installs beside the old one. In the old app use **Back up my data**, then **Restore** in the new one. Friends login works with your username and password.

## Step 4: Google Play

1. Create a developer account (25 USD, one time) and complete identity checks.
2. A new **personal** account must run a closed test with **12 testers for 14 days** before it can publish. Start collecting testers now.
3. Upload the `.aab`. Fill in the store listing, content rating, target audience (13+) and these:
   - **Data safety:** name, user IDs, messages and other user content, age and occupation. Collected for app features, encrypted in transit, not sold, can be deleted. Deletion link: your `delete-account.html`.
   - **AI content:** the app has in-app Report buttons.
   - **Exact alarm:** Solace is a focus timer; the alarm must ring when the session ends. If Google rejects this, tell me and I will remove the permission (the alarm may then ring late).

## Step 5: Apple

1. Join the Apple Developer Program (99 USD a year).
2. In App Store Connect create the app with bundle ID `com.junaidsolangi.solace`.
3. Create an App Store Connect API key (Admin role), then add GitHub secrets `APPLE_TEAM_ID`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (the whole key file). Run **iPhone** again; it uploads to TestFlight.
4. Fill in **App Privacy** (Name, User ID, Other User Content; linked to the user, no tracking; add age and occupation under Other Data) and answer the age rating honestly, including user content and AI chat. Set 13+.
5. Add 6.9-inch iPhone screenshots.
6. Review note to paste: "Focus timer and study journal that works offline. AI features are optional and ask permission first, naming the providers. Friends accounts can be deleted in Settings. Users can report and block."

**Main risk:** Apple can reject apps that feel like a website in a wrapper (guideline 4.2). Solace works offline and uses notifications, haptics and sharing, which helps, but it has no guarantee.

## After launch

- Check the `reports` table in Supabase every day, and remove abusive accounts within 24 hours.
- Add words to the `blocked_words` table as needed.
- Watch your Fireworks and Serper spending in the first week.

## Store text (draft)

- **Name:** Solace: Focus Garden (check it is free; have a second choice)
- **Short line:** Focus, study and grow a garden with every session.
- **Description:** Solace turns focused time into a growing garden. Start a timer, note what you worked on, and watch your tree bear apples. Keep a journal and a to-do list, see your patterns, and focus alongside friends. Sprout, an optional AI helper, can plan your day and answer questions about your own progress. For ages 13 and over.
