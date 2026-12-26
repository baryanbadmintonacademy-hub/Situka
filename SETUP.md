# Setup (once, about 30 minutes)

## 1. Firebase (login and security)
1. At console.firebase.google.com create a new project for Situka.
2. Build > Authentication > Get started > enable **Email/Password**. Under Users, add the admin's email and a strong password. Copy the **User UID**.
3. Build > Firestore Database > Create database (production mode).
4. Firestore > Data: start a collection `admins`; document ID = the User UID; add any field, e.g. `name`.
5. Firestore > Rules: replace everything with the contents of `firestore.rules`, then **Publish**.
6. Project settings > Your apps > add a **Web app** and tick **Also set up Firebase Hosting**. You do not need to copy any keys.

## 2. Cloudinary (photos and videos)
1. Create a free account at cloudinary.com and note the **Cloud name**.
2. Settings > Upload > Upload presets > Add preset. Signing mode **Unsigned**. Restrict allowed formats to
   `jpg,png,webp,heic,mp4,mov,webm`, and set a folder such as `situka`.
3. Do not put these in any file. Enter them in the admin panel under **Media settings**.

## 3. Publish (Firebase Hosting, needs Node.js)
From this folder:

    npm install -g firebase-tools
    firebase login
    firebase use --add
    firebase deploy

The admin panel and published content work only on Firebase Hosting (your own domain can be connected there).
Opened by double-clicking, the pages show their built-in text.

## Using the admin panel
Open `yourwebsite/admin.html` (also linked as "Admin" in the footer). Add slides under **Home slides**;
once at least one is published, the slideshow replaces the logo banner on the home page.

## Good to know
- Security is enforced by Firebase rules, not by hiding the admin page.
- Cloudinary uploads use an unsigned preset kept where only admins can read it. If it ever leaks, delete the preset and make a new one.
- Deleting an item removes it from the website. Delete the file itself in the Cloudinary media library.
- The newsletter collects addresses. Sending is done from your email or a mailing service.
- Use only photos you have permission to publish (parent or guardian consent for children).
- Consider enabling Firebase App Check to reduce spam sign-ups.
