/**
 * Single source of truth for the BrewKits library list (home page, /libraries, /libraries/<slug>, /sponsors).
 *
 * Every field below was read from the library's own repository (README, build files, pubspec, LICENSE) on CHECKED_ON;
 * `targets` and `requirements` come from the build files of the local clones, not only from the README.
 * Rules for editing: no performance or usage numbers without a public source; no hard-coded "latest version"
 * (the registry link is the source of truth); summaries paraphrase the README, they do not extend it.
 */
export const CHECKED_ON = '2027-01-02';
/** Public contact address for libraries, security reports and general questions (given by the founder, 05/12/2026). */
export const CONTACT_EMAIL = 'datacenter111@gmail.com';

export type Library = {
  slug: string;
  name: string;
  platform: 'Flutter' | 'Dart' | 'Kotlin Multiplatform';
  summary: string;
  repo: string;
  /** Optional dedicated documentation portal URL (e.g. kmpworkmanager.brewkits.dev). */
  docsUrl?: string;
  /** Optional hosted API reference URL (e.g. Dokka HTML). */
  apiUrl?: string;
  /** Package registry page (pub.dev or Maven Central) where the current version is shown. */
  registry: {label: string; url: string};
  license: 'MIT' | 'Apache-2.0';
  /** Platforms the published artifacts target, read from the build files. */
  targets: string;
  /** Minimum platform versions declared in the build files, when declared. */
  requirements?: string;
  install: {language: 'bash' | 'kotlin'; code: string; note?: string};
  highlights: string[];
};

const KMP_NOTE = 'Replace <version> with the current release shown on Maven Central.';

export const LIBRARIES: Library[] = [
  {
    slug: 'grant',
    name: 'Grant',
    platform: 'Kotlin Multiplatform',
    summary:
      'Type-safe permission management for Kotlin Multiplatform on Android, iOS and Browser, usable from ViewModels, with optional Compose dialogs on Android and iOS.',
    repo: 'https://github.com/brewkits/Grant',
    targets: 'grant-core: Android, iOS, JVM, Browser (JS and Wasm). grant-compose and the optional permission modules: Android and iOS only. grant-desktop is a preview.',
    requirements: 'Android minSdk 26, iOS 13+',
    registry: {label: 'Maven Central: grant-core', url: 'https://central.sonatype.com/artifact/dev.brewkits/grant-core'},
    license: 'Apache-2.0',
    install: {
      language: 'kotlin',
      code: 'implementation(platform("dev.brewkits:grant-bom:<version>"))\nimplementation("dev.brewkits:grant-core")\nimplementation("dev.brewkits:grant-compose") // optional: Material 3 dialogs',
      note: KMP_NOTE,
    },
    highlights: [
      'Requests permissions from a ViewModel with a suspending call and no Activity or Fragment reference',
      'Opt-in per-permission iOS modules so unused privacy frameworks are never linked; grant-core declares zero <uses-permission> entries',
      'Handles Android process death (SavedStateHandle), iOS Info.plist checks, and optional Compose Material 3 dialogs',
    ],
  },
  {
    slug: 'kmpworkmanager',
    name: 'kmpworkmanager',
    platform: 'Kotlin Multiplatform',
    summary:
      'Background task scheduling for Kotlin Multiplatform over Android WorkManager and iOS BGTaskScheduler, including one-off, periodic, exact and crash-resilient chained jobs.',
    repo: 'https://github.com/brewkits/kmpworkmanager',
    docsUrl: 'https://kmpworkmanager.brewkits.dev',
    apiUrl: 'https://kmpworkmanager.brewkits.dev/api/',
    targets: 'Android and iOS. No desktop or web target.',
    requirements: 'Android minSdk 26 (compileSdk 35+), iOS 15+',
    registry: {label: 'Maven Central: kmpworkmanager', url: 'https://central.sonatype.com/artifact/dev.brewkits/kmpworkmanager'},
    license: 'Apache-2.0',
    install: {
      language: 'kotlin',
      code: 'commonMain.dependencies {\n    implementation("dev.brewkits:kmpworkmanager:<version>")\n    implementation("dev.brewkits:kmpworker-annotations:<version>") // optional: @Worker KSP\n    // Optional, Ktor 3 HTTP workers:\n    implementation("dev.brewkits:kmpworkmanager-http:<version>")\n}',
      note: KMP_NOTE,
    },
    highlights: [
      'Featured in the official Kotlin Multiplatform documentation (Background tasks)',
      'One API for scheduling one-off, periodic, exact and chained work on Android (WorkManager 2.10.5) and iOS (2-ID Master Dispatcher + BGTaskScheduler)',
      'Task chains persist step progress in a CRC32-verified binary queue with adaptive iOS time-budget guards and resume from the interrupted step across process death',
      'Core artifact has zero Ktor and zero DI dependencies; Ktor 3 HTTP workers (SSRF guard, HMAC-SHA256, 401 refresh, SPKI TLS pinning), KSP factory codegen (kmpworker-ksp) and test helpers (kmpworker-testing) ship separately',
    ],
  },
  {
    slug: 'krelay',
    name: 'KRelay',
    platform: 'Kotlin Multiplatform',
    summary:
      'Dispatches UI commands such as toasts, navigation and permission prompts from shared ViewModels to Android, iOS, Desktop JVM and Web (Wasm), buffered until the UI is ready.',
    repo: 'https://github.com/brewkits/KRelay',
    targets: 'Android, iOS, Desktop JVM and Web (Kotlin/Wasm; no classic Kotlin/JS target).',
    requirements: 'Android minSdk 24',
    registry: {label: 'Maven Central: krelay', url: 'https://central.sonatype.com/artifact/dev.brewkits/krelay'},
    license: 'Apache-2.0',
    install: {
      language: 'kotlin',
      code: 'api(platform("dev.brewkits:krelay-bom:<version>"))\nimplementation("dev.brewkits:krelay")\nimplementation("dev.brewkits:krelay-compose") // optional',
      note: KMP_NOTE,
    },
    highlights: [
      'Buffers events until a platform implementation is attached',
      'Delivers on the main thread, without holding an Activity or UIViewController',
      'Design rationale ("state is for seeing, event is for running") is documented in the repository',
    ],
  },
  {
    slug: 'native-workmanager',
    name: 'native_workmanager',
    platform: 'Flutter',
    summary:
      'Background tasks for Flutter that run in native Kotlin and Swift workers without starting the Flutter engine; the README lists 25+ built-in workers.',
    repo: 'https://github.com/brewkits/native_workmanager',
    targets: 'Android and iOS only.',
    requirements: 'Android 8.0+ (minSdk 26), iOS 14.0+, Flutter 3.47+ (Dart 3.6+)',
    registry: {label: 'pub.dev: native_workmanager', url: 'https://pub.dev/packages/native_workmanager'},
    license: 'MIT',
    install: {language: 'bash', code: 'flutter pub add native_workmanager'},
    highlights: [
      'Task chains: download, process, upload as one chained request',
      'Workers run natively on Android 8.0+ and iOS 14.0+ (per the README)',
      'Built-in HTTP, file, image and encryption workers',
    ],
  },
  {
    slug: 'flutter-debounce-throttle',
    name: 'flutter_debounce_throttle',
    platform: 'Flutter',
    summary:
      'Debounce, throttle, token-bucket rate limiting and async concurrency control for Flutter and Dart; results report whether an action ran or was dropped.',
    repo: 'https://github.com/brewkits/flutter_debounce_throttle',
    targets: 'Android, iOS, web, macOS, Windows and Linux.',
    registry: {label: 'pub.dev: flutter_debounce_throttle', url: 'https://pub.dev/packages/flutter_debounce_throttle'},
    license: 'MIT',
    install: {language: 'bash', code: 'flutter pub add flutter_debounce_throttle'},
    highlights: [
      'Result types make dropped calls explicit instead of silent',
      'Lifecycle-aware widgets; separate Hooks and Riverpod packages in the same repository',
      'Pure Dart core usable without Flutter (see dart_debounce_throttle)',
    ],
  },
  {
    slug: 'dart-debounce-throttle',
    name: 'dart_debounce_throttle',
    platform: 'Dart',
    summary: 'Debounce, throttle and rate limiting for Dart servers and CLI tools, with no Flutter dependency.',
    repo: 'https://github.com/brewkits/flutter_debounce_throttle/tree/main/packages/dart_debounce_throttle',
    targets: 'Pure Dart (servers, CLI tools); depends only on the meta package.',
    registry: {label: 'pub.dev: dart_debounce_throttle', url: 'https://pub.dev/packages/dart_debounce_throttle'},
    license: 'MIT',
    install: {language: 'bash', code: 'dart pub add dart_debounce_throttle'},
    highlights: [
      'Lives in the flutter_debounce_throttle monorepo (packages/dart_debounce_throttle)',
      'Token bucket, batch processing and async concurrency control',
      'No Flutter dependency',
    ],
  },
  {
    slug: 'hyper-render',
    name: 'hyper_render',
    platform: 'Flutter',
    summary:
      'A Flutter layout engine that renders HTML, Markdown and Quill Delta in a single custom RenderObject, with CSS float layout, text selection, CJK and furigana support, real-time AI/LLM token streaming, and a flutter_html compatibility import.',
    repo: 'https://github.com/brewkits/hyper_render',
    targets: 'Android, iOS, web, macOS, Windows and Linux.',
    requirements: 'Flutter 3.10+ (Dart 3.5+)',
    registry: {label: 'pub.dev: hyper_render', url: 'https://pub.dev/packages/hyper_render'},
    license: 'MIT',
    install: {language: 'bash', code: 'flutter pub add hyper_render'},
    highlights: [
      'Single-RenderObject CSS float, flexbox, grid, table layout and cross-document text selection with XSS sanitization on by default',
      'Real-time AI/LLM streaming controller (HyperStreamingController) with transient syntax repair',
      'Drop-in compatibility import for projects migrating from flutter_html, plus a live web playground',
    ],
  },
];

export const bySlug = (slug: string): Library | undefined => LIBRARIES.find((l) => l.slug === slug);
