/* Cloning To Do service worker — GitHub Pages-safe, network-first with offline fallback. */
'use strict';

const CACHE_NAME = 'cloning-to-do';
const APP_FILES = [
  'index.html',
  'manifest.webmanifest',
  'icon-180.png',
  'icon-192.svg'
];

const SCOPE_URL = new URL(self.registration.scope);
const INDEX_URL = new URL('index.html', SCOPE_URL).href;
const APP_URLS = new Set(APP_FILES.map(path => new URL(path, SCOPE_URL).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Cache files independently: a missing optional icon must not prevent the
    // worker from installing or the online site from loading.
    await Promise.all(APP_FILES.map(async path => {
      const url = new URL(path, SCOPE_URL).href;
      try {
        const response = await fetch(url, { cache: 'no-cache' });
        if (response.ok && response.type === 'basic') {
          await cache.put(url, response);
        }
      } catch (_) {
        // Offline or an optional asset is unavailable; continue installation.
      }
    }));

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys
      .filter(key => key.startsWith('kosku-shell-') && key !== CACHE_NAME)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== SCOPE_URL.origin || !url.href.startsWith(SCOPE_URL.href)) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response.ok && response.type === 'basic') {
          await cache.put(INDEX_URL, response.clone());
        }
        if (response.ok) return response;
        return (await cache.match(INDEX_URL)) || response;
      } catch (_) {
        return (await cache.match(INDEX_URL)) || Response.error();
      }
    })());
    return;
  }

  // Only maintain a small, known shell cache. Other requests use the browser's
  // normal network path and are never cached by this worker.
  if (!APP_URLS.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        await cache.put(url.href, response.clone());
      }
      if (response.ok) return response;
      return (await cache.match(url.href)) || response;
    } catch (_) {
      return (await cache.match(url.href)) || Response.error();
    }
  })());
});
