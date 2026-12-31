// Builds public/index.html from the list below. Run: node build.mjs
// To add an ad: add a line in encode.sh, run it, add an entry here, run this.
import { writeFileSync } from 'node:fs'

// focus / eye: which part of the cover shows while a sachet is closed (desktop / phone), 0 = left, 100 = right.
// lift: slides the cover up while closed, so the face sits above the title.
const ads = [
  {
    slug: 'raspberry-vs-lemon', title: 'Raspberry vs Lemon', secs: 38, style: '3D character comedy',
    focus: 54, eye: 42, lift: 14, foil: '#8f0f51',
    idea: 'Two flavours have a title fight in a glass of ice. Nobody wins, so it becomes a drink.',
    hook: 'Ladies and gentlemen! Tonight! One glass! Two flavours!',
    sells: 'The tart taste, and nothing else.',
    script: [
      ['Announcer', 'Ladies and gentlemen! Tonight! One glass! Two flavours!'],
      ['Announcer', 'In the pink corner! Small, but furious! Raspberry!'],
      ['Announcer', 'In the yellow corner! Sour since birth! Lemon!'],
      ['Announcer', 'No sugar! No tablets! No mercy!'],
      ['Announcer', 'Oh! Lemon, with the zing! Raspberry hits back! They’re both in the ice! Oh, that is properly tart!'],
      ['Announcer', 'It’s a draw! No, wait! It’s a drink! Healthy Metal! Raspberry lemon flavour! 250 milligrams of magnesium!'],
      ['Announcer', 'Try five nights! Just pay £3.95 postage!'],
      ['The fighters', 'Rematch? Tomorrow night.'],
      ['Announcer', 'Tap the button! And get your first five!'],
    ],
  },
  {
    slug: 'supplement-graveyard', title: 'The Supplement Graveyard', short: 'Supplement Graveyard', secs: 27, style: '3D comedy with a narrator',
    focus: 52, eye: 52, lift: 2, foil: '#431a0c',
    idea: 'A funeral for the tubs at the back of the cupboard. The vitamin D was taken twice. Nobody talks about the fish oil.',
    hook: 'There’s a graveyard in your kitchen.',
    sells: 'A second go, for anyone who gave up on tablets.',
    script: [
      ['Narrator', 'There’s a graveyard in your kitchen. Here lies the vitamin D. Taken twice. The fish oil. We don’t talk about the fish oil.'],
      ['Narrator', 'And the magnesium. Ninety tablets. Eighty-seven left. You’re not lazy. It just felt like a chore.'],
      ['Narrator', 'So, make it a drink! Healthy Metal. It’s raspberry lemon flavour, and properly tart. 250 milligrams of magnesium. No sugar.'],
      ['Narrator', 'Try five nights. You just pay £3.95 for postage. Go on, tap below! Rest in peace, tablets.'],
    ],
  },
  {
    slug: '914pm', title: '9:14pm', secs: 21, style: 'Talking fridge food',
    focus: 100, eye: 82, lift: 0, foil: '#0d4f55',
    idea: 'You’ve opened the fridge three times and you’re not hungry. The cheese has noticed. Colin the cucumber is still hopeful.',
    hook: 'That’s the third time you have opened that fridge tonight.',
    sells: 'One small thing that’s yours at the end of the day.',
    script: [
      ['Narrator', 'That’s the third time you have opened that fridge tonight.'],
      ['Cheese', 'They’re back.'], ['Colin', 'Is it me?'], ['Cheese', 'It’s never you, Colin.'],
      ['Narrator', 'You’re not even hungry! You just want something that’s yours.'],
      ['Colin', 'Oh wow! Who is that?'], ['Cheese', 'The one they actually want.'],
      ['Narrator', 'This is Healthy Metal. It’s raspberry lemon flavour, and it’s properly tart. 250 milligrams of magnesium, no sugar.'],
      ['Narrator', 'Try five nights. You just pay £3.95 for postage. Go on, tap below!'],
    ],
  },
  {
    slug: '20-second-challenge', title: 'The 20-Second Challenge', short: '20-Second Challenge', secs: 28, style: '3D game show',
    focus: 46, eye: 30, lift: 11, foil: '#1a1440',
    idea: 'A game show with one nervous contestant. The tablet gets three rounds against the drink, and the loser goes back in the cupboard.',
    hook: 'This tablet has twenty seconds to beat this drink!',
    sells: 'A drink you’d look forward to, over a tablet you wouldn’t.',
    script: [
      ['Host', 'This tablet has twenty seconds to beat this drink! Loser goes back in the cupboard.'],
      ['Host', 'Round one. Taste!'], ['Tablet', 'Um. I’m chalky.'], ['Host', 'Raspberry lemon!'],
      ['Host', 'Round two. Fun!'], ['Tablet', 'You just swallow me.'], ['Host', 'Tear it! Pour it! Add ice!'],
      ['Host', 'Final round. Would you look forward to it tomorrow?'], ['Tablet', 'Probably not.'],
      ['Host', 'Back in the cupboard!'], ['Tablet', 'See you in March.'],
      ['Host', 'The winner is Healthy Metal! 250 milligrams of magnesium, and no sugar. Try five nights. You just pay £3.95 for postage. Go on, tap below!'],
    ],
  },
  {
    slug: 'apology-from-your-tablets', title: 'An Apology From Your Tablets', short: 'An Apology', secs: 25, style: 'Character to camera',
    focus: 50, eye: 30, lift: 21, foil: '#5f3b16',
    idea: 'A tub of magnesium tablets films itself saying sorry. It’s big, it’s chalky, and it has seen the new one.',
    hook: 'Hi. It’s me. Your magnesium tablets.',
    sells: 'No guilt about the tub you stopped taking.',
    script: [
      ['Tub', 'Hi. It’s me. Your magnesium tablets. You took me for three days. Then you stopped. It’s fine. I’m big. I’m chalky. I get it.'],
      ['Tub', 'But I’ve seen the new one. It’s a drink. It’s raspberry lemon, and it comes with ice. Ice! I never got ice.'],
      ['Tub', '250 milligrams of magnesium. No sugar. Try five nights. You just pay £3.95 for postage. Go on, tap below.'],
      ['Tub', 'Could you leave the light on?'],
    ],
  },
  {
    slug: 'drink-it-instead', title: 'Drink It Instead', secs: 19, style: '3D cartoon',
    focus: 18, eye: 26, lift: 13, foil: '#111b4a',
    idea: 'Dee is bored of tablets. The host offers one that costs a million pounds. It’s still a tablet.',
    hook: 'I keep forgetting my magnesium tablets.',
    sells: 'Magnesium you can drink, explained in one joke.',
    script: [
      ['Dee', 'I keep forgetting my magnesium tablets. They’re just so boring!'],
      ['Host', 'What if it cost one million pounds?'], ['Dee', 'It’s still a tablet.'],
      ['Host', 'Okay! So drink it instead! This is Healthy Metal. It’s magnesium you can drink. It’s raspberry lemon flavour, with no sugar.'],
      ['Dee', 'Ooh, that’s tart! I like it! Try five nights. You just pay £3.95 for postage. Go on, tap below!'],
    ],
  },
  {
    slug: 'made-to-drink', title: 'Made to Drink', secs: 23, style: 'Cinematic product film',
    focus: 54, eye: 50, lift: 0, foil: '#02222d',
    idea: 'The quiet one. A tablet falls, a sachet tears, and the rest is ice and slow pouring.',
    hook: 'Some things, you swallow. This one, you sip.',
    sells: 'The product itself, shot close up.',
    script: [
      ['Narrator', 'Some things, you swallow. This one, you sip.'],
      ['Narrator', 'Magnesium, with raspberry and lemon flavour. Ice cold. Properly tart. No sugar.'],
      ['Narrator', 'Healthy Metal. Magnesium, made to drink. Try five nights. Just pay £3.95 for postage.'],
    ],
  },
]

// Set by deploy step so link previews get a full image address.
const SITE = process.env.SITE_URL || 'https://seven-tart-ads.vercel.app'
const poster = a => `media/${a.slug}.jpg`
const file = a => `media/${a.slug}-720.mp4`
const play = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.9l10.7-6.8c.6-.4.6-1.3 0-1.7L9.600 4.300C8.900 3.900 8 4.400 8 5.200z"/></svg>'
const icon = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`

const sachet = (a, i) => `
      <li class="sachet${i ? '' : ' is-open'}" style="--foil:${a.foil};--focus:${a.focus}%;--eye:${a.eye}%;--lift:-${a.lift}%">
        <a href="${file(a)}" data-ad="${a.slug}" aria-label="Watch ${a.title}, ${a.secs} seconds">
          <span class="pack"><img src="${poster(a)}" alt="" width="720" height="1280"${i ? '' : ' fetchpriority="high"'}>
          <span class="name">${a.short || a.title}</span>
          <span class="cue">${play}<span>Watch<i> with sound</i></span></span></span>
          <span class="crimp top"></span><span class="crimp"></span>
        </a>
      </li>`

const caption = (a, i) => `
        <div class="cap${i ? '' : ' is-on'}"><strong>${a.title}</strong><span>“${a.hook}”</span></div>`

const entry = a => `
      <article class="ad" id="about-${a.slug}" data-slug="${a.slug}" data-title="${a.title}">
        <a class="thumb" href="${file(a)}" data-ad="${a.slug}" tabindex="-1" aria-hidden="true">
          <img src="${poster(a)}" alt="" width="720" height="1280" loading="lazy"><span class="badge">${play}</span>
        </a>
        <div class="body">
          <h3>${a.title.replace(/\S+-\S+/, m => `<span class="nb">${m}</span>`)}</h3>
          <p class="meta">${a.secs} seconds, ${a.style[0].toLowerCase() === '3' ? a.style : a.style[0].toLowerCase() + a.style.slice(1)}</p>
          <p class="idea">${a.idea}</p>
          <dl>
            <div><dt>Opens with</dt><dd>“${a.hook}”</dd></div>
            <div><dt>What it sells</dt><dd>${a.sells}</dd></div>
          </dl>
          <div class="acts">
            <a class="btn" href="${file(a)}" data-ad="${a.slug}" aria-label="Watch ${a.title}">${play}Watch</a>
            <button class="btn quiet" type="button" data-share="${a.slug}">Copy link</button>
          </div>
          <details><summary>Read the script</summary>
            <div class="script">${a.script.map(([who, line], i) => `<p>${i && a.script[i - 1][0] === who ? '' : `<b>${who}</b>`}${line}</p>`).join('')}</div>
          </details>
        </div>
      </article>`

const html = `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Seven ads for one very tart drink</title>
<meta name="description" content="Seven short vertical ad concepts for Healthy Metal’s raspberry lemon magnesium drink. Watch the whole set in three minutes.">
<meta name="theme-color" content="#c1ebe9">
<meta property="og:type" content="website">
<meta property="og:title" content="Seven ads for one very tart drink">
<meta property="og:description" content="Seven short vertical ad concepts for Healthy Metal. Watch the whole set in three minutes.">
<meta property="og:image" content="${SITE}/og.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="fonts/outfit.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="styles.css">
</head>
<body>
<main>
  <section class="hero" aria-labelledby="h">
    <h1 id="h">Seven ads for one very tart drink.</h1>
    <div class="intro">
      <p>Short vertical ad concepts for Healthy Metal’s raspberry lemon magnesium. Open one to watch it with sound, or let the whole set run.</p>
      <button class="btn hot needs-js" type="button" data-play-all>${play}Play all seven, 3 min</button>
    </div>
    <ul class="row">${ads.map(sachet).join('')}
    </ul>
    <div class="under">
      <div class="caps" aria-hidden="true">${ads.map(caption).join('')}
      </div>
      <button class="btn quiet needs-js" type="button" data-previews>Pause previews</button>
    </div>
  </section>

  <section class="catalogue" aria-labelledby="c">
    <h2 id="c">What happens in each one</h2>
    <div class="grid">${ads.map(entry).join('')}
      <div class="all needs-js">
        <h3>That’s all seven.</h3>
        <p>Three minutes, start to finish.</p>
        <button class="btn light" type="button" data-play-all>${play}Play the whole set</button>
      </div>
    </div>
  </section>
</main>

<footer>
  <p>These are independent ad concepts. This isn’t Healthy Metal’s own website, and the ads haven’t been published by them. The videos are watermarked previews, so please don’t use them without permission.</p>
  <p>Voice credit for The Supplement Graveyard, 9:14pm, The 20-Second Challenge, Drink It Instead and Made to Drink: Pocket TTS (Kyutai), based on a recording by Alba MacKenna, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, modified.</p>
</footer>

<dialog class="theatre" aria-label="Ad player">
  <div class="t-frame">
    <div class="t-top">
      <nav class="t-steps" aria-label="Choose an ad">${ads.map(a => `<button type="button" data-step="${a.slug}" aria-label="${a.title}"></button>`).join('')}</nav>
      <p class="t-name"></p>
      <button class="t-btn t-close" type="button" aria-label="Close">${icon('M6.700 5.300a1 1 0 0 0-1.400 1.400L10.600 12l-5.300 5.300a1 1 0 1 0 1.400 1.400L12 13.400l5.300 5.300a1 1 0 0 0 1.400-1.400L13.400 12l5.300-5.300a1 1 0 0 0-1.400-1.400L12 10.600z')}</button>
    </div>
    <div class="t-stage">
      <video playsinline preload="auto"></video>
      <span class="t-spin"></span>
      <button class="btn light t-unmute" type="button" hidden>Tap for sound</button>
      <div class="t-end" hidden>
        <button class="btn light" type="button" data-again>Watch again</button>
        <button class="btn hot" type="button" data-next></button>
      </div>
    </div>
    <div class="t-controls">
      <button class="t-btn" type="button" data-go="-1" aria-label="Previous ad">${icon('M7 5a1 1 0 0 1 1 1v4.800l9.400-5.900A1 1 0 0 1 19 5.800v12.400a1 1 0 0 1-1.600.900L8 13.200V18a1 1 0 1 1-2 0V6a1 1 0 0 1 1-1z')}</button>
      <button class="t-btn t-play" type="button" aria-label="Pause">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M8 5.200v13.600c0 .800.900 1.300 1.600.900l10.700-6.800c.600-.400.600-1.300 0-1.700L9.600 4.300C8.900 3.900 8 4.400 8 5.200z"/><path class="i-pause" d="M7.500 4.500h2a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1zm7 0h2a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1z"/></svg></button>
      <button class="t-btn" type="button" data-go="1" aria-label="Next ad">${icon('M17 5a1 1 0 0 0-1 1v4.800L6.600 4.900A1 1 0 0 0 5 5.800v12.400a1 1 0 0 0 1.600.900l9.400-5.900V18a1 1 0 1 0 2 0V6a1 1 0 0 0-1-1z')}</button>
      <input class="t-seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Position in the ad">
      <button class="t-btn t-mute" type="button" aria-label="Mute">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.600v14.800a.9.9 0 0 1-1.500.7L6.300 16H4a1.500 1.500 0 0 1-1.500-1.500v-5A1.500 1.500 0 0 1 4 8h2.300l4.200-4.100a.9.9 0 0 1 1.500.7z"/><path class="i-on" d="M14.800 8.200a1 1 0 0 1 1.400.2 6 6 0 0 1 0 7.200 1 1 0 0 1-1.600-1.200 4 4 0 0 0 0-4.800 1 1 0 0 1 .2-1.400zm2.900-2.900a1 1 0 0 1 1.400.1 10 10 0 0 1 0 13.200 1 1 0 1 1-1.500-1.300 8 8 0 0 0 0-10.600 1 1 0 0 1 .1-1.400z"/><path class="i-off" d="M15.300 9.300a1 1 0 0 1 1.400 0l1.300 1.300 1.300-1.300a1 1 0 1 1 1.400 1.400L19.400 12l1.300 1.300a1 1 0 0 1-1.400 1.400L18 13.400l-1.300 1.300a1 1 0 0 1-1.400-1.400l1.300-1.300-1.300-1.300a1 1 0 0 1 0-1.400z"/></svg></button>
    </div>
  </div>
  <aside class="t-side">
    <h2></h2><p class="meta"></p><p class="idea"></p>
    <div class="script" tabindex="0" role="region" aria-label="Script"></div>
    <button class="btn quiet" type="button" data-share="">Copy link</button>
  </aside>
</dialog>
<script src="app.js" defer></script>
</body>
</html>
`
writeFileSync(new URL('./public/index.html', import.meta.url), html)
console.log(`Built index.html with ${ads.length} ads`)
