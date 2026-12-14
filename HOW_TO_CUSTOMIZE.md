# BCOPZ Christmas Friend Selection — Virtual World

An interactive snowy Christmas village website with **65 animated Santas** walking around the plaza, themed after your **Department of Commerce • B.Com Banking & Insurance (BCOPZ)** celebration poster and reference scene.

## How to Run
Just double-click `index.html` to open it in any modern browser (Chrome, Edge, Safari, Firefox) — **no installation or server required**.

---

## Two Easy Ways to Replace the 65 Sample People with Real Classmates

### Option 1: Directly in the Browser (No Code Editing!)
1. Open `index.html`.
2. Click **`⚙ Manage 65`** in the top-right corner.
3. Choose either:
   - **Bulk Upload Photos & Names**: Drag and drop up to 65 photos at once!
     - *Pro tip:* Name your files `01_Asha_Menon.jpg`, `02_Rahul_Nair.jpg`, ... or `Asha Menon.jpg`, and the tool automatically fills in each person's name and photo.
   - **Bulk Paste 65 Names**: Paste all 65 names (one per line) and click **Apply Names to Roster**.
   - **Edit Individual (65)**: Search any slot `#1` to `#65` to edit name, subtitle, message, or upload a photo.
4. When you're ready to host the website online (e.g., Vercel, Netlify, GitHub Pages) so everyone sees the real 65 people on their phones:
   - Go to **Event Controls & Export** -> click **Download `participants.js`**.
   - Replace the existing `data/participants.js` file with the downloaded one.

### Option 2: Using the `photos/` Folder + `data/participants.js`
1. Copy all 65 student photos into the `photos/` folder (e.g., `photos/01.jpg` ... `photos/65.jpg`).
2. Open `data/participants.js` and update each entry's `name`, `photo`, and optional `message`.

---

## Live Event Features
- **65 Animated Walking Santas** in a starry snowy village with glowing Christmas tree, church, snowman, wooden signs (`Merry Christmas ♡`, `Spread Love ♥`, `Share Happiness ☺`, `Be Kind ♥`), and Santa's sleigh flying past the moon.
- **Tap/Click any Santa** to burst golden sparkles and reveal the person's photo, name, and festive message.
- **Surprise Pick (`🎲`)**: Picks a random unrevealed Santa with camera zoom.
- **Shuffle 65 Santas**: Randomizes which Santa holds which person.
- **Hide Selected Santas / Show Revealed Names**: Toggleable inside the **Revealed Roster** drawer.
- **Music Box (`🎵`)**: Synthesized Web Audio "We Wish You a Merry Christmas" & bell chimes.

---

## 3D village (version 2)
- Run it the same way: double-click `index.html`. It works offline.
- Camera: drag to orbit, right-drag (or two fingers) to pan, scroll or pinch to zoom,
  double-click to focus, **Reset Camera** to go back.
- Effects lower themselves automatically if the device drops below about 45 FPS.
- The 3D source is in `src/`. After editing it, rebuild `js/world.js` with Node.js:
  `npm i three esbuild` then `npx esbuild src/world3d.js --bundle --minify --format=iife --outfile=js/world.js`
