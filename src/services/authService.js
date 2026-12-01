import { supabase } from './supabase';

export function signUp(email, password, name = '') {
  return supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: { data: { name: name.trim() } },
  });
}

export function signIn(email, password) {
  return supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });
}

export function getCurrentUser() {
  return supabase.auth.getUser().then(({ data, error }) => ({ user: data?.user ?? null, error }));
}

export function signOut() {
  return supabase.auth.signOut();
}
