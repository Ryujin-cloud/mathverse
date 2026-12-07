import { eventBus } from './event-bus.js';
const state = { route: 'dashboard', theme: 'dark', profile: { name: 'Learner' } };
export const appState = {
  get(key) { return structuredClone(state[key]); },
  set(key, value) { state[key] = value; eventBus.emit('state:changed', { key, value: structuredClone(value) }); },
  snapshot() { return structuredClone(state); }
};
