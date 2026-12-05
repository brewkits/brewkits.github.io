/**
 * Single source of truth for the BrewKits library list (home page, /libraries, /libraries/<slug>, /sponsors).
 *
 * Every field below was read from the library's own repository README / pubspec / LICENSE on CHECKED_ON.
 * Rules for editing: no performance or usage numbers without a public source; no hard-coded "latest version"
 * (the registry link is the source of truth); summaries paraphrase the README, they do not extend it.
 */
export const CHECKED_ON = '2026-12-05';
/** The one public contact address confirmed in use on brewkits.dev (LAM privacy page). Change here if a general address is created. */
export const CONTACT_EMAIL = 'lam@brewkits.dev';

export type Library = {
  slug: string;
  name: string;
  platform: 'Flutter' | 'Dart' | 'Kotlin Multiplatform';
  summary: string;
  repo: string;
  /** Package registry page (pub.dev or Maven Central) where the current version is shown. */
  registry: {label: string; url: string};
  license: 'MIT' | 'Apache-2.0';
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
      'Type-safe permission management for Kotlin Multiplatform on Android, iOS and Browser, usable from ViewModels, with optional Compose dialogs.',
    repo: 'https://github.com/brewkits/Grant',
    registry: {label: 'Maven Central: grant-core', url: 'https://central.sonatype.com/artifact/dev.brewkits/grant-core'},
    license: 'Apache-2.0',
    install: {
      language: 'kotlin',
      code: 'implementation(platform("dev.brewkits:grant-bom:<version>"))\nimplementation("dev.brewkits:grant-core")\nimplementation("dev.brewkits:grant-compose") // optional: Material 3 dialogs',
      note: KMP_NOTE,
    },
    highlights: [
      'Requests permissions from a ViewModel with a suspending call',
      'Handles Android process death and iOS Info.plist checks',
      'Optional Compose Multiplatform rationale and settings dialogs',
    ],
  },
  {
    slug: 'kmpworkmanager',
    name: 'kmpworkmanager',
    platform: 'Kotlin Multiplatform',
    summary: 'Background task scheduling for Kotlin Multiplatform, covering Android WorkManager and iOS background tasks.',
    repo: 'https://github.com/brewkits/kmpworkmanager',
    registry: {label: 'Maven Central: kmpworkmanager', url: 'https://central.sonatype.com/artifact/dev.brewkits/kmpworkmanager'},
    license: 'Apache-2.0',
    install: {
      language: 'kotlin',
      code: 'commonMain.dependencies {\n    implementation("dev.brewkits:kmpworkmanager:<version>")\n    // Optional, Ktor 3 HTTP workers:\n    implementation("dev.brewkits:kmpworkmanager-http:<version>")\n}',
      note: KMP_NOTE,
    },
    highlights: [
      'One API for scheduling work on Android and iOS',
      'Core artifact has no Ktor dependency; HTTP workers are a separate artifact',
      'Migration notes for the v3 change are in the repository',
    ],
  },
  {
    slug: 'krelay',
    name: 'KRelay',
    platform: 'Kotlin Multiplatform',
    summary:
      'Dispatches UI commands such as toasts, navigation and permission prompts from shared ViewModels to Android, iOS, Desktop JVM and Web, buffered until the UI is ready.',
    repo: 'https://github.com/brewkits/KRelay',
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
      'A Flutter HTML renderer built on a single custom render object, with CSS float layout, text selection, CJK and furigana support, and a flutter_html compatibility import.',
    repo: 'https://github.com/brewkits/hyper_render',
    registry: {label: 'pub.dev: hyper_render', url: 'https://pub.dev/packages/hyper_render'},
    license: 'MIT',
    install: {language: 'bash', code: 'flutter pub add hyper_render'},
    highlights: [
      'Drop-in import path for projects migrating from flutter_html',
      'CSS float layout and text selection in one render object',
      'Live web playground linked from the README',
    ],
  },
];

export const bySlug = (slug: string): Library | undefined => LIBRARIES.find((l) => l.slug === slug);
