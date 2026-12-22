import { describe, expect, it } from 'vitest';
import { GameStore } from '../src/core/store';
import { getVisibleChatMessages } from '../src/systems/chatPreview';

function createMemoryStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, v);
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
  };
}

describe('core/store & chatPreview', () => {
  it('enforces age gate, persists state, and processes taps + upgrades', () => {
    const storage = createMemoryStorage();
    const store = new GameStore(storage);

    expect(store.getState().ageVerified).toBe(false);
    store.confirmAgeGate();
    expect(store.getState().ageVerified).toBe(true);

    for (let i = 0; i < 20; i++) {
      store.tapStream(false);
    }
    expect(store.getState().coins).toBeGreaterThanOrEqual(20);
    expect(store.getState().hypeModeRemainingSec).toBeGreaterThan(0);

    const bought = store.buyUpgrade('u_duct_mic');
    expect(bought).toBe(true);
    expect(store.getState().upgrades.u_duct_mic).toBe(1);

    // Reload from same storage
    const reloaded = new GameStore(storage);
    expect(reloaded.getState().ageVerified).toBe(true);
    expect(reloaded.getState().upgrades.u_duct_mic).toBe(1);
  });

  it('pauses passive tick while Boss Key is active', () => {
    const storage = createMemoryStorage();
    const store = new GameStore(storage);
    store.confirmAgeGate();
    for (let i = 0; i < 30; i++) store.tapStream(false);
    store.buyUpgrade('u_desk_lamp');
    const before = store.getState().coins;

    store.toggleBossKey(true);
    store.tick(5);
    expect(store.getState().coins).toBe(before);

    store.toggleBossKey(false);
    store.tick(2);
    expect(store.getState().coins).toBeGreaterThan(before);
  });

  it('filters foot-related chat lines when footContent setting is OFF', () => {
    const withFoot = getVisibleChatMessages('en', true);
    const withoutFoot = getVisibleChatMessages('en', false);
    expect(withFoot.length).toBeGreaterThan(withoutFoot.length);
    expect(withoutFoot.some((m) => m.user === 'SirArchibaldToe')).toBe(false);
  });
});
