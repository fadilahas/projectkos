/* KosKu offline cache. Keeps only the app shell and same-origin assets; no location APIs,
   analytics, telemetry, or third-party requests are used here. */
'use strict';

const CACHE_NAME = 'kosku-shell-v1';
const BASE_URL = new URL('./', self.registration.scope);
const APP_URL = new URL('./index.html', BASE_URL).href;
const SHELL_URLS = [
  BASE_URL.href,
  APP_URL,
  new URL('./manifest.webmanifest', BASE_URL).href,
  new URL('./icon-180.png', BASE_URL).href,
  new URL('./icon.svg', BASE_URL).href
];
const SHELL_SET = new Set(SHELL_URLS);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith('kosku-shell-') && key !== CACHE_NAME)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(async () =>
        (await caches.match(request, { ignoreSearch: true })) ||
        (await caches.match(APP_URL)) ||
        Response.error()
      )
    );
    return;
  }

  if (!SHELL_SET.has(url.href)) return;
  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
