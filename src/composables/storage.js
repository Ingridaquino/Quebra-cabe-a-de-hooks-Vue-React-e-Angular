// localStorage pode não existir (iframes, modo privado): nunca deixa a página quebrar
export const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch { /* ignora */ }
  },
};
