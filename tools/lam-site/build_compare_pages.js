#!/usr/bin/env node
/*
 * "LAM vs other camera apps" pages (29/11/2026): static/lam/compare*.html in en / ja / ko / zh-TW, and vi since 01/12/2026
 * (founder: a Vietnamese page; same facts as the en column, translated, nothing added).
 *
 * Scope (founder 29/11): technology, the idea behind each app, and where LAM is heading. NOT ratings, prices,
 * download counts or other current-market numbers.
 *
 * Rules this page lives by (do not loosen them when editing):
 *   - Every competitor cell comes from that app's own US App Store page (description or release notes) read on
 *     COMPARE_DATE. If the page does not say it, the cell says "not stated", never "no".
 *   - The "idea" cards quote or closely follow each app's own description.
 *   - No superlatives, no "only", no logos or screenshots of other apps.
 *   - LAM's column comes from apps/lam/docs/CURRENT_STATE.md and the code. The future section lists directions the
 *     team is working on, without dates, and says so; it never speaks for the other apps' plans.
 * Refresh: re-read the store pages, update DATA / IDEA / COMPARE_DATE, run  node tools/lam-site/build_compare_pages.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const LAM = path.join(__dirname, '..', '..', 'static', 'lam');
const BASE = 'https://brewkits.dev/lam/';
const COMPARE_DATE = '2026-11-29';

const APPS = [
  { id: 'lam', name: 'LAM', store: 'https://apps.apple.com/us/app/id6773256954' },
  { id: 'dazz', name: 'Dazz Cam', store: 'https://apps.apple.com/us/app/id1422471180' },
  { id: 'huji', name: 'Huji Cam', store: 'https://apps.apple.com/us/app/id781383622' },
  { id: 'vsco', name: 'VSCO', store: 'https://apps.apple.com/us/app/id588013838' },
  { id: 'bm', name: 'Blackmagic Camera', store: 'https://apps.apple.com/us/app/id6449580241' },
];

const PAGES = [
  { code: 'en', file: 'compare.html', hreflang: 'en', tok: 'en' },
  { code: 'ja', file: 'compare-ja.html', hreflang: 'ja', tok: 'ja' },
  { code: 'ko', file: 'compare-ko.html', hreflang: 'ko', tok: 'ko' },
  { code: 'zh-TW', file: 'compare-zh-tw.html', hreflang: 'zh-Hant', tok: 'tw' },
  { code: 'vi', file: 'compare-vi.html', hreflang: 'vi', tok: 'vi' },
];

const NS = { en: 'Not stated on the store page', ja: 'ストアページに記載なし', ko: '스토어 페이지에 기재 없음', 'zh-TW': '商店頁面未載明' };

const T = {
  en: {
    title: 'LAM vs Dazz Cam, Huji Cam, VSCO and Blackmagic Camera — how film camera apps work',
    desc: 'LAM and seven other camera apps compared on technology and idea: where the film look is made, what the viewfinder shows, video, manual control, LUTs, Log and RAW.',
    h1: 'LAM vs Dazz Cam, Huji Cam, VSCO and Blackmagic Camera',
    kicker: 'Comparison',
    lead: 'These five apps all touch the "film look", but they are built on different ideas: some decide the colour when you shoot, some after, some leave it for a colourist. This page compares how they work, not how popular they are. We make LAM, so for the other apps we only repeat what their own App Store pages say.',
    meta: (d) => `Store pages checked ${d}`,
    ideaH: 'The idea behind each app',
    tableH: 'How they work',
    colFeature: '',
    rows: { where: 'Where the look is made', live: 'Look shown in the viewfinder', video: 'Video', manual: 'Manual control and monitoring', lut: 'LUTs', pro: 'Log / RAW / ProRes', platform: 'Platforms' },
    tradeH: 'Technical trade-offs of LAM\'s approach',
    trade: [
      'LAM bakes the film look into the file at the shutter. That is the point, but it also means the colour is decided while you shoot. Photos can still change film later from the kept original; video cannot. If you want to decide everything later, an editor such as VSCO, or a flat recording graded afterwards, fits better.',
      'LAM records Log video for grading, but not ProRes or ProRes RAW. For a full post-production pipeline, Blackmagic Camera records those formats.',
      'DNG raw files are saved on Android only.',
      'Changing the film after the shot, and LAM Lab for photos already in your library, work on photos only. A video keeps the film it was recorded with.',
    ],
    futureH: 'Where LAM is heading',
    futureLead: 'Directions the LAM team is working on. They are not promises with dates, and we cannot speak for the other apps\' plans.',
    future: [
      'A colour engine that reads each frame\'s colour information from the camera, so the same film looks the same under different light and on different phones.',
      'Faster RAW development on Android: more threads first, then the GPU.',
    ],
    ctaH: 'Try LAM', ctaP: 'Free to download on iPhone and Android.',
    ios: 'Download on the App Store', play: 'Get it on Google Play',
    notesH: 'Notes and sources',
    notes: [
      'Each competitor cell repeats what that app\'s US App Store page (description or release notes) said on the date above. "Not stated" means the page does not mention it, not that the app cannot do it.',
      'Dazz Cam, Huji Cam, VSCO and Blackmagic Camera are trademarks of their owners. LAM is not affiliated with them.',
      'Spotted something out of date? Write to lam@brewkits.dev and we will fix it.',
    ],
    back: 'Back to LAM', guides: 'Guides',
  },
  ja: {
    title: 'LAM と Dazz Cam・Huji Cam・VSCO・Blackmagic Camera — フィルムカメラアプリのしくみを比較',
    desc: 'LAM とほかの 7 つのカメラアプリを技術と考え方で比較：フィルムの効果をどこで作るか、ファインダーに何が見えるか、動画、マニュアル操作、LUT、Log と RAW、そして LAM の今後。',
    h1: 'LAM と Dazz Cam・Huji Cam・VSCO・Blackmagic Camera',
    kicker: '比較',
    lead: 'この5つのアプリはどれも「フィルムらしさ」に関わりますが、考え方が違います。撮る瞬間に色を決めるもの、撮ったあとで決めるもの、カラリストに任せるもの。このページでは人気ではなく、しくみを比べます。私たちは LAM の開発元なので、ほかのアプリについては各アプリの App Store ページに書かれていることだけを載せています。',
    meta: (d) => `ストアページの確認日 ${d}`,
    ideaH: 'それぞれのアプリの考え方',
    tableH: 'しくみの比較',
    colFeature: '',
    rows: { where: 'フィルムの効果をどこで作るか', live: 'ファインダーに効果が見えるか', video: '動画', manual: 'マニュアル操作とモニタリング', lut: 'LUT', pro: 'Log / RAW / ProRes', platform: '対応プラットフォーム' },
    tradeH: 'LAM のやり方の技術的なトレードオフ',
    trade: [
      'LAM はシャッターを切った時点でフィルムの効果をファイルに焼き込みます。それが狙いですが、色は撮影中に決まるということでもあります。写真は残したオリジナルからあとでフィルムを変えられますが、動画はできません。すべてをあとで決めたいなら、VSCO のような編集アプリや、フラットに記録してあとでグレーディングする方法が向いています。',
      'LAM はグレーディング用の Log 動画を記録できますが、ProRes や ProRes RAW には対応していません。本格的なポストプロダクションなら、Blackmagic Camera がそれらの形式で記録できます。',
      'DNG（RAW）の保存は Android のみです。',
      '撮影後のフィルム変更と、ライブラリの写真を現像する LAM Lab は写真のみです。動画は撮ったときのフィルムのままです。',
    ],
    futureH: 'LAM のこれから',
    futureLead: 'LAM のチームが取り組んでいる方向です。日付つきの約束ではありません。また、ほかのアプリの計画についてはわかりません。',
    future: [
      'カメラから届く各フレームの色情報を読むカラーエンジン。光や機種が変わっても、同じフィルムが同じに見えるように。',
      'Android での RAW 現像の高速化：まずマルチスレッド化、次に GPU。',
    ],
    ctaH: 'LAM を試す', ctaP: 'iPhone と Android で無料でダウンロードできます。',
    ios: 'App Store でダウンロード', play: 'Google Play で手に入れよう',
    notesH: '注記と出典',
    notes: [
      'ほかのアプリの欄は、上記の日付に各アプリの米国 App Store ページ（説明文または更新内容）に書かれていた内容です。「記載なし」はページに書かれていないという意味で、その機能がないという意味ではありません。',
      'Dazz Cam、Huji Cam、VSCO、Blackmagic Camera は各社の商標です。LAM はこれらのアプリと提携していません。',
      '古くなった情報に気づいたら lam@brewkits.dev までお知らせください。修正します。',
    ],
    back: 'LAM のトップへ', guides: 'ガイド',
  },
  ko: {
    title: 'LAM vs Dazz Cam, Huji Cam, VSCO, Blackmagic Camera — 필름카메라 어플은 어떻게 다를까',
    desc: 'LAM과 다른 카메라 앱 7개를 기술과 철학으로 비교했습니다: 필름 효과를 어디서 만드는지, 뷰파인더에 무엇이 보이는지, 영상, 수동 조작, LUT, Log와 RAW, 그리고 LAM의 앞으로.',
    h1: 'LAM vs Dazz Cam, Huji Cam, VSCO, Blackmagic Camera',
    kicker: '비교',
    lead: '이 다섯 앱은 모두 "필름 느낌"을 다루지만 생각이 다릅니다. 찍는 순간 색을 정하는 앱, 찍은 뒤에 정하는 앱, 컬러리스트에게 맡기는 앱. 이 페이지는 인기가 아니라 작동 방식을 비교합니다. 저희는 LAM을 만드는 팀이라서, 다른 앱에 대해서는 각 앱의 App Store 페이지에 적힌 내용만 옮겼습니다.',
    meta: (d) => `스토어 페이지 확인일 ${d}`,
    ideaH: '각 앱의 철학',
    tableH: '작동 방식 비교',
    colFeature: '',
    rows: { where: '필름 효과를 만드는 곳', live: '뷰파인더에 효과가 보이는지', video: '영상', manual: '수동 조작과 모니터링', lut: 'LUT', pro: 'Log / RAW / ProRes', platform: '플랫폼' },
    tradeH: 'LAM 방식의 기술적 트레이드오프',
    trade: [
      'LAM은 셔터를 누르는 순간 필름 효과를 파일에 입힙니다. 그게 핵심이지만, 색이 촬영 중에 정해진다는 뜻이기도 합니다. 사진은 남겨 둔 원본에서 나중에 필름을 바꿀 수 있지만 영상은 안 됩니다. 모든 걸 나중에 정하고 싶다면 VSCO 같은 편집 앱이나, 플랫하게 찍고 나중에 색보정하는 방식이 더 맞습니다.',
      'LAM은 색보정용 Log 영상을 녹화하지만 ProRes나 ProRes RAW는 지원하지 않습니다. 본격적인 후반 작업이라면 Blackmagic Camera가 그 포맷으로 녹화합니다.',
      'DNG(RAW) 저장은 안드로이드에서만 됩니다.',
      '촬영 후 필름 바꾸기와 라이브러리 사진을 현상하는 LAM Lab은 사진에만 됩니다. 영상은 찍을 때의 필름 그대로입니다.',
    ],
    futureH: 'LAM의 앞으로',
    futureLead: 'LAM 팀이 작업 중인 방향입니다. 날짜가 정해진 약속은 아니며, 다른 앱의 계획은 저희가 말할 수 없습니다.',
    future: [
      '카메라가 보내는 프레임마다의 색 정보를 읽는 컬러 엔진. 빛이나 기종이 달라도 같은 필름이 같아 보이도록.',
      '안드로이드 RAW 현상 속도 개선: 먼저 멀티스레드, 그다음 GPU.',
    ],
    ctaH: 'LAM 써 보기', ctaP: '아이폰과 안드로이드에서 무료로 받을 수 있습니다.',
    ios: 'App Store에서 다운로드', play: 'Google Play에서 다운로드',
    notesH: '참고와 출처',
    notes: [
      '다른 앱 칸은 위 날짜에 각 앱의 미국 App Store 페이지(설명 또는 업데이트 내용)에 적혀 있던 내용입니다. "기재 없음"은 페이지에 언급이 없다는 뜻이지, 그 기능이 없다는 뜻이 아닙니다.',
      'Dazz Cam, Huji Cam, VSCO, Blackmagic Camera는 각 소유자의 상표입니다. LAM은 이 앱들과 제휴 관계가 없습니다.',
      '오래된 정보를 발견하면 lam@brewkits.dev로 알려 주세요. 고치겠습니다.',
    ],
    back: 'LAM 홈으로', guides: '가이드',
  },
  'zh-TW': {
    title: 'LAM 與 Dazz Cam、Huji Cam、VSCO、Blackmagic Camera — 底片相機 App 的原理比較',
    desc: '從技術與理念比較 LAM 與另外七款相機 App：底片效果在哪裡產生、觀景窗看到什麼、錄影、手動控制、LUT、Log 與 RAW，以及 LAM 的發展方向。',
    h1: 'LAM 與 Dazz Cam、Huji Cam、VSCO、Blackmagic Camera',
    kicker: '比較',
    lead: '這五款 App 都和「底片感」有關，但理念不同：有的在按下快門時就決定色彩，有的拍完再決定，有的交給調色師。這一頁比較的是它們怎麼運作，而不是誰比較紅。我們是 LAM 的開發者，因此其他 App 的資訊只照搬它們自己 App Store 頁面上寫的內容。',
    meta: (d) => `商店頁面查詢日期 ${d}`,
    ideaH: '每款 App 的理念',
    tableH: '運作方式對照',
    colFeature: '',
    rows: { where: '底片效果在哪裡產生', live: '觀景窗能否看到效果', video: '錄影', manual: '手動控制與監看', lut: 'LUT', pro: 'Log / RAW / ProRes', platform: '平台' },
    tradeH: 'LAM 做法的技術取捨',
    trade: [
      'LAM 在按下快門時就把底片效果寫進檔案。這正是重點，但也代表色彩在拍攝時就決定了。相片之後仍可從保留的原始檔更換底片，影片則不行。如果你想把一切都留到之後再決定，VSCO 這類編修 App，或先平平地錄、之後再調色的做法會更適合。',
      'LAM 可以錄製用於調色的 Log 影片，但不支援 ProRes 或 ProRes RAW。若是完整的後製流程，Blackmagic Camera 可以錄這些格式。',
      'DNG（RAW）只在 Android 上儲存。',
      '拍完後更換底片，以及替相簿裡的相片顯影的 LAM Lab，都只適用於相片；影片會維持拍攝時的底片。',
    ],
    futureH: 'LAM 的發展方向',
    futureLead: '以下是 LAM 團隊正在進行的方向，不是有日期的承諾；其他 App 的計畫我們也無從得知。',
    future: [
      '讀取相機每一格畫面色彩資訊的調色引擎，讓同一款底片在不同光線、不同手機上看起來一致。',
      '加快 Android 上的 RAW 顯影：先多執行緒，再交給 GPU。',
    ],
    ctaH: '試試 LAM', ctaP: 'iPhone 與 Android 皆可免費下載。',
    ios: '在 App Store 下載', play: '在 Google Play 下載',
    notesH: '說明與資料來源',
    notes: [
      '其他 App 的欄位，是上述日期各 App 美國 App Store 頁面（說明或更新內容）上的內容。「未載明」代表頁面沒有提到，不代表 App 做不到。',
      'Dazz Cam、Huji Cam、VSCO、Blackmagic Camera 為各自擁有者的商標。LAM 與這些 App 沒有合作關係。',
      '發現資料過時了嗎？請寫信到 lam@brewkits.dev，我們會更正。',
    ],
    back: '回到 LAM', guides: '指南',
  },
};

/** The idea behind each app: competitors follow their own store description. */
const IDEA = {
  lam: { en: 'Decide the colour before the shutter. The film\'s curve, grain and glow run on the live camera stream, so the viewfinder already shows the file you will get, and the photo or video leaves with one grading pass. The same colour engine makes the .cube you export.', ja: 'シャッターの前に色を決める。フィルムのカーブ・粒子・にじみをライブ映像そのものにかけるので、ファインダーには保存されるファイルがすでに見えています。写真も動画も色の処理は1回だけ。書き出す .cube も同じカラーエンジンから作られます。', ko: '셔터를 누르기 전에 색을 정한다. 필름의 커브·입자·빛번짐을 실시간 카메라 영상에 바로 입혀서, 뷰파인더에 이미 저장될 파일이 보입니다. 사진도 영상도 색 처리는 한 번뿐. 내보내는 .cube도 같은 컬러 엔진에서 나옵니다.', 'zh-TW': '在按下快門前決定色彩。底片的曲線、顆粒與光暈直接作用在即時影像上，所以觀景窗看到的就是即將存下的檔案；相片和影片都只經過一次調色。匯出的 .cube 也來自同一個調色引擎。' },
  dazz: { en: '"Keep it simple, no need for post-editing": many retro film formats (135, 120, toy, slide, half-frame, instant, disposable and more) captured with one tap.', ja: '「シンプルに、後から編集する必要なし」。135・120・トイカメラ・スライド・ハーフ・インスタント・使い捨てなど多くのレトロフォーマットをワンタップで。', ko: '"단순하게, 후보정 필요 없이": 135, 120, 토이, 슬라이드, 하프, 인스턴트, 일회용 등 여러 레트로 포맷을 한 번의 탭으로.', 'zh-TW': '「保持簡單，不需要後製」：135、120、玩具相機、正片、半格、拍立得、拋棄式等多種復古格式，一按就拍。' },
  huji: { en: 'Take a picture "having a feeling just like the year 1998": one analog-film look rather than a catalogue.', ja: '「1998年のような気分で」写真を撮る。たくさんの選択肢ではなく、ひとつのアナログフィルムの雰囲気。', ko: '"1998년 같은 기분으로" 사진을 찍는다. 많은 선택지가 아니라 하나의 아날로그 필름 분위기.', 'zh-TW': '拍出「就像 1998 年那樣的感覺」：不是一大堆選項，而是一種類比底片的氛圍。' },
  vsco: { en: 'Shoot first, then edit: presets and editing tools applied afterwards, with changes shown in real time while you edit, plus tools for running a photography business.', ja: '撮ってから編集する。プリセットと編集ツールを撮影後にかけ、編集中は変化がリアルタイムで見える。写真の仕事を回すためのツールもある。', ko: '먼저 찍고 나중에 편집한다. 프리셋과 편집 도구를 촬영 후에 적용하고, 편집 중에는 변화가 실시간으로 보인다. 사진 비즈니스를 위한 도구도 있다.', 'zh-TW': '先拍再修：拍完後套用濾鏡預設與編修工具，編修時即時看到變化，另有經營攝影工作的工具。' },
  bm: { en: '"Just like using a professional digital film camera": record industry-standard 10-bit ProRes and work on the footage with editors in DaVinci Resolve through Blackmagic Cloud.', ja: '「プロ用デジタルシネマカメラのように」。業界標準の 10bit ProRes で記録し、Blackmagic Cloud 経由で DaVinci Resolve の編集者と共同作業。', ko: '"전문 디지털 시네마 카메라처럼": 업계 표준 10비트 ProRes로 녹화하고, Blackmagic Cloud로 DaVinci Resolve 편집자와 협업.', 'zh-TW': '「就像使用專業數位電影攝影機」：以業界標準的 10-bit ProRes 錄影，透過 Blackmagic Cloud 與 DaVinci Resolve 的剪輯師協作。' },
};

/** DATA[row][app][lang]; null cell = NS (not stated). */
const DATA = {
  where: {
    lam: { en: 'At capture, in one grading pass on the camera stream (photo and video). A photo can change film later from its kept original; LAM Lab develops photos from your library', ja: '撮影時。カメラ映像に対して1回の色処理（写真・動画とも）。写真は残したオリジナルからあとでフィルム変更可、LAM Lab でライブラリの写真も現像', ko: '촬영 시. 카메라 영상에 한 번의 색 처리 (사진·영상 모두). 사진은 남겨 둔 원본에서 나중에 필름 변경 가능, LAM Lab으로 라이브러리 사진도 현상', 'zh-TW': '拍攝當下，對相機影像只做一次調色（相片與影片皆是）。相片之後可從保留的原始檔換底片，LAM Lab 也能替相簿裡的相片顯影' },
    dazz: { en: 'At capture ("no need for post-editing")', ja: '撮影時（「後から編集する必要なし」）', ko: '촬영 시 ("후보정 필요 없음")', 'zh-TW': '拍攝當下（「不需要後製」）' },
    huji: null,
    vsco: { en: 'After shooting, in the editor', ja: '撮影後、編集画面で', ko: '촬영 후 편집 화면에서', 'zh-TW': '拍攝後，在編修畫面' },
    bm: { en: 'Mostly later, in grading (Log / ProRes); LUTs can also be recorded in', ja: '主にあとのグレーディング（Log / ProRes）。LUT を適用したまま記録も可', ko: '주로 나중의 색보정 (Log / ProRes). LUT를 적용한 채 녹화도 가능', 'zh-TW': '多半在之後調色（Log / ProRes）；也可套用 LUT 錄影' },
  },
  live: {
    lam: { en: 'Yes: film colour, grain and glow, as they will be saved', ja: 'はい：保存されるとおりのフィルムの色・粒子・にじみ', ko: '예: 저장될 그대로의 필름 색·입자·빛번짐', 'zh-TW': '是：底片色彩、顆粒與光暈，和存下來的一樣' },
    dazz: null, huji: null,
    vsco: { en: 'Not a camera; edits preview in real time in the editor', ja: 'カメラではない。編集画面でリアルタイムにプレビュー', ko: '카메라가 아님. 편집 화면에서 실시간 미리보기', 'zh-TW': '不是相機；在編修畫面即時預覽' },
    bm: { en: 'Record with an imported 3D LUT (v3.1 release notes)', ja: '読み込んだ 3D LUT を適用したまま記録（v3.1 の更新内容）', ko: '불러온 3D LUT를 적용한 채 녹화 (v3.1 업데이트 내용)', 'zh-TW': '套用匯入的 3D LUT 錄影（v3.1 更新說明）' },
  },
  video: {
    lam: { en: 'Yes, with the film look recorded in', ja: 'はい。フィルムの効果をかけたまま記録', ko: '예. 필름 효과를 입힌 채 녹화', 'zh-TW': '可以，錄影時直接帶有底片效果' },
    dazz: { en: 'Yes: 8mm, 16mm and VHS-style formats', ja: 'はい：8mm・16mm・VHS 風のフォーマット', ko: '예: 8mm, 16mm, VHS 스타일 포맷', 'zh-TW': '可以：8mm、16mm、VHS 風格格式' },
    huji: null,
    vsco: { en: 'Edits video (trim, speed, colour); recording not stated', ja: '動画の編集（トリミング・速度・色）。撮影は記載なし', ko: '영상 편집(자르기·속도·색). 촬영은 기재 없음', 'zh-TW': '可編修影片（剪輯、速度、調色）；未載明錄影' },
    bm: { en: '10-bit Apple ProRes up to 4K', ja: '最大 4K の 10bit Apple ProRes', ko: '최대 4K 10비트 Apple ProRes', 'zh-TW': '最高 4K 的 10-bit Apple ProRes' },
  },
  manual: {
    lam: { en: 'ISO, shutter, white balance, exposure, focus; zebra, focus peaking, false colour, histogram', ja: 'ISO・シャッター・ホワイトバランス・露出・フォーカス。ゼブラ・ピーキング・フォルスカラー・ヒストグラム', ko: 'ISO, 셔터, 화이트밸런스, 노출, 초점. 지브라, 피킹, 폴스 컬러, 히스토그램', 'zh-TW': 'ISO、快門、白平衡、曝光、對焦；斑馬紋、峰值對焦、偽色、直方圖' },
    dazz: { en: 'ISO, shutter, colour temperature and tint, exposure compensation', ja: 'ISO・シャッター・色温度と色かぶり・露出補正', ko: 'ISO, 셔터, 색온도와 틴트, 노출 보정', 'zh-TW': 'ISO、快門、色溫與色調、曝光補償' },
    huji: null,
    vsco: { en: 'Editing controls (exposure, contrast, white balance); camera controls not stated', ja: '編集用の調整（露出・コントラスト・ホワイトバランス）。撮影時の操作は記載なし', ko: '편집 조정(노출·대비·화이트밸런스). 촬영 조작은 기재 없음', 'zh-TW': '編修調整（曝光、對比、白平衡）；未載明拍攝時的控制' },
    bm: { en: 'Frame rate, shutter angle, white balance, ISO, focus peaking', ja: 'フレームレート・シャッター角・ホワイトバランス・ISO・フォーカスピーキング', ko: '프레임레이트, 셔터 앵글, 화이트밸런스, ISO, 포커스 피킹', 'zh-TW': '影格率、快門角度、白平衡、ISO、峰值對焦' },
  },
  lut: {
    lam: { en: 'Import and export .cube, from the same engine that grades the shot', ja: '.cube の読み込みと書き出し（撮影と同じエンジンから）', ko: '.cube 가져오기·내보내기 (촬영과 같은 엔진에서)', 'zh-TW': '匯入與匯出 .cube（與拍攝同一個引擎）' },
    dazz: null, huji: null, vsco: null,
    bm: { en: 'Import 3D LUTs; built-in Apple Log and Rec.709 LUTs', ja: '3D LUT の読み込み、Apple Log・Rec.709 用 LUT を内蔵', ko: '3D LUT 가져오기, Apple Log·Rec.709 LUT 내장', 'zh-TW': '可匯入 3D LUT，內建 Apple Log、Rec.709 LUT' },
  },
  pro: {
    lam: { en: 'Log video; DNG on Android; no ProRes', ja: 'Log 動画。DNG は Android。ProRes なし', ko: 'Log 영상. DNG는 안드로이드. ProRes 없음', 'zh-TW': 'Log 錄影；Android 可存 DNG；沒有 ProRes' },
    dazz: null, huji: null, vsco: null,
    bm: { en: 'ProRes, ProRes RAW, Apple Log 2 (release notes)', ja: 'ProRes・ProRes RAW・Apple Log 2（更新内容）', ko: 'ProRes, ProRes RAW, Apple Log 2 (업데이트 내용)', 'zh-TW': 'ProRes、ProRes RAW、Apple Log 2（更新說明）' },
  },
  platform: {
    lam: { en: 'iPhone (iOS 16+) and Android (11+)', ja: 'iPhone（iOS 16 以降）と Android（11 以降）', ko: '아이폰(iOS 16 이상)과 안드로이드(11 이상)', 'zh-TW': 'iPhone（iOS 16 以上）與 Android（11 以上）' },
    dazz: { en: 'iPhone (iOS 16+); no Google Play app from the same developer found', ja: 'iPhone（iOS 16 以降）。同じ開発元の Google Play 版は見つからず', ko: '아이폰(iOS 16 이상). 같은 개발사의 Google Play 앱은 찾지 못함', 'zh-TW': 'iPhone（iOS 16 以上）；Google Play 上找不到同一開發者的版本' },
    huji: { en: 'iPhone (iOS 12+) and Android', ja: 'iPhone（iOS 12 以降）と Android', ko: '아이폰(iOS 12 이상)과 안드로이드', 'zh-TW': 'iPhone（iOS 12 以上）與 Android' },
    vsco: { en: 'iPhone (iOS 15+) and Android', ja: 'iPhone（iOS 15 以降）と Android', ko: '아이폰(iOS 15 이상)과 안드로이드', 'zh-TW': 'iPhone（iOS 15 以上）與 Android' },
    bm: { en: 'iPhone (iOS 18+, A12 chip or later) and Android', ja: 'iPhone（iOS 18 以降、A12 以降）と Android', ko: '아이폰(iOS 18 이상, A12 이상)과 안드로이드', 'zh-TW': 'iPhone（iOS 18 以上、A12 以上）與 Android' },
  },
};
// ── Vietnamese (01/12/2026). Translated from the en strings above, cell by cell; keep the two in step when refreshing. ──
NS.vi = 'Trang cửa hàng không ghi';
T.vi = {
  title: 'LAM so với Dazz Cam, Huji Cam, VSCO và Blackmagic Camera — các app máy ảnh phim hoạt động thế nào',
  desc: 'So sánh LAM với bảy app máy ảnh khác về công nghệ và ý tưởng: màu phim được tạo ở đâu, khung ngắm hiện gì, quay video, chỉnh tay, LUT, Log và RAW, và LAM đang đi về đâu.',
  h1: 'LAM so với Dazz Cam, Huji Cam, VSCO và Blackmagic Camera',
  kicker: 'So sánh',
  lead: 'Cả năm app đều chạm tới "chất phim", nhưng mỗi app dựa trên một ý tưởng khác: có app quyết định màu lúc chụp, có app sau khi chụp, có app để dành cho người chỉnh màu. Trang này so sánh cách chúng hoạt động, không so độ phổ biến. Chúng tôi làm ra LAM, nên với các app khác chúng tôi chỉ nhắc lại những gì trang App Store của chính họ ghi.',
  meta: (d) => `Đã xem trang cửa hàng ngày ${d}`,
  ideaH: 'Ý tưởng đằng sau mỗi app',
  tableH: 'Chúng hoạt động thế nào',
  colFeature: '',
  rows: { where: 'Màu phim được tạo ở đâu', live: 'Khung ngắm hiện màu phim', video: 'Video', manual: 'Chỉnh tay và công cụ theo dõi', lut: 'LUT', pro: 'Log / RAW / ProRes', platform: 'Nền tảng' },
  tradeH: 'Đánh đổi kỹ thuật trong cách làm của LAM',
  trade: [
    'LAM in màu phim vào file ngay lúc bấm chụp. Đó là mục đích, nhưng cũng có nghĩa màu được quyết định khi bạn chụp. Ảnh vẫn đổi phim được về sau từ bản gốc được giữ lại; video thì không. Nếu bạn muốn quyết định mọi thứ về sau, một app chỉnh ảnh như VSCO, hoặc quay phẳng rồi chỉnh màu sau, sẽ hợp hơn.',
    'LAM quay video Log để chỉnh màu, nhưng không quay ProRes hay ProRes RAW. Cho một quy trình hậu kỳ đầy đủ, Blackmagic Camera quay được các định dạng đó.',
    'File RAW DNG chỉ được lưu trên Android.',
    'Đổi phim sau khi chụp, và LAM Lab cho ảnh đã có trong thư viện, chỉ dùng cho ảnh. Video giữ nguyên phim lúc quay.',
  ],
  futureH: 'LAM đang đi về đâu',
  futureLead: 'Những hướng nhóm LAM đang làm. Đây không phải lời hứa có ngày cụ thể, và chúng tôi không nói thay kế hoạch của các app khác.',
  future: [
    'Một bộ máy màu đọc thông tin màu của từng khung hình từ camera, để cùng một phim cho màu giống nhau dưới ánh sáng khác nhau và trên các điện thoại khác nhau.',
    'Tráng RAW trên Android nhanh hơn: trước hết dùng nhiều luồng hơn, sau đó tới GPU.',
  ],
  ctaH: 'Dùng thử LAM', ctaP: 'Tải miễn phí trên iPhone và Android.',
  ios: 'Tải trên App Store', play: 'Tải trên Google Play',
  notesH: 'Ghi chú và nguồn',
  notes: [
    'Mỗi ô của app khác nhắc lại những gì trang App Store (bản Mỹ) của app đó ghi trong phần mô tả hoặc ghi chú phiên bản vào ngày nêu ở trên. "Không ghi" nghĩa là trang không nhắc tới, không có nghĩa app không làm được.',
    'Dazz Cam, Huji Cam, VSCO và Blackmagic Camera là nhãn hiệu của chủ sở hữu tương ứng. LAM không liên kết với họ.',
    'Thấy chỗ nào đã cũ? Viết cho lam@brewkits.dev và chúng tôi sẽ sửa.',
  ],
  back: 'Về trang LAM', guides: 'Hướng dẫn',
};
IDEA.lam.vi = 'Quyết định màu trước khi bấm chụp. Đường cong, hạt và quầng sáng của phim chạy ngay trên luồng camera trực tiếp, nên khung ngắm đã hiện đúng file bạn sẽ nhận, và ảnh hay video chỉ qua một lần xử lý màu. File .cube bạn xuất ra cũng từ chính bộ máy màu đó.';
IDEA.dazz.vi = '"Giữ đơn giản, không cần chỉnh sau": nhiều định dạng phim cổ (135, 120, máy đồ chơi, phim dương bản, nửa khung, chụp lấy liền, máy dùng một lần và hơn thế) chỉ với một chạm.';
IDEA.huji.vi = 'Chụp ảnh "với cảm giác như năm 1998": một chất phim analog thay vì cả một danh mục.';
IDEA.vsco.vi = 'Chụp trước, chỉnh sau: preset và công cụ chỉnh áp dụng sau khi chụp, thay đổi hiện theo thời gian thực khi chỉnh, cùng các công cụ cho người làm nghề chụp ảnh.';
IDEA.bm.vi = '"Giống như dùng máy quay phim kỹ thuật số chuyên nghiệp": quay ProRes 10-bit chuẩn ngành và cùng làm việc với người dựng trong DaVinci Resolve qua Blackmagic Cloud.';
DATA.where.lam.vi = 'Lúc chụp, một lần xử lý màu trên luồng camera (cả ảnh và video). Ảnh đổi phim được về sau từ bản gốc được giữ lại; LAM Lab tráng ảnh từ thư viện của bạn';
DATA.where.dazz.vi = 'Lúc chụp ("không cần chỉnh sau")';
DATA.where.vsco.vi = 'Sau khi chụp, trong phần chỉnh ảnh';
DATA.where.bm.vi = 'Chủ yếu về sau, khi chỉnh màu (Log / ProRes); cũng có thể quay kèm LUT';
DATA.live.lam.vi = 'Có: màu phim, hạt và quầng sáng, đúng như sẽ được lưu';
DATA.live.vsco.vi = 'Không phải app chụp; bản chỉnh xem trước theo thời gian thực trong phần chỉnh';
DATA.live.bm.vi = 'Quay kèm LUT 3D đã nhập (ghi chú bản v3.1)';
DATA.video.lam.vi = 'Có, quay kèm màu phim';
DATA.video.dazz.vi = 'Có: định dạng kiểu 8mm, 16mm và VHS';
DATA.video.vsco.vi = 'Chỉnh video (cắt, tốc độ, màu); quay thì không ghi';
DATA.video.bm.vi = 'Apple ProRes 10-bit tới 4K';
DATA.manual.lam.vi = 'ISO, tốc độ, cân bằng trắng, phơi sáng, lấy nét; zebra, focus peaking, false colour, histogram';
DATA.manual.dazz.vi = 'ISO, tốc độ, nhiệt độ màu và tint, bù phơi sáng';
DATA.manual.vsco.vi = 'Nút chỉnh ảnh (phơi sáng, tương phản, cân bằng trắng); điều khiển lúc chụp thì không ghi';
DATA.manual.bm.vi = 'Tốc độ khung hình, góc màn trập, cân bằng trắng, ISO, focus peaking';
DATA.lut.lam.vi = 'Nhập và xuất .cube, từ chính bộ máy chỉnh màu lúc chụp';
DATA.lut.bm.vi = 'Nhập LUT 3D; có sẵn LUT Apple Log và Rec.709';
DATA.pro.lam.vi = 'Video Log; DNG trên Android; không có ProRes';
DATA.pro.bm.vi = 'ProRes, ProRes RAW, Apple Log 2 (ghi chú phiên bản)';
DATA.platform.lam.vi = 'iPhone (iOS 16 trở lên) và Android (11 trở lên)';
DATA.platform.dazz.vi = 'iPhone (iOS 16 trở lên); không thấy app Google Play của cùng nhà phát triển';
DATA.platform.huji.vi = 'iPhone (iOS 12 trở lên) và Android';
DATA.platform.vsco.vi = 'iPhone (iOS 15 trở lên) và Android';
DATA.platform.bm.vi = 'iPhone (iOS 18 trở lên, chip A12 trở lên) và Android';
// ── 05/12/2026: OldRoll, 1998 Cam and Lapse added (the three that sit next to LAM in store search for "film camera").
// Read from each app's own US App Store page on COMPARE_EXTRA_DATE; same rules as above (no ratings, prices, downloads;
// a cell the page does not cover stays "not stated"). Android was NOT checked for these three. ──
const COMPARE_EXTRA_DATE = '2026-12-05';
APPS.splice(2, 0, { id: 'oldroll', name: 'OldRoll', store: 'https://apps.apple.com/us/app/id1570093460' }, { id: 'cam1998', name: '1998 Cam', store: 'https://apps.apple.com/us/app/id1450480287' });
APPS.splice(5, 0, { id: 'lapse', name: 'Lapse', store: 'https://apps.apple.com/us/app/id1636699256' });
const X = (en, ja, ko, tw, vi) => ({ en, ja, ko, 'zh-TW': tw, vi });
IDEA.oldroll = X(
  'A film analog camera that mimics "the most realistic experience of using an actual disposable or a film camera": a set of classic camera styles (instant, fisheye, Super 8mm video and more) with "no need to edit or retouch".',
  '「本物の使い捨てカメラやフィルムカメラを使う、もっともリアルな体験」を再現するフィルムアナログカメラ。インスタント、フィッシュアイ、Super 8mm ビデオなど、クラシックなカメラのスタイルを揃え、「編集やレタッチは不要」。',
  '"실제 일회용 카메라나 필름 카메라를 쓰는 가장 현실적인 경험"을 흉내 내는 필름 아날로그 카메라. 인스턴트, 피시아이, Super 8mm 비디오 등 클래식 카메라 스타일을 갖추고 "편집이나 보정이 필요 없음".',
  '模仿「使用真正拋棄式相機或底片相機的最真實體驗」的底片類比相機：備有拍立得、魚眼、Super 8mm 攝影機等經典相機風格，「不需要編修或修圖」。',
  'Máy ảnh phim analog mô phỏng "trải nghiệm chân thực nhất khi dùng máy dùng một lần hay máy phim thật": một bộ kiểu máy cổ điển (chụp lấy liền, mắt cá, quay video Super 8mm và hơn thế), "không cần chỉnh sửa hay retouch".');
IDEA.cam1998 = X(
  'Relive "the authentic charm of vintage film" with 100+ filters (film, vintage, black & white, cinematic), a real-time filter preview, and an editor you can use after the shot.',
  '「ヴィンテージフィルムならではの味わい」を、100 種類以上のフィルター（フィルム、ヴィンテージ、白黒、シネマティック）、リアルタイムのフィルタープレビュー、撮影後に使える編集機能で再現。',
  '"빈티지 필름 특유의 매력"을 100개 이상의 필터(필름, 빈티지, 흑백, 시네마틱), 실시간 필터 미리보기, 촬영 후에 쓸 수 있는 편집기로 되살립니다.',
  '以 100 多種濾鏡（底片、復古、黑白、電影感）、即時濾鏡預覽，以及拍完後可用的編輯器，重溫「復古底片的真實魅力」。',
  'Sống lại "nét duyên chân thực của phim cổ" với hơn 100 bộ lọc (phim, cổ điển, đen trắng, điện ảnh), xem trước bộ lọc theo thời gian thực, và một trình chỉnh sửa dùng được sau khi chụp.');
IDEA.lapse = X(
  'Turn the phone into a disposable camera: "Shoot first, develop later", with memories shown back as customisable recaps.',
  'スマホを使い捨てカメラに。「まず撮って、あとで現像」。思い出はカスタマイズできるまとめとして見返せます。',
  '폰을 일회용 카메라로. "먼저 찍고, 나중에 현상". 추억은 직접 꾸밀 수 있는 요약으로 다시 볼 수 있습니다.',
  '把手機變成拋棄式相機：「先拍，之後再沖洗」，回憶會以可自訂的回顧形式重現。',
  'Biến điện thoại thành máy dùng một lần: "Chụp trước, tráng sau", ký ức được xem lại dưới dạng bản tổng hợp tùy chỉnh.');
DATA.where.oldroll = X('At capture ("you don\'t need to edit or retouch the photo")', '撮影時（「写真を編集・レタッチする必要はありません」）', '촬영 시 ("사진을 편집하거나 보정할 필요 없음")', '拍攝當下（「不需要編修或修圖」）', 'Lúc chụp ("không cần chỉnh sửa hay retouch ảnh")');
DATA.where.cam1998 = X('At capture, with a real-time filter preview; an editor can adjust the photo afterwards', '撮影時（リアルタイムのフィルタープレビュー付き）。撮影後に編集機能で調整も可', '촬영 시 (실시간 필터 미리보기). 촬영 후 편집기로 조정도 가능', '拍攝當下（附即時濾鏡預覽）；拍完後也可用編輯器調整', 'Lúc chụp, có xem trước bộ lọc theo thời gian thực; sau đó có thể chỉnh ảnh bằng trình chỉnh sửa');
DATA.live.cam1998 = X('Yes: a "real-time filter preview"', 'あり：「リアルタイムのフィルタープレビュー」', '있음: "실시간 필터 미리보기"', '有：「即時濾鏡預覽」', 'Có: "xem trước bộ lọc theo thời gian thực"');
DATA.video.oldroll = X('Yes: a Super 8mm video camera is among its styles', 'あり：Super 8mm ビデオカメラがスタイルのひとつ', '있음: Super 8mm 비디오 카메라가 스타일 중 하나', '有：Super 8mm 攝影機是其中一種風格', 'Có: máy quay Super 8mm là một trong các kiểu');
DATA.video.cam1998 = X('Retro effects for videos; whether it records with them live is not stated', '動画向けのレトロ効果。録画しながら適用できるかは記載なし', '영상용 레트로 효과. 녹화하면서 적용되는지는 기재 없음', '提供影片用的復古效果；是否能邊錄邊套用未載明', 'Có hiệu ứng cổ điển cho video; có áp khi đang quay hay không thì không ghi');
DATA.platform.oldroll = X('iPhone (iOS 15+); Android not checked', 'iPhone（iOS 15 以降）。Android は未確認', '아이폰(iOS 15 이상). 안드로이드는 확인하지 않음', 'iPhone（iOS 15 以上）；Android 未查證', 'iPhone (iOS 15 trở lên); Android chưa kiểm tra');
DATA.platform.cam1998 = X('iPhone (iOS 15.6+); Android not checked', 'iPhone（iOS 15.6 以降）。Android は未確認', '아이폰(iOS 15.6 이상). 안드로이드는 확인하지 않음', 'iPhone（iOS 15.6 以上）；Android 未查證', 'iPhone (iOS 15.6 trở lên); Android chưa kiểm tra');
DATA.platform.lapse = X('iPhone (iOS 17+); Android not checked', 'iPhone（iOS 17 以降）。Android は未確認', '아이폰(iOS 17 이상). 안드로이드는 확인하지 않음', 'iPhone（iOS 17 以上）；Android 未查證', 'iPhone (iOS 17 trở lên); Android chưa kiểm tra');
// Page-level strings: eight apps now, new names in title / h1 / trademark note, plus a dated note for the added apps.
const COUNT = { en: ['five', 'eight'], ja: ['5つ', '8つ'], ko: ['다섯', '여덟'], 'zh-TW': ['五款', '八款'], vi: ['năm', 'tám'] };
const EXTRA_NOTE = {
  en: 'OldRoll, 1998 Cam and Lapse were read on ' + COMPARE_EXTRA_DATE + '; the other apps on the date at the top. For these three, only the US App Store page was read; Android was not checked.',
  ja: 'OldRoll、1998 Cam、Lapse は ' + COMPARE_EXTRA_DATE + ' に確認し、ほかのアプリは冒頭の日付に確認しました。この3つは米国 App Store ページだけを読んでおり、Android は確認していません。',
  ko: 'OldRoll, 1998 Cam, Lapse는 ' + COMPARE_EXTRA_DATE + '에, 나머지 앱은 맨 위의 날짜에 확인했습니다. 이 세 앱은 미국 App Store 페이지만 읽었고 안드로이드는 확인하지 않았습니다.',
  'zh-TW': 'OldRoll、1998 Cam、Lapse 查詢於 ' + COMPARE_EXTRA_DATE + '，其他 App 查詢於頁首所列日期。這三款只查了美國 App Store 頁面，未查證 Android。',
  vi: 'OldRoll, 1998 Cam và Lapse được xem ngày ' + COMPARE_EXTRA_DATE + '; các app còn lại vào ngày nêu ở đầu trang. Với ba app này chỉ xem trang App Store bản Mỹ, chưa kiểm tra Android.',
};
for (const L of Object.keys(T)) {
  const t = T[L];
  const names = (s) => s.replace(/Dazz Cam([・、]|, )Huji Cam/, (m, sep) => `Dazz Cam${sep}OldRoll${sep}1998 Cam${sep}Huji Cam${sep}Lapse`);
  t.h1 = names(t.h1);
  // <title> stays under ~60 characters (the long list of names is in the h1); the 05/12 first version was 86-123.
  t.title = { en: 'LAM vs 7 film camera apps — how they work', ja: 'LAM と他のフィルムカメラアプリ7本：しくみの比較', ko: 'LAM vs 필름카메라 앱 7개: 작동 방식 비교', 'zh-TW': 'LAM 與 7 款底片相機 App：原理比較', vi: 'LAM so với 7 app máy ảnh phim: cách hoạt động' }[L];
  t.notes = t.notes.map((n) => names(n));
  t.notes.splice(1, 0, EXTRA_NOTE[L]);
  for (const k of ['desc', 'lead']) t[k] = t[k].replace(COUNT[L][0], COUNT[L][1]);
}
const ROWS = ['where', 'live', 'video', 'manual', 'lut', 'pro', 'platform'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function render(p) {
  const L = p.code, t = T[L], url = BASE + p.file;
  const iosHref = `https://apps.apple.com/app/id6773256954?pt=127982276&amp;ct=website_cmp_${p.tok}&amp;mt=8`;
  const playHref = `https://play.google.com/store/apps/details?id=dev.brewkits.lam&amp;referrer=utm_source%3Dwebsite%26utm_medium%3Dcompare%26utm_campaign%3Dcompare_${p.tok}`;
  const alt = PAGES.map((q) => `<link rel="alternate" hreflang="${q.hreflang}" href="${BASE + q.file}">`).join('\n') +
    `\n<link rel="alternate" hreflang="x-default" href="${BASE}compare.html">`;
  const langLinks = PAGES.filter((q) => q.code !== L).map((q) => `<a href="${q.file}" hreflang="${q.hreflang}">${{ en: 'English', ja: '日本語', ko: '한국어', 'zh-TW': '繁體中文', vi: 'Tiếng Việt' }[q.code]}</a>`).join(' · ');
  const home = { en: './', ja: 'ja.html', ko: 'ko.html', 'zh-TW': 'zh-tw.html', vi: './?lang=vi' }[L];

  const head = `<tr><th scope="col">${esc(t.colFeature)}</th>${APPS.map((a) => `<th scope="col"${a.id === 'lam' ? ' class="us"' : ''}>${esc(a.name)}</th>`).join('')}</tr>`;
  const body = ROWS.map((row) => {
    const tds = APPS.map((a) => {
      const c = DATA[row][a.id];
      const cls = a.id === 'lam' ? ' class="us"' : (c ? '' : ' class="ns"');
      return `<td${cls}>${esc(c ? c[L] : NS[L])}</td>`;
    }).join('');
    return `<tr><th scope="row">${esc(t.rows[row])}</th>${tds}</tr>`;
  }).join('\n');

  const ld = {
    '@context': 'https://schema.org', '@type': 'WebPage', name: t.h1, url, inLanguage: L,
    dateModified: COMPARE_DATE, about: { '@type': 'MobileApplication', name: 'LAM · Film Camera & Cinema', url: BASE },
    publisher: { '@type': 'Organization', name: 'Brewkits', url: 'https://brewkits.dev' },
  };

  return `<!DOCTYPE html>
<html lang="${L}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="index,follow">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<link rel="canonical" href="${url}">
${alt}
<meta property="og:title" content="${esc(t.h1)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:type" content="article">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${BASE}img/og/${p.file.replace(/\.html$/, '.jpg')}">
<meta name="twitter:card" content="summary_large_image">
<meta name="apple-itunes-app" content="app-id=6773256954">
<link rel="icon" href="icon-1024.png">
<script src="/lam/read-theme.js"></script>
<link rel="stylesheet" href="/lam/read-theme.css">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<!-- Generated by tools/lam-site/build_compare_pages.js — edit the generator, not this file. -->
<style>
  :root{--bg:#0b0907;--fg:#f4efe6;--muted:#a8a095;--line:#2a251f;--gold:#d4a64a;--card:#14110d}
  *{box-sizing:border-box}
  html{-webkit-text-size-adjust:100%}
  body{margin:0;background:var(--bg);color:var(--fg);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Hiragino Sans','Apple SD Gothic Neo','PingFang TC',sans-serif;line-height:1.7;font-size:16.5px}
  .wrap{max-width:1080px;margin:0 auto;padding:56px 20px 88px}
  .kicker{font-size:13px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold);font-weight:600;margin:0 0 10px}
  .kicker a{color:var(--gold)}
  h1{font-size:clamp(28px,5vw,42px);line-height:1.15;margin:0 0 10px;letter-spacing:-.01em}
  .meta{color:var(--muted);font-size:13.5px;margin:0 0 28px}
  .lead{font-size:18px;color:#e2dbd0;max-width:760px}
  h2{font-size:22px;margin:48px 0 14px}
  a{color:var(--gold)}
  .idea{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
  .idea div{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;font-size:15px;color:#ddd5c9}
  .idea div.us{border-color:var(--gold)}
  .idea b{display:block;color:var(--fg);margin-bottom:4px}
  .scroll{overflow-x:auto;border:1px solid var(--line);border-radius:12px}
  table{border-collapse:collapse;width:100%;min-width:860px;font-size:14.5px}
  th,td{padding:11px 12px;border-bottom:1px solid var(--line);vertical-align:top;text-align:left}
  thead th{background:#1a1611;font-size:14px}
  tbody th{color:var(--fg);font-weight:600;width:150px;background:#110e0b;position:sticky;left:0;z-index:1}
  thead th:first-child{position:sticky;left:0;z-index:2}
  th.us,td.us{background:rgba(212,166,74,.08)}
  thead th.us{color:var(--gold)}
  td.ns{color:var(--muted);font-style:italic}
  ul{padding-left:20px} li{margin:7px 0;color:#e2dbd0}
  .note{color:var(--muted);font-size:14.5px}
  .cta{background:var(--card);border:1px solid var(--gold);border-radius:14px;padding:22px;margin-top:40px}
  .cta p{margin:6px 0 16px}
  .btn{display:inline-block;padding:11px 18px;border-radius:10px;margin:0 8px 8px 0;font-weight:600;text-decoration:none}
  .btn.p{background:var(--gold);color:#1a1307}
  .btn.s{border:1px solid var(--gold);color:var(--gold)}
  .notes li{font-size:14px;color:var(--muted)}
  footer{margin-top:44px;color:var(--muted);font-size:14px}
  footer a{color:var(--muted)}
</style>
</head>
<body>
<div class="wrap">
  <p class="kicker"><a href="${home}">LAM</a> · ${esc(t.kicker)}</p>
  <h1>${esc(t.h1)}</h1>
  <p class="meta">${esc(t.meta(COMPARE_DATE))}</p>
  <p class="lead">${esc(t.lead)}</p>

  <h2>${esc(t.ideaH)}</h2>
  <div class="idea">
${APPS.map((a) => `    <div${a.id === 'lam' ? ' class="us"' : ''}><b>${esc(a.name)}</b>${esc(IDEA[a.id][L])}</div>`).join('\n')}
  </div>

  <h2>${esc(t.tableH)}</h2>
  <div class="scroll"><table>
<thead>${head}</thead>
<tbody>
${body}
</tbody>
</table></div>

  <h2>${esc(t.tradeH)}</h2>
  <ul>
${t.trade.map((w) => `    <li>${esc(w)}</li>`).join('\n')}
  </ul>

  <h2>${esc(t.futureH)}</h2>
  <p class="note">${esc(t.futureLead)}</p>
  <ul>
${t.future.map((w) => `    <li>${esc(w)}</li>`).join('\n')}
  </ul>

  <div class="cta">
    <h2 style="margin:0">${esc(t.ctaH)}</h2>
    <p>${esc(t.ctaP)}</p>
    <a class="btn p" href="${iosHref}">${esc(t.ios)}</a>
    <a class="btn s" href="${playHref}">${esc(t.play)}</a>
  </div>

  <h2>${esc(t.notesH)}</h2>
  <ul class="notes">
${t.notes.map((n) => `    <li>${esc(n)}</li>`).join('\n')}
    <li>${APPS.map((a) => `<a href="${a.store}" rel="nofollow">${esc(a.name)}</a>`).join(' · ')}</li>
  </ul>

  <footer><a href="${home}">${esc(t.back)}</a> · <a href="${L === 'vi' ? 'guides/' : 'guides/en/'}">${esc(t.guides)}</a> · ${langLinks}</footer>
</div>
<script src="telemetry/lam-telemetry.js" defer></script>
</body>
</html>
`;
}

for (const p of PAGES) {
  const html = render(p);
  fs.writeFileSync(path.join(LAM, p.file), html);
  console.log(`${p.file}: ${html.length} bytes`);
}
