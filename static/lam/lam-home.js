/* LAM landing page script, shared by index.html, ja.html, ko.html and zh-tw.html (moved out of the pages on 13/12/2026
   so browsers download and cache it once). Edit it here; the pages only carry their own window.LAM_PAGE settings. */
/* Store list prices read from App Store Connect and the Play Console on 2026-12-02 (after Black Friday ended): per language, the
   home territory's price (English and the languages without their own currency show the US price). The two stores use different
   price tiers, so there are two tables; the visitor's platform picks one (App Store on Apple devices, Google Play otherwise).
   Still approximate for visitors elsewhere - the exact local price is shown at checkout (ccyNote). Re-read after any price change. */
var PRICES_APPLE = {
  en: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  vi: { life:'599.000₫', food:'69.000₫', lens:'69.000₫', concert:'69.000₫', booth:'69.000₫' },
  zh: { life:'¥148', food:'¥28', lens:'¥28', concert:'¥28', booth:'¥28' },
  ja: { life:'¥3,000', food:'¥800', lens:'¥800', concert:'¥800', booth:'¥800' },
  ko: { life:'₩33,000', food:'₩7,700', lens:'₩7,700', concert:'₩7,700', booth:'₩7,700' },
  th: { life:'฿699', food:'฿99', lens:'฿99', concert:'฿99', booth:'฿99' },
  id: { life:'Rp 399.000', food:'Rp 49.000', lens:'Rp 49.000', concert:'Rp 49.000', booth:'Rp 49.000' },
  ms: { life:'RM 99.90', food:'RM 22.90', lens:'RM 22.90', concert:'RM 22.90', booth:'RM 22.90' },
  tl: { life:'₱1,290', food:'₱149', lens:'₱149', concert:'₱149', booth:'₱149' },
  'zh-TW': { life:'NT$ 690', food:'NT$ 110', lens:'NT$ 110', concert:'NT$ 110', booth:'NT$ 110' },
  km: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  lo: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  de: { life:'22,99 €', food:'5,99 €', lens:'5,99 €', concert:'5,99 €', booth:'5,99 €' },
  fr: { life:'22,99 €', food:'5,99 €', lens:'5,99 €', concert:'5,99 €', booth:'5,99 €' },
  es: { life:'22,99 €', food:'5,99 €', lens:'5,99 €', concert:'5,99 €', booth:'5,99 €' },
  pt: { life:'22,99 €', food:'5,99 €', lens:'5,99 €', concert:'5,99 €', booth:'5,99 €' },
  ar: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  hi: { life:'₹1,999', food:'₹249', lens:'₹249', concert:'₹249', booth:'₹249' },
  my: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  'ar-EG': { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  fa: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  uk: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  ru: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  it: { life:'22,99 €', food:'5,99 €', lens:'5,99 €', concert:'5,99 €', booth:'5,99 €' },
  nl: { life:'22,99 €', food:'5,99 €', lens:'5,99 €', concert:'5,99 €', booth:'5,99 €' },
  sv: { life:'249 kr', food:'69 kr', lens:'69 kr', concert:'69 kr', booth:'69 kr' },
  pl: { life:'99,99 zł', food:'24,99 zł', lens:'24,99 zł', concert:'24,99 zł', booth:'24,99 zł' },
  tr: { life:'₺1.299,99', food:'₺249,99', lens:'₺249,99', concert:'₺249,99', booth:'₺249,99' }
};
var PRICES_PLAY = {
  en: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  vi: { life:'523.000₫', food:'69.000₫', lens:'69.000₫', concert:'69.000₫', booth:'69.000₫' },
  zh: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  ja: { life:'¥3,540', food:'¥800', lens:'¥800', concert:'¥800', booth:'¥800' },
  ko: { life:'₩29,000', food:'₩7,700', lens:'₩7,700', concert:'₩7,700', booth:'₩7,700' },
  th: { life:'฿725', food:'฿99', lens:'฿99', concert:'฿99', booth:'฿99' },
  id: { life:'Rp 369.000', food:'Rp 49.000', lens:'Rp 49.000', concert:'Rp 49.000', booth:'Rp 49.000' },
  ms: { life:'RM 89.99', food:'RM 22.90', lens:'RM 22.90', concert:'RM 22.90', booth:'RM 22.90' },
  tl: { life:'₱1,450', food:'₱149', lens:'₱149', concert:'₱149', booth:'₱149' },
  'zh-TW': { life:'NT$ 690', food:'NT$ 110', lens:'NT$ 110', concert:'NT$ 110', booth:'NT$ 110' },
  km: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  lo: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  de: { life:'21,99 €', food:'4,99 €', lens:'5,49 €', concert:'5,49 €', booth:'5,49 €' },
  fr: { life:'21,99 €', food:'4,99 €', lens:'5,49 €', concert:'5,49 €', booth:'5,49 €' },
  es: { life:'21,99 €', food:'5,49 €', lens:'5,49 €', concert:'5,49 €', booth:'5,49 €' },
  pt: { life:'22,99 €', food:'5,49 €', lens:'5,49 €', concert:'5,49 €', booth:'5,49 €' },
  ar: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  hi: { life:'₹2,200', food:'₹249', lens:'₹249', concert:'₹249', booth:'₹249' },
  my: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  'ar-EG': { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  fa: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  uk: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  ru: { life:'$19.99', food:'$4.99', lens:'$4.99', concert:'$4.99', booth:'$4.99' },
  it: { life:'21,99 €', food:'5,49 €', lens:'5,49 €', concert:'5,49 €', booth:'5,49 €' },
  nl: { life:'21,99 €', food:'5,49 €', lens:'5,49 €', concert:'5,49 €', booth:'5,49 €' },
  sv: { life:'259 kr', food:'59 kr', lens:'59 kr', concert:'59 kr', booth:'59 kr' },
  pl: { life:'99,99 zł', food:'22,99 zł', lens:'23,99 zł', concert:'23,99 zł', booth:'23,99 zł' },
  tr: { life:'₺1.219,99', food:'₺249,99', lens:'₺249,99', concert:'₺249,99', booth:'₺249,99' }
};
function priceTable() { return window.LAM_PLAT === 'apple' ? PRICES_APPLE : PRICES_PLAY; }

var I18N = {"en":{"prelaunch":"Available on Google Play & the App Store","dlPlay":"Get it on Google Play","dlAppStore":"Download on the App Store","tagMain":"Your phone, as a film camera.","tagSub":"Colour, grain and glow — live in the viewfinder, saved in every photo and video. Not a filter: nothing to export, nothing to edit. 17 cameras, 31 films, 49 recipes. Pay once.","ctaPrimary":"Get it on Google Play","ctaSecondary":"Why LAM ↓","ctaNotify":"Download ↓","statForever":"forever","statStocks":"films","statTones":"skin modes","pillFeatured":"Featured","pillPricing":"Pricing","tLead":"8–72 EXP","tRetention":"TRUE SKIN","tConversion":"WORKFLOW","tPro":"CINEMA","tDelight":"VIRAL","tNarrative":"SECOND TAKE · LAM LAB","rtHead":"Skin tone tuned for Asia.","rtSub":"True Skin finds every person in the frame — and corrects only their skin.","rtBody":"A skin-segmentation model runs on your phone, maps skin area by area and gives each person their own correction — so the wooden table, the bowl of phở and the yellow wall behind them keep their colour. No face recognition. Nothing uploaded.","toneWarm":"Warm brown","toneGolden":"Golden brown","toneNeutral":"Neutral","toneCool":"Cool neutral","toneAuto":"Auto-detect","prHead":"Own your camera.","prSub":"Try it free, or buy it once for a lifetime. No subscriptions. No ads, no data sold — ever.","prFreeName":"Free","prFreeDesc":"Free forever: 11 films, 7 camera bodies, 7 looks, manual ISO/shutter and live monitoring. Videos up to 3 minutes.","prLifeName":"Pro (Forever)","prOnce":"once","prLifeDesc":"Pay once, own it forever — no renewals. All 31 films, all 17 camera bodies, every recipe outside the add-on packs, no LAM mark on photos, and .cube export. Add-on packs (Booth, Lens, Food, Concert) are sold separately.","prFoodName":"Food Pack","prFoodDesc":"Restaurant WB lock, top-down food grid, slow motion, 7 food recipes, dish review cards and 9:16 meal rolls. One-time purchase; Pro does not include it.","prPacks":"Lens Pack, Food Pack, Concert Pack and Booth Pack are independent one-time add-ons — buy only what you need, Pro not required.","ccyNote":"Prices are approximate regional store tiers — the exact local price is shown at checkout. No account · No ads · Analytics only with consent.","ctaHint":"Google Play · App Store","wHead":"Six reasons. One camera.","wSub":"All of it ships in the app today.","w1h":"A real roll of film","w1v":"8 to 72 frames, then a contact sheet","w1p":"Turn on Roll mode and each camera loads its authentic frame count: 36 frames on 35 mm, 27 on a disposable, 12 on 6×6, 72 on half-frame, 10 in an instant pack. Dial 1.0.7 Roll Push/Pull (−1 to +2 stops), inspect contact sheets under the loupe in Gallery › Rolls, and export 9:16 roll videos.","w2h":"True Skin for Asia","w2v":"5 Asian skin modes","w2p":"Warm SEA, Golden Hour, Neutral, Cool and AUTO — tuned for Southeast Asian skin, so tropical skin keeps its warmth instead of turning grey.","w3h":"Export to .cube","w3v":"17³ LUT for Resolve","w3p":"Shoot on your phone, finish on desktop. Export any look as a 17³ .cube LUT — straight into DaVinci Resolve, Premiere, Final Cut.","w4h":"Pro cinema controls","w4v":"180° AUTO","w4p":"Manual ISO and shutter across your phone's range. 180° AUTO holds the cinema shutter and picks a flicker-free speed for the mains power in your country (24 fps → 1/50 on 50 Hz, 1/40 on 60 Hz).","w5h":"Recipe codes","w5v":"8 characters, viral","w5p":"Turn any look into an 8-character code (checksum-protected). Drop it under a TikTok — anyone pastes it into LAM and starts from the same film, grain and filter settings. No account.","w6h":"Change the film after the shot","w6v":"Shoot once, try every film","w6p":"LAM keeps an untouched original of your last 500 shots on-device so you can develop a new print later or export clean with Save original for free — plus 1.0.7 LAM Lab develops existing photos from your phone’s library with any film, recipe and grain.","thmHead":"Seven themes. Five leather skins. Try them live.","thmSub":"Click any theme personality and wrap the Boutique body in classic camera hide — or leave it clean. Slate Blue is free; Pro unlocks the rest.","thmNoirDesc":"Cinematic, moody, ultra-dark. Mechanical precision for film purists.","thmSakuraDesc":"Blush editorial in Light, Night and Pop. Dreamy serifs for beauty & portrait creators.","thmChromeDesc":"Electric cyan & gunmetal. Clean HUD for video directors.","thmLunaDesc":"Midnight lilac & deep indigo. Soft aesthetic for night creators.","thmJadeDesc":"Fresh mint jade. Vivid and quick for travel creators on the move.","sknHead":"Five camera skins, or none","sknSub":"Dress the camera body in a skin, or leave it plain. Slate Blue comes with the app; the others open with Pro.","skn1Desc":"Comes with the app","skn2Desc":"Opens with Pro","skn3Desc":"Opens with Pro","skn4Desc":"Opens with Pro","skn5Desc":"Opens with Pro","bHead":"Seventeen cameras. A century of photography.","bSub":"Each body loads its own film, lens character and shutter sound.","b1e":"35 mm rangefinder · 1960s","b1d":"35mm rangefinder","b2e":"Single-use camera · 1990s","b2d":"Plastic-lens disposable","b3e":"Asian Y2K digicam · 2003","b3d":"CCD compact","b4e":"16 mm cine · inspired by Vietnamese arthouse","b4d":"16mm motion film","b5e":"Pink compact digicam · 1999","b5d":"CCD compact","b6e":"Medium-format pro · 1990s","b6d":"Studio color negative","b7e":"Pocket Instant · Japan, since 1998","b7d":"Instant prints","b8e":"Saigon tropical film · 1990s","b8d":"SEA compact, golden sun","b9e":"Seoul compact · 2000s","b9d":"Korean clean digicam","philPill":"Philosophy","philHead":"Yours. Not rented from a cloud.","philQuote":"No ads, no data sold, no frames sitting on someone's server. Anonymous usage statistics only if you say yes. Buy it once and own it forever. Your photos stay yours.","philSub":"On-device · Analytics only with your consent · No data sold.","faqHead":"Honest questions.","faqSub":"Frequently asked.","q1":"Is there a free version?","a1":"Yes. Free forever, no account: 11 films, 7 camera bodies, 7 looks, manual ISO/shutter/WB and the monitoring HUD (peaking, zebra). Pro unlocks the rest.","q2":"Are there any subscriptions?","a2":"No. LAM is a one-time purchase for Pro. No recurring fees, no servers, no ads.","q3":"Does LAM upload my photos?","a3":"No. True Skin and every film grade run on your phone. The skin map exists in memory for one photo and is never saved or sent.","q4":"Do I need an account to use LAM?","a4":"No. There is no sign-up, and shooting and grading work offline.","q5":"What's the difference between Free and Pro?","a5":"Free: 11 films, 7 camera bodies, 7 recipes, manual controls, the monitoring tools, Roll Push/Pull and recipe import. Pro: all 31 films, all 17 bodies, every recipe outside the add-on packs, .cube export and import, camera skins, no LAM mark on photos and clips longer than 3 minutes.","q6":"What devices and languages are supported, and where can I get help?","a6":"iPhone with iOS 16 or later, or Android 11 or later, localized in 28 languages inside the app. Read the Camera Manual for a visual walkthrough, or write to lam@brewkits.dev — we confirm every support or complaint message within 3 working days.","wlPill":"Live on both stores","wlHead":"Get LAM.","galHead":"See LAM, for real.","galSub":"Real screens from the app, shown over a still photograph.","galVideoNote":"Demo video — coming soon.","topBannerGuides":"📖 New: read the LAM film photography guides →","footTag":"LAM · A film camera with soul.","footPrivacy":"Privacy Policy","footTerms":"Terms of Service","footGuides":"Guides","footCopy":"© 2026 Brewkits · NO ADS · NO ACCOUNT REQUIRED","statBodies":"camera bodies","statLooks":"recipes","ts1h":"Every person, their own tone","ts1p":"In a group shot each person is measured and corrected on their own — not one average for everyone.","ts2h":"Skin, and only skin","ts2p":"Walls, wood, food and sand that share skin’s colour stay exactly as the film rendered them.","ts3h":"On your phone","ts3p":"The skin map lives in memory for one photo and is never saved, logged or sent anywhere.","fPill":"The film library","fHead":"One café table, 31 films","fSub":"Compare each film on the same sunlit cup and croissant.","fAll":"All","fFree":"Free","fColour":"Colour","fBw":"Black & white","fBest":"Best for","fCredit":"Merve Nur Türker / Pexels","freeBadge":"FREE","proBadge":"PRO","bPill":"The cameras","bLoads":"Loads","sciPill":"Under the hood","sciHead":"The engine behind the shot.","sciSub":"Four hardware-accelerated stages between your camera sensor and your saved frame.","sc1h":"Shared live & 24 fps cinema engine","sc1p":"Colour grades, grain and halation run on the GPU for both viewfinder monitoring and 24 fps cinema recording — what you compose is what saves.","sc2h":"Raw sensor foundation","sc2p":"Natural mode shoots single-exposure Bayer RAW on compatible iPhones and minimal-ISP stills on Android — measuring sensor noise before adding film grain.","sc3h":"Per-format grain & halation bloom","sc3p":"Every shutter press builds a unique grain field scaled to film format, while warm highlight halation blooms only on stocks with a bare film base.","sc4h":"Per-person on-device skin mapping","sc4p":"On-device skin segmentation tunes each person individually so tropical backgrounds keep the film palette and portraits stay unretouched — never generative.","sc5h":"Cine looks at 24 frames","sc5p":"Cinema bodies shoot 24 fps by default — the cadence of film.","sc6h":"Instant prints on instant paper","sc6p":"Instant bodies print your photo with a real instant-film border.","cinPill":"Cinema & Sensor Engine","cinHead":"Made for moving pictures.","cinSub":"Video runs on the same film engine, with the discipline of a cinema camera.","c2h":"Exposure and colour that hold","c2p":"Start a take and LAM holds exposure and white balance steady — no pumping as you pan. Tap to re-meter.","c3h":"Subject AF · AE lock","c3p":"Tap anywhere in the frame to meter and focus on your subject, or hold to lock focus and exposure steady through the entire take.","c4h":"Smooth focus pulls","c4p":"The lens follows the focus dial as one continuous pull, not a jump.","c5h":"Gate weave","c5p":"16 mm and Super 8 carry the gentle frame drift of a film projector.","c6h":"Scope and flat frames","c6p":"2.39:1 and 1.85:1 cinema frames — photos crop to them, video gets a guide.","appName":"LAM · Film Camera & Cinema","c1h":"A teleprompter, built in","c1p":"Read your script on screen while you talk to camera — including mirror mode for teleprompter glass.","showKick":"Shot on LAM","showHead":"Straight from the camera.","showSub":"Photos and clips from the LAM album. Each label is the film it was shot on.","lookBefore":"Original","lookAfter":"LAM","lookSlider":"Compare the original with the LAM look","realHead":"Real frames, graded like film.","realSub":"LAM works on the frame your lens delivered — live, on your phone.","real1h":"Live in the viewfinder","real1p":"What you see before you shoot is what is saved. No export, no second app.","real2h":"On your phone","real2p":"Photos and clips are graded on the device. Nothing is uploaded for processing.","real3h":"Not generated","real3p":"LAM grades the real frame. It does not invent detail or redraw faces.","tmNote":"LAM is independent and is not affiliated with, sponsored by, or endorsed by any film manufacturer. All product names and trademarks are the property of their respective owners.","trust1":"On-device processing","trust2":"Pay once · No subscriptions","trust3":"Photo & 24 fps cinema","trust4":"4K on supported Android phones","simPill":"Interactive 3-Layer Camera","simHead":"Body vs. Film vs. Recipe — feel the difference.","simSub":"Switch the physical Camera Body, swap the Film Stock inside it, dial 1.0.7 Roll Push/Pull, or copy a saved 8-character Recipe code. Every layer is independent.","simStockLbl":"02 · Load Film Stock (Emulsion Chemistry)","simGrainLbl":"Film grain","simHalLbl":"Halation bloom","simHalNone":"0% · sensor / B&W has no halation","simShutter":"Fire shutter","simReset":"Defaults","simPaletteLbl":"Measured 4-tone palette","simNotice":"FRAME #{n} · NEW GRAIN SEED","simFoot":"A direct port of LAM’s shipping colour grade: all 31 stocks match the app’s golden checksum (#484733). True Skin v2, Look C Gaussian halation, 1.0.7 Roll Push/Pull (−1 to +2 stops), the cos⁴ vignette and the 40-bit Base36 recipe code are ported alongside it; grain, halation and vignette are close to the app’s render but not pixel-identical. Uploaded photos never leave your browser.","recPill":"Signature recipes","recHead":"Four starting looks.","recSub":"49 built-in recipes ship in the app — each pairing a film stock, True Skin tone and optical character.","rec1v":"Neon alleyways with warm lamp bloom and cool cyan shadows.","rec2v":"Soft pastel greens and gentle contrast tuned for overcast daylight.","rec3v":"Warm golden sunlight calibrated to flatter Southeast Asian skin tones.","rec4v":"Warm riverside silk lanterns standing out against clean twilight tones.","recTry":"Preview film ↑","fShowAll":"Show all 31 film stocks ↓","fShowLess":"Show fewer stocks ↑","bEraAll":"All 17 bodies","bEraClassic":"1930s – 1970s","bEraRetro":"1980s – 1990s","bEraModern":"2000s","sc1k":"01 · GPU PIPELINE","sc2k":"02 · NATURAL NEGATIVE","sc3k":"03 · FILM OPTICS","sc4k":"04 · TRUE SKIN","hwHead":"Hardware transparency","hwSub":"Capture ceilings adapt honestly to your sensor; Pro unlocks all 31 films, 17 bodies and every recipe on both platforms.","hwIos":"iPhone · iOS","hwIos1":"Live GPU viewfinder and cinema recording","hwIos2":"Single-exposure Bayer RAW Natural stills & mid-tone depth (rear camera; auto fallback)","hwIos3":"Per-person True Skin segmentation on-device","hwIos4":"Manual ISO, shutter speed, white balance, focus & .cube LUTs","hwAnd":"Android · CameraX","hwAnd1":"Live GPU viewfinder and cinema recording","hwAnd2":"Minimal-ISP Natural capture, luma film-scan sharpen, grain budget & mid-tone depth","hwAnd3":"Hardware-verified video resolution ceiling (1080p / UHD where supported by device)","hwAnd4":"Manual ISO, shutter speed, white balance, focus & .cube LUTs","prLensName":"Lens Pack","featureLensPack":"Lens Pack","featureLensPackSub":"8 screw-on filters (Black Mist 1/4 & 1/8 and Anamorphic Blue & Amber live in video on supported phones): Star, Black Mist 1/4 & 1/8, Anamorphic Blue & Amber, Prism FX, Soft Diffusion, Fisheye. Buy once; ND stays free.","lensNdName":"ND Filter","lensStarName":"Star Filter","lensBadgePack":"LENS PACK","lensesPill":"Optical Filters · Photo & Video","lensesFoot":"Black Mist & Anamorphic render live in the video viewfinder and saved clip on supported phones; all 8 filters bake cleanly onto stills. Try any filter before buying.","prLensDesc":"8 optical filters — Black Mist 1/4 & 1/8 and Anamorphic Blue & Amber run live in video on supported phones. One-time add-on; Pro does not include it.","q7":"What is new in LAM 1.1.1 & 1.1.2?","a7":"1.1.1 is live on both stores with Photobooth Pack (4 films in 1 strip, 6 strip papers, 6→4 picker, Pop Art and 300 dpi zine export) and cleaner in-app previews. 1.1.2 is live on both the App Store and Google Play — it adds Live Photos in your film’s colours on iPhone, a new live film-strip first screen, Photobooth single-save and recovery fixes, frame-rate reason notices in Settings, and one-tap microphone Settings access.","navSim":"Simulator","navFilms":"Films","navBodies":"Bodies","navStudio":"Themes & Skins","navPricing":"Pricing","navManual":"Manual","navGuides":"Guides","navSupport":"Support","navDownload":"Download","ana1Tag":"01 · Camera Body","ana1Head":"Optics, Frame & Roll","ana1Desc":"Changes aspect ratio, paper/film border, corner vignette, shutter feel & exposures per roll (8–72).","ana2Tag":"02 · Film Stock","ana2Head":"Colour, Grain & Glow","ana2Desc":"Changes emulsion colour matrix, mid-tone silver grain, Roll Push/Pull (−1 to +2) & warm halation bloom.","ana3Tag":"03 · Recipe Code","ana3Head":"8-Char Saved Setup","ana3Desc":"Packs Film + Grain + True Skin into a text code anyone can paste into LAM.","simBodyLbl":"01 · Choose Camera Body (Optics & Frame)","simSkinLbl":"03 · True Skin & Live Recipe Code","simCodeLbl":"8-char recipe code","simCopyBtn":"Copy code","simCopied":"Copied!","simPause":"Pause grain","simResume":"Live grain","simHowTag":"HOW IT WORKS","simDiffDefault":"Real-time WebGL 33³ LUT + True Skin v2 + Look C Halation + 1.0.7 Roll Push/Pull: pick a Camera Body, load any of the 31 Film Stocks, or paste a real 8-char LAM Recipe code.","simBodyChangedTag":"BODY OPTICS","simFilmChangedTag":"33³ LUT GRADED","simSkinChangedTag":"TRUE SKIN v2","simRecipeLoadedTag":"RECIPE CODEC","simPushLbl":"Roll Push / Pull (1.0.7)","simPushBox":"Box","simPushOff":"Not developed as a pushable roll","simPushTag":"ROLL PUSH / PULL","simSceneLbl":"Scene (Straight ungraded input)","simScene1":"Morning café","simScene2":"Hội An Night","simScene3":"An Bàng Beach","simUploadBtn":"+ Your Photo","simSplitBtn":"⇄ Split Straight","simAllFilmsLbl":"All 31 Films:","simStrengthLbl":"Filter Strength","simKelvinLbl":"Kelvin WB","simApplyCodeBtn":"Load","simInvalidCode":"Invalid checksum","prConcertName":"Concert Pack","prConcertDesc":"Stage mode (−1.5 EV spotlight hold, 4 stage looks), 10s Backtrack, Follow (supported Android phones and 8 GB iPhones), marquee cheer board, concert roll and ticket share frame. One-time add-on; Pro does not include it.","thmPill":"Personalize Your Instrument","stuThemeLbl":"Camera Theme Personality (7 modes — all Free)","stuSkinLbl":"Boutique Body Leather Wrap (Slate Blue Free · 4 Pro)","stuAutoPause":"Pause auto-preview","stuAutoPlay":"Auto-cycle themes","stuManualCta":"Open full visual Camera Manual →","stuDialLbl":"FILM DIAL","stuSkinPrefix":"SKIN: ","simPresetRecLbl":"Signature Recipes (tap to load · 49 in app)","fq1":"How do I restore purchases, and do purchases transfer between iPhone and Android?","fa1":"On a new phone or reinstall, open Settings → Restore Purchases while signed into the same Apple ID or Google account to unlock everything you own at no charge. Because LAM has no user accounts, Apple App Store and Google Play manage one-time purchases separately per platform.","fq2":"Can I change film after shooting, develop library photos, or use .cube LUTs on desktop?","fa2":"Yes. Second Take keeps untouched originals of your last 500 LAM shots (with free Save original), 1.0.7 LAM Lab develops existing photos from your phone’s library, and Pro imports .cube LUTs up to 33³ and exports 17³ .cube LUTs for DaVinci Resolve, Premiere Pro and Final Cut Pro.","fq3":"How are my photos, True Skin segmentation, and location kept private?","fa3":"Every film pass and True Skin segmentation mask runs in memory on your phone’s GPU — photos and face masks never leave your device, no account exists, and crash/analytics telemetry stays off unless you opt in. Version 1.0.7 can automatically strip GPS location when sharing, and this website sets analytics cookies only if you allow them.","fq4":"Is LAM free? Is there a subscription or watermark?","fa4":"Yes, LAM is free to use forever with 11 films, 7 camera bodies, 7 recipes, manual controls, and up to 3-minute video clips. Free photos carry a Shot on LAM stamp. Pro Lifetime is a one-time $19.99 purchase with no subscription — it removes the LAM mark on photos and unlocks all 31 films, 17 bodies, every core recipe outside the add-on packs, and .cube LUT export. The 4 optional add-on packs (Booth, Lens, Food, Concert) are separate one-time purchases and are not included in Pro Lifetime.","fq5":"How is LAM different from photo filter apps or post-capture color graders?","fa5":"Most film apps apply a look after you shoot, or only grade still photos. LAM shows the film look live in the viewfinder on supported phones before you press the shutter, and runs the same color pipeline for both photos and videos — including switching film stocks mid-clip. It re-grades your captured pixels on-device without repainting faces, on both iPhone and Android.","fq6":"What does LAM not do? (Honest limits)","fa6":"LAM is a film camera first, not a desktop-style retouching suite with layers, object removal, or local masking. Entry-level low-RAM Android phones may not show live viewfinder grading, free photos include a Shot on LAM stamp, and free videos cap at 3 minutes per clip.","footManual":"Camera Manual","footSupport":"Help & Complaints","footCompare":"Compare apps","footPress":"Press kit","footDemo":"Film demo: Morning café (Vietnamese page)","prBoothName":"Booth Pack","prBoothDesc":"4 films in 1 strip, 6 strip papers, 6→4 photo picker, Pop Art, GIF and 300 dpi zine export, plus Party Roll. One-time add-on; Pro does not include it."},"vi":{"prelaunch":"Đã có trên Google Play và App Store","dlPlay":"Tải trên Google Play","dlAppStore":"Tải trên App Store","tagMain":"Điện thoại của bạn, thành máy ảnh film.","tagSub":"Màu, hạt và quầng sáng — thấy ngay trong khung ngắm, lưu thẳng vào từng ảnh và video. Không phải bộ lọc: không cần xuất, không cần chỉnh sửa. 17 máy ảnh, 31 loại film, 49 công thức. Mua một lần.","ctaPrimary":"Tải trên Google Play","ctaSecondary":"Vì sao LAM ↓","ctaNotify":"Tải app ↓","statForever":"trọn đời","statStocks":"phim","statTones":"chế độ da","pillFeatured":"Nổi bật","pillPricing":"Giá cả","tLead":"8–72 EXP","tRetention":"TRUE SKIN","tConversion":"WORKFLOW","tPro":"CINEMA","tDelight":"LAN TRUYỀN","tNarrative":"TRÁNG LẠI · LAM LAB","rtHead":"Tông da chuẩn cho người châu Á.","rtSub":"True Skin tìm từng người trong khung hình — và chỉ chỉnh làn da của họ.","rtBody":"Một mô hình phân vùng da chạy ngay trên điện thoại, nhận ra từng vùng da và chỉnh riêng cho từng người — nên bàn gỗ, tô phở hay bức tường vàng phía sau vẫn giữ nguyên màu. Không nhận diện khuôn mặt. Không tải gì lên mạng.","toneWarm":"Da nâu ấm","toneGolden":"Vàng nâu","toneNeutral":"Trung tính","toneCool":"Lạnh trung","toneAuto":"Tự phát hiện","prHead":"Sở hữu máy ảnh của bạn.","prSub":"Dùng thử miễn phí, hoặc mua một lần dùng trọn đời. Không thu phí đăng ký. Không quảng cáo, không bán dữ liệu — mãi mãi.","prFreeName":"Miễn phí","prFreeDesc":"Miễn phí mãi mãi: 11 phim, 7 thân máy, 7 công thức, chỉnh tay ISO/tốc độ và theo dõi trực tiếp. Quay video tới 3 phút.","prLifeName":"Pro (Trọn đời)","prOnce":"một lần","prLifeDesc":"Mua một lần, dùng mãi — không gia hạn. Đủ 31 loại film, 17 thân máy, mọi công thức ngoài các gói mở rộng, gỡ dấu LAM trên ảnh và xuất .cube. Các gói mở rộng (Booth, Lens, Food, Concert) bán riêng.","prFoodName":"Food Pack","prFoodDesc":"Khóa cân bằng trắng nhà hàng, lưới chụp món từ trên xuống, quay chậm, 7 công thức món ăn, thẻ review và cuộn bữa ăn 9:16. Mua một lần; Pro không bao gồm gói này.","prPacks":"Lens Pack, Food Pack, Concert Pack và Booth Pack là các gói mua một lần độc lập — cần gói nào mua gói đó, không bắt buộc mua Pro.","ccyNote":"Giá là mức tham khảo theo vùng — giá chính xác hiện lúc thanh toán trên store. Không tài khoản · Không quảng cáo · Thống kê chỉ khi bạn đồng ý.","ctaHint":"Google Play · App Store","wHead":"Sáu lý do. Một chiếc máy.","wSub":"Tất cả đều có trong app ngay hôm nay.","w1h":"Một cuộn phim thật","w1v":"8 đến 72 kiểu, rồi một tờ contact sheet","w1p":"Bật chế độ Cuộn phim, mỗi thân máy nạp đúng số kiểu nguyên bản: 36 kiểu trên 35 mm, 27 với máy dùng một lần, 12 với 6×6, 72 với half-frame, 10 trong hộp lấy liền. Hỗ trợ Đẩy/Kéo cuộn phim 1.0.7 (−1 đến +2 stop), kính lúp soi tờ contact sheet ở Thư viện › Cuộn và xuất video cuộn phim 9:16.","w2h":"True Skin cho châu Á","w2v":"5 chế độ da châu Á","w2p":"Ấm Đông Nam Á, Giờ vàng, Trung tính, Lạnh và AUTO — chỉnh cho làn da Đông Nam Á, để da nhiệt đới giữ được độ ấm thay vì xám đi.","w3h":"Xuất ra .cube","w3v":"LUT 17³ cho Resolve","w3p":"Quay trên điện thoại, hậu kỳ trên máy tính. Xuất mọi look thành LUT .cube 17³ — kéo thẳng vào DaVinci Resolve, Premiere, Final Cut.","w4h":"Điều khiển điện ảnh Pro","w4v":"180° AUTO","w4p":"ISO và tốc độ chỉnh tay theo đúng dải của máy bạn. 180° AUTO giữ màn trập điện ảnh và chọn tốc độ không nhấp nháy theo điện lưới nước bạn (24 fps → 1/50 ở 50 Hz, 1/40 ở 60 Hz).","w5h":"Mã recipe","w5v":"8 ký tự, lan truyền","w5p":"Biến mọi look thành mã 8 ký tự (có checksum). Để dưới một video TikTok — ai dán vào LAM cũng bắt đầu từ cùng cuộn phim, độ hạt và độ đậm filter như bạn. Không cần tài khoản.","w6h":"Đổi phim sau khi chụp","w6v":"Chụp một lần, thử mọi loại phim","w6p":"LAM giữ bản gốc chưa chỉnh của 500 ảnh chụp gần nhất ngay trên máy để bạn đổi cuộn phim khác sau khi chụp hoặc Lưu ảnh gốc miễn phí — đồng thời LAM Lab (1.0.7) cho phép tráng cả ảnh có sẵn trong thư viện điện thoại bằng mọi màu phim và hạt.","thmHead":"Bảy giao diện. Năm lớp da bọc máy. Bấm thử trực tiếp.","thmSub":"Chọn cá tính giao diện và khoác lớp da cổ điển cho thân máy Boutique — hoặc để trần nguyên bản. Slate Blue miễn phí; Pro mở khoá các lớp da còn lại.","thmNoirDesc":"Điện ảnh, trầm tối. Độ chính xác cơ khí cho người mê màu phim.","thmSakuraDesc":"Hồng phấn tạp chí, có Sáng, Đêm và Pop. Chữ có chân mơ màng cho người chụp chân dung, làm đẹp.","thmChromeDesc":"Xanh điện tử & nòng súng. HUD gọn gàng cho đạo diễn video.","thmLunaDesc":"Tím đêm & chàm sâu. Thẩm mỹ mềm mại cho creator ban đêm.","thmJadeDesc":"Xanh ngọc bạc hà tươi mát. Rực rỡ, nhanh gọn cho người làm nội dung du lịch.","sknHead":"Năm lớp da máy, hoặc không da","sknSub":"Khoác cho thân máy một lớp da, hoặc để trần. Slate Blue có sẵn trong app; các lớp còn lại mở bằng Pro.","skn1Desc":"Có sẵn trong app","skn2Desc":"Mở bằng Pro","skn3Desc":"Mở bằng Pro","skn4Desc":"Mở bằng Pro","skn5Desc":"Mở bằng Pro","bHead":"Mười bảy máy ảnh. Một thế kỷ nhiếp ảnh.","bSub":"Mỗi thân máy có phim, chất ống kính và tiếng màn trập riêng.","b1e":"Rangefinder 35 mm · thập niên 1960","b1d":"Rangefinder 35mm","b2e":"Máy dùng một lần · thập niên 1990","b2d":"Máy dùng-một-lần ống nhựa","b3e":"Digicam Y2K châu Á · 2003","b3d":"Compact CCD","b4e":"Máy điện ảnh 16 mm · cảm hứng từ điện ảnh nghệ thuật Việt Nam","b4d":"Phim điện ảnh 16mm","b5e":"Máy ảnh số compact màu hồng · 1999","b5d":"Compact CCD","b6e":"Máy khổ trung chuyên nghiệp · thập niên 1990","b6d":"Phim âm bản studio","b7e":"Máy lấy liền bỏ túi · Nhật Bản, từ 1998","b7d":"Ảnh in liền","b8e":"Phim nhiệt đới Saigon · thập niên 90","b8d":"Compact SEA, nắng vàng","b9e":"Máy compact Seoul · thập niên 2000","b9d":"Digicam Hàn trong trẻo","philPill":"Triết lý","philHead":"Của bạn. Không phải thuê từ cloud.","philQuote":"Không quảng cáo, không bán dữ liệu, không khung hình nào nằm trên server của ai. Thống kê sử dụng ẩn danh chỉ khi bạn đồng ý. Mua một lần, dùng mãi mãi. Ảnh của bạn là của bạn.","philSub":"Trên máy · Thống kê chỉ khi bạn đồng ý · Không bán dữ liệu.","faqHead":"Câu hỏi thật.","faqSub":"Câu hỏi thường gặp.","q1":"Có bản miễn phí không?","a1":"Có. Miễn phí mãi mãi, không cần tài khoản: 11 phim, 7 thân máy, 7 công thức, chỉnh tay ISO/tốc độ/WB và HUD theo dõi (peaking, zebra). Pro mở khoá phần còn lại.","q2":"Ứng dụng có thu phí đăng ký (subscription) không?","a2":"Không. Pro là bản mua một lần. Không phí định kỳ, không máy chủ, không quảng cáo.","q3":"LAM có upload ảnh không?","a3":"Không. True Skin và mọi màu phim đều chạy trên điện thoại. Bản đồ vùng da chỉ tồn tại trong bộ nhớ cho một tấm ảnh, không bao giờ được lưu hay gửi đi.","q4":"Tôi có cần tạo tài khoản để sử dụng LAM không?","a4":"Không. Không cần đăng ký, chụp và chỉnh màu hoạt động cả khi không có mạng.","q5":"Bản Miễn phí và Pro khác nhau thế nào?","a5":"Miễn phí: 11 loại film, 7 thân máy, 7 công thức, chỉnh tay, công cụ giám sát, Đẩy/Kéo cuộn phim và nhập mã công thức. Pro: đủ 31 film, 17 thân máy, mọi công thức ngoài các gói mở rộng, xuất và nhập .cube, lớp da máy, ảnh không dấu LAM và clip dài hơn 3 phút.","q6":"Cần cấu hình máy thế nào, hỗ trợ bao nhiêu ngôn ngữ và liên hệ ở đâu?","a6":"iPhone chạy iOS 16 trở lên hoặc Android 11 trở lên, ứng dụng hỗ trợ sẵn 28 ngôn ngữ. Xem mục Cẩm nang máy để nắm toàn bộ thao tác, hoặc gửi email tới lam@brewkits.dev — mọi yêu cầu hỗ trợ/khiếu nại đều được xác nhận trong 3 ngày làm việc.","wlPill":"Đã có trên cả hai store","wlHead":"Tải LAM.","galHead":"LAM thật, không dàn dựng.","galSub":"Màn hình thật của app, đặt trên một bức ảnh tĩnh.","galVideoNote":"Video demo — sắp có.","topBannerGuides":"📖 Mới: đọc hướng dẫn chụp ảnh phim của LAM →","footTag":"LAM · Máy ảnh cơ có linh hồn.","footPrivacy":"Chính sách bảo mật","footTerms":"Điều khoản","footGuides":"Hướng dẫn","footCopy":"© 2026 Brewkits · KHÔNG QUẢNG CÁO · KHÔNG CẦN TÀI KHOẢN","statBodies":"thân máy","statLooks":"công thức","ts1h":"Mỗi người một tông","ts1p":"Trong ảnh nhóm, mỗi người được đo và chỉnh riêng — không gộp chung một mức trung bình.","ts2h":"Chỉ da, không gì khác","ts2p":"Tường, gỗ, đồ ăn hay cát trùng màu da vẫn giữ đúng màu phim đã tạo.","ts3h":"Ngay trên máy bạn","ts3p":"Bản đồ vùng da chỉ nằm trong bộ nhớ cho một tấm ảnh, không bao giờ được lưu, ghi log hay gửi đi.","fPill":"Thư viện phim","fHead":"Một góc cà phê, 31 màu phim","fSub":"So từng màu phim trên cùng chiếc tách và chiếc bánh dưới nắng.","fAll":"Tất cả","fFree":"Miễn phí","fColour":"Màu","fBw":"Đen trắng","fBest":"Hợp với","fCredit":"Merve Nur Türker / Pexels","freeBadge":"MIỄN PHÍ","proBadge":"PRO","bPill":"Thân máy","bLoads":"Lắp phim","sciPill":"Kiến trúc lõi","sciHead":"Động cơ phía sau mỗi khung hình.","sciSub":"Bốn tầng xử lý tăng tốc phần cứng giữa cảm biến máy ảnh và tấm ảnh lưu xuống máy.","sc1h":"Động cơ GPU dùng chung cho ảnh & video 24 fps","sc1p":"Màu phim, hạt và quầng sáng chạy trực tiếp trên GPU cho cả khung ngắm và quay phim 24 fps — thấy gì lúc ngắm là lưu đúng vậy.","sc2h":"Nền ảnh gốc sát cảm biến","sc2p":"Chế độ Natural chụp một lần phơi sáng bằng Bayer RAW trên iPhone hỗ trợ và ít can thiệp ISP trên Android — đo nhiễu cảm biến trước khi phủ hạt.","sc3h":"Hạt theo khổ phim & quầng sáng tự nhiên","sc3p":"Mỗi lần bấm máy tạo một trường hạt mới khớp khổ phim, còn quầng đỏ chỉ xuất hiện ở các loại phim không có lớp chống loá.","sc4h":"Bảo vệ tông da từng người trên máy","sc4p":"Mô hình phân vùng da chạy nội bộ đo từng khuôn mặt riêng lẻ để cảnh nền giữ đúng màu phim còn da vẫn tự nhiên — không tái tạo ảnh bằng AI sinh tạo.","sc5h":"Chất điện ảnh 24 hình","sc5p":"Các thân máy điện ảnh quay 24 hình/giây theo mặc định — nhịp của phim nhựa.","sc6h":"Ảnh lấy liền in trên giấy lấy liền","sc6p":"Thân máy chụp lấy liền in ảnh với viền giấy phim lấy liền thật.","cinPill":"Điện Ảnh & Nền Tảng Cảm Biến","cinHead":"Sinh ra cho hình ảnh chuyển động.","cinSub":"Video chạy trên cùng bộ máy phim, với kỷ luật của một máy quay điện ảnh.","c2h":"Sáng và màu đứng yên","c2p":"Bắt đầu quay là LAM giữ phơi sáng và cân bằng trắng ổn định — không nhấp nháy khi lia máy. Chạm để đo lại.","c3h":"Khoá nét & sáng chủ thể","c3p":"Chạm vào bất kỳ đâu trong khung hình để lấy nét và đo sáng theo chủ thể, hoặc nhấn giữ để khoá cứng AF/AE suốt cả cú máy.","c4h":"Kéo nét mượt","c4p":"Ống kính đi theo vòng nét thành một đường kéo liền mạch, không nhảy cóc.","c5h":"Rung khung phim","c5p":"16 mm và Super 8 có độ trôi khung nhẹ nhàng của máy chiếu phim.","c6h":"Khung điện ảnh 2.39:1 và 1.85:1","c6p":"Khung điện ảnh 2.39:1 và 1.85:1 — ảnh được cắt theo khung, video có khung ngắm.","appName":"LAM · Máy Ảnh Film & Điện Ảnh","c1h":"Máy nhắc chữ tích hợp","c1p":"Đọc kịch bản ngay trên màn hình khi nói trước ống kính — hỗ trợ lật ngược chữ cho kính phản chiếu máy nhắc thoại.","showKick":"Chụp bằng LAM","showHead":"Thẳng từ chiếc máy.","showSub":"Ảnh và clip lấy từ album LAM. Mỗi nhãn là loại film đã dùng để chụp.","lookBefore":"Gốc","lookAfter":"LAM","lookSlider":"So sánh ảnh gốc với look của LAM","realHead":"Khung hình thật, chấm màu như film.","realSub":"LAM làm việc trên khung hình ống kính của bạn tạo ra — trực tiếp, ngay trên điện thoại.","real1h":"Thấy ngay trong khung ngắm","real1p":"Thứ bạn thấy trước khi bấm máy chính là thứ được lưu. Không cần xuất, không cần app thứ hai.","real2h":"Ngay trên điện thoại","real2p":"Ảnh và clip được chấm màu trên máy. Không có gì được tải lên để xử lý.","real3h":"Không phải ảnh tạo sinh","real3p":"LAM chấm màu khung hình thật. Nó không bịa thêm chi tiết hay vẽ lại khuôn mặt.","tmNote":"LAM là ứng dụng độc lập, không liên kết, tài trợ hay được chứng thực bởi bất kỳ nhà sản xuất phim nào. Mọi tên sản phẩm và thương hiệu thuộc về chủ sở hữu tương ứng.","trust1":"Xử lý trên máy","trust2":"Mua một lần · Không thuê bao","trust3":"Ảnh & cinema 24 fps","trust4":"4K trên máy Android hỗ trợ","simPill":"Mô Phỏng Máy Phim 3 Tầng","simHead":"Thân máy · Cuộn phim · Công thức — bấm thử là hiểu ngay.","simSub":"Đổi Thân máy vật lý, thay Cuộn phim bên trong, gạt Đẩy/Kéo cuộn phim 1.0.7, hoặc chép mã Công thức 8 ký tự. Ba tầng hoàn toàn độc lập với nhau.","simStockLbl":"02 · Lắp Cuộn phim (Hoá học màu & Hạt)","simGrainLbl":"Hạt phim (Grain)","simHalLbl":"Quầng sáng (Halation)","simHalNone":"0% · đen trắng / CCD không quầng đỏ","simShutter":"Bấm máy","simReset":"Mặc định","simPaletteLbl":"Bảng màu 4 tông đo thực tế","simNotice":"KHUNG #{n} · MẪU HẠT MỚI","simFoot":"Bản chuyển trực tiếp thuật toán màu LamColorGrade đang chạy trong app: cả 31 cuộn phim khớp mã kiểm chuẩn vàng (#484733). Kèm theo là True Skin v2, quầng sáng Gaussian Look C, Đẩy/Kéo cuộn phim 1.0.7 (−1 đến +2 stop), tối góc cos⁴ và mã công thức Base36 40-bit; hạt, quầng sáng và tối góc gần với bản dựng trong app nhưng không giống từng điểm ảnh. Ảnh bạn tải lên không rời khỏi trình duyệt.","recPill":"Công thức tiêu biểu","recHead":"Bốn công thức mở đầu.","recSub":"49 công thức tích hợp sẵn trong app — kết hợp loại phim, tông True Skin và chất quang học riêng.","rec1v":"Hẻm đèn neon ban đêm, đèn toả quầng ấm và bóng đổ xanh cyan.","rec2v":"Sắc xanh dịu và độ tương phản nhẹ cho ngày nhiều mây.","rec3v":"Nắng vàng chiều nhiệt đới được cân chỉnh tôn làn da Đông Nam Á.","rec4v":"Đèn lồng lụa bên sông ấm áp nổi bật trên nền tối trong trẻo.","recTry":"Thử trên khung ngắm ↑","fShowAll":"Xem đủ 31 loại phim ↓","fShowLess":"Thu gọn danh sách ↑","bEraAll":"Tất cả 17 máy","bEraClassic":"1930s – 1970s","bEraRetro":"1980s – 1990s","bEraModern":"2000s","sc1k":"01 · GPU PIPELINE","sc2k":"02 · NATURAL NEGATIVE","sc3k":"03 · QUANG HỌC PHIM","sc4k":"04 · TRUE SKIN","hwHead":"Minh bạch phần cứng","hwSub":"Giới hạn quay/chụp thích ứng trung thực theo từng thiết bị; bản Pro mở khoá đủ 31 phim, 17 thân máy và toàn bộ công thức trên cả hai nền tảng.","hwIos":"iPhone · iOS","hwIos1":"Khung ngắm GPU trực tiếp và quay video điện ảnh","hwIos2":"Chụp Natural Bayer RAW một phơi sáng & chiều sâu trung tính trên ảnh tĩnh (camera sau; tự động dự phòng)","hwIos3":"Phân vùng True Skin từng người ngay trên máy","hwIos4":"Chỉnh tay ISO, tốc độ, cân bằng trắng, lấy nét & LUT .cube","hwAnd":"Android · CameraX","hwAnd1":"Khung ngắm GPU trực tiếp và quay video điện ảnh","hwAnd2":"Chụp Natural giảm sắc bén ISP, làm nét luma kiểu scan phim, cân đối nhiễu hạt & chiều sâu trung tính","hwAnd3":"Giới hạn độ phân giải quay theo kiểm định phần cứng từng máy (1080p / UHD)","hwAnd4":"Chỉnh tay ISO, tốc độ, cân bằng trắng, lấy nét & LUT .cube","prLensName":"Lens Pack","featureLensPack":"Lens Pack","featureLensPackSub":"8 kính lọc vặn ren (Black Mist 1/4 & 1/8 và Anamorphic Blue & Amber chạy trực tiếp trên video, trên máy hỗ trợ): Star, Black Mist 1/4 & 1/8, Anamorphic Blue & Amber, Prism FX, Soft Diffusion, Fisheye. Mua một lần; ND miễn phí.","lensNdName":"Kính ND","lensStarName":"Kính sao","lensBadgePack":"LENS PACK","lensesPill":"Kính Lọc Quang Học · Ảnh & Video","lensesFoot":"Black Mist & Anamorphic hiển thị trực tiếp trên khung ngắm và video lưu máy (trên máy hỗ trợ); đủ 8 kính lọc tráng nét lên ảnh chụp. Có thể thử từng kính lọc trong app trước khi mua.","prLensDesc":"8 kính lọc quang học — Black Mist 1/4 & 1/8 và Anamorphic Blue & Amber chạy trực tiếp trên video (trên máy hỗ trợ). Mua một lần; Pro không bao gồm gói này.","q7":"Bản cập nhật 1.1.1 & 1.1.2 có gì mới?","a7":"1.1.1 đã phát hành trên cả hai store với Booth Pack (4 phim 1 dải, 6 mẫu giấy, chụp 6 chọn 4, Pop Art và xuất zine 300 dpi) cùng xem trước gọn gàng hơn. 1.1.2 đã phát hành trên cả App Store và Google Play — bổ sung Ảnh Live mang màu phim trên iPhone, màn đầu dải phim sống mới, sửa lỗi xuất/khôi phục Photobooth, giải thích lý do giảm fps trong Cài đặt và mở nhanh quyền micro một chạm.","navSim":"Mô phỏng","navFilms":"31 Phim","navBodies":"17 Máy","navStudio":"Giao diện & Da","navPricing":"Bảng giá","navManual":"Cẩm nang","navGuides":"Bài viết","navSupport":"Hỗ trợ","navDownload":"Tải LAM","ana1Tag":"01 · Thân máy (Body)","ana1Head":"Khung viền & Quang học","ana1Desc":"Quyết định tỉ lệ khung, viền giấy/rãnh phim, độ tối bốn góc (vignette), tiếng màn trập & số kiểu mỗi cuộn (8–72).","ana2Tag":"02 · Cuộn phim (Film)","ana2Head":"Màu, Hạt bạc & Quầng sáng","ana2Desc":"Quyết định hoá học bảng màu, độ hạt trung tính, Đẩy/Kéo cuộn phim (−1 đến +2 stop) & quầng ấm quanh đèn (halation).","ana3Tag":"03 · Công thức (Recipe)","ana3Head":"Mã chia sẻ 8 ký tự","ana3Desc":"Đóng gói Phim + Độ hạt + Chế độ da True Skin thành mã 8 ký tự để lưu hoặc gửi bạn bè.","simBodyLbl":"01 · Chọn Thân máy (Khung hình & Quang học)","simSkinLbl":"03 · Tông da True Skin & Mã Recipe 8 ký tự","simCodeLbl":"Mã công thức 8 ký tự","simCopyBtn":"Chép mã","simCopied":"Đã chép!","simPause":"Dừng hạt","simResume":"Chạy hạt","simHowTag":"CƠ CHẾ RUNTIME","simDiffDefault":"Engine WebGL 33³ LUT + True Skin v2 + Halation Look C + Đẩy/Kéo cuộn phim 1.0.7 thời gian thực: đổi Thân máy, nạp đủ 31 Cuộn phim từ ảnh gốc Straight, hoặc nhập/chép mã Recipe 8 ký tự.","simBodyChangedTag":"QUANG HỌC MÁY","simFilmChangedTag":"NẠP LUT 33³","simSkinChangedTag":"TRUE SKIN v2","simRecipeLoadedTag":"MÃ RECIPE","simPushLbl":"Đẩy / Kéo cuộn phim (1.0.7)","simPushBox":"Chuẩn","simPushOff":"Phim này không tráng đẩy/kéo theo cuộn","simPushTag":"ĐẨY / KÉO CUỘN PHIM","simSceneLbl":"Cảnh gốc chưa áp màu (Straight)","simScene1":"Cà phê trong nắng","simScene2":"Đêm Hội An","simScene3":"Biển An Bàng","simUploadBtn":"+ Ảnh của bạn","simSplitBtn":"⇄ So sánh Gốc","simAllFilmsLbl":"Đủ 31 cuộn phim:","simStrengthLbl":"Độ đậm màu phim","simKelvinLbl":"Nhiệt độ màu (WB)","simApplyCodeBtn":"Nạp mã","simInvalidCode":"Sai mã kiểm tra","prConcertName":"Concert Pack","prConcertDesc":"Chế độ Sân khấu (giữ sáng đèn rọi −1.5 EV, 4 màu sân khấu), lưu ngược 10 giây, Theo sát (Follow — Android được hỗ trợ và iPhone 8 GB), bảng đèn cổ vũ, cuộn phim riêng từng show và khung vé chia sẻ. Mua một lần; Pro không bao gồm gói này.","thmPill":"Cá Nhân Hoá Chiếc Máy Của Bạn","stuThemeLbl":"Cá tính Giao diện (7 chế độ — Miễn phí toàn bộ)","stuSkinLbl":"Lớp da bọc thân máy Boutique (Slate Blue Miễn phí · 4 da Pro)","stuAutoPause":"Dừng tự chuyển","stuAutoPlay":"Tự chuyển mẫu","stuManualCta":"Xem Cẩm nang sử dụng máy trực quan →","stuDialLbl":"VÒNG PHIM","stuSkinPrefix":"DA MÁY: ","simPresetRecLbl":"Công thức mẫu (chạm để nạp · 49 mẫu trong app)","fq1":"Làm sao khôi phục gói đã mua, và mua trên iPhone có chuyển sang Android được không?","fa1":"Khi đổi máy mới hoặc cài lại ứng dụng, vào Cài đặt → Khôi phục giao dịch mua (Restore Purchases) bằng đúng Apple ID hoặc tài khoản Google đã mua để mở lại miễn phí. Vì LAM không dùng tài khoản người dùng, giao dịch mua một lần trên App Store và Google Play được quản lý độc lập theo từng nền tảng.","fq2":"Chụp xong có đổi màu phim, tráng ảnh thư viện máy hay xuất LUT .cube sang máy tính được không?","fa2":"Được trọn vẹn. Tráng lại (Second Take) giữ 500 ảnh gốc gần nhất kèm nút Lưu ảnh gốc miễn phí, LAM Lab (1.0.7) tráng trực tiếp ảnh có sẵn trong thư viện điện thoại, và bản Pro nhập được .cube LUT tới 33³ và xuất .cube LUT 17³ cho DaVinci Resolve, Premiere Pro và Final Cut Pro.","fq3":"Ảnh chụp, phân tách da True Skin và vị trí GPS được bảo vệ quyền riêng tư thế nào?","fa3":"Toàn bộ xử lý màu phim và mặt nạ da True Skin chạy trực tiếp trên RAM & GPU của điện thoại — không bao giờ tải ảnh lên đám mây, không cần tài khoản và chỉ gửi chẩn đoán khi bạn chủ động đồng ý. Bản 1.0.7 có mục Không kèm vị trí khi chia sẻ, và trang web này chỉ đặt cookie thống kê khi bạn cho phép.","fq4":"LAM có miễn phí không? Có thuê bao hay watermark không?","fa4":"Có, bản miễn phí dùng mãi mãi gồm 11 phim, 7 thân máy, 7 công thức, chỉnh tay và quay video tối đa 3 phút/đúp; ảnh miễn phí có dấu Shot on LAM. Gói Pro trọn đời mua một lần $19.99 (không thuê bao), gỡ dấu LAM trên ảnh và mở khóa đủ 31 phim, 17 thân máy, mọi công thức cốt lõi ngoài các gói mở rộng cùng xuất LUT .cube. 4 gói mở rộng tùy chọn (Booth, Lens, Food, Concert) là giao dịch mua một lần riêng biệt, không nằm trong gói Pro trọn đời.","fq5":"LAM khác gì các app filter ảnh hay trình chỉnh màu hậu kỳ?","fa5":"Đa số app chỉ áp màu sau khi chụp hoặc chỉ làm tốt cho ảnh tĩnh. LAM hiển thị màu phim trực tiếp trên khung ngắm ở các máy hỗ trợ trước khi bấm, và dùng chung một nguồn màu cho cả ảnh lẫn video — kể cả đổi phim ngay giữa clip. Mọi xử lý chạy trên máy cho cả iPhone và Android, chỉ chỉnh màu từ điểm ảnh gốc mà không vẽ lại khuôn mặt.","fq6":"LAM không làm những gì? (Giới hạn thực tế)","fa6":"LAM là máy ảnh phim trước tiên, không phải phần mềm hậu kỳ kiểu desktop có layer, xóa vật thể hay mặt nạ cục bộ. Một số máy Android RAM thấp chưa hỗ trợ xem màu trực tiếp trên khung ngắm, ảnh miễn phí có dấu Shot on LAM và video miễn phí giới hạn 3 phút/clip.","footManual":"Cẩm nang máy","footSupport":"Hỗ trợ & Khiếu nại","footCompare":"So sánh ứng dụng","footPress":"Bộ tài liệu báo chí","footDemo":"Demo màu phim: Cà phê trong nắng","prBoothName":"Booth Pack","prBoothDesc":"4 phim trên 1 dải ảnh, 6 mẫu giấy, chụp 6 chọn 4, Pop Art, GIF, xuất zine 300 dpi và Party Roll. Mua một lần; Pro không bao gồm gói này."}};
var LAM_DATA = {"bodies":[{"k":"LAM_BOX_36","n":"Box 36","d":"1930s","p":true,"f":"Era 36","h":30,"t":{"en":"first snapshots","vi":"ảnh chụp đầu tiên"}},{"k":"LAM_TWIN_LENS","n":"Twin Lens","d":"1950s","p":true,"f":"Mono 125","h":45,"t":{"en":"waist-level portraits","vi":"chân dung ngang bụng"}},{"k":"LAM_CLASSIC","n":"LAM Classic","d":"1960s","p":false,"f":"Gold 400","h":40,"t":{"en":"timeless everyday","vi":"thường ngày cổ điển"}},{"k":"LAM_HALF_FRAME","n":"Half Frame","d":"1960s","p":true,"f":"Grit 400","h":200,"t":{"en":"72 frames a roll","vi":"72 kiểu một cuộn"}},{"k":"LAM_PHOTOBOOTH","n":"Photobooth","d":"1960s","p":false,"f":"Silver 400","h":0,"t":{"en":"four frames, one strip","vi":"Bốn khung, một dải"}},{"k":"LAM_SLR_70","n":"SLR 70","d":"1970s","p":true,"f":"Faded 72","h":28,"t":{"en":"the classic SLR","vi":"SLR kinh điển"}},{"k":"LAM_SUPER8","n":"Super 8","d":"1970s","p":true,"f":"Super 8","h":18,"t":{"en":"home movies","vi":"phim gia đình"}},{"k":"LAM_INSTANT_FOLD","n":"Instant 81","d":"1980s","p":true,"f":"Square 600","h":340,"t":{"en":"square instant","vi":"ảnh in liền vuông"}},{"k":"LAM_TOY_CAMERA","n":"Toy Camera","d":"1980s","p":false,"f":"Punch 100","h":150,"t":{"en":"toy-camera fun","vi":"vui kiểu máy toy"}},{"k":"LAM_DISPOSABLE","n":"Disposable","d":"1990s","p":false,"f":"Disposable","h":95,"t":{"en":"party snapshots","vi":"ảnh tiệc tùng"}},{"k":"LAM_PORTRA","n":"Portia Studio","d":"1990s","p":true,"f":"Portia 160","h":5,"t":{"en":"studio portraits","vi":"chân dung studio"}},{"k":"LAM_DONG_DUONG","n":"Saigon","d":"1990s","p":false,"f":"Tropic 200","h":58,"t":{"en":"tropical retro","vi":"retro nhiệt đới"}},{"k":"LAM_16MM","n":"16mm Cine","d":"1990s","p":true,"f":"Cine 250D","h":22,"t":{"en":"dreamy cinema","vi":"điện ảnh mơ màng"}},{"k":"LAM_Y2K","n":"Y2K Pink","d":"1990s","p":true,"f":"CCD Pink","h":330,"t":{"en":"pink Y2K","vi":"hồng Y2K"}},{"k":"LAM_CCD","n":"CCD Digicam","d":"2000s","p":false,"f":"CCD 2000","h":200,"t":{"en":"Y2K digicam","vi":"máy số Y2K"}},{"k":"LAM_SEOUL","n":"Seoul","d":"2000s","p":true,"f":"Pastel 400","h":235,"t":{"en":"soft K-style","vi":"kiểu Hàn dịu"}},{"k":"LAM_INSTAX","n":"Pocket Instant","d":"1990s","p":false,"f":"Mini Instant","h":76,"t":{"en":"instant prints","vi":"ảnh in liền"}}],"films":[{"k":"KODAK_400","n":"Gold 400","c":"GLD400","p":false,"m":false,"img":"img/cafe-films/classic_400.webp","s":{"en":["Perfect balance. Warm, nostalgic colors with smooth grain.","Everyday use, sunny outdoors, street photography."],"vi":["Sự cân bằng hoàn hảo. Màu sắc ấm áp, hoài cổ với hạt grain mượt mà.","Chụp hàng ngày, nắng đẹp, đường phố."]},"pal":["#8d653d","#bd9766","#f4deb2","#fdf6e5"]},{"k":"KODAK_GOLD_200","n":"Gold 200","c":"GLD200","p":false,"m":false,"img":"img/cafe-films/gold_200.webp","s":{"en":["Golden like a Southeast Asian morning. Fine grain, wide shadows, warm glowing skin.","Dawn travel shots, outdoor portraits, market streets."],"vi":["Vàng óng ánh như ánh nắng buổi sáng Đông Nam Á. Hạt grain mịn, bóng tối rộng, màu da ấm rực rỡ.","Ảnh du lịch ban mai, chân dung ngoại cảnh, đường phố chợ."]},"pal":["#886938","#b89b5e","#efe0a6","#faf7d5"]},{"k":"FUJI_400H","n":"Pastel 400","c":"PST400","p":false,"m":false,"img":"img/cafe-films/fine_400.webp","s":{"en":["Cool, slightly green tones. Soft and crystal clear.","Portraits, cloudy skies, gentle overcast days."],"vi":["Tông lạnh, hơi ám xanh lục. Dịu mắt và trong trẻo.","Chân dung, phong cảnh mây trời, ngày râm mát."]},"pal":["#706a4e","#989b7c","#d9e0c8","#f0f9f6"]},{"k":"TROPIC_200","n":"Tropic 200","c":"TRP200","p":false,"m":false,"img":"img/cafe-films/tropic_200.webp","s":{"en":["Saigon photo shops of the 1990s. Gentle colour, blue-green leaves, soft natural skin.","Street life, family moments, travel in Southeast Asia."],"vi":["Tiệm ảnh Sài Gòn thập niên 90. Màu dịu, lá xanh ngả lam, da mềm tự nhiên.","Đời sống phố phường, khoảnh khắc gia đình, du lịch Đông Nam Á."]},"pal":["#7a644d","#a8967a","#e9dfca","#f9f6f2"]},{"k":"NIGHT_500T","n":"Night 500T","c":"NGT500T","p":false,"m":false,"img":"img/cafe-films/night_500t.webp","s":{"en":["Cinema night film with its backing intact. Cool, clean, wide latitude, no red glow.","Night streets, interiors under lamps, cinematic video."],"vi":["Phim điện ảnh quay đêm còn nguyên lớp chống loá. Mát, sạch, dải sáng rộng, không quầng đỏ.","Phố đêm, nội thất dưới đèn, video điện ảnh."]},"pal":["#6b6457","#919182","#d2d7d0","#ebf4f8"]},{"k":"CINEMA_800","n":"Cinema 800T","c":"CIN800T","p":true,"m":false,"img":"img/cafe-films/cinema_800.webp","s":{"en":["The soul of night cinema. Tungsten-balanced for glowing reds and cyan-tinged shadows.","Night squares, neon lights, cyberpunk style."],"vi":["Linh hồn điện ảnh đêm. Được tinh chỉnh cân bằng trắng cho đèn huỳnh quang (Tungsten). Đỏ rực rỡ, vùng tối lướt sắc xanh dương.","Quảng trường đêm, ánh đèn Neon, phong cách Cyberpunk."]},"pal":["#676252","#91917d","#d7dac4","#eff6e6"]},{"k":"KODAK_250D","n":"Cine 250D","c":"CIN250D","p":true,"m":false,"img":"img/cafe-films/cine_250d.webp","s":{"en":["Ultra-wide latitude, perfectly neutral, ultra-fine grain.","Outdoor filmmaking, interviews, daytime B-roll."],"vi":["Dải sáng cực rộng, trung tính hoàn hảo, hạt grain cực mịn.","Quay phim ngoại cảnh, phỏng vấn, B-roll ban ngày."]},"pal":["#7b684a","#a69875","#e7dec0","#faf7ed"]},{"k":"FUJI_ETERNA_160","n":"Eternal 160","c":"ETN160","p":true,"m":false,"img":"img/cafe-films/cine_160.webp","s":{"en":["The cool, subdued tone of Asian cinema.","Rainy street shots, cinematic portraits, contemplative moods."],"vi":["Tông màu lạnh, trầm lắng của điện ảnh châu Á.","Ảnh đường phố mưa, chân dung điện ảnh, phong cách trầm mặc."]},"pal":["#716958","#97927f","#d6d6c6","#ecefeb"]},{"k":"PORTRA_160","n":"Portia 160","c":"PTA160","p":true,"m":false,"img":"img/cafe-films/portia_160.webp","s":{"en":["Very fine detail. Ultra-fine grain and natural skin tones.","Studio portraits, soft natural light."],"vi":["Chi tiết rất cao. Hạt grain cực mịn, màu da tự nhiên.","Chân dung Studio, ánh sáng tự nhiên dịu nhẹ."]},"pal":["#736142","#9d906b","#ded7b6","#f3f4e4"]},{"k":"PORTRA_800","n":"Portia 800","c":"PTA800","p":true,"m":false,"img":"img/cafe-films/portia_800.webp","s":{"en":["A cinematic feel at high sensitivity. Extremely flattering, warm skin tones.","Night portraits, low light, dim scenes."],"vi":["Chất ảnh điện ảnh với độ nhạy sáng cao. Tone màu da cực kỳ nịnh mắt và ấm áp.","Chân dung ban đêm, ánh sáng yếu, chụp thiếu sáng."]},"pal":["#78643d","#a19364","#e1daac","#f2f6d6"]},{"k":"FUJI_VELVIA","n":"Velvet 50","c":"VLV50","p":true,"m":false,"img":"img/cafe-films/velvet_50.webp","s":{"en":["The landscape legend. High contrast that makes greens and skies pop.","Nature travel, mountains, vivid scenery."],"vi":["Huyền thoại chụp phong cảnh. Độ tương phản cao, làm nổi bật sắc xanh lá và bầu trời.","Du lịch thiên nhiên, đồi núi, phong cảnh rực rỡ."]},"pal":["#6b7043","#90a66f","#d3e6c0","#eaf9f0"]},{"k":"AGFA_ULTRA","n":"Ultra 50","c":"ULT50","p":true,"m":false,"img":"img/cafe-films/ultra_50.webp","s":{"en":["The most vivid saturation of the film era. Bold color that never clips.","Autumn landscapes, vibrant outfits, harsh sunny days."],"vi":["Độ bão hòa màu rực rỡ nhất trong kỷ nguyên máy phim. Rực rỡ nhưng không bị bết màu.","Phong cảnh mùa thu, trang phục rực rỡ, ngày nắng gắt."]},"pal":["#856539","#b59761","#efdeb2","#faf6e9"]},{"k":"KODACHROME_64","n":"Colorchrome 64","c":"CCH64","p":true,"m":false,"img":"img/cafe-films/chrome_64.webp","s":{"en":["A slide-film legend, discontinued since 2010. Vivid reds, clean midtones, deep shadows.","Scenic travel, cityscapes, vintage editorial."],"vi":["Huyền thoại phim dương bản đã ngưng sản xuất từ 2010. Đỏ tươi rực rỡ, trung gian sạch, bóng tối đậm sâu.","Ảnh du lịch danh lam, phố thị, phong cách editorial vintage."]},"pal":["#80633d","#b2996b","#f1e6c6","#fdfaf2"]},{"k":"AZURE_100","n":"Azure 100","c":"AZR100","p":true,"m":false,"img":"img/cafe-films/azure_100.webp","s":{"en":["Slide film for travel. Cool and clean, clear blue skies, dense blacks.","Sea, sky, cities in daylight."],"vi":["Phim slide cho du lịch. Mát và sạch, trời xanh trong, đen đặc.","Biển, bầu trời, phố ban ngày."]},"pal":["#72644c","#a09b82","#e6e6d7","#f8fcfe"]},{"k":"PURE_100","n":"Pure 100","c":"PUR100","p":true,"m":false,"img":"img/cafe-films/pure_100.webp","s":{"en":["The honest professional slide. Neutral colour, natural skin, a crisp slide finish.","Portraits, products, true-to-life travel."],"vi":["Phim slide chuyên nghiệp trung thực. Màu trung tính, da tự nhiên, độ trong của slide.","Chân dung, sản phẩm, du lịch đúng màu."]},"pal":["#776346","#ab9b79","#efe3cb","#fffbfb"]},{"k":"CRISP_100","n":"Crisp 100","c":"CRS100","p":true,"m":false,"img":"img/cafe-films/crisp_100.webp","s":{"en":["The finest-grained colour negative. Deep reds, singing blues, sharp and vivid.","Landscapes, architecture, colourful cities."],"vi":["Phim âm bản màu hạt mịn nhất. Đỏ sâu, xanh lam rực, sắc nét và tươi.","Phong cảnh, kiến trúc, phố phường nhiều màu."]},"pal":["#80623e","#b0976d","#f0e1c3","#fefaf6"]},{"k":"DAILY_200","n":"Daily 200","c":"DLY200","p":true,"m":false,"img":"img/cafe-films/daily_200.webp","s":{"en":["The cheap everyday film of the 2000s. Jewel greens, bright blues, a fresh cool feel.","Parks, nature, daily walks."],"vi":["Phim rẻ hằng ngày của thập niên 2000. Xanh lá như ngọc, xanh lam tươi, cảm giác mát mẻ.","Công viên, thiên nhiên, dạo phố mỗi ngày."]},"pal":["#77684a","#a19979","#e1e0c7","#f5f9f7"]},{"k":"RISE_200","n":"Rise 200","c":"RSE200","p":true,"m":false,"img":"img/cafe-films/rise_200.webp","s":{"en":["The newest film of our time, 2023. Warm orange tint, hard contrast, glowing highlights, visible grain.","Street, sunsets, experimental photos."],"vi":["Cuộn phim mới nhất của thời nay, 2023. Ám cam ấm, tương phản gắt, vùng sáng toả quầng, hạt rõ.","Đường phố, hoàng hôn, ảnh thử nghiệm."]},"pal":["#8c6338","#c49c63","#f8e7b3","#fffbe4"]},{"k":"MINI_INSTANT","n":"Mini Instant","c":"MINI","p":false,"m":false,"img":"img/cafe-films/mini_instant.webp","s":{"en":["The instant print in your pocket. Crisp colour, cool shadows, highlights that flare white.","Friends, parties, photo walls, everyday snapshots."],"vi":["Tấm ảnh in liền trong túi áo. Màu rõ, bóng tối mát, vùng sáng dễ loá trắng.","Bạn bè, tiệc tùng, tường ảnh, chụp hằng ngày."]},"pal":["#74694c","#a4a07e","#e1e1c9","#f0f5f0"]},{"k":"SQUARE_600","n":"Square 600","c":"SQ600","p":true,"m":false,"img":"img/cafe-films/square_600.webp","s":{"en":["The square instant print on the fridge door. Pink highlights, green shade, soft and warm.","Friends at home, signed snapshots, dreamy everyday scenes."],"vi":["Tấm ảnh in liền vuông dán cửa tủ lạnh. Vùng sáng ngả hồng, bóng râm ngả lục, mềm và ấm.","Bạn bè ở nhà, ảnh ký tên, khoảnh khắc thường ngày mơ màng."]},"pal":["#766a51","#a19379","#e3d3bd","#f8ece5"]},{"k":"CCD_2000","n":"CCD 2000","c":"CCD2000","p":false,"m":false,"img":"img/cafe-films/ccd_2000.webp","s":{"en":["The gritty color of early digital cameras. A blue cast and digital noise.","Night flash, Y2K style, grunge."],"vi":["Màu sắc gai góc của những chiếc máy ảnh kỹ thuật số đời đầu. Ám xanh dương và noise kỹ thuật số.","Chụp Flash ban đêm, phong cách Y2K, Grunge."]},"pal":["#706456","#989085","#d4d0cb","#e7e7ec"]},{"k":"CCD_PINK","n":"CCD Pink","c":"CCDPNK","p":false,"m":false,"img":"img/cafe-films/ccd_pink.webp","s":{"en":["A baby-pink filter with low contrast for a dreamy, feminine feel.","Selfies, gentle vlogs, cute objects."],"vi":["Lớp filter hồng baby, độ tương phản thấp mang lại cảm giác mộng mơ, nữ tính.","Selfie, Vlog nhẹ nhàng, đồ vật dễ thương."]},"pal":["#836153","#af8d80","#ecd0ca","#fcecf2"]},{"k":"DISPOSABLE","n":"Disposable","c":"DISP","p":false,"m":false,"img":"img/cafe-films/disposable.webp","s":{"en":["The raw feel of a single-use camera. Fresh greens, cool clean shadows, big grain, random flare.","Parties, candid moments with friends."],"vi":["Cảm giác mộc mạc của máy ảnh dùng 1 lần. Xanh lá tươi, vùng tối mát và sạch, hạt grain to và cháy sáng ngẫu nhiên.","Tiệc tùng, khoảnh khắc tự nhiên cùng bạn bè."]},"pal":["#75643e","#aea376","#efeace","#fdfdfb"]},{"k":"PUNCH_100","n":"Punch 100","c":"PNC100","p":false,"m":false,"img":"img/cafe-films/punch_100.webp","s":{"en":["Toy-camera cross-processing: slide film in the wrong chemistry. Yellow-green highlights, blue shadows, hard contrast.","Parties, street fun, bold experiments."],"vi":["Tráng chéo kiểu máy toy: phim slide tráng nhầm thuốc. Vùng sáng vàng lục, vùng tối xanh lam, tương phản gắt.","Tiệc tùng, đường phố vui nhộn, thử nghiệm táo bạo."]},"pal":["#7a6842","#ada46b","#efedb3","#fcffe1"]},{"k":"FADED_72","n":"Faded 72","c":"FDD72","p":true,"m":false,"img":"img/cafe-films/faded_72.webp","s":{"en":["A family album from the 1970s, faded with time. Cyan and yellow gone, rosy-red left behind, milky blacks.","Nostalgic portraits, home scenes, memories."],"vi":["Album gia đình thập niên 70 phai theo năm tháng. Lam và vàng đã nhạt, chỉ còn đỏ hồng, đen sữa.","Chân dung hoài niệm, cảnh trong nhà, kỷ niệm."]},"pal":["#7c6a5a","#a08d7a","#dbc7b1","#f0dfcf"]},{"k":"ERA_36","n":"Era 36","c":"ERA36","p":true,"m":false,"img":"img/cafe-films/era_36.webp","s":{"en":["Colour photography at its very beginning, 1936. Muted reds, blue-green leaning colour, a soft old-world palette.","Old towns, still life, period portraits."],"vi":["Buổi đầu của ảnh màu, năm 1936. Đỏ trầm, màu ngả lam-lục, bảng màu dịu kiểu xưa.","Phố cổ, tĩnh vật, chân dung cổ điển."]},"pal":["#6e6d5d","#919481","#ced6c3","#e4eee6"]},{"k":"SUPER8","n":"Super 8","c":"SUP8","p":true,"m":false,"img":"img/cafe-films/super8.webp","s":{"en":["Relive the 70s on 8mm film. Massive grain, heavy vignette, amber tones.","Vintage video, family memories."],"vi":["Sống lại những năm 70 với thước phim 8mm. Hạt grain khổng lồ, viền tối (vignette) và màu hổ phách.","Quay video Vintage, kỷ niệm gia đình."]},"pal":["#7e6a51","#a99778","#e4d9bb","#f3efde"]},{"k":"INFRA","n":"Infra","c":"INFRA","p":true,"m":false,"img":"img/cafe-films/infra.webp","s":{"en":["An infrared look: leaves turn pink and red, skies stay deep blue, skin goes pale.","Gardens, forests, surreal landscapes."],"vi":["Chất ảnh hồng ngoại: lá cây hoá hồng đỏ, trời giữ xanh thẫm, da nhạt đi.","Vườn, rừng, phong cảnh siêu thực."]},"pal":["#766347","#a49575","#e4dcc2","#f7f6f2"]},{"k":"ILFORD_HP5","n":"Silver 400","c":"SLV400","p":false,"m":true,"img":"img/cafe-films/silver_400.webp","s":{"en":["Classic black & white. Deep contrast and coarse grain with a documentary edge.","Street photography, photojournalism, architecture."],"vi":["Đen trắng kinh điển. Độ tương phản sâu, hạt grain thô mang đậm tính phóng sự.","Chụp đường phố, ảnh báo chí, kiến trúc."]},"pal":["#606060","#8f8f8f","#d6d6d6","#eeeeee"]},{"k":"MONO_125","n":"Mono 125","c":"MON125","p":true,"m":true,"img":"img/cafe-films/mono_125.webp","s":{"en":["A 1950s black-and-white family print. Long smooth greys, gentle contrast, a warm paper tone.","Family portraits, quiet streets, everyday life."],"vi":["Ảnh đen trắng gia đình thập niên 50. Thang xám dài và mượt, tương phản nhẹ, giấy in tông ấm.","Chân dung gia đình, phố vắng, đời thường."]},"pal":["#69665e","#8f8b80","#cdc7b9","#e6e0d0"]},{"k":"GRIT_400","n":"Grit 400","c":"GRT400","p":true,"m":true,"img":"img/cafe-films/grit_400.webp","s":{"en":["The black and white of press and street. Hard highlights, dense blacks, honest grain.","Street, reportage, portraits with character."],"vi":["Đen trắng của báo chí và đường phố. Vùng sáng gắt, đen đặc, hạt chân thật.","Đường phố, phóng sự, chân dung có cá tính."]},"pal":["#676767","#a1a1a1","#e6e6e6","#fefefe"]}],"lenses":[{"id":"ND","code":"ND","metal":"matte","free":true,"n":{"en":"ND Filter","vi":"Kính ND"},"d":{"en":"Bright sun, beach, snow: pulls exposure down a touch and adds contrast so the scene looks calmer. It cannot slow the shutter.","vi":"Nắng gắt, biển, tuyết: hạ sáng một chút và tăng tương phản để cảnh dịu hơn. Kính không làm chậm màn trập được."}},{"id":"STAR","code":"STAR","metal":"brass","free":false,"n":{"en":"Star Filter","vi":"Kính sao"},"d":{"en":"Night streets, candles, lanterns, sun glinting on metal or water: adds star rays to bright points. With no strong point of light you will barely see it.","vi":"Phố đêm, nến, đèn lồng, nắng lóe trên kim loại hay mặt nước: thêm tia sao vào các điểm sáng. Không có điểm sáng mạnh thì gần như không thấy."}},{"id":"BLACK_MIST_QUARTER","code":"BM 1/4","metal":"matte","free":false,"n":{"en":"Black Mist 1/4","vi":"Black Mist 1/4"},"d":{"en":"Portraits, cafés, backlight: a soft glow around the highlights while the blacks stay deep. Stronger than 1/8.","vi":"Chân dung, quán cà phê, ngược sáng: quầng sáng mềm quanh vùng sáng, màu đen vẫn sâu. Mạnh hơn 1/8."}},{"id":"BLACK_MIST_EIGHTH","code":"BM 1/8","metal":"matte","free":false,"n":{"en":"Black Mist 1/8","vi":"Black Mist 1/8"},"d":{"en":"Everyday shots: a lighter Black Mist that just takes the digital edge off the highlights.","vi":"Ảnh thường ngày: Black Mist nhẹ hơn, chỉ làm dịu cái gắt kỹ thuật số ở vùng sáng."}},{"id":"ANAMORPHIC_BLUE","code":"ANA BLU","metal":"titanium","free":false,"n":{"en":"Anamorphic Blue","vi":"Anamorphic Blue"},"d":{"en":"Headlights, street lamps, stage lights: a blue horizontal streak through bright points, the widescreen cinema look.","vi":"Đèn xe, đèn đường, đèn sân khấu: vệt sáng ngang màu xanh qua các điểm sáng, chất điện ảnh màn ảnh rộng."}},{"id":"ANAMORPHIC_AMBER","code":"ANA AMB","metal":"brass","free":false,"n":{"en":"Anamorphic Amber","vi":"Anamorphic Amber"},"d":{"en":"Sunsets, warm bulbs, night markets: the same horizontal streak in warm amber.","vi":"Hoàng hôn, bóng đèn vàng, chợ đêm: cùng vệt sáng ngang nhưng màu hổ phách ấm."}},{"id":"PRISM_FX","code":"PRISM","metal":"titanium","free":false,"n":{"en":"Prism FX","vi":"Prism FX"},"d":{"en":"Dreamy portraits: colour fringes grow toward the edges while the centre stays sharp. Keep your subject in the middle.","vi":"Chân dung mơ màng: viền màu tăng dần ra mép ảnh, giữa ảnh vẫn nét. Đặt chủ thể ở giữa khung."}},{"id":"SOFT_DIFFUSION","code":"SOFT","metal":"brass","free":false,"n":{"en":"Soft Diffusion","vi":"Soft Diffusion"},"d":{"en":"Portraits, golden hour, weddings: a soft haze over the whole picture, lower contrast and lifted shadows. Gentler on skin than Black Mist, but the blacks turn milky.","vi":"Chân dung, giờ vàng, cưới: lớp sương mềm phủ cả ảnh, giảm tương phản, nâng vùng tối. Dịu da hơn Black Mist, nhưng màu đen sẽ hơi đục."}},{"id":"FISHEYE","code":"FISH","metal":"titanium","free":false,"n":{"en":"Fisheye","vi":"Fisheye"},"d":{"en":"Skate, small rooms, playful close-ups: bends straight lines outward from the centre like a fisheye lens. It bends the photo you took; it cannot widen the view.","vi":"Trượt ván, phòng hẹp, cận cảnh vui nhộn: uốn cong các đường thẳng ra ngoài từ tâm như ống mắt cá. Kính uốn ảnh đã chụp, không làm góc chụp rộng hơn."}}]};
// Set by the static language pages (ja.html, ko.html, zh-tw.html) in a small inline script before this file;
// absent on index.html. See tools/lam-site/build_lang_pages.js.
var LAM_PAGE = window.LAM_PAGE || null;
var LAM_PAGE_LANG = LAM_PAGE ? LAM_PAGE.lang : '';
var ALL_LANGS = ['en','vi','zh','zh-TW','ja','ko','th','id','ms','tl','km','lo','de','fr','es','pt','it','nl','sv','pl','tr','ar','ar-EG','fa','uk','ru','hi','my'];

if (LAM_PAGE) I18N[LAM_PAGE_LANG] = Object.assign({}, I18N.en, LAM_PAGE.dict);
window.__hydrateLamExtraLocales = function () {
  if (window.LAM_EXTRA_I18N) {
    Object.keys(window.LAM_EXTRA_I18N).forEach(function (l) {
      I18N[l] = Object.assign({}, I18N.en, window.LAM_EXTRA_I18N[l]);
      if (LAM_PAGE && l === LAM_PAGE_LANG) I18N[l].footCompare = LAM_PAGE.compareLabel;
    });
  }
  if (window.LAM_EXTRA_DATA) {
    LAM_DATA.bodies.forEach(function (b) {
      var ex = window.LAM_EXTRA_DATA.bodies[b.k];
      if (ex) Object.assign(b.t, ex);
    });
    LAM_DATA.films.forEach(function (f) {
      var ex = window.LAM_EXTRA_DATA.films[f.k];
      if (ex) Object.assign(f.s, ex);
    });
    LAM_DATA.lenses.forEach(function (l) {
      var ex = window.LAM_EXTRA_DATA.lenses[l.id];
      if (ex) { Object.assign(l.n, ex.n); Object.assign(l.d, ex.d); }
    });
  }
  if (window._pendingLang && I18N[window._pendingLang]) {
    var pl = window._pendingLang;
    window._pendingLang = null;
    applyLang(pl);
  }
};

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function t(lang, k) { var d = I18N[lang] || {}; return d[k] != null ? d[k] : (I18N.en[k] || ''); }

/* ── Platform-Smart Store Button Priority (iOS/Mac vs Android) ── */
var APPLE_ICO_HTML = "<svg class=\"store-ico\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z\"/></svg>";
var PLAY_ICO_HTML = "<svg class=\"store-ico\" viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z\"/></svg>";
function setPlatformPriority(plat) {
  var isApple = (plat === 'apple');
  var platChanged = window.LAM_PLAT !== plat;
  window.LAM_PLAT = plat; // picks the App Store or Google Play price table
  document.querySelectorAll('.store-cta-group').forEach(function (g) {
    g.classList.toggle('apple-first', isApple);
    g.classList.toggle('android-first', !isApple);
    var iosBtn = g.querySelector('.store-ios');
    var andBtn = g.querySelector('.store-and');
    if (iosBtn && andBtn) {
      iosBtn.classList.toggle('btn-fill', isApple);
      iosBtn.classList.toggle('btn-out', !isApple);
      andBtn.classList.toggle('btn-fill', !isApple);
      andBtn.classList.toggle('btn-out', isApple);
    }
  });
  var navCta = document.getElementById('navPrimaryCta');
  var navIco = document.getElementById('navPrimaryIcon');
  if (navCta && navIco) {
    navCta.href = isApple
      ? 'https://apps.apple.com/app/id6773256954?pt=127982276&ct=website_' + (LAM_PAGE ? LAM_PAGE.tok + '_' : '') + 'nav_cta&mt=8'
      : 'https://play.google.com/store/apps/details?id=dev.brewkits.lam&referrer=utm_source%3Dwebsite%26utm_medium%3Dlanding%26utm_campaign%3Dnav_cta';
    navIco.innerHTML = isApple ? APPLE_ICO_HTML : PLAY_ICO_HTML;
  }
  if (window.LamTelemetry) window.LamTelemetry.refreshStoreLinks();
  document.querySelectorAll('[data-sim-plat]').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-sim-plat') === plat);
  });
  if (platChanged && typeof applyPrices === 'function' && window.LAM_BOOTED) applyPrices(document.documentElement.lang || 'en');
}

/* ── Single-Download Localized UI Screenshots ── */
function setUiShots(lang) {
  var l = ALL_LANGS.indexOf(lang) >= 0 ? lang : 'en';
  document.querySelectorAll('img[data-ui]').forEach(function (i) {
    var target = 'img/ui/' + l + '/' + i.getAttribute('data-ui') + '.webp';
    i.onerror = function () {
      if (this.src.indexOf('img/ui/en/') === -1) this.src = 'img/ui/en/' + this.getAttribute('data-ui') + '.webp';
    };
    if (i.getAttribute('data-loaded-src') !== target) {
      i.setAttribute('data-loaded-src', target);
      i.src = target;
    }
  });
}

/* ── 3-Layer Real-Time WebGL Camera Simulator (LamRuntimeGrade: 31 Stocks × 8 Bodies × True Skin v2 × RecipeCodec) ── */
var GE = window.LamRuntimeGrade;
var SIM_BODIES = GE ? GE.BODIES : [];
var SIM_SKINS = GE ? GE.SKINS : [];
var SIM_QUICK_KEYS = ['KODAK_400', 'TROPIC_200', 'CINEMA_800', 'PORTRA_160', 'ILFORD_HP5', 'CCD_2000'];

var RECIPES_SHOWCASE = [
  { name: 'Saigon Noir', stock: 'Tropic 200', code: 'TRP200', key: 'TROPIC_200', img: 'img/cafe-films/tropic_200.webp',
     grainIntensity: 0.65, filterStrength: 0.80, skinKey: 'COOL_NEUTRAL', bodyIdx: 1, stamp: true, frame: 'KODAK_BORDER',
     halOverride: 0.45, vigOverride: 0.50, highlightRolloff: 0.06, kelvin: 7200, pro: false, descKey: 'rec1v', scene: 'img/cafe-films/source.webp' },
  { name: 'Hanoi Dream', stock: 'Pastel 400', code: 'PST400', key: 'FUJI_400H', img: 'img/cafe-films/fine_400.webp',
     grainIntensity: 0.35, filterStrength: 0.85, skinKey: 'WARM_SEA', bodyIdx: 0, stamp: false, frame: 'THIN',
     halOverride: 0.12, vigOverride: null, highlightRolloff: 0, kelvin: 0, pro: false, descKey: 'rec2v', scene: 'img/cafe-films/source.webp' },
  { name: 'Golden SEA', stock: 'Portia 800', code: 'PTA800', key: 'PORTRA_800', img: 'img/cafe-films/portia_800.webp',
     grainIntensity: 0.55, filterStrength: 0.90, skinKey: 'WARM_SEA', bodyIdx: 2, stamp: false, frame: 'THIN',
     halOverride: null, vigOverride: null, highlightRolloff: 0, kelvin: 0, pro: true, descKey: 'rec3v', scene: 'img/raw/anbang_beach_raw.webp' },
  { name: 'Hoi An Lanterns', stock: 'Night 500T', code: 'N500T', key: 'NIGHT_500T', img: 'img/cafe-films/night_500t.webp',
     grainIntensity: 0.35, filterStrength: 0.88, skinKey: 'WARM_SEA', bodyIdx: 7, stamp: false, frame: 'NONE',
     halOverride: null, vigOverride: null, highlightRolloff: 0, kelvin: 5200, pro: true, descKey: 'rec4v', scene: 'img/raw/hoian_night_raw.webp' }
];

var SIM_BODY_IDX = 0;
var SIM_STOCK_KEY = 'KODAK_400';
var SIM_SKIN_IDX = 2; // NEUTRAL (matches LamRecipe.DEFAULT)
var SIM_EXP = 1;
var SIM_STRENGTH = 0.85;       // LamRecipe.DEFAULT filterStrength = 0.85
var SIM_GRAIN_INTENSITY = 0.50; // GRAIN_NEUTRAL = 0.50 => 25% on GrainSlider = 1.0x stock grain
var SIM_HAL_OVERRIDE = null;   // null = follow CameraBody.lookHalation(body.hal * stock.hal)
var SIM_VIG_OVERRIDE = null;
var SIM_KELVIN = 0;            // 0 = AUTO (6500K neutral)
var SIM_SHADOW_LIFT = 0;
var SIM_HIGHLIGHT_ROLLOFF = 0;
var SIM_PUSH_STOPS = 0;
var SIM_STAMP_OVERRIDE = null;
var SIM_FRAME_STYLE = 'NONE';
var SIM_PAUSED = false;
var SIM_SPLIT_ON = false;
var SIM_SPLIT_X = 0.5;
var SIM_TIME_SEED = 1.13;
var SIM_IN_VIEW = true;
var SIM_USER_UPLOADED = false;
var SIM_ACTIVE_RECIPE = false; // a chip or pasted code is loaded; picking a film exits it (FilmStockHandler.selectFilmStock)
var SIM_UPLOAD_URL = null;
var SIM_RENDERER = null;
var SIM_DIP_RENDERER = null;
var SIM_SCENE_CACHE = {};
var SIM_CURRENT_SCENE_URL = 'img/cafe-films/source.webp';

function filmPalette(k) {
  var f = LAM_DATA.films.filter(function (x) { return x.k === k; })[0];
  return (f && f.pal) ? f.pal : ['#3d3524', '#857c68', '#c68d3a', '#dfd6bd'];
}

function currentRecipeSpec() {
  var b = SIM_BODIES[SIM_BODY_IDX] || SIM_BODIES[0];
  var sk = SIM_SKINS[SIM_SKIN_IDX] || SIM_SKINS[2];
  var stamp = SIM_STAMP_OVERRIDE != null ? SIM_STAMP_OVERRIDE : !!(b && b.stamp);
  return {
    filmStock: SIM_STOCK_KEY,
    grainIntensity: SIM_GRAIN_INTENSITY,
    filterStrength: SIM_STRENGTH,
    skinToneMode: sk.key,
    dateStampEnabled: stamp,
    frameStyle: SIM_FRAME_STYLE || (b ? b.frame : 'NONE'),
    kelvin: SIM_KELVIN,
    shadowLift: SIM_SHADOW_LIFT,
    highlightRolloff: SIM_HIGHLIGHT_ROLLOFF
  };
}

function computeRecipeCode() {
  if (!GE) return '1RC1GI1F';
  return GE.RecipeCodec.encode(currentRecipeSpec());
}

function showSimDiff(tagText, msgText) {
  var tag = document.getElementById('vfDiffTag');
  var txt = document.getElementById('vfDiffText');
  if (tag) tag.textContent = tagText;
  if (txt) txt.textContent = msgText;
}

function initSimRendererIfNeeded() {
  if (SIM_RENDERER || !GE) return;
  var cv = document.getElementById('vfGlCanvas');
  if (!cv) return;
  SIM_RENDERER = GE.createRenderer(cv);
  var telEng = document.getElementById('vfTelEngine');
  if (telEng) telEng.textContent = SIM_RENDERER.mode === 'webgl' ? 'WEBGL 33³ LUT' : 'CPU 33³ LUT';
  loadSimSceneUrl(SIM_CURRENT_SCENE_URL, false);
}

function loadSimSceneUrl(url, isUserFile) {
  if (!GE) return;
  initSimRendererIfNeeded();
  SIM_CURRENT_SCENE_URL = url;
  if (isUserFile) SIM_USER_UPLOADED = true;
  document.querySelectorAll('#simSceneBar .vf-sc-btn[data-scene]').forEach(function (b) {
    b.classList.toggle('on', !isUserFile && b.getAttribute('data-scene') === url);
  });
  var upBtn = document.getElementById('simUploadTrigger');
  if (upBtn) upBtn.classList.toggle('on', !!isUserFile);

  function applyImg(img) {
    if (SIM_RENDERER) SIM_RENDERER.setSceneImage(img);
    if (SIM_DIP_RENDERER) SIM_DIP_RENDERER.setSceneImage(img);
    drawRuntimeFrame();
  }
  if (SIM_SCENE_CACHE[url] && SIM_SCENE_CACHE[url].complete) {
    applyImg(SIM_SCENE_CACHE[url]);
    return;
  }
  var im = new Image();
  im.decoding = 'async';
  im.onload = function () {
    SIM_SCENE_CACHE[url] = im;
    if (SIM_CURRENT_SCENE_URL === url) applyImg(im);
  };
  im.src = url;
}

// Grain cells across the long edge = the canvas's displayed device-pixel size (capped at the app's 960),
// so each grain cell covers at least one screen pixel instead of being averaged away by the downscale.
function grainCellsFor(canvasId) {
  var c = document.getElementById(canvasId);
  if (!c || !c.getBoundingClientRect) return 960;
  var rc = c.getBoundingClientRect();
  var px = Math.max(rc.width, rc.height) * (window.devicePixelRatio || 1);
  return px > 0 ? Math.max(240, Math.min(960, Math.round(px))) : 960;
}

function currentRenderParams() {
  var stock = GE.STOCK_BY_KEY[SIM_STOCK_KEY] || GE.STOCKS[0];
  var body = SIM_BODIES[SIM_BODY_IDX] || SIM_BODIES[0];
  var skin = SIM_SKINS[SIM_SKIN_IDX] || SIM_SKINS[2];
  var effSkin = stock.mono ? GE.SKIN_BY_KEY.NEUTRAL : skin;
  var haloStr = GE.lookHalation(SIM_HAL_OVERRIDE, null, body, stock);
  var rawVig = SIM_VIG_OVERRIDE != null ? SIM_VIG_OVERRIDE : body.vig;
  var renderedVig = rawVig * 0.6; // CameraBody.VIGNETTE_RENDER_SCALE = 0.6f
  var effPush = GE.RollPushDevelop.effectiveStops(stock, SIM_PUSH_STOPS);
  var pushParams = GE.RollPushDevelop.paramsFor(effPush);
  var grainAmp = GE.effectiveGrainAmplitude(stock, SIM_GRAIN_INTENSITY, body, effPush);
  return {
    stock: stock,
    body: body,
    skin: skin,
    stockKey: stock.key,
    strength: SIM_STRENGTH,
    targetCb: effSkin.targetCb,
    targetCr: effSkin.targetCr,
    pullStrength: effSkin.pullStrength,
    haloStr: haloStr,
    grainAmp: grainAmp,
    clumpWeight: GE.clumpWeightFor(stock.grain),
    timeSeed: SIM_TIME_SEED,
    vigStr: renderedVig,
    kelvin: SIM_KELVIN,
    shadowLift: SIM_SHADOW_LIFT,
    highlightRolloff: SIM_HIGHLIGHT_ROLLOFF,
    pushStops: effPush,
    pushSlope: pushParams.slope,
    pushToe: pushParams.toe,
    leak: stock.leak,
    grainCells: grainCellsFor('vfGlCanvas'),
    splitX: SIM_SPLIT_ON ? SIM_SPLIT_X : 0.0
  };
}

function drawRuntimeFrame() {
  if (!SIM_RENDERER || !GE) return;
  var rp = currentRenderParams();
  SIM_RENDERER.render(rp);
  if (rp.body.id === 'HALF_FRAME') {
    if (!SIM_DIP_RENDERER) {
      var dcv = document.getElementById('vfDipCanvas');
      if (dcv) {
        SIM_DIP_RENDERER = GE.createRenderer(dcv);
        var cached = SIM_SCENE_CACHE[SIM_CURRENT_SCENE_URL];
        if (cached) SIM_DIP_RENDERER.setSceneImage(cached);
      }
    }
    if (SIM_DIP_RENDERER) {
      var dp = Object.assign({}, rp, { timeSeed: SIM_TIME_SEED + 3.71, splitX: 0.0, grainCells: grainCellsFor('vfDipCanvas') });
      SIM_DIP_RENDERER.render(dp);
    }
  }
}

function syncViewfinderVisuals() {
  var stage = document.getElementById('vfStage');
  if (!stage || !GE) return;
  initSimRendererIfNeeded();
  var rp = currentRenderParams();
  var p = rp.stock, b = rp.body, sk = rp.skin;
  var lang = document.documentElement.lang || 'en';
  var stampOn = SIM_STAMP_OVERRIDE != null ? SIM_STAMP_OVERRIDE : !!b.stamp;

  stage.setAttribute('data-body', b.id);
  stage.setAttribute('data-stamp', stampOn ? '1' : '0');
  stage.classList.toggle('paused', SIM_PAUSED);
  stage.classList.toggle('splitting', SIM_SPLIT_ON);

  var splitLine = document.getElementById('vfSplitLine');
  if (splitLine) splitLine.style.left = (SIM_SPLIT_X * 100).toFixed(1) + '%';
  var splitRTag = document.getElementById('vfSplitRightTag');
  if (splitRTag) splitRTag.textContent = p.code;

  // Sync 4 sliders + readouts
  var strPct = Math.round(SIM_STRENGTH * 100);
  var grnPct = GE.GrainSlider.percent(SIM_GRAIN_INTENSITY);
  var halPct = Math.round(rp.haloStr * 100);

  var strRange = document.getElementById('simStrengthRange');
  var strVal = document.getElementById('simStrengthVal');
  if (strRange) strRange.value = strPct;
  if (strVal) strVal.textContent = strPct + '%';

  var gRange = document.getElementById('simGrainRange');
  var gVal = document.getElementById('simGrainVal');
  if (gRange) gRange.value = grnPct;
  if (gVal) gVal.textContent = grnPct + '%';

  var hRange = document.getElementById('simHalRange');
  var hVal = document.getElementById('simHalVal');
  if (hRange) {
    hRange.disabled = p.mono;
    hRange.value = p.mono ? 0 : halPct;
  }
  if (hVal) hVal.textContent = p.mono ? t(lang, 'simHalNone') : (halPct + '%');

  var kRange = document.getElementById('simKelvinRange');
  var kVal = document.getElementById('simKelvinVal');
  if (kRange) kRange.value = SIM_KELVIN >= 1000 ? SIM_KELVIN : 6500;
  if (kVal) kVal.textContent = SIM_KELVIN >= 1000 ? (SIM_KELVIN + 'K') : 'AUTO';

  // Sync HUD & Telemetry
  var bodyBadge = document.getElementById('vfBodyBadge');
  if (bodyBadge) bodyBadge.textContent = b.hud;

  var expCap = b.roll;
  if (SIM_EXP > expCap) SIM_EXP = 1;
  var ei = GE.RollPushDevelop.exposureIndex(p, rp.pushStops);
  var stopBadge = rp.pushStops > 0 ? ('+' + rp.pushStops) : (rp.pushStops < 0 ? ('−' + Math.abs(rp.pushStops)) : '');
  var isoPart = ei != null
    ? ((rp.pushStops !== 0 ? ('EI ' + ei + ' (' + stopBadge + ')') : ('ISO ' + ei)))
    : (rp.pushStops !== 0 ? ('PUSH ' + stopBadge) : null);
  var hud = document.getElementById('vfHudText');
  if (hud) {
    var expStr = b.id === 'PHOTOBOOTH' ? ('POSE ' + SIM_EXP + '/4') : ('EXP ' + (SIM_EXP < 10 ? '0' : '') + SIM_EXP + '/' + expCap);
    hud.textContent = p.code + (isoPart ? (' · ' + isoPart) : '') + ' · ' + expStr;
  }

  var pushReadout = document.getElementById('simPushReadout');
  if (pushReadout) {
    if (!p.pushable) {
      pushReadout.textContent = t(lang, 'simPushOff');
    } else if (ei != null) {
      pushReadout.textContent = rp.pushStops === 0 ? ('ISO ' + p.iso + ' · ' + t(lang, 'simPushBox').toUpperCase()) : ('ISO ' + p.iso + ' → EI ' + ei + ' (' + stopBadge + ')');
    } else {
      pushReadout.textContent = rp.pushStops === 0 ? t(lang, 'simPushBox').toUpperCase() : (stopBadge + ' STOP');
    }
  }
  document.querySelectorAll('#simPushPills .sim-push-btn').forEach(function (btn) {
    var stp = parseInt(btn.getAttribute('data-push'), 10) || 0;
    btn.disabled = !p.pushable && stp !== 0;
    btn.classList.toggle('on', stp === rp.pushStops);
  });

  var instCap = document.getElementById('vfInstantStock');
  if (instCap) instCap.textContent = 'POCKET INSTANT · ' + p.code;

  var booth = document.getElementById('vfBoothRail');
  if (booth) {
    Array.prototype.forEach.call(booth.children, function (sp, idx) {
      sp.classList.toggle('lit', (idx + 1) === SIM_EXP);
    });
  }

  var skinBadge = document.getElementById('vfSkinBadge');
  if (skinBadge) skinBadge.textContent = p.mono ? 'B&W SILVER · SKIN BYPASS' : ('TRUE SKIN · ' + sk.label.toUpperCase());

  var telStr = document.getElementById('vfTelStr');
  var telGrn = document.getElementById('vfTelGrain');
  var telHal = document.getElementById('vfTelHalo');
  var telVig = document.getElementById('vfTelVig');
  var telWb = document.getElementById('vfTelWb');
  if (telStr) telStr.textContent = strPct + '%';
  if (telGrn) telGrn.textContent = rp.grainAmp.toFixed(3);
  if (telHal) telHal.textContent = rp.haloStr.toFixed(2);
  if (telVig) telVig.textContent = rp.vigStr.toFixed(2);
  if (telWb) telWb.textContent = SIM_KELVIN >= 1000 ? (SIM_KELVIN + 'K') : 'AUTO';

  // Swatches, active chips, dropdown & 8-char Base36 RecipeCodec input
  var sw = document.getElementById('simSwatches');
  if (sw) {
    sw.innerHTML = filmPalette(p.key).map(function (c) {
      return '<span style="background:' + esc(c) + '"></span>';
    }).join('');
  }
  var curCode = computeRecipeCode();
  var selAll = document.getElementById('simAllStocksSelect');
  if (selAll && selAll.value !== p.key) selAll.value = p.key;
  document.querySelectorAll('#simSkinPills .sim-sk').forEach(function (btn, i) {
    btn.classList.toggle('on', i === SIM_SKIN_IDX);
  });
  document.querySelectorAll('#simRecChips .sim-rec-chip').forEach(function (btn) {
    btn.classList.toggle('on', btn.getAttribute('data-rec-code') === curCode);
  });

  var rInput = document.getElementById('simRecipeInput');
  if (rInput && document.activeElement !== rInput) {
    rInput.classList.remove('err');
    rInput.value = curCode;
  }

  drawRuntimeFrame();
}

function selectSimBody(idx) {
  SIM_BODY_IDX = Math.max(0, Math.min(SIM_BODIES.length - 1, idx));
  SIM_EXP = 1;
  SIM_VIG_OVERRIDE = null;
  SIM_HAL_OVERRIDE = null;
  SIM_STAMP_OVERRIDE = null;
  var b = SIM_BODIES[SIM_BODY_IDX];
  SIM_FRAME_STYLE = b.frame;
  SIM_ACTIVE_RECIPE = false;
  document.querySelectorAll('#simBodies .sim-b').forEach(function (btn, i) { btn.classList.toggle('on', i === SIM_BODY_IDX); });
  syncViewfinderVisuals();
  var p = GE.STOCK_BY_KEY[SIM_STOCK_KEY] || GE.STOCKS[0];
  if (window.LamTelemetry) {
    window.LamTelemetry.updateContext({ sim_body: b.id, sim_recipe: '' }, 'sim_' + b.id + '_' + p.key);
    window.LamTelemetry.track('sim_body_select', { body_id: b.id, body_name: b.name, is_pro: b.pro ? 1 : 0 });
  }
  var lang = document.documentElement.lang || 'en';
  var msg = lang === 'vi'
    ? (b.name + ': ' + b.diffVi + ' (Giữ nguyên bảng màu phim ' + p.name + '!)')
    : (lang === 'en'
      ? (b.name + ': ' + b.diffEn + ' (' + p.name + ' 33³ LUT stays loaded!)')
      : (b.name + ' (' + b.fmt + ', ×' + b.grainScale + ' grain) · ' + p.name + ' (' + p.code + ')'));
  if (b.id !== 'CINE_16MM') {
    if (lang === 'vi') msg += ' Khung demo giữ tỉ lệ 3:2; trong app thân máy chụp đúng tỉ lệ của nó.';
    else if (lang === 'en') msg += ' The demo frame stays 3:2; in the app the body shoots its own aspect ratio.';
  }
  showSimDiff(t(lang, 'simBodyChangedTag'), msg);
}

function rollPushNote(lang) {
  var rp = currentRenderParams();
  if (!rp.pushStops) return '';
  var stp = rp.pushStops > 0 ? ('+' + rp.pushStops) : String(rp.pushStops);
  if (lang === 'vi') return ' Cuộn phim vẫn đang đẩy/kéo ' + stp + ' stop (Push/Pull thuộc về cuộn, giống trong app).';
  if (lang === 'en') return ' The roll is still developed at ' + stp + ' stop (Push/Pull belongs to the roll, as in the app).';
  return ' · ' + stp + ' EV';
}

function selectSimStockByKey(stockKey, announce, triggerSource) {
  var st = GE && GE.STOCK_BY_KEY[stockKey];
  if (!st) return;
  SIM_STOCK_KEY = st.key;
  // Mirrors FilmStockHandler.selectFilmStock: swapping the film while a recipe is loaded exits the recipe and
  // resets the recipe-driven overrides (grain neutral, strength 1.0, halation from the body, the body's skin tone);
  // with no recipe the user's own grain / strength / halation stay. White balance and Roll Push are not film
  // settings (push belongs to the ROLL, RollPush.kt), so they are kept either way. Before 2026-12-02 the web reset
  // everything on every film pick, which wiped the sliders the user had just set.
  if (SIM_ACTIVE_RECIPE) {
    var curBody = SIM_BODIES[SIM_BODY_IDX];
    SIM_STRENGTH = 1.0;
    SIM_GRAIN_INTENSITY = 0.50; // GRAIN_NEUTRAL (25% = 1.0x natural stock grain)
    SIM_HAL_OVERRIDE = null;
    SIM_VIG_OVERRIDE = null;
    SIM_SHADOW_LIFT = 0;
    SIM_HIGHLIGHT_ROLLOFF = 0;
    SIM_STAMP_OVERRIDE = null;
    SIM_FRAME_STYLE = curBody ? curBody.frame : 'NONE';
    if (curBody && curBody.defSkin) SIM_SKINS.forEach(function (sk, i) { if (sk.key === curBody.defSkin) SIM_SKIN_IDX = i; });
    SIM_ACTIVE_RECIPE = false;
  }
  syncViewfinderVisuals();
  if (announce) {
    var b = SIM_BODIES[SIM_BODY_IDX];
    if (window.LamTelemetry) {
      window.LamTelemetry.updateContext({ sim_film: st.key, sim_recipe: '' }, 'sim_' + b.id + '_' + st.key);
      window.LamTelemetry.track('sim_film_select', { film_key: st.key, film_code: st.code, is_pro: st.pro ? 1 : 0, trigger: triggerSource || 'dropdown' });
    }
    var rp = currentRenderParams();
    var lang = document.documentElement.lang || 'en';
    var msg = lang === 'vi'
      ? ('Đã nạp LUT 33³ của phim ' + st.name + ' (' + st.code + ') vào thân máy ' + b.name + ' — hạt tự nhiên σ=' + rp.grainAmp.toFixed(3) + ', halation=' + Math.round(rp.haloStr * 100) + '%, mã ' + computeRecipeCode() + '.')
      : (lang === 'en'
        ? ('Baked 33³ LUT for ' + st.name + ' (' + st.code + ') inside ' + b.name + ' — natural grain σ=' + rp.grainAmp.toFixed(3) + ', halation=' + Math.round(rp.haloStr * 100) + '%, code ' + computeRecipeCode() + '.')
        : (st.name + ' (' + st.code + ') → ' + b.name + ' · σ=' + rp.grainAmp.toFixed(3) + ' · ' + computeRecipeCode()));
    showSimDiff(t(lang, 'simFilmChangedTag'), msg + rollPushNote(lang));
  }
}

function selectSimSkin(idx) {
  SIM_SKIN_IDX = Math.max(0, Math.min(SIM_SKINS.length - 1, idx));
  syncViewfinderVisuals();
  var sk = SIM_SKINS[SIM_SKIN_IDX];
  if (window.LamTelemetry) {
    window.LamTelemetry.track('sim_skin_select', { skin_key: sk.key });
  }
  var lang = document.documentElement.lang || 'en';
  var msg = lang === 'vi'
    ? ('True Skin v2 → ' + sk.label + ' (kéo tâm sắc độ da YCbCr mà không ám màu bầu trời/lá cây). Mã Recipe: ' + computeRecipeCode() + '.')
    : (lang === 'en'
      ? ('True Skin v2 → ' + sk.label + ' (scene-gated YCbCr pull preserving luma & sky/foliage). Recipe code: ' + computeRecipeCode() + '.')
      : ('True Skin v2 → ' + sk.label + ' · ' + computeRecipeCode()));
  // The web runs only the app's colour-gated pull (SkinPull.MAX_STEP = 0.02, at most ~5 levels); the stronger
  // face tier (FACE_MAX_PULL / FACE_STEP_GAIN) and AUTO's skin model need detection the page does not have.
  // Measured 2026-12-02: switching modes moved at most 3 levels on the three sample scenes, so say so.
  if (lang === 'vi') {
    msg += sk.key === 'AUTO'
      ? ' Trong app, AUTO dùng mô hình nhận diện da; demo web không có nên hiển thị như Neutral.'
      : ' Trên web chỉ có lớp chỉnh theo màu (tối đa ~5 mức) nên thay đổi rất nhẹ; app chỉnh mạnh hơn bên trong khuôn mặt được nhận diện.';
  } else if (lang === 'en') {
    msg += sk.key === 'AUTO'
      ? ' In the app AUTO runs a skin-detection model; this web demo has none, so it renders as Neutral.'
      : ' The web runs only the colour-gated pull (at most ~5 levels), so the change here is subtle; the app pulls harder inside a detected face.';
  }
  showSimDiff(t(lang, 'simSkinChangedTag'), msg);
}

function loadRecipeInSim(rIdx) {
  var r = RECIPES_SHOWCASE[rIdx];
  if (!r || !GE) return;
  SIM_BODY_IDX = r.bodyIdx || 0;
  document.querySelectorAll('#simBodies .sim-b').forEach(function (btn, i) { btn.classList.toggle('on', i === SIM_BODY_IDX); });
  SIM_STOCK_KEY = r.key;
  SIM_GRAIN_INTENSITY = r.grainIntensity;
  SIM_STRENGTH = r.filterStrength;
  SIM_HAL_OVERRIDE = r.halOverride;
  SIM_VIG_OVERRIDE = r.vigOverride;
  SIM_KELVIN = r.kelvin || 0;
  SIM_SHADOW_LIFT = 0;
  SIM_HIGHLIGHT_ROLLOFF = r.highlightRolloff || 0;
  SIM_STAMP_OVERRIDE = r.stamp;
  SIM_FRAME_STYLE = r.frame;
  SIM_SKINS.forEach(function (sk, i) { if (sk.key === r.skinKey) SIM_SKIN_IDX = i; });
  SIM_ACTIVE_RECIPE = true;
  if (r.scene && !SIM_USER_UPLOADED && SIM_CURRENT_SCENE_URL !== r.scene) {
    loadSimSceneUrl(r.scene, false);
  }
  syncViewfinderVisuals();
  var code = computeRecipeCode();
  if (window.LamTelemetry) {
    window.LamTelemetry.updateContext({ sim_body: SIM_BODIES[SIM_BODY_IDX].id, sim_film: r.key, sim_recipe: code }, 'rec_' + r.name);
    window.LamTelemetry.track('sim_recipe_preset', { recipe_name: r.name, film_key: r.key, recipe_code: code });
  }
  var lang = document.documentElement.lang || 'en';
  var msg = lang === 'vi'
    ? ('Đã nạp công thức "' + r.name + '" (' + code + '): ' + r.stock + ' · Độ đậm ' + Math.round(r.filterStrength * 100) + '% · Hạt ' + GE.GrainSlider.percent(r.grainIntensity) + '%' + (r.kelvin ? (' · WB ' + r.kelvin + 'K') : '') + '.')
    : (lang === 'en'
      ? ('Loaded "' + r.name + '" (' + code + '): ' + r.stock + ' · Strength ' + Math.round(r.filterStrength * 100) + '% · Grain ' + GE.GrainSlider.percent(r.grainIntensity) + '%' + (r.kelvin ? (' · WB ' + r.kelvin + 'K') : '') + '.')
      : (r.name + ' (' + code + ') · ' + r.stock));
  // The chip loads the whole signature recipe (body, WB, halation, vignette). The 8-char code it shows carries
  // only film, grain, strength, True Skin, date stamp and frame, so pasting it back keeps the current body and
  // WB (2026-12-02: the two looked like different results with no explanation).
  if (lang === 'vi') msg += ' Mã 8 ký tự chỉ mang phim, hạt, độ đậm, True Skin, dấu ngày và viền; thân máy, WB và halation đi kèm công thức.';
  else if (lang === 'en') msg += ' The 8-char code carries film, grain, strength, True Skin, date stamp and frame only; body, WB and halation come with the recipe.';
  showSimDiff(t(lang, 'simRecipeLoadedTag'), msg + rollPushNote(lang));
}

function applyDecodedRecipeCode(rawStr) {
  if (!GE) return;
  var rInput = document.getElementById('simRecipeInput');
  var lang = document.documentElement.lang || 'en';
  var dec = GE.RecipeCodec.decode(rawStr);
  if (!dec) {
    if (rInput) rInput.classList.add('err');
    if (window.LamTelemetry) window.LamTelemetry.track('sim_recipe_decode', { valid: 0, film_key: 'invalid' });
    showSimDiff(t(lang, 'simRecipeLoadedTag'), t(lang, 'simInvalidCode') + ': "' + rawStr.trim().toUpperCase() + '"');
    return;
  }
  if (rInput) rInput.classList.remove('err');
  SIM_STOCK_KEY = dec.filmStock;
  SIM_GRAIN_INTENSITY = dec.grainIntensity;
  SIM_STRENGTH = dec.filterStrength;
  SIM_STAMP_OVERRIDE = dec.dateStampEnabled;
  SIM_FRAME_STYLE = dec.frameStyle;
  SIM_HAL_OVERRIDE = null;
  SIM_VIG_OVERRIDE = null;
  SIM_KELVIN = 0;
  SIM_SHADOW_LIFT = 0;
  SIM_HIGHLIGHT_ROLLOFF = 0;
  SIM_SKINS.forEach(function (sk, i) { if (sk.key === dec.skinToneMode) SIM_SKIN_IDX = i; });
  SIM_ACTIVE_RECIPE = true;
  syncViewfinderVisuals();
  var outCode = computeRecipeCode();
  if (window.LamTelemetry) {
    window.LamTelemetry.updateContext({ sim_film: dec.filmStock, sim_recipe: outCode }, 'decode_' + dec.filmStock);
    window.LamTelemetry.track('sim_recipe_decode', { valid: 1, film_key: dec.filmStock, recipe_code: outCode });
  }
  var st = GE.STOCK_BY_KEY[dec.filmStock];
  var label = dec.legacyPresetName ? (dec.legacyPresetName + ' · ' + st.name) : st.name;
  var codeScope = lang === 'vi'
    ? ' (mã mang phim, hạt, độ đậm, True Skin, dấu ngày, viền; thân máy và WB giữ nguyên)'
    : (lang === 'en' ? ' (the code carries film, grain, strength, True Skin, date stamp and frame; body and WB stay as they are)' : '');
  showSimDiff(t(lang, 'simRecipeLoadedTag'), label + ' · ' + Math.round(dec.filterStrength * 100) + '% · ' + GE.GrainSlider.percent(dec.grainIntensity) + '% grain · ' + outCode + codeScope + rollPushNote(lang));
}

var _simShutterTracked = 0;
function fireSimShutter() {
  var stage = document.getElementById('vfStage');
  if (!stage) return;
  var curBody = SIM_BODIES[SIM_BODY_IDX];
  var cap = curBody.roll;
  SIM_EXP = (SIM_EXP % cap) + 1;
  SIM_TIME_SEED += 1.73;
  syncViewfinderVisuals();
  if (window.LamTelemetry && _simShutterTracked < 3) {
    _simShutterTracked++;
    window.LamTelemetry.track('sim_shutter_fire', { body_id: curBody.id, film_key: SIM_STOCK_KEY, frame_num: SIM_EXP });
  }
  stage.classList.remove('snap');
  void stage.offsetWidth;
  stage.classList.add('snap');
  var toast = document.getElementById('vfToast');
  if (toast) {
    var lang = document.documentElement.lang || 'en';
    var n = (SIM_EXP < 10 ? '0' : '') + SIM_EXP;
    toast.textContent = t(lang, 'simNotice').replace('{n}', n);
    toast.classList.add('on');
    clearTimeout(window._vfToastT);
    window._vfToastT = setTimeout(function () { toast.classList.remove('on'); }, 1500);
  }
}

function renderSimulator(lang) {
  if (!GE) return;
  var bBox = document.getElementById('simBodies');
  if (bBox) {
    bBox.innerHTML = SIM_BODIES.map(function (b, i) {
      var tier = t(lang, b.pro ? 'proBadge' : 'freeBadge');
      return '<button type="button" class="sim-b' + (i === SIM_BODY_IDX ? ' on' : '') + '" data-body-idx="' + i + '">' +
        '<b>' + esc(b.name) + '</b><small>' + esc(b.fmt + ' · ' + tier) + '</small></button>';
    }).join('');
  }
  var selAll = document.getElementById('simAllStocksSelect');
  if (selAll) {
    var freeOpts = [], proOpts = [];
    GE.CURATED_KEYS.forEach(function (k) {
      var st = GE.STOCK_BY_KEY[k];
      var opt = '<option value="' + st.key + '"' + (st.key === SIM_STOCK_KEY ? ' selected' : '') + '>' +
        esc(st.name + ' (' + st.code + ')') + '</option>';
      if (st.pro) proOpts.push(opt); else freeOpts.push(opt);
    });
    selAll.innerHTML =
      '<optgroup label="' + esc(t(lang, 'freeBadge') + ' (' + freeOpts.length + ')') + '">' + freeOpts.join('') + '</optgroup>' +
      '<optgroup label="' + esc(t(lang, 'proBadge') + ' (' + proOpts.length + ')') + '">' + proOpts.join('') + '</optgroup>';
    selAll.value = SIM_STOCK_KEY;
  }
  var skBox = document.getElementById('simSkinPills');
  if (skBox && !skBox.childElementCount) {
    skBox.innerHTML = SIM_SKINS.map(function (sk, i) {
      return '<button type="button" class="sim-sk' + (i === SIM_SKIN_IDX ? ' on' : '') + '" data-skin-idx="' + i + '">' +
        '<i style="background:' + sk.sw + '"></i><span>' + esc(sk.label) + '</span></button>';
    }).join('');
  }
  var recChips = document.getElementById('simRecChips');
  if (recChips && !recChips.childElementCount) {
    recChips.innerHTML = RECIPES_SHOWCASE.map(function (r, idx) {
      var dots = filmPalette(r.key).map(function (c) { return '<i style="background:' + esc(c) + '"></i>'; }).join('');
      var recCode = GE ? GE.RecipeCodec.encode({
        filmStock: r.key, grainIntensity: r.grainIntensity, filterStrength: r.filterStrength,
        skinToneMode: r.skinKey, dateStampEnabled: r.stamp, frameStyle: r.frame
      }) : r.code;
      return '<button type="button" class="sim-rec-chip" data-jump-rec="' + idx + '" data-rec-code="' + esc(recCode) + '">' +
        '<span class="rc-nm"><span class="rc-dots" aria-hidden="true">' + dots + '</span><span>' + esc(r.name) + '</span></span>' +
        '<span class="rc-cd">' + esc(recCode) + '</span></button>';
    }).join('');
  }
  syncViewfinderVisuals();
}

/* ── Interactive Boutique Studio (7 Themes × 6 Leather Skins — Exact App Tokens) ── */
var STUDIO_THEMES = [
  { id: 'NOIR', name: 'Noir', emoji: '📷', sw: '#D9B65A', bg: '#0E0C09', surf: '#1A1712', card: '#28241E', bdr: '#3C3424',
     acc: '#D9B65A', txt: '#F6F3EC', muted: '#968C80', isLight: false, rad: '4px', font: 'var(--serif)', img: 'img/cafe-films/classic_400.webp', stock: 'GOLD 400 · 35MM',
     descKey: 'thmNoirDesc', personaEn: 'Noir · Film Purist', personaVi: 'Noir · Tín đồ Phim cổ điển',
     descEn: 'Champagne brass (#D9B65A) on warm charcoal leather · Mechanical serif details',
     descVi: 'Đồng sâm-panh (#D9B65A) trên nền đen ấm · Phông chữ cơ khí cổ điển' },
  { id: 'SAKURA', name: 'Sakura', emoji: '🌸', sw: '#EC3A8B', bg: '#F9E9EF', surf: '#FBEFF3', card: '#FFF7F9', bdr: '#E3B4C8',
     acc: '#F08AAC', txt: '#2A1620', muted: '#5A3144', isLight: true, rad: '14px', font: 'var(--serif)', img: 'img/cafe-films/portia_160.webp', stock: 'PORTIA 160 · SOFT',
     descKey: 'thmSakuraDesc', personaEn: 'Sakura · Portrait Creator', personaVi: 'Sakura · Chân dung',
     descEn: 'Blush paper (#F9E9EF) with cherry-blossom pink (#F08AAC), plum-rose text & rounded chrome',
     descVi: 'Nền giấy hồng phấn (#F9E9EF), hồng hoa anh đào (#F08AAC), chữ hồng mận & góc bo mềm' },
  { id: 'SAKURA_NIGHT', name: 'Sakura Night', emoji: '🌸', sw: '#FF4F97', bg: '#0B0A0C', surf: '#151217', card: '#211D23', bdr: '#452D38',
     acc: '#FF4F97', txt: '#F5EEF2', muted: '#A39AA0', isLight: false, rad: '12px', font: 'var(--serif)', img: 'img/cafe-films/ccd_pink.webp', stock: 'CCD PINK · NIGHT',
     descKey: 'thmSakuraDesc', personaEn: 'Sakura Night · Portrait Creator', personaVi: 'Sakura Night · Chân dung',
     descEn: 'Velvet dark ground with blossom pink accent (#FF4F97) — zero night-shoot glare',
     descVi: 'Nền nhung tối điểm hồng anh đào (#FF4F97) — chụp đêm không chói mắt' },
  { id: 'SAKURA_POP', name: 'Sakura Pop', emoji: '🌸', sw: '#FF2E88', bg: '#FFF8FB', surf: '#FFFFFF', card: '#FFFFFF', bdr: '#FFB3D1',
     acc: '#FF2E88', txt: '#2E1222', muted: '#6A3550', isLight: true, rad: '18px', font: 'var(--sys)', img: 'img/cafe-films/mini_instant.webp', stock: 'MINI INSTANT · POP',
     descKey: 'thmSakuraDesc', personaEn: 'Sakura Pop · Portrait Creator', personaVi: 'Sakura Pop · Chân dung',
     descEn: 'Milk-white glossy body (#FFF8FB) with bubble-gum pink shutter (#FF2E88)',
     descVi: 'Thân trắng sữa bóng (#FFF8FB) kết hợp nút chụp hồng kẹo ngọt (#FF2E88)' },
  { id: 'CHROME', name: 'Chrome', emoji: '⚡', sw: '#40C5D4', bg: '#070D14', surf: '#14191F', card: '#23262C', bdr: '#39475A',
     acc: '#40C5D4', txt: '#ECF0FF', muted: '#94A0BC', isLight: false, rad: '4px', font: 'var(--ms)', img: 'img/cafe-films/cine_250d.webp', stock: 'CINE 250D · 24FPS',
     descKey: 'thmChromeDesc', personaEn: 'Chrome · Video Director', personaVi: 'Chrome · Đạo diễn hình ảnh',
     descEn: 'Blue-steel gunmetal (#070D14) & calibrated Resolve-style monitor cyan (#40C5D4)',
     descVi: 'Thép xanh nòng súng (#070D14) & xanh cyan màn hình dựng phim (#40C5D4)' },
  { id: 'LUNA', name: 'Luna', emoji: '🌙', sw: '#B8A9E8', bg: '#0D0C13', surf: '#17151B', card: '#29272D', bdr: '#3F394D',
     acc: '#B8A9E8', txt: '#EDEBF5', muted: '#9D98B8', isLight: false, rad: '10px', font: 'var(--sys)', img: 'img/cafe-films/night_500t.webp', stock: 'NIGHT 500T · TUNGSTEN',
     descKey: 'thmLunaDesc', personaEn: 'Luna · Night Shooter', personaVi: 'Luna · Sáng tạo dưới ánh đèn đêm',
     descEn: 'Deep midnight indigo (#0D0C13) with soft lavender-lilac accents (#B8A9E8)',
     descVi: 'Chàm tím nửa đêm (#0D0C13) phối sắc tím oải hương dịu (#B8A9E8)' },
  { id: 'JADE', name: 'Jade', emoji: '🌿', sw: '#6EDCA0', bg: '#14100B', surf: '#1D1812', card: '#27221D', bdr: '#463827',
     acc: '#6EDCA0', txt: '#F4EBDD', muted: '#A08D74', isLight: false, rad: '6px', font: 'var(--sys)', img: 'img/cafe-films/tropic_200.webp', stock: 'TROPIC 200 · STREET',
     descKey: 'thmJadeDesc', personaEn: 'Jade · Travel Creator', personaVi: 'Jade · Du lịch',
     descEn: 'Warm espresso dark ground with fresh mint-jade hero accent (#6EDCA0)',
     descVi: 'Nền nâu espresso ấm kết hợp sắc xanh ngọc bích tươi (#6EDCA0)' }
];

var STUDIO_SKINS = [
  { id: 'NONE', name: 'None', free: true, bg: null, acc: null, grain: 0.14 },
  { id: 'SLATE_BLUE', name: 'Slate Blue', free: true, bg: '#1E2C3A', acc: '#34D2E8', grain: 0.36 },
  { id: 'SADDLE_TAN', name: 'Saddle Tan', free: false, bg: '#4A2C16', acc: '#E8E8EA', grain: 0.42 },
  { id: 'SAFARI', name: 'Chocolate', free: false, bg: '#3B2519', acc: '#D9A24E', grain: 0.46 },
  { id: 'CHARCOAL', name: 'Charcoal', free: false, bg: '#2A2C2F', acc: '#C9CED4', grain: 0.36 },
  { id: 'BORDEAUX', name: 'Bordeaux', free: false, bg: '#3C141E', acc: '#D9A24E', grain: 0.50 }
];

var STU_THEME_IDX = 0;
var STU_SKIN_IDX = 1;
var STU_AUTO = true;

function applyStudioState() {
  var th = STUDIO_THEMES[STU_THEME_IDX];
  var sk = STUDIO_SKINS[STU_SKIN_IDX];
  var lang = document.documentElement.lang || 'en';
  var scr = document.getElementById('btqScreen');
  if (!scr) return;

  scr.style.setProperty('--b-bg', th.bg);
  scr.style.setProperty('--b-surf', th.surf);
  scr.style.setProperty('--b-card', th.card);
  scr.style.setProperty('--b-bdr', th.bdr);
  scr.style.setProperty('--b-acc', th.acc);
  scr.style.setProperty('--b-txt', th.txt);
  scr.style.setProperty('--b-muted', th.muted);
  scr.style.setProperty('--b-rad', th.rad);
  scr.style.setProperty('--b-font', th.font);

  // Mirror CameraLeather.kt + SkinnedPanelInk: a non-NONE skin paints its real hide & uses light ink + protective shadow!
  var hasSkin = sk.id !== 'NONE';
  scr.style.setProperty('--b-deck', hasSkin ? sk.bg : th.surf);
  scr.style.setProperty('--b-deck-txt', hasSkin ? '#F4EFE6' : th.txt);
  scr.style.setProperty('--b-acc-deck', hasSkin ? sk.acc : th.acc);
  scr.style.setProperty('--b-grain', sk.grain);
  scr.style.setProperty('--b-shadow', hasSkin ? '0 1px 4px rgba(0,0,0,.85)' : 'none');

  var pBadge = document.getElementById('btqPersonaBadge');
  var personaTxt = lang === 'vi' ? th.personaVi : (lang === 'en' ? th.personaEn : th.name);
  if (pBadge) pBadge.textContent = th.emoji + ' ' + personaTxt.toUpperCase();
  var pImg = document.getElementById('btqPreviewImg');
  if (pImg) pImg.src = th.img;
  var sHud = document.getElementById('btqStockHud');
  if (sHud) sHud.textContent = th.stock;
  var dLbl = document.getElementById('btqDialLabel');
  if (dLbl) dLbl.textContent = '● ' + th.stock.split(' · ')[0] + ' · TRUE SKIN';
  var skCap = document.getElementById('btqSkinCaption');
  if (skCap) {
    var tierTxt = sk.free ? t(lang, 'freeBadge') : t(lang, 'proBadge');
    var skinPref = t(lang, 'stuSkinPrefix').replace(/[:：]\s*$/, '');
    skCap.textContent = skinPref + ': ' + sk.name.toUpperCase() + ' (' + tierTxt + ')';
  }

  var mTitle = document.getElementById('stuActiveTitle');
  var mSub = document.getElementById('stuActiveSub');
  if (mTitle) mTitle.textContent = personaTxt + '  ×  ' + sk.name;
  if (mSub) mSub.textContent = lang === 'vi' ? th.descVi : (lang === 'en' ? th.descEn : t(lang, th.descKey));

  document.querySelectorAll('#studioThemePills .stu-pill').forEach(function (b, i) { b.classList.toggle('on', i === STU_THEME_IDX); });
  document.querySelectorAll('#studioSkinPills .stu-pill').forEach(function (b, i) { b.classList.toggle('on', i === STU_SKIN_IDX); });
}

function renderStudio(lang) {
  var tBox = document.getElementById('studioThemePills');
  var sBox = document.getElementById('studioSkinPills');
  if (!tBox || !sBox) return;
  tBox.innerHTML = STUDIO_THEMES.map(function (th, i) {
    return '<button type="button" class="stu-pill' + (i === STU_THEME_IDX ? ' on' : '') + '" data-stu-theme="' + i + '">' +
      '<span class="sw" style="background:' + th.sw + '"></span><span>' + esc(th.name) + '</span></button>';
  }).join('');
  sBox.innerHTML = STUDIO_SKINS.map(function (sk, i) {
    var swBg = sk.bg || 'conic-gradient(#1A1712,#F9E9EF,#070D14,#1A1712)';
    var tag = sk.free ? t(lang, 'freeBadge') : t(lang, 'proBadge');
    return '<button type="button" class="stu-pill' + (i === STU_SKIN_IDX ? ' on' : '') + '" data-stu-skin="' + i + '">' +
      '<span class="sw" style="background:' + swBg + '"></span><span>' + esc(sk.name) + '</span><span class="ptag">' + esc(tag) + '</span></button>';
  }).join('');
  applyStudioState();
}

/* ── Films, Bodies & Lenses Renderers (zero title-tooltip leak!) ── */
var LAM_FILTER = 'all';
var LAM_FILMS_OPEN = false;
function renderFilms(lang) {
  var grid = document.getElementById('films-grid');
  var more = document.getElementById('films-more');
  if (!grid) return;
  var filtered = LAM_DATA.films.filter(function (f) {
    return LAM_FILTER === 'all' || (LAM_FILTER === 'free' && !f.p) || (LAM_FILTER === 'bw' && f.m) || (LAM_FILTER === 'colour' && !f.m);
  });
  var limit = (!LAM_FILMS_OPEN && filtered.length > 10) ? 8 : filtered.length;
  var shown = filtered.slice(0, limit);
  grid.innerHTML = shown.map(function (f) {
    var s = f.s[lang] || f.s.en;
    var pal = (f.pal || ['#3d3524', '#857c68', '#c68d3a', '#dfd6bd']).map(function (c) {
      return '<span style="background:' + esc(c) + '"></span>';
    }).join('');
    return '<article class="film" data-load-film="' + esc(f.k) + '"><div class="ph"><img src="' + f.img + '" width="640" height="426" loading="lazy" alt="' + esc(f.n) + '">' +
      '<span class="code">' + esc(f.c) + '</span><span class="badge ' + (f.p ? 'pro">' + esc(t(lang, 'proBadge')) : 'free">' + esc(t(lang, 'freeBadge'))) + '</span></div>' +
      '<div class="bd"><h3>' + esc(f.n) + '</h3><p class="vibe">' + esc(s[0]) + '</p><div class="best"><b>' + esc(t(lang, 'fBest')) + '</b>' + esc(s[1]) + '</div><div class="swband" aria-hidden="true">' + pal + '</div></div></article>';
  }).join('');
  if (more) {
    more.innerHTML = filtered.length > 10
      ? '<button type="button" id="filmsToggleBtn">' + esc(t(lang, LAM_FILMS_OPEN ? 'fShowLess' : 'fShowAll')) + '</button>'
      : '';
  }
}

var BODY_ERA = 'all';
function bodyEraGroup(decade) {
  var y = parseInt(decade, 10) || 1960;
  return y < 1980 ? 'classic' : (y < 2000 ? 'retro' : 'modern');
}
function renderBodies(lang) {
  var box = document.getElementById('bodies-grid');
  if (!box) return;
  var list = LAM_DATA.bodies.filter(function (b) { return BODY_ERA === 'all' || bodyEraGroup(b.d) === BODY_ERA; });
  box.innerHTML = list.map(function (b) {
    return '<article class="body" style="--h:' + b.h + '"><span class="lens"></span>' +
      '<span class="badge ' + (b.p ? 'pro">' + esc(t(lang, 'proBadge')) : 'free">' + esc(t(lang, 'freeBadge'))) + '</span>' +
      '<span class="yrtag">' + esc(b.d) + '</span>' +
      '<div class="nm">' + esc(b.n) + '</div><div class="tg">' + esc(b.t[lang] || b.t.en) + '</div>' +
      '<div class="ld"><b>' + esc(t(lang, 'bLoads')) + '</b>' + esc(b.f) + '</div></article>';
  }).join('');
}

function lensSvg(id) {
  var svgs = {
    ND: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" fill="rgba(195,185,165,.12)" stroke="rgba(220,210,190,.45)" stroke-width="1.2"/><path d="M7 17L17 7" stroke="rgba(246,220,143,.5)" stroke-width="1.2"/></svg>',
    STAR: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3v18M3 12h18M6.5 6.5l11 11M17.5 6.5l-11 11" stroke="#f6dc8f" stroke-width="1.3" stroke-linecap="round"/><circle cx="12" cy="12" r="2.2" fill="#fff7da"/></svg>',
    BLACK_MIST_QUARTER: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="7.5" fill="rgba(246,220,143,.16)"/><circle cx="12" cy="12" r="4.2" fill="rgba(255,244,214,.32)"/><circle cx="12" cy="12" r="1.6" fill="#fff"/></svg>',
    BLACK_MIST_EIGHTH: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="6.2" fill="rgba(246,220,143,.11)"/><circle cx="12" cy="12" r="3" fill="rgba(255,244,214,.25)"/><circle cx="12" cy="12" r="1.3" fill="#fff"/></svg>',
    ANAMORPHIC_BLUE: '<svg viewBox="0 0 24 24" fill="none"><path d="M2 12h20" stroke="#5cc8ff" stroke-width="1.8" stroke-linecap="round"/><path d="M5 12h14" stroke="#d8f3ff" stroke-width="1"/><circle cx="12" cy="12" r="2" fill="#fff"/></svg>',
    ANAMORPHIC_AMBER: '<svg viewBox="0 0 24 24" fill="none"><path d="M2 12h20" stroke="#ffb84d" stroke-width="1.8" stroke-linecap="round"/><path d="M5 12h14" stroke="#fff0d4" stroke-width="1"/><circle cx="12" cy="12" r="2" fill="#fff"/></svg>',
    PRISM_FX: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 4l7 13H5L12 4z" stroke="#e4eef8" stroke-width="1.2"/><path d="M14.5 11l5 3" stroke="#5cc8ff" stroke-width="1.2" stroke-linecap="round"/><path d="M15.2 13l4.5 3" stroke="#ffb84d" stroke-width="1.2" stroke-linecap="round"/><path d="M15.8 15l4 2.5" stroke="#ff7a9e" stroke-width="1.2" stroke-linecap="round"/></svg>',
    SOFT_DIFFUSION: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" fill="rgba(255,228,185,.2)"/><circle cx="12" cy="12" r="4.5" fill="rgba(255,244,225,.28)"/><circle cx="12" cy="12" r="7.5" stroke="rgba(246,220,143,.35)" stroke-width="1"/></svg>',
    FISHEYE: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="#c8d6e5" stroke-width="1.2"/><ellipse cx="12" cy="12" rx="4" ry="8" stroke="rgba(200,214,229,.55)" stroke-width="1"/><ellipse cx="12" cy="12" rx="8" ry="4" stroke="rgba(200,214,229,.55)" stroke-width="1"/></svg>'
  };
  return svgs[id] || svgs.ND;
}

function renderPacks(lang) {
  var P = window.LAM_PACKS; if (!P) return;
  var s = P.s[lang] || P.s.en, en = P.s.en;
  function g(k) { return s[k] != null ? s[k] : (en[k] || ''); }
  var extra = { boothBadge: 'PHOTOBOOTH', boothPackName: 'Booth Pack', foodBadge: 'FOOD', concertBadge: 'CONCERT' };
  document.querySelectorAll('[data-pk]').forEach(function (el) {
    var k = el.getAttribute('data-pk');
    el.textContent = extra[k] || g(k);
  });
  function card(name, benefit, where) {
    return '<article class="lcard"><h3>' + esc(name) + '</h3><p>' + esc(benefit) + '</p>' +
      (where ? '<span class="pk-where">' + esc(where) + '</span>' : '') + '</article>';
  }
  // Same rows and order as the app's boothPackTools(). The party-roll label carries its opening time after " · "; the card
  // needs only the name.
  var booth = [[g('stripMotionMake'),'boothLiveBenefit'],[g('boothSampler'),'boothSamplerBenefit'],[g('boothSixName'),'boothSixBenefit'],
    [g('boothParty').split(' · ')[0],'boothPartyBenefit'],['Booth Positive','boothPositiveBenefit'],
    [g('nightMode') + ' · ' + g('faceLight'),'boothNightBenefit'],[g('boothPrint'),'boothPrintsBenefit'],[g('stripLookLabel'),'boothPaperBenefit']];
  var bt = document.getElementById('booth-tools');
  if (bt) bt.innerHTML = booth.map(function (r) { return card(r[0], g(r[1])); }).join('');
  var bc = document.getElementById('booth-count'); if (bc) bc.textContent = g('boothPackToolsHeading').replace('%d', String(booth.length));
  var ft = document.getElementById('food-tools');
  if (ft) ft.innerHTML = [['tagGridLabel','foodToolGridBenefit'],['tagTungsten','foodToolRestaurantLockBenefit'],
    ['tagAutoShot','foodToolAutoShotBenefit'],['tagMoneyShot','foodToolMoneyShotBenefit'],['tagAsmr','foodToolAsmrBenefit']]
    .map(function (r) { return card(g(r[0]), g(r[1])); }).join('');
  var fs = document.getElementById('food-share');
  if (fs) fs.innerHTML = card(g('shareFrameReview'), g('foodReviewBenefit')) + card(g('tagMealRoll'), g('foodMealRollBenefit'));
  var fr = document.getElementById('food-recipes');
  if (fr) fr.innerHTML = P.recipes.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join('');
  // Same rule as the app's ConcertPackShowcaseSheet: where stage filming is off by default (Japan, Taiwan) the pack is
  // sold as photos only — no Backtrack, no Follow, the photo variant of stage mode. The site keys it on language.
  var filming = P.photoOnly.indexOf(lang) < 0;
  var rows = [];
  if (filming) rows.push(card(g('followChip'), g('concertToolFollowBenefit'), 'Android · iPhone 8 GB'));
  if (filming) rows.push(card(g('stageBacktrackChip'), g('concertToolBacktrackBenefit')));
  rows.push(card(g('stageChip'), g(filming ? 'concertToolStageBenefit' : 'concertToolStageBenefitPhoto')));
  rows.push(card(g('concertToolBoardName'), g('concertToolBoardBenefit')));
  rows.push(card(g('concertToolRollName'), g('concertToolRollBenefit')));
  rows.push(card(g('shareFrameTicket'), g('concertToolTicketBenefit')));
  var ct = document.getElementById('concert-tools'); if (ct) ct.innerHTML = rows.join('');
  var n = String(rows.length);
  var cc = document.getElementById('concert-count'); if (cc) cc.textContent = g('concertPackToolsHeadingCount').replace('%d', n);
  var cs = document.getElementById('concert-seeall'); if (cs) cs.textContent = g('concertPackSeeAll').replace('%d', n);
  var sub = document.getElementById('concert-sub'); if (sub) sub.textContent = g(filming ? 'featureConcertPackSub' : 'packSuggestionConcertPhotoSub');
}

function renderLenses(lang) {
  var grid = document.getElementById('lenses-grid');
  if (!grid || !LAM_DATA.lenses) return;
  grid.innerHTML = LAM_DATA.lenses.map(function (l) {
    var name = l.n[lang] || l.n.en;
    var desc = l.d[lang] || l.d.en;
    var badge = l.free
      ? '<span class="badge free">' + esc(t(lang, 'freeBadge')) + '</span>'
      : '<span class="badge pack">' + esc(t(lang, 'lensBadgePack')) + '</span>';
    return '<article class="lcard"><div class="ltop"><span class="lring ' + esc(l.metal) + '" aria-hidden="true">' + lensSvg(l.id) + '</span>' +
      '<span class="lcode">' + esc(l.code) + '</span></div>' + badge +
      '<h3>' + esc(name) + '</h3><p>' + esc(desc) + '</p></article>';
  }).join('');
}

function ensureExtraLocalesLoaded() {
  if (window.LAM_EXTRA_I18N || window._loadingExtraLocales) return;
  window._loadingExtraLocales = true;
  var s = document.createElement('script');
  s.src = 'i18n/locales-extra.js';
  document.head.appendChild(s);
}

var PROMO = null;
function activePromo() {
  if (!PROMO || PROMO.enabled === false) return null;
  var now = Date.now(), a = Date.parse(PROMO.start), z = Date.parse(PROMO.end);
  return (isFinite(a) && isFinite(z) && now >= a && now <= z) ? PROMO : null;
}
(function loadPromo() {
  try {
    fetch('promo.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j) return; PROMO = j;
      if (activePromo() && typeof applyLang === 'function') applyLang(document.documentElement.lang || 'en');
    }).catch(function () {});
  } catch (e) {}
})();

// Fills every [data-price] from the table of the visitor's platform; during a promo the Pro price shows the sale next to the list price.
function applyPrices(lang) {
  var isApple = window.LAM_PLAT === 'apple';
  var tbl = priceTable(), p = tbl[lang] || tbl.en;
  var promo = activePromo();
  var saleTbl = promo ? ((isApple ? promo.saleApple : promo.salePlay) || promo.sale) : null;
  document.querySelectorAll('[data-price]').forEach(function (el) {
    var key = el.getAttribute('data-price'), list = p[key] || '';
    var sp = saleTbl && key === 'life' && saleTbl.life && (saleTbl.life[lang] || saleTbl.life.en);
    if (sp) {
      if (Array.isArray(promo.noStrikeLocales) && promo.noStrikeLocales.indexOf(lang) >= 0) {
        el.textContent = sp;
        return;
      }
      el.textContent = '';
      var s = document.createElement('s'); s.className = 'pold'; s.textContent = list;
      var n = document.createElement('span'); n.textContent = ' ' + sp + ' ';
      var b = document.createElement('em'); b.className = 'pbadge';
      var lbl = (promo.labels && promo.labels[lang]) || promo.label || 'Sale';
      b.textContent = (typeof promo.percent === 'number' && promo.percent > 0) ? (lbl + ' −' + promo.percent + '%') : lbl;
      el.appendChild(s); el.appendChild(n); el.appendChild(b);
    } else { el.textContent = list; }
  });
}

function applyLang(lang) {
  if (ALL_LANGS.indexOf(lang) < 0) lang = 'en';
  if (!I18N[lang]) {
    window._pendingLang = lang;
    ensureExtraLocalesLoaded();
    lang = 'en';
  }
  document.documentElement.lang = lang;
  document.documentElement.dir = (lang === 'ar' || lang === 'ar-EG' || lang === 'fa') ? 'rtl' : 'ltr';
  var d = I18N[lang] || I18N.en, en = I18N.en;

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var k = el.getAttribute('data-i18n');
    el.textContent = (d[k] != null ? d[k] : en[k]) || '';
    if (el.hasAttribute('title')) el.removeAttribute('title');
  });
  applyPrices(lang);
  document.querySelectorAll('#langPop button').forEach(function (b) {
    b.classList.toggle('on', b.getAttribute('data-lang') === lang);
  });
  var codeBadge = document.getElementById('langCurrentCode');
  if (codeBadge) codeBadge.textContent = lang.toUpperCase();

  var GUIDE_DIRS = { 'vi': 'guides/', 'ja': 'guides/ja/', 'ko': 'guides/ko/', 'zh-TW': 'guides/zh-tw/' };
  var guidesHref = GUIDE_DIRS[lang] || 'guides/en/';
  var guidesKey = GUIDE_DIRS[lang] ? lang : 'en';
  document.querySelectorAll('.guides-seo [data-guides-lang]').forEach(function (b) { b.hidden = b.getAttribute('data-guides-lang') !== guidesKey; });
  var cmpLink = document.getElementById('footCompareLink');
  if (cmpLink) cmpLink.href = ({ 'ja': 'compare-ja.html', 'ko': 'compare-ko.html', 'zh-TW': 'compare-zh-tw.html', 'vi': 'compare-vi.html' })[lang] || 'compare.html';
  ['footGuidesLink', 'navGuidesLink'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.href = guidesHref;
  });

  if (d.appName) document.title = d.appName + ' — ' + (d.tagMain || en.tagMain);

  var pauseBtn = document.getElementById('simPauseBtn');
  if (pauseBtn) pauseBtn.textContent = t(lang, SIM_PAUSED ? 'simResume' : 'simPause');
  var stuAutoBtn = document.getElementById('stuAutoBtn');
  if (stuAutoBtn) stuAutoBtn.textContent = t(lang, STU_AUTO ? 'stuAutoPause' : 'stuAutoPlay');

  renderSimulator(lang);
  renderFilms(lang);
  renderBodies(lang);
  renderLenses(lang);
  renderPacks(lang);
  renderStudio(lang);
  setUiShots(lang);
  try { localStorage.setItem('lam_lang', lang); } catch (e) {}
}

/* ── Boot & Event Wiring ── */
(function () {
  document.documentElement.classList.add('js');

  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) { SIM_PAUSED = true; STU_AUTO = false; }

  // Platform auto-detection (Apple iOS/iPadOS/macOS -> App Store primary; else Android Play primary)
  var ua = navigator.userAgent || '';
  var defaultPlat = /iPhone|iPad|iPod|Macintosh/i.test(ua) ? 'apple' : 'android';
  setPlatformPriority(defaultPlat);

  document.querySelectorAll('[data-sim-plat]').forEach(function (b) {
    b.addEventListener('click', function () { setPlatformPriority(b.getAttribute('data-sim-plat')); });
  });
  var closeMb = document.getElementById('closeMockupBar');
  if (closeMb) closeMb.addEventListener('click', function () {
    var bar = document.getElementById('mockupBar');
    if (bar) bar.style.display = 'none';
  });

  // Sticky Nav scroll state + Language Popover + Mobile Menu
  var snav = document.getElementById('stickyNav');
  window.addEventListener('scroll', function () {
    if (snav) snav.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  var langBtn = document.getElementById('langBtn');
  var langPop = document.getElementById('langPop');
  if (langBtn && langPop) {
    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      ensureExtraLocalesLoaded();
      var open = langPop.classList.toggle('open');
      langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    langPop.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-lang]');
      if (!b) return;
      var chosen = b.getAttribute('data-lang');
      langPop.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
      // ja / ko / zh-TW have their own static pages (29/11/2026, tools/lam-site/build_lang_pages.js) so search
      // engines index them; picking one goes there, and leaving one returns to /lam/?lang=<x>.
      var LANG_PAGES = { 'ja': 'ja.html', 'ko': 'ko.html', 'zh-TW': 'zh-tw.html' };
      var here = window.LAM_PAGE_LANG || '';
      if (chosen !== here && (LANG_PAGES[chosen] || here)) {
        try { localStorage.setItem('lam_lang', chosen); } catch (err) {}
        location.href = LANG_PAGES[chosen] || ('./?lang=' + encodeURIComponent(chosen));
        return;
      }
      applyLang(chosen);
      if (window.LamTelemetry) {
        window.LamTelemetry.refreshStoreLinks();
        window.LamTelemetry.track('lang_switch', { target_lang: chosen });
      }
    });
    document.addEventListener('click', function () {
      langPop.classList.remove('open');
      langBtn.setAttribute('aria-expanded', 'false');
    });
  }

  var burger = document.getElementById('snavBurger');
  var navLinks = document.getElementById('snavLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('mopen');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.addEventListener('click', function () {
      navLinks.classList.remove('mopen');
      burger.setAttribute('aria-expanded', 'false');
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (langPop) langPop.classList.remove('open');
      if (navLinks) navLinks.classList.remove('mopen');
    }
  });

  // Anatomy Bar quick focus
  var anaBar = document.getElementById('anatomyBar');
  if (anaBar) anaBar.addEventListener('click', function (e) {
    var card = e.target.closest('.ana-card');
    if (!card) return;
    anaBar.querySelectorAll('.ana-card').forEach(function (c) { c.classList.toggle('focus', c === card); });
    var g = card.getAttribute('data-focus-group');
    var targetEl = document.getElementById(g === 'body' ? 'simGroupBody' : (g === 'film' ? 'simGroupFilm' : 'simGroupRecipe'));
    if (targetEl && targetEl.scrollIntoView) targetEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // Simulator controls (Real-Time WebGL 33^3 LUT + True Skin v2 + HaloField + GrainSlider + RecipeCodec)
  var sceneBar = document.getElementById('simSceneBar');
  if (sceneBar) sceneBar.addEventListener('click', function (e) {
    var sb = e.target.closest('button[data-scene]');
    if (sb) {
      SIM_USER_UPLOADED = false;
      var sUrl = sb.getAttribute('data-scene');
      loadSimSceneUrl(sUrl, false);
      if (window.LamTelemetry) {
        window.LamTelemetry.track('sim_scene_change', { scene_type: 'preset', scene_id: sUrl.replace(/^.*\//, '').replace(/\..*$/, '') });
      }
    }
  });
  var upTrig = document.getElementById('simUploadTrigger');
  var upInp = document.getElementById('simUploadInput');
  if (upTrig && upInp) {
    upTrig.addEventListener('click', function () { upInp.click(); });
    upInp.addEventListener('change', function () {
      if (this.files && this.files[0]) {
        var blobUrl = URL.createObjectURL(this.files[0]);
        if (SIM_UPLOAD_URL) { delete SIM_SCENE_CACHE[SIM_UPLOAD_URL]; URL.revokeObjectURL(SIM_UPLOAD_URL); }
        SIM_UPLOAD_URL = blobUrl;
        this.value = ''; // without this, choosing the same file again fires no 'change'
        loadSimSceneUrl(blobUrl, true);
        if (window.LamTelemetry) {
          window.LamTelemetry.markFlag('upload');
          window.LamTelemetry.track('sim_scene_change', { scene_type: 'user_photo_local', scene_id: 'local_file' });
        }
      }
    });
  }
  var splitBtn = document.getElementById('simSplitBtn');
  if (splitBtn) splitBtn.addEventListener('click', function () {
    SIM_SPLIT_ON = !SIM_SPLIT_ON;
    splitBtn.setAttribute('aria-pressed', SIM_SPLIT_ON ? 'true' : 'false');
    syncViewfinderVisuals();
    if (window.LamTelemetry) window.LamTelemetry.track('sim_split_compare', { enabled: SIM_SPLIT_ON ? 1 : 0 });
  });

  // Interactive drag on Before/After Split Divider
  var splitLine = document.getElementById('vfSplitLine');
  var frameWrap = document.getElementById('vfFrameWrap');
  if (splitLine && frameWrap) {
    var draggingSplit = false;
    function moveSplit(clientX) {
      var rect = frameWrap.getBoundingClientRect();
      if (!rect.width) return;
      SIM_SPLIT_X = Math.max(0.05, Math.min(0.95, (clientX - rect.left) / rect.width));
      syncViewfinderVisuals();
    }
    splitLine.addEventListener('pointerdown', function (e) {
      draggingSplit = true;
      e.stopPropagation();
      if (splitLine.setPointerCapture) splitLine.setPointerCapture(e.pointerId);
    });
    splitLine.addEventListener('pointermove', function (e) {
      if (draggingSplit) { e.stopPropagation(); moveSplit(e.clientX); }
    });
    splitLine.addEventListener('pointerup', function (e) { draggingSplit = false; e.stopPropagation(); });
    splitLine.addEventListener('click', function (e) { e.stopPropagation(); });
  }

  var bBox = document.getElementById('simBodies');
  if (bBox) bBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-body-idx]');
    if (b) selectSimBody(parseInt(b.getAttribute('data-body-idx'), 10) || 0);
  });
  var selAll = document.getElementById('simAllStocksSelect');
  if (selAll) selAll.addEventListener('change', function () {
    selectSimStockByKey(this.value, true, 'dropdown');
  });
  var skBox = document.getElementById('simSkinPills');
  if (skBox) skBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-skin-idx]');
    if (b) selectSimSkin(parseInt(b.getAttribute('data-skin-idx'), 10) || 0);
  });
  var recChips = document.getElementById('simRecChips');
  if (recChips) recChips.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-jump-rec]');
    if (b) loadRecipeInSim(parseInt(b.getAttribute('data-jump-rec'), 10) || 0);
  });
  var strRange = document.getElementById('simStrengthRange');
  if (strRange) {
    strRange.addEventListener('input', function () {
      SIM_STRENGTH = (parseInt(this.value, 10) || 0) / 100.0;
      syncViewfinderVisuals();
    });
    strRange.addEventListener('change', function () {
      if (window.LamTelemetry) window.LamTelemetry.track('sim_slider_adjust', { control: 'strength', value: parseInt(this.value, 10) || 0 });
    });
  }
  var gRange = document.getElementById('simGrainRange');
  if (gRange) {
    gRange.addEventListener('input', function () {
      var pos = (parseInt(this.value, 10) || 0) / 100.0;
      SIM_GRAIN_INTENSITY = GE ? GE.GrainSlider.intensity(pos) : (pos * 0.75);
      syncViewfinderVisuals();
    });
    gRange.addEventListener('change', function () {
      if (window.LamTelemetry) window.LamTelemetry.track('sim_slider_adjust', { control: 'grain', value: parseInt(this.value, 10) || 0 });
    });
  }
  var hRange = document.getElementById('simHalRange');
  if (hRange) {
    hRange.addEventListener('input', function () {
      SIM_HAL_OVERRIDE = (parseInt(this.value, 10) || 0) / 100.0;
      syncViewfinderVisuals();
    });
    hRange.addEventListener('change', function () {
      if (window.LamTelemetry) window.LamTelemetry.track('sim_slider_adjust', { control: 'halation', value: parseInt(this.value, 10) || 0 });
    });
  }
  var kRange = document.getElementById('simKelvinRange');
  if (kRange) {
    kRange.addEventListener('input', function () {
      var kv = parseInt(this.value, 10) || 6500;
      SIM_KELVIN = Math.abs(kv - 6500) < 50 ? 0 : kv;
      syncViewfinderVisuals();
    });
    kRange.addEventListener('change', function () {
      if (window.LamTelemetry) window.LamTelemetry.track('sim_slider_adjust', { control: 'kelvin', value: SIM_KELVIN || 6500 });
    });
  }
  var pushBox = document.getElementById('simPushPills');
  if (pushBox) pushBox.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-push]');
    if (!b || b.disabled) return;
    SIM_PUSH_STOPS = parseInt(b.getAttribute('data-push'), 10) || 0;
    syncViewfinderVisuals();
    var rp = currentRenderParams();
    if (window.LamTelemetry) {
      if (rp.pushStops !== 0) window.LamTelemetry.markFlag('push');
      window.LamTelemetry.track('sim_push_pull', { push_stops: rp.pushStops, film_key: rp.stock.key });
    }
    var ei = GE.RollPushDevelop.exposureIndex(rp.stock, rp.pushStops);
    var lang = document.documentElement.lang || 'en';
    var stopTxt = rp.pushStops > 0 ? ('+' + rp.pushStops) : String(rp.pushStops);
    var msg = lang === 'vi'
      ? (rp.pushStops === 0
        ? ('Đã trả cuộn phim ' + rp.stock.name + ' về tốc độ vỏ hộp chuẩn (tương phản 1.00×, hạt 1.00×).')
        : ('Đẩy/Kéo cuộn phim ' + rp.stock.name + ' (' + stopTxt + ' stop' + (ei ? (', EI ' + ei) : '') + '): tương phản ' + (1 + rp.pushSlope).toFixed(2) + '×, mật độ vùng tối ' + (rp.pushToe >= 0 ? '+' : '') + rp.pushToe.toFixed(2) + ', hạt σ=' + rp.grainAmp.toFixed(3) + '.'))
      : (rp.pushStops === 0
        ? (rp.stock.name + ' returned to box-speed development (1.00× contrast, 1.00× grain).')
        : (rp.stock.name + ' developed at ' + stopTxt + ' stop' + (ei ? (' (EI ' + ei + ')') : '') + ': contrast ' + (1 + rp.pushSlope).toFixed(2) + '×, shadow toe ' + (rp.pushToe >= 0 ? '+' : '') + rp.pushToe.toFixed(2) + ', grain σ=' + rp.grainAmp.toFixed(3) + '.'));
    showSimDiff(t(lang, 'simPushTag'), msg);
  });
  var shutterBtn = document.getElementById('simShutterBtn');
  if (shutterBtn) shutterBtn.addEventListener('click', fireSimShutter);
  var resetBtn = document.getElementById('simResetBtn');
  if (resetBtn) resetBtn.addEventListener('click', function () {
    SIM_BODY_IDX = 0; SIM_SKIN_IDX = 2; SIM_STOCK_KEY = 'KODAK_400';
    SIM_STRENGTH = 0.85; SIM_GRAIN_INTENSITY = 0.50; SIM_PUSH_STOPS = 0;
    SIM_HAL_OVERRIDE = null; SIM_VIG_OVERRIDE = null; SIM_KELVIN = 0;
    SIM_SHADOW_LIFT = 0; SIM_HIGHLIGHT_ROLLOFF = 0; SIM_STAMP_OVERRIDE = null; SIM_FRAME_STYLE = 'NONE';
    SIM_SPLIT_ON = false; SIM_ACTIVE_RECIPE = false;
    if (splitBtn) splitBtn.setAttribute('aria-pressed', 'false');
    document.querySelectorAll('#simBodies .sim-b').forEach(function (btn, i) { btn.classList.toggle('on', i === 0); });
    syncViewfinderVisuals();
    var lang = document.documentElement.lang || 'en';
    showSimDiff(t(lang, 'simHowTag'), t(lang, 'simDiffDefault'));
  });
  var pauseBtn = document.getElementById('simPauseBtn');
  if (pauseBtn) pauseBtn.addEventListener('click', function () {
    SIM_PAUSED = !SIM_PAUSED;
    pauseBtn.setAttribute('aria-pressed', SIM_PAUSED ? 'true' : 'false');
    pauseBtn.textContent = t(document.documentElement.lang || 'en', SIM_PAUSED ? 'simResume' : 'simPause');
    syncViewfinderVisuals();
  });
  var applyCodeBtn = document.getElementById('simApplyCodeBtn');
  var rInput = document.getElementById('simRecipeInput');
  if (applyCodeBtn && rInput) {
    applyCodeBtn.addEventListener('click', function () { applyDecodedRecipeCode(rInput.value); });
    rInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); applyDecodedRecipeCode(rInput.value); }
    });
  }
  var copyBtn = document.getElementById('simCopyCodeBtn');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var code = computeRecipeCode();
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).catch(function(){});
    if (window.LamTelemetry) {
      window.LamTelemetry.markFlag('copy');
      window.LamTelemetry.track('sim_recipe_copy', { recipe_code: code, film_key: SIM_STOCK_KEY, body_id: SIM_BODIES[SIM_BODY_IDX].id });
    }
    var lang = document.documentElement.lang || 'en';
    copyBtn.textContent = t(lang, 'simCopied');
    setTimeout(function () { copyBtn.textContent = t(document.documentElement.lang || 'en', 'simCopyBtn'); }, 1400);
  });
  var cubeBtn = document.getElementById('simExportCubeBtn');
  if (cubeBtn && GE) cubeBtn.addEventListener('click', function () {
    var spec = currentRecipeSpec();
    var st = GE.STOCK_BY_KEY[spec.filmStock] || GE.STOCKS[0];
    var outCode = computeRecipeCode();
    var cube = GE.generateCube(spec);
    var blob = new Blob([cube], { type: 'text/plain;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'lam_' + st.name.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + outCode + '.cube';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    if (window.LamTelemetry) {
      window.LamTelemetry.markFlag('cube');
      window.LamTelemetry.track('sim_cube_export', { film_key: spec.filmStock, recipe_code: outCode });
    }
  });
  var vfStage = document.getElementById('vfStage');
  if (vfStage) {
    vfStage.addEventListener('click', function (e) {
      if (e.target.closest('#vfSplitLine')) return;
      fireSimShutter();
    });
    vfStage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fireSimShutter(); }
    });
  }

  // 24fps Photochemical Grain Boil Loop (runs ONLY when #simulator is visible, unpaused & grain > 0)
  var simSec = document.getElementById('simulator');
  if (simSec && 'IntersectionObserver' in window) {
    var simVisIo = new IntersectionObserver(function (es) {
      es.forEach(function (e) { SIM_IN_VIEW = e.isIntersecting; });
    }, { threshold: 0.05 });
    simVisIo.observe(simSec);
  }
  setInterval(function () {
    if (calm || SIM_PAUSED || !SIM_IN_VIEW || document.hidden || SIM_GRAIN_INTENSITY <= 0.001) return;
    SIM_TIME_SEED += 0.37;
    drawRuntimeFrame();
  }, 1000 / 24);

  // 31-Film Cards -> Live Simulator jump
  var fGrid = document.getElementById('films-grid');
  if (fGrid) fGrid.addEventListener('click', function (e) {
    var card = e.target.closest('article[data-load-film]');
    if (!card) return;
    selectSimStockByKey(card.getAttribute('data-load-film'), true, 'film_card');
    var el = document.getElementById('simulator');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  // Films & Bodies filters
  var chips = document.getElementById('filmChips');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-f]');
    if (!b) return;
    LAM_FILTER = b.getAttribute('data-f');
    LAM_FILMS_OPEN = false;
    chips.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    renderFilms(document.documentElement.lang || 'en');
    if (window.LamTelemetry) window.LamTelemetry.track('catalog_filter', { catalog: 'films', filter_value: LAM_FILTER });
  });
  var fMore = document.getElementById('films-more');
  if (fMore) fMore.addEventListener('click', function (e) {
    if (!e.target.closest('#filmsToggleBtn')) return;
    LAM_FILMS_OPEN = !LAM_FILMS_OPEN;
    renderFilms(document.documentElement.lang || 'en');
    if (window.LamTelemetry) window.LamTelemetry.track('catalog_filter', { catalog: 'films_expand', filter_value: LAM_FILMS_OPEN ? 'open' : 'closed' });
  });
  var bChips = document.getElementById('bodyChips');
  if (bChips) bChips.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-e]');
    if (!b) return;
    BODY_ERA = b.getAttribute('data-e');
    bChips.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
    renderBodies(document.documentElement.lang || 'en');
    if (window.LamTelemetry) window.LamTelemetry.track('catalog_filter', { catalog: 'bodies', filter_value: BODY_ERA });
  });

  // Boutique Studio interactive pills + gentle auto-cycle
  var stuThemes = document.getElementById('studioThemePills');
  if (stuThemes) stuThemes.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-stu-theme]');
    if (!b) return;
    STU_AUTO = false;
    var ab = document.getElementById('stuAutoBtn');
    if (ab) { ab.setAttribute('aria-pressed', 'false'); ab.textContent = t(document.documentElement.lang || 'en', 'stuAutoPlay'); }
    STU_THEME_IDX = parseInt(b.getAttribute('data-stu-theme'), 10) || 0;
    applyStudioState();
    if (window.LamTelemetry) {
      var th = STUDIO_THEMES[STU_THEME_IDX];
      window.LamTelemetry.updateContext({ stu_theme: th.id }, 'stu_' + th.id + '_' + STUDIO_SKINS[STU_SKIN_IDX].id);
      window.LamTelemetry.track('studio_theme_select', { theme_id: th.id });
    }
  });
  var stuSkins = document.getElementById('studioSkinPills');
  if (stuSkins) stuSkins.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-stu-skin]');
    if (!b) return;
    STU_AUTO = false;
    var ab = document.getElementById('stuAutoBtn');
    if (ab) { ab.setAttribute('aria-pressed', 'false'); ab.textContent = t(document.documentElement.lang || 'en', 'stuAutoPlay'); }
    STU_SKIN_IDX = parseInt(b.getAttribute('data-stu-skin'), 10) || 0;
    applyStudioState();
    if (window.LamTelemetry) {
      var sk = STUDIO_SKINS[STU_SKIN_IDX];
      window.LamTelemetry.updateContext({ stu_skin: sk.id }, 'stu_' + STUDIO_THEMES[STU_THEME_IDX].id + '_' + sk.id);
      window.LamTelemetry.track('studio_skin_select', { leather_id: sk.id, is_pro: sk.free ? 0 : 1 });
    }
  });
  var stuAutoBtn = document.getElementById('stuAutoBtn');
  if (stuAutoBtn) stuAutoBtn.addEventListener('click', function () {
    STU_AUTO = !STU_AUTO;
    stuAutoBtn.setAttribute('aria-pressed', STU_AUTO ? 'true' : 'false');
    stuAutoBtn.textContent = t(document.documentElement.lang || 'en', STU_AUTO ? 'stuAutoPause' : 'stuAutoPlay');
  });
  setInterval(function () {
    if (!STU_AUTO || document.hidden) return;
    STU_THEME_IDX = (STU_THEME_IDX + 1) % STUDIO_THEMES.length;
    applyStudioState();
  }, 3600);

  // Scroll reveal + sticky nav scroll-spy
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });

    var spyLinks = document.querySelectorAll('.snav-links a[href^="#"]');
    var spyMap = {};
    spyLinks.forEach(function (a) { spyMap[a.getAttribute('href').slice(1)] = a; });
    var navSpy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && spyMap[e.target.id]) {
          spyLinks.forEach(function (x) { x.classList.remove('active'); });
          spyMap[e.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    Object.keys(spyMap).forEach(function (id) { var el = document.getElementById(id); if (el) navSpy.observe(el); });
  } else {
    document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  // Initial language boot (zero double UI download!)
  // The small script before <style> in the pages repeats this choice to start the hero screenshots early: keep both in step.
  var saved = ''; try { saved = localStorage.getItem('lam_lang') || ''; } catch (e) {}
  var rawNav = (navigator.language || 'en');
  var nav = /^ar-EG/i.test(rawNav) ? 'ar-EG' : rawNav.slice(0, 2).toLowerCase();
  var q = ''; try { q = new URLSearchParams(location.search).get('lang') || ''; } catch (e) {}
  var initial = (ALL_LANGS.indexOf(q) >= 0 ? q : null) || (LAM_PAGE ? LAM_PAGE_LANG :
    ((ALL_LANGS.indexOf(saved) >= 0 ? saved : null) || (ALL_LANGS.indexOf(nav) >= 0 ? nav : 'en')));
  if (initial !== 'en' && initial !== 'vi') ensureExtraLocalesLoaded();
  applyLang(initial);
  if (LAM_PAGE) window._pendingLang = initial;
  window.LAM_BOOTED = true; // from here a platform switch re-applies the prices

  // Video lazy play
  var vs = document.querySelectorAll('.shot video');
  if (!calm && 'IntersectionObserver' in window) {
    var vio = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var v = e.target;
        if (e.isIntersecting) { if (!v.src) v.src = v.getAttribute('data-src'); var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.35 });
    vs.forEach(function (v) { vio.observe(v); });
  }
})();
