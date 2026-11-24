/**
 * Demo workspace data layer.
 *
 * The /demo workspace runs entirely in the visitor's browser: the fictional sample plant is kept in
 * localStorage so changes survive a refresh. Nothing is sent to a server. This is a demonstration
 * store only — it is not secure or shared persistence.
 */
import { seedWorkspace } from "../data/product-data.js";

const KEY = "vq.workspace.v1";
const PROFILE_KEY = "vq.profile.v1";

const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};

export function createStore() {
  return {
    mode: "local",
    async load() { return ls.get(KEY) || this.reset(); },
    async save(data) {
      if (!ls.set(KEY, data)) throw new Error("This browser blocked local storage, so changes can't be kept.");
      return data;
    },
    reset() { const d = seedWorkspace(); ls.set(KEY, d); return d; },
    async loadProfile() { return ls.get(PROFILE_KEY); },
    async saveProfile(p) { ls.set(PROFILE_KEY, p); return p; },
    clearLocal() { ls.del(KEY); ls.del(PROFILE_KEY); },
  };
}
