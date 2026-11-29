/* ==========================================================================
   ✏️  EDIT YOUR CONTENT HERE — everything personal lives in this one object.
   --------------------------------------------------------------------------
   PHOTOS: leave photo: "" to show a pretty placeholder. To use a real photo,
   put an image URL or a data: URI in photo: "...". (If you host this page
   yourself, e.g. on Netlify/Vercel, you can also use "photos/us1.jpg".)
   MUSIC: leave src: "" to play the built-in music-box “Happy Birthday”, or
   set src to an .mp3 URL to use your own song.
   DATES: anything marked  ← EDIT  is a placeholder — swap in your real ones.
   ========================================================================== */
window.BIRTHDAY_CONFIG = {
  herName: "Pari",
  nicknames: ["Katbach", "Kotarbach", "Lulu"],   // shown rotating under her name
  yourName: "Your favourite person",
  birthdayMonth: 11,   // November
  birthdayDay: 30,

  /* 🌍 Long distance — the two of you */
  her: { label: "You", city: "Riyadh", country: "Saudi Arabia", flag: "🇸🇦", timeZone: "Asia/Riyadh", coords: [24.7136, 46.6753], avatar: "src/her.png" },
  me:  { label: "Me",  city: "Srinagar", country: "Kashmir, India", flag: "🇮🇳", timeZone: "Asia/Kolkata", coords: [34.0837, 74.7973], avatar: "src/mine.png" },
  firstTalkDate: "2023-01-10",   // ← EDIT: the day we first started talking (YYYY-MM-DD)
  meetDate: "",                  // ← EDIT: the day we finally meet (YYYY-MM-DD). Leave "" if not decided yet.

  distance: {
    title: "Miles Apart, Hearts Together",
    midnightNote: "I wished you at 12:00 AM your time. That’s 2:30 AM here in Kashmir, and I stayed up for every minute of it. 🌙",
    hugButton: "Hold to send a hug 🤗",
    hugSent: "Hug delivered across {km} km 🤗"
  },

  // 🔐 PASSCODE GATE — shown first before the countdown & surprise (case-insensitive)
  passcode: {
    code: "parilagywandith",
    title: "Psst… this surprise is locked 🔐",
    subtitle: "Enter our secret phrase to unlock your birthday surprise, Pari.",
    placeholder: "Type the secret phrase…",
    hint: "Hint: the line I ask you to say to me every single time 😉💗",
    button: "Unlock 💗",
    wrong: "Not quite, my love, try again! 💭"
  },

  // ⏳ COUNTDOWN — Shows a live countdown first, until this moment (in HER time zone above), then opens the surprise.
  // Tip: add ?preview to the link to skip the countdown while you test.
  countdown: {
    target: "2026-11-30T00:00",   // 30 November, 12:00 AM in HER time (midnight Riyadh = 2:30 AM Kashmir)
    title: "Something special is waiting for you, Lulu…",
    subtitle: "It unlocks at midnight, your time. Not a second earlier 😌",
    doneTitle: "It’s midnight! 🎉",
    doneSubtitle: "Your birthday has officially begun. Happy birthday, my Lulu! 💗",
    doneButton: "Open my surprise 🎁"
  },

  music: { src: "" },

  intro: {
    heading: "Hey, Katbach! 💗",
    subtitle: "Every mile between us disappears tonight… I made something with all my heart, just for you.",
    button: "Open Your Surprise ✨",
    messageTitle: "Happy Birthday, my Pari ❤️",
    message: [
      "Today isn’t just another day, it’s the day the most special person in my life was born.",
      "Miles away, my whole heart is celebrating you, every laugh, every call, and every moment we’ve shared.",
      "I can’t hand you these gifts in person yet, so I poured everything I feel into this little world for you. Are you ready?"
    ],
    readyButton: "I’m ready 💗"
  },

  secretMessage: "Psst… here’s my real secret, Katbach 🗝️ I still have a whole hidden folder of your screenshots, silly video-call faces, and voice notes, and whenever I’m having a rough day, I replay them just to hear your laugh and remind myself how lucky I am to call you mine. Don’t tell anyone 🤫💗",

  boxes: {
    gallery:  { name: "Screenshots of Us",      emoji: "📸" },
    timeline: { name: "How We Happened",        emoji: "🥹" },
    letters:  { name: "Open When...",           emoji: "💌" },
    quiz:     { name: "How Well Do You Know Us?", emoji: "🎮" },
    reasons:  { name: "Reasons I Love You",     emoji: "❤️" },
    cake:     { name: "Your Birthday Cake",     emoji: "🎂" },
    bucket:   { name: "When We Finally Meet",   emoji: "✈️" },
    final:    { name: "The Final Surprise",     emoji: "🌙" }
  },

  /* 📸 Box 1 — screenshots, video-call moments, photos you sent each other */
  gallery: [
    { photo: "src/20240127_155636_IMG_2311_Original.PNG", caption: "The first photo you ever sent me", date: "2022", note: "2022, the very first time you sent me your photo. I still remember how my heart skipped a beat." },
    { photo: "src/20240309_225330_IMG_2785_Original.JPG", caption: "Those eyes in red", date: "2022", note: "Also from 2022, right at the start of us. Even in a niqab, your eyes said everything. I’ve saved this since day one." },
    { photo: "src/20251208_202855_91337ad6-64b8-4925-a600-0f36a7b59b31.jpg", caption: "Iced coffee date (soon)", date: "Mar 2026", note: "Looking so cute in your olive hijab with your iced drink. Next time, I’m sitting across from you at that table." },
    { photo: "src/20251218_095151_IMG_6310.PNG", caption: "Us, drawn into existence", date: "Apr 2026", note: "Until we take this picture for real, this sketch is my favourite glimpse of our future." },
    { photo: "src/20260115_023441_IMG_6539.PNG", caption: "2:34 AM & still laughing", date: "May 2026", note: "You dancing and laughing in your plaid PJs at 2:34 AM while I just grinned from under my blanket." },
    { photo: "src/20260305_234116_IMG_6897.PNG", caption: "Sleepy call, blurry screen", date: "Jun 2026", note: "The screen went blurry and your eyes were half-closed, and I still screenshotted it because you looked adorable." },
    { photo: "src/20260322_125444_IMG_7218.PNG", caption: "Softest smile", date: "Jul 2026", note: "You in that floral hijab, effortlessly pretty, calm, and my favourite sight on any day." },
    { photo: "src/her.png", caption: "Your half of the moon", date: "2026", note: "“And I know where to look”, our matching couple DP, always reminding me we share the same sky." },
    { photo: "src/mine.png", caption: "My half of the moon", date: "2026", note: "“You know where to find me…”, right here in Kashmir, always looking for you." }
  ],

  /* 🥹 Box 2 — your story so far */
  timeline: [
    { date: "Aug 2026", title: "Calls that never wanted to end", photo: "src/Screenshot_20261128_230220_Gallery.jpg", message: "Even on ordinary days in a black tee and earphones, just seeing you on my screen makes everything better." },
    { date: "Sep 2026", title: "White hijab & late-night smiles", photo: "src/Screenshot_20261128_230312_Gallery.jpg", message: "You talking to me in your white hijab while I lay there smiling like an idiot. My favourite part of the night." },
    { date: "Oct 2026", title: "You called me from the Kaaba", photo: "src/Screenshot_20261128_230330_Gallery.jpg", message: "Seeing you in front of the Kaaba on video call, my heart felt so full. May Allah always bless us and keep us together." },
    { date: "Nov 2026", title: "Hello Kitty filter & silly moments", photo: "src/Screenshot_20261128_230334_Gallery.jpg", message: "You testing cute Hello Kitty filters on call while I just watched you and smiled. Never stop being this playful." },
    { date: "Nov 2026", title: "2:26 AM under the blanket", photo: "src/Screenshot_20261128_230426_Gallery.jpg", message: "Late-night calls past 2 AM, you in your plaid shirt, me hiding under the blanket just to hear your voice before sleep." },
    { date: "Nov 2026", title: "My favourite view", photo: "src/Screenshot_20261128_230449_Gallery.jpg", message: "Those warm brown eyes looking up, every time I see this photo, I fall for you all over again." },
    { date: "30 Nov 2026", title: "Happy Birthday, Pari 💗", photo: "src/file_0000000053c8820793a17fcf69837133.png", message: "Every dua on this card is from my heart: always be happy, stay healthy, achieve all your dreams, and stay close to me forever." }
  ],

  /* 💌 Box 3 */
  letters: [
    { label: "you’re missing me", emoji: "🥺", message: "My Katbach, close your eyes and imagine the first hug we’ll ever have, the long kind where neither of us lets go first. From those very first photos in 2022 to right now, every day brings me one day closer to you." },
    { label: "we just had a little fight", emoji: "🤍", message: "Even when we argue and you act like my little drama queen, remember I can never stay mad at you for more than two minutes. I’ll always be the one coming back to patch up, because I’d never let you go to sleep upset." },
    { label: "the time difference feels unfair", emoji: "⏰", message: "Two and a half hours between Riyadh and Kashmir. That’s why I’m happily wide awake at 2:30 AM just to hear your voice notes or watch you laugh in your PJs on video call." },
    { label: "you’re sad or overwhelmed", emoji: "🌧️", message: "You don’t have to be strong all the time, Lulu. Call me, cry to me, or say nothing at all. I’ll stay on the line in the quiet with you until you feel safe again." },
    { label: "you can’t sleep", emoji: "🌙", message: "Look out your window, the same moon is over Kashmir right now. Put your earphones in, imagine me hiding under my blanket on a 2 AM call with you, and rest your eyes. I’m right here." },
    { label: "the distance feels too far", emoji: "🗺️", message: "2,900 km sounds like a lot until I remember how far we’ve already come since 2022. Every call, every screenshot, and every dua, even your call from the Kaaba, makes this distance feel small." },
    { label: "you need a reminder of how loved you are", emoji: "💗", message: "You are not just my girlfriend, Pari, you are my happiness, my strength, and my favourite person forever. My Kotarbach, you are deeply, endlessly loved." },
    { label: "we finally meet", emoji: "✈️", message: "If you’re reading this after we’ve met, no more sketches and no more screens, I’m probably right next to you, holding your hand and staring at you like an idiot. Now come here. 🤍" }
  ],

  /* 🎮 Box 4 */
  quiz: {
    questions: [
      { q: "What do I love calling you?", options: ["Katbach", "Kotarbach", "Lulu", "All of these, depending on my mood 💕"], answer: 3, right: "Yes! My Katbach, my Kotarbach, my Lulu, all three are yours. 💗", wrong: "Trick question: it’s all of them! Katbach, Kotarbach, and Lulu. 🥰" },
      { q: "What is my favourite thing to listen to from you?", options: ["Your voice notes", "Your sleepy voice at night", "Your laugh on video call", "All of the above, on repeat 🎧"], answer: 3, right: "100%! I replay your voice notes way more than I’ll ever admit. 🥹", wrong: "All of them! Your voice is genuinely my favourite sound in the world. 🎶" },
      { q: "Who said “I love you” first?", options: ["You did", "Me, after typing and deleting it ten times", "We said it at the same time", "Still waiting for you to say it first 😌"], answer: 1, right: "Guilty! Scariest and easiest thing I’ve ever said. ❤️", wrong: "It was me! Typed, deleted, typed again, and meant every word. 💌" },
      { q: "Be honest… who starts the fights more? 👀", options: ["Me (definitely me)", "You, my little drama queen 😌", "Both of us equally", "We never fight, only cute debates"], answer: 1, right: "Haha, at least you admit it, Katbach! Still love you the most. 😘", wrong: "Nice try blaming me! We both know who gets dramatic first 😌💗" },
      { q: "And who always comes back to patch up after a fight?", options: ["Me, because I can’t stay mad at you", "You", "Both of us within 5 minutes", "Neither, we just pretend nothing happened"], answer: 0, right: "Always! I could never go to sleep with you upset. 🤍", wrong: "It’s always me! Because even when I’m mad, I miss you in 2 minutes. 🥺" },
      { q: "When it’s midnight for you in Riyadh, what time is it for me in Kashmir?", options: ["11:30 PM", "1:30 AM", "2:30 AM", "3:00 AM"], answer: 2, right: "Exactly! That’s why my sleep schedule belongs to you now. 😴", wrong: "It’s 2:30 AM! I’m always 2½ hours ahead of you. ⏰" },
      { q: "How excited are you for what we’ll do together when we meet? 🥰", options: ["Late-night movies together 🎬", "Coffee & tea dates ☕", "Long outings together 🚗", "All of these, I can’t wait! 💗"], answer: 3, right: "Same!! Every single one of them with you is going to be my favourite memory. 🥹💗", wrong: "Trick question, we’re doing ALL of them together, and I’m counting down! 🥰✨" },
      { q: "What will be the very first thing I do when we meet?", options: ["Say hi", "Take a selfie", "Hug you and not let go", "Cry a little (a lot)"], answer: 2, right: "Yes. And I’m not letting go for a while. 🤗", wrong: "I’m hugging you first. Crying comes right after. 🥹" },
      { q: "Where would you want us to see each other for the very first time? 🥺", options: ["At the airport ✈️", "At home 🏡", "In Anantnag 🏔️", "Depends on the moment 😌", "Anywhere you say 💗"], answer: 4, right: "Anywhere in the world works for me, as long as I get to run up and hug you first. 🥹💗", wrong: "Honestly? Anywhere you say! Airport, Anantnag, or home, just standing in front of you is everything. 🤍" },
      { q: "What do I want to show you first in Kashmir?", options: ["Dal Lake on a shikara", "Snow in Gulmarg", "The tulip garden", "All of it, slowly, with you"], answer: 3, right: "All of it. I want to show you my whole world. 🏔️", wrong: "Trick question: all of it, one day at a time. 🏔️" },
      { q: "What do I secretly do whenever I unlock my phone?", options: ["Check the weather", "Check your time first 🕰️", "Open Instagram", "Play a game"], answer: 1, right: "Always! My eyes check Riyadh time first to see if you’re awake or sleeping. 💗", wrong: "I check your time first! Always wondering what my Katbach is up to. 🕰️" },
      { q: "What keeps us going even when the distance feels hard?", options: ["Our late-night calls & voice notes", "Making dua for us", "Knowing we’ll finally meet soon", "All of these, every single day 🤍"], answer: 3, right: "100%! Every call, every dua, and our future together makes every mile worth it. 🥹", wrong: "All of these! Together they make 2,900 km feel like nothing. 💞" },
      { q: "How much do I love you?", options: ["A little", "A lot", "From Kashmir to Saudi and back", "More than all of these combined"], answer: 3, right: "Correct, and it grows every single day. ✨", wrong: "Way more than that. More than all of them combined! 💞" }
    ],
    finalMessage: "No matter the score, you’ve already won the biggest prize: my whole heart, sent all the way from Kashmir. 🏆"
  },

  /* ❤️ Box 5 */
  reasons: [
    "Your voice notes make my whole day better.",
    "You make a phone screen feel like home.",
    "You stay up late for me, even when you’re tired.",
    "Your good-morning texts, waiting for me when I wake up.",
    "You never let the distance make us feel far.",
    "The way you laugh when the call lags at the wrong moment.",
    "You remember the tiny things I mention once.",
    "You believe in us, even on the hard days.",
    "You’re kind to everyone, even when nobody’s watching.",
    "You listen to me like I’m the only person in the world.",
    "You send me songs that remind you of us.",
    "You make me want to be a better person.",
    "The little face you make on video calls when you’re concentrating.",
    "You’re brave, even when you’re scared.",
    "You laugh at my terrible jokes (mostly).",
    "The way you say my name.",
    "You’re honest with me, even when it’s hard.",
    "You make waiting feel worth it.",
    "You show up for me, every single day, from 2,900 km away.",
    "You turn ordinary calls into my favourite memories.",
    "You care so deeply about the people you love.",
    "Your sleepy voice at the end of the day.",
    "You’re my best friend and my favourite person.",
    "You make me feel safe without even being here.",
    "Your curiosity about my world, my home, my Kashmir.",
    "You never let me go to sleep upset.",
    "You see the beauty in small things.",
    "Every version of you, the silly, the soft, the strong.",
    "Because loving you is the easiest thing I’ve ever done.",
    "Because you’re you, and that will always be enough."
  ],

  /* 🎂 Box 6 */
  cake: {
    candles: 5,
    instruction: "I can’t light them in person, so I lit them from Kashmir. Make a wish, then tap each candle to blow it out 🕯️",
    wishTitle: "Your wish is on its way ✨",
    wish: "I hope this year gives you everything you’ve been quietly hoping for. And I hope this is the last birthday I celebrate with you through a screen. Next year, I want to be right there, beside you. Happy birthday, my Kotarbach. 💗"
  },

  /* ✈️ Box 7 — category can be anything; the filter buttons build themselves */
  bucketList: [
    { icon: "🤗", title: "Our very first real hug", note: "At the airport, the long kind where neither of us lets go first. Since 2022, I’ve waited for this.", category: "First Meeting" },
    { icon: "🤝", title: "Hold your hand for real", note: "No phone screen, no bad network, no blurry video, just your hand in mine.", category: "First Meeting" },
    { icon: "🧋", title: "Our real iced coffee date", note: "Just like your cute olive-hijab photo, except I’m finally sitting across from you at the table.", category: "First Meeting" },
    { icon: "📸", title: "Take our first real photo together", note: "Finally turning our favourite sketch of us hugging into a real picture.", category: "First Meeting" },
    { icon: "🛶", title: "Shikara ride on Dal Lake", note: "At sunset, sipping hot kahwa, with my Katbach right next to me.", category: "Kashmir" },
    { icon: "❄️", title: "Your first snow in Gulmarg", note: "Snowball fight, I’ll let you win (maybe), then warm your hands in mine.", category: "Kashmir" },
    { icon: "🌷", title: "The tulip garden in spring", note: "Millions of tulips, and I’ll still only be looking at you, Lulu.", category: "Kashmir" },
    { icon: "🍲", title: "A proper Kashmiri Wazwan", note: "Watching you try every dish until you’re completely full.", category: "Kashmir" },
    { icon: "🕋", title: "Stand together at the Kaaba", note: "You called me from Makkah on video call, one day we’ll make dua there side by side, InshaAllah.", category: "Saudi" },
    { icon: "🌅", title: "Sunset on the Jeddah Corniche", note: "Walking by the sea together, finally in the same time zone.", category: "Saudi" },
    { icon: "☕", title: "Arabic coffee and dates with you", note: "My Kashmiri kahwa vs. your Arabic qahwa, settled face to face.", category: "Saudi" },
    { icon: "🎂", title: "Celebrate your next birthday in person", note: "Real cake, real candles, pink roses, and no screen between us.", category: "Someday" },
    { icon: "🤍", title: "Patch up a fight with a hug", note: "No more texting ‘sorry’ across 2,900 km, just pulling you into a hug in 10 seconds.", category: "Someday" },
    { icon: "⏰", title: "Never need a Riyadh clock again", note: "Same city. Same clock. No more 2:30 AM calls just to say goodnight.", category: "Someday" }
  ],

  /* 🌙 Box 8 */
  finalLetter: {
    photo: "src/20251218_095151_IMG_6310.PNG",
    photoCaption: "One day, this won’t just be a sketch. ♡",
    introLines: [
      "You opened every little box…",
      "from our very first photos in 2022 to tonight…",
      "across 2,900 km and two time zones…",
      "but I saved my whole heart for last.",
      "Happy Birthday, my Pari."
    ],
    title: "My dearest Lulu,",
    paragraphs: [
      "I’ve started and erased this letter more times than I can count, because how do you take years of loving someone, fold it onto a single page, and send it all the way from Kashmir to Saudi Arabia? Every word feels too small for what you mean to me, but I’m going to try anyway.",
      "Sometimes I just stop and think about how wild and beautiful our story is. From the very first photos you sent me back in 2022 to every 2:30 AM call under my blanket, I have never once held your hand, never once sat across from you at a coffee table, never once heard your laugh without a screen in between, and yet, somehow, you are the safest place my heart knows. You feel more like home than anywhere on earth.",
      "Thank you for every voice note I’ve replayed when I missed you too much. Thank you for dancing and laughing in your PJs at two in the morning just to make me smile. Thank you for calling me from in front of the Kaaba, that moment is carved into my soul forever. Thank you for even our silly little fights, because every single time we patch up, it only reminds me that I never, ever want to go to sleep without making things right with you.",
      "You are not just my girlfriend, Pari. You are my peace after a heavy day, my strength when things get hard, my best friend, and my favourite person in this entire world. You are softer, kinder, braver, and more beautiful, inside and out, than you will ever realise. My dua for you today and every day is simple: may Allah SWT always keep you happy, healthy, protected, and wrapped in light, and may every single dream in your heart come true.",
      "And I promise you this: the day is coming when I won’t need a Riyadh clock on my phone anymore. When our pink and blue halves of the moon finally meet under the same sky. I think about that day every single morning, the first real hug where neither of us lets go, the first time my fingers tangle with yours, and the first birthday where I get to light your candles right beside you.",
      "Until that day arrives, I’ll be right here, two and a half hours ahead, looking at the same moon, loving you louder than the distance between us. Happy Birthday, Pari, my Katbach, my Kotarbach, my Lulu. Here’s to you, to every dua I whisper for us, and to the day the distance finally ends."
    ],
    closing: "Two countries, two time zones, one heart. In this life and every dua after, I will always choose you. ❤️",
    signature: "Forever and always yours"
  }
};
