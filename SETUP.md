# Putting MessMate online

Right now MessMate keeps its data in one browser. People join with just a name and email, but only on that device: nothing is sent anywhere, and other phones don't see it. Once you finish these steps, it runs at a web address like `https://your-mess.web.app`. Every member opens that address on their own phone and signs in with Google. Meals and expenses then update live on everyone's screen.

This uses Firebase from Google. The free **Spark** plan is far more than a mess needs, and you don't need a credit card. Setup takes about 15 minutes.

---

## 1. Create a Firebase project

1. Go to <https://console.firebase.google.com> and sign in with your Google account.
2. Click **Create a project**. Name it something like `green-villa-mess`; the name becomes part of your web address. Google Analytics isn't needed, so you can turn it off.

## 2. Register the web app and copy its config

1. On the project's home page, click the **Web** icon (`</>`) to add an app. Any nickname works. Leave "Firebase Hosting" unticked, because step 5 sets it up.
2. Firebase shows a block of code with `const firebaseConfig = { ... }`. Copy only the part between `{` and `}`.
3. Open `firebase-config.js` in this folder and replace the last line, `window.MESSMATE_FIREBASE = null;`, with:

   ```js
   window.MESSMATE_FIREBASE = {
     apiKey: "AIza...",
     authDomain: "green-villa-mess.firebaseapp.com",
     projectId: "green-villa-mess",
     storageBucket: "...",
     messagingSenderId: "...",
     appId: "..."
   };
   ```

These values are **not passwords**. Firebase web configs are public by design. What keeps your data safe is the rules file, `firestore.rules`, which you deploy in step 5.

## 3. Turn on Google sign-in

In the Firebase console, open **Build → Authentication → Get started → Sign-in method**. Enable **Google**, choose a support email, and click Save.

## 4. Create the database

Open **Build → Firestore Database → Create database**.

- **Location:** pick one close to your mess, for example `asia-south1 (Mumbai)`. You can't change it later.
- **Mode:** choose **production mode**. Your own rules replace the default ones in the next step.

## 5. Publish the app and the rules

You need Node.js, which you already have. Open Terminal in this folder and run these one at a time:

```bash
npm install -g firebase-tools
```

```bash
firebase login
```

```bash
firebase use --add
```

`firebase use --add` asks you to pick a project: choose the one from step 1. Give it any alias, for example `default`.

```bash
firebase deploy --only firestore:rules,hosting
```

When it finishes, it prints your **Hosting URL**, for example `https://green-villa-mess.web.app`. That's your MessMate.

## 6. Start using it

1. **You (the admin):** open the Hosting URL and click **Continue with Google**, then **Create mess**.
   - To keep the meals and expenses you've already entered, open the link **in the same browser you've been using** and choose **"Data saved in this browser"**. Then pick which member you are. Anyone who joined there with an email is invited automatically, as long as it's the email of their Google account.
   - Or, before step 2, open MessMate on the device that has your data and open **Settings** (tap your picture) → **Download backup**. Then choose **"A backup file"** here.
2. **Invite members:** on the **Members** page, add each person's **Google email**, or open an existing member and choose **Invite by email**. Then open the member, choose **Copy invite message** and send them the message on WhatsApp or Messenger.
3. **Members:** they open the link, sign in with that same Google account and tap **Join**. That's it. On a phone, they can use **Add to Home Screen** so it opens like an app.

---

## Who can do what

| | Admin | Member |
|---|---|---|
| Add or edit meals and guests for anyone | ✓ | ✓ |
| Add, edit or delete expenses | ✓ | ✓ |
| See reports and the activity log | ✓ | ✓ |
| Add or remove members, send invites, make admins | ✓ | — |
| Clear all meals and expenses (in Settings) | ✓ | — |

The server enforces these limits, not just the screen. A removed member loses access immediately. Every change is recorded in the activity log with who made it.

## Good to know

- **Works offline.** Changes made without internet are kept on the phone and sync automatically when it reconnects. On a computer, the side menu shows *All changes saved* or *Offline*. On a phone, a red cloud beside the month means changes aren't syncing right now.
- **Sign-in only works from the web address**, not by double-clicking `index.html` on your computer. With `firebase-config.js` left as `null`, MessMate keeps working on one device as before.
- **Updating later:** after changing any file, run `firebase deploy --only firestore:rules,hosting` again. Everyone gets the new version on their next refresh.
- **Changing the design:** `styles.css` is generated from the classes used in `index.html`. After adding or changing a `class="..."`, run `npx tailwindcss@3.4.17 -o styles.css --minify` in this folder, or the new class will have no effect. New icons must also be added to the `icon_names` list near the top of `index.html`.
- **Using your own domain:** if you add one under Hosting, also add it in **Authentication → Settings → Authorized domains**. If you don't, sign-in shows an "unauthorized domain" message.
- **Cost:** a mess of 10–20 people uses a tiny share of the free daily limits. MessMate only loads the month you're viewing.
