/**
 * Single source of truth for the BrewKits starter templates (home page and /libraries).
 *
 * A template is a repository to start an app from, not a package to add: it has no registry page.
 * Same rules as libraries.ts: facts come from the template's own README and build files on
 * TEMPLATES_CHECKED_ON, and summaries do not extend them.
 */
export const TEMPLATES_CHECKED_ON = '2026-12-28';

export type Template = {
  name: string;
  platform: 'Flutter' | 'Kotlin Multiplatform';
  summary: string;
  repo: string;
  license: 'Apache-2.0';
  /** A page of its own on this site, when it has one. */
  page?: string;
};

export const TEMPLATES: Template[] = [
  {
    name: 'flutter-enterprise-template',
    platform: 'Flutter',
    summary:
      'Starting point for commercial Flutter apps on Android and iOS: an encrypted offline outbox that sends each write once, token refresh, guest mode, biometric login, certificate pinning and subscriptions. Firebase, Sentry and freeRASP are optional packages.',
    repo: 'https://github.com/brewkits/flutter-enterprise-template',
    license: 'Apache-2.0',
  },
  {
    name: 'kmp-enterprise-template',
    platform: 'Kotlin Multiplatform',
    summary:
      'Modular Kotlin Multiplatform foundation for Android and iOS apps with shared Compose UI: api/impl feature boundaries checked by the build, MVI, Ktor with token refresh and certificate pinning, SQLCipher and a hardware-backed app lock.',
    repo: 'https://github.com/brewkits/kmp-enterprise-template',
    license: 'Apache-2.0',
    page: 'https://brewkits.dev/kmp-enterprise-template/',
  },
];
