'use client';

const USER_ID_STORAGE_KEY = 'bhagyashreeai_user_id';

export function getOrCreateUserId() {
  const existingUserId = window.localStorage.getItem(USER_ID_STORAGE_KEY);

  if (existingUserId) {
    return existingUserId;
  }

  const newUserId = `user-${crypto.randomUUID()}`;
  window.localStorage.setItem(USER_ID_STORAGE_KEY, newUserId);
  return newUserId;
}

export function getStoredUserId() {
  return window.localStorage.getItem(USER_ID_STORAGE_KEY);
}
