/* =========================================================================
   Books & Diaries Content Data (Hindi + English for Meri Pyaari Appi!)
   ========================================================================= */

window.APPI_BOOKS = {
  /* -----------------------------------------------------------------------
     BOOK 1: JADU KI KITAB ("When you need a hug, open me" stitched mini-book!)
     ----------------------------------------------------------------------- */
  magic: {
    id: 'magic',
    emoji: '🧸',
    title: 'Jadu Ki Kitab',
    coverClass: 'cover-hug',
    coverEmoji: 'hug-cover',
    coverTitle: 'when you need a hug',
    coverSubtitle: 'open me',
    startBtn: 'Open →',
    pages: [
      /* Spread 1 — Purple Stitched: Big Long Hug Pop-Up Bear */
      { type: 'hug-text-bear', bg: 'stitch-purple' },
      { type: 'hug-popup-bear', bg: 'stitch-purple' },

      /* Spread 2 — Pink Stitched: It's gonna be okay + Band-aid & flowers */
      { type: 'hug-okay', bg: 'stitch-pink' },
      { type: 'hug-bandaid', bg: 'stitch-pink' },

      /* Spread 3 — Sunny Yellow Stitched: YOU ARE web */
      { type: 'hug-youare-left', bg: 'stitch-yellow' },
      { type: 'hug-youare-right', bg: 'stitch-yellow' },

      /* Spread 4 — Mint Stitched: Cute Chick + Orange Pull-Out Pocket */
      { type: 'hug-chick', bg: 'stitch-mint' },
      { type: 'hug-pocket', bg: 'stitch-mint', note: 'You are so deeply loved, Appi! Always proud of you. 💛' },

      /* Spread 5 — Pink Stitched: Please take care + Peeking Cat + Polka-Dot Mug Tea Bag Pull */
      { type: 'hug-cat', bg: 'stitch-pink' },
      { type: 'hug-mug', bg: 'stitch-pink', note: 'You are my sweetest cup of warmth, Appi! ☕❤️' },

      /* Spread 6 — Sky Blue Stitched: Rain & Sun Cloud Reveal */
      { type: 'hug-rain-text', bg: 'stitch-sky' },
      { type: 'hug-cloud-sun', bg: 'stitch-sky' },

      /* Spread 7 — Mint Stitched: You've got a mail Bear + Interactive Pink Envelope */
      { type: 'hug-mail-bear', bg: 'stitch-mint' },
      { type: 'hug-envelope', bg: 'stitch-mint', note: 'Happy New Year 2027, Meri Pyaari Appi! 💌' },

      /* Spread 8 — Yellow Stitched: Smile Today Frog + Pull-Down Mirror revealing Appi's photo! */
      { type: 'hug-frog', bg: 'stitch-yellow' },
      { type: 'hug-mirror', bg: 'stitch-yellow', photo: 'images/appi.jpg' }
    ]
  },

  /* -----------------------------------------------------------------------
     BOOK 2: A TO Z LOVE LANGUAGE DIARY (All 26 Letters!)
     ----------------------------------------------------------------------- */
  atoz: {
    id: 'atoz',
    emoji: '🔤',
    title: 'A to Z Love Language Diary',
    coverClass: 'cover-atoz',
    coverEmoji: '💌🔤',
    coverTitle: 'A to Z Diary',
    coverSubtitle: 'Har ek akshar mein meri pyaari Appi ke liye ek dil se likhi line! 💖',
    startBtn: 'A Se Shuru Karo! →',
    pages: [
      { type: 'atoz', letter: 'A', word: 'Angel', emoji: '😇', color: '#ff5c8a', bg: 'linear-gradient(145deg,#ffe5ec,#ffc2d1)', line: 'Appi, aap meri zindagi ki sabse pyaari blessing aur angel ho!', hindi: 'अ से अप्पी — मेरी सबसे प्यारी फ़रिश्ता!' },
      { type: 'atoz', letter: 'B', word: 'Best Friend', emoji: '🫂', color: '#7b2cbf', bg: 'linear-gradient(145deg,#f3e8ff,#e0c3fc)', line: 'Bina kuch kahe mere chehre se meri har baat samajh jaati ho.', hindi: 'आप सिर्फ बहन नहीं, मेरी सबसे अच्छी दोस्त हो।' },
      { type: 'atoz', letter: 'C', word: 'Care', emoji: '💛', color: '#d97706', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', line: 'Chahe jitna bhi busy ho jao, meri care karna kabhi nahi bhoolti.' },
      { type: 'atoz', letter: 'D', word: 'Dular', emoji: '💖', color: '#e11d48', bg: 'linear-gradient(145deg,#ffe4e6,#fecdd3)', line: 'Duniya bhar ki khushiyan kam lagti hain jab aap saath muskurati ho.' },
      { type: 'atoz', letter: 'E', word: 'Everything', emoji: '🌈', color: '#0891b2', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', line: 'Ek aap hi ho jo meri har chhoti jeet ko festival bana deti ho.' },
      { type: 'atoz', letter: 'F', word: 'Forever', emoji: '♾️', color: '#6d28d9', bg: 'linear-gradient(145deg,#ede9fe,#ddd6fe)', line: 'Fights kitni bhi ho jayein, hamara bond hamesha forever rahega!' },
      { type: 'atoz', letter: 'G', word: 'Google Queen', emoji: '🔍', color: '#ea580c', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', line: 'Google ko bhi itna nahi pata jitne jawaab aur tips aapke paas hote hain!' },
      { type: 'atoz', letter: 'H', word: 'Happiness', emoji: '🌻', color: '#16a34a', bg: 'linear-gradient(145deg,#dcfce7,#bbf7d0)', line: 'Har din ko bright aur happy bana deti ho aapki ek pyaari si smile!' },
      { type: 'atoz', letter: 'I', word: 'Inspiration', emoji: '✨', color: '#db2777', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', line: 'Itni strong, smart aur kind ho aap — mujhe hamesha aapse proud feel hota hai!', hindi: 'आप पर मुझे हमेशा बहुत गर्व है।' },
      { type: 'atoz', letter: 'J', word: 'Jaan', emoji: '💞', color: '#be123c', bg: 'linear-gradient(145deg,#ffe4e6,#fda4af)', line: 'Jab bhi duniya heavy lagti hai, aap se baat karke sab halka ho jata hai.', hindi: 'आप मेरी जान और मेरी ताक़त हो।' },
      { type: 'atoz', letter: 'K', word: 'Kindness', emoji: '🌸', color: '#c026d3', bg: 'linear-gradient(145deg,#fae8ff,#f5d0fe)', line: 'Kisi ke paas itna saaf aur bada dil nahi hota jitna aapke paas hai.', hindi: 'आपका दिल फूलों जैसा कोमल है।' },
      { type: 'atoz', letter: 'L', word: 'Love Language', emoji: '💌', color: '#e11d48', bg: 'linear-gradient(145deg,#fff1f2,#ffe4e6)', line: 'Ladna, chidhana, phir khana puchhna — yahi hai hamari cute love language!', hindi: 'नोक-झोंक में ही सबसे ज़्यादा प्यार छुपा है।' },
      { type: 'atoz', letter: 'M', word: 'Magic', emoji: '🪄', color: '#7c3aed', bg: 'linear-gradient(145deg,#f5f3ff,#ddd6fe)', line: 'Meri har boring si sham aapke saath magical aur funny ban jati hai.', hindi: 'आपके होने से ज़िंदगी में जादू है।' },
      { type: 'atoz', letter: 'N', word: 'New Year 2027', emoji: '🎆', color: '#0284c7', bg: 'linear-gradient(145deg,#e0f2fe,#bae6fd)', line: 'Naye saal mein meri sabse badi dua hai — aapke chehre pe hamesha glow rahe!', hindi: '2027 आपके लिए खुशियों की बारिश लाए।' },
      { type: 'atoz', letter: 'O', word: 'One & Only', emoji: '👑', color: '#ca8a04', bg: 'linear-gradient(145deg,#fef9c3,#fef08a)', line: 'One in a million nahi, aap toh one in the whole universe ho, Appi!', hindi: 'आप जैसी कोई दूसरी नहीं है।' },
      { type: 'atoz', letter: 'P', word: 'Protector', emoji: '🛡️', color: '#0d9488', bg: 'linear-gradient(145deg,#ccfbf1,#99f6e4)', line: 'Pyaar se daantna aur sabse bachana — aap meri personal bodyguard ho!', hindi: 'आप हमेशा मेरी ढाल बनकर खड़ी रही हो।' },
      { type: 'atoz', letter: 'Q', word: 'Queen', emoji: '👸', color: '#9333ea', bg: 'linear-gradient(145deg,#f3e8ff,#e9d5ff)', line: 'Queen of drama, queen of kindness, aur meri zindagi ki sabse special queen!', hindi: 'हमारी प्यारी राजकुमारी अप्पी!' },
      { type: 'atoz', letter: 'R', word: 'Roo-b-Roo Yaadein', emoji: '📸', color: '#ea580c', bg: 'linear-gradient(145deg,#ffedd5,#fed7aa)', line: 'Roz chhoti-chhoti baatein share karke aapne meri life ko colorful banaya.', hindi: 'हर याद आपके साथ बेहद ख़ास है।' },
      { type: 'atoz', letter: 'S', word: 'Sweetest Soul', emoji: '🍯', color: '#d97706', bg: 'linear-gradient(145deg,#fef3c7,#fde68a)', line: 'Sabse pehle aapko thank you — kyunki aap bilkul mere liye perfect ho!', hindi: 'आपकी तरह मीठा कोई नहीं।' },
      { type: 'atoz', letter: 'T', word: 'Treasure', emoji: '💎', color: '#2563eb', bg: 'linear-gradient(145deg,#dbeafe,#bfdbfe)', line: 'Tumhe milna meri life ka sabse bada treasure aur jackpot hai.', hindi: 'आप मेरी सबसे अनमोल दौलत हो।' },
      { type: 'atoz', letter: 'U', word: 'Unconditional', emoji: '🌻', color: '#65a30d', bg: 'linear-gradient(145deg,#ecfccb,#d9f99d)', line: 'Umeed aur unconditional pyaar — aapne hamesha mera saath diya hai.', hindi: 'बिना किसी शर्त के सिर्फ प्यार!' },
      { type: 'atoz', letter: 'V', word: 'Vibes', emoji: '🎶', color: '#db2777', bg: 'linear-gradient(145deg,#fce7f3,#fbcfe8)', line: 'Vibe check? 100/100! Jahan aap hoti ho wahan automatically positivity aati hai.', hindi: 'आपके पास आते ही मन खुश हो जाता है।' },
      { type: 'atoz', letter: 'W', word: 'Wish Come True', emoji: '🌠', color: '#4f46e5', bg: 'linear-gradient(145deg,#e0e7ff,#c7d2fe)', line: 'Waqt badle, saal badlein — par mera pyaar aapke liye sirf badhega hi!', hindi: 'मेरी हर दुआ में आपका नाम है।' },
      { type: 'atoz', letter: 'X', word: 'Xtra Special', emoji: '🎀', color: '#e11d48', bg: 'linear-gradient(145deg,#ffe4e6,#fecdd3)', line: 'Xtra care, xtra chocolates, xtra hugs — aap ye sab deserve karti ho!', hindi: 'ढेर सारा प्यार और ढेर सारी खुशियाँ।' },
      { type: 'atoz', letter: 'Y', word: 'Yaari & Yaadein', emoji: '🧸', color: '#0891b2', bg: 'linear-gradient(145deg,#cffafe,#a5f3fc)', line: 'Yakeen maano, aapke bina bachpan aur aaj dono adhure hote!', hindi: 'हमारी यारी सबसे प्यारी है।' },
      { type: 'atoz', letter: 'Z', word: 'Zindagi Bhar', emoji: '❤️', color: '#c026d3', bg: 'linear-gradient(145deg,#fae8ff,#f5d0fe)', line: 'You are my Dilruba! ❤️' }
    ]
  },

  /* -----------------------------------------------------------------------
     BOOK 3: YAADEIN (10 Real Cherished Memories — Tap any photo to zoom!)
     ----------------------------------------------------------------------- */
  memories: {
    id: 'memories',
    emoji: '🌸',
    title: 'Yaadein',
    coverClass: 'cover-memories',
    coverEmoji: '📸🌸',
    coverTitle: 'Yaadein',
    coverSubtitle: 'हमारी प्यारी यादें',
    startBtn: 'Open →',
    pages: [
      { type: 'memory', src: 'images/memories/mem-01.jpg', tilt: '-2deg', paper: 'page-paper-cream' },
      { type: 'memory', src: 'images/memories/mem-02.jpg', tilt: '1.8deg', paper: 'page-paper-pink' },
      { type: 'memory', src: 'images/memories/mem-03.jpg', tilt: '-1.6deg', paper: 'page-paper-mint' },
      { type: 'memory', src: 'images/memories/mem-04.jpg', tilt: '2deg', paper: 'page-paper-lav' },
      { type: 'memory', src: 'images/memories/mem-05.jpg', tilt: '-1.8deg', paper: 'page-paper-sunny' },
      { type: 'memory', src: 'images/memories/mem-06.jpg', tilt: '1.6deg', paper: 'page-paper-cream' },
      { type: 'memory', src: 'images/memories/mem-07.jpg', tilt: '-2deg', paper: 'page-paper-pink' },
      { type: 'memory', src: 'images/memories/mem-08.jpg', tilt: '1.8deg', paper: 'page-paper-mint' },
      { type: 'memory', src: 'images/memories/mem-09.jpg', tilt: '-1.2deg', paper: 'page-paper-sunny', wide: true },
      { type: 'memory', src: 'images/memories/mem-10.jpg', tilt: '1.2deg', paper: 'page-paper-cream', wide: true }
    ]
  },

  /* -----------------------------------------------------------------------
     BOOK 4: LITTLE CARDS (All 18 Handmade Doodle Greeting Cards!)
     ----------------------------------------------------------------------- */
  cards: {
    id: 'cards',
    emoji: '🌸',
    title: 'Little Cards',
    coverClass: 'cover-cards',
    coverEmoji: '☀️💌',
    coverTitle: 'Little Cards',
    coverSubtitle: 'मेरी प्यारी अप्पी के लिए',
    startBtn: 'Open →',
    pages: (window.APPI_DOODLE_CARDS || []).map((c, i) => ({
      type: 'doodle',
      card: c,
      idx: i
    }))
  }
};

/* Gift Box Coupons / Vouchers */
window.APPI_VOUCHERS = [
  { id: 'v1', emoji: '☕', title: '1 Free Chai / Coffee Date', desc: 'Jab bhi mood ho, garam chai ya cold coffee meri taraf se!' },
  { id: 'v2', emoji: '🥟', title: 'Momos / Ice Cream Treat', desc: 'Appi ka favorite snack — zero budget excuse allowed!' },
  { id: 'v3', emoji: '🫂', title: 'Unlimited Hugs Pass', desc: 'Stressful din ho ya khushi ka — 24x7 valid forever!' },
  { id: 'v4', emoji: '🤐', title: '1 No-Argument Day', desc: 'Aaj Appi jo bolegi wahi final — bina behas kiye! 😂' },
  { id: 'v5', emoji: '🛍️', title: 'Shopping Companion Ticket', desc: 'Bina complain kiye bag pakadne aur photos khinchne ki duty!' },
  { id: 'v6', emoji: '🎬', title: 'Movie & Gup-Shup Night', desc: 'Aapki choice ki movie + snacks + unlimited gossip!' }
];

/* Random Lucky Blessings for Book 4 */
window.APPI_BLESSINGS = [
  '🌟 2027 mein aapki sabse badi ruki hui wish finally poori hogi!',
  '💖 Aapko aise log milenge jo aapki asli value samjhein aur hamesha pyaar dein.',
  '✈️ Is saal ek unexpected, super fun trip ya outing aapki waiting list mein hai!',
  '😊 Har subah aapke paas muskurane ki ek nayi wajah hogi.',
  '🍀 Career & sapnon mein aapko ek awesome surprise success milne wali hai!',
  '🍫 Aaj aap bilkul extra chocolate ya chai deserve karti ho — order kar lo!',
  '🦋 Jo cheez aapko tension de rahi thi, wo dheere-dheere apne aap solve ho jayegi.'
];
