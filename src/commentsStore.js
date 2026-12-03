// Comments are stored permanently in Supabase when VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set
// (see README). Without them, comments fall back to this browser's localStorage only.
const URL = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const LOCAL_KEY = 'arcon-comments';
export const isShared = Boolean(URL && KEY);
const headers = { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' };

export async function loadComments() {
  if (isShared) {
    const res = await fetch(`${URL}/rest/v1/comments?select=id,name,rating,message,created_at&order=created_at.desc&limit=50`, { headers });
    if (!res.ok) throw new Error('load failed');
    return res.json();
  }
  try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]'); } catch { return []; }
}

export async function addComment({ name, rating, message }) {
  const clean = { name: name.slice(0, 40), rating, message: message.slice(0, 500) };
  if (isShared) {
    const res = await fetch(`${URL}/rest/v1/comments`, { method: 'POST', headers: { ...headers, Prefer: 'return=representation' }, body: JSON.stringify(clean) });
    if (!res.ok) throw new Error('save failed');
    return (await res.json())[0];
  }
  const saved = { id: String(Date.now()), ...clean, created_at: new Date().toISOString() };
  try { localStorage.setItem(LOCAL_KEY, JSON.stringify([saved, ...JSON.parse(localStorage.getItem(LOCAL_KEY) || '[]')].slice(0, 100))); } catch { /* storage unavailable */ }
  return saved;
}
