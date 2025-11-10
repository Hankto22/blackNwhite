/// <reference lib="webworker" />

declare const self: ServiceWorkerGlobalScope;

self.addEventListener('push', event => {
  const data = event.data?.json();
  self.registration.showNotification(data.title, {
    body: data.message,
    icon: '/logo.png',
  });
});

export async function sendPushNotification(userId: string, title: string, message: string) {
  // Stub: integrate with OneSignal or Firebase later
  console.log(`Push to ${userId}: ${title} - ${message}`);
}

