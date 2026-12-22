import { fetchAssetManifest, resolveManifestAsset } from '../core/manifest';
import { GameStore, UPGRADE_BASE_COSTS } from '../core/store';
import type { AssetManifest, GameState, TabId, UpgradeLevels } from '../core/types';
import {
  calculatePassivePerSec,
  calculateUpgradeCost,
  formatCompactNumber,
  formatCurrency,
} from '../economy/numbers';
import { translate } from '../i18n';
import { HeroineStage } from '../scenes/HeroineStage';
import { getVisibleChatMessages } from '../systems/chatPreview';
import { OverlayVfx } from '../vfx/OverlayVfx';

const TABS: TabId[] = ['stream', 'upgrades', 'wardrobe', 'story', 'gallery', 'settings'];
const UPGRADE_KEYS: Array<keyof UpgradeLevels> = ['u_duct_mic', 'u_desk_lamp', 'u_cozy_socks'];

export class AppShell {
  private root: HTMLElement;
  private store: GameStore;
  private vfx = new OverlayVfx();
  private stageRenderer: HeroineStage | null = null;
  private manifest: AssetManifest | null = null;
  private bubbleKey = 'heroine.bubbleIdle';
  private bubbleResetTimer: number | null = null;
  private lastFrameTime = performance.now();

  // Cached DOM references for fast non-destructive HUD updates
  private lastRenderedLocale = '';
  private lastRenderedTab: TabId | null = null;
  private lastAgeVerified: boolean | null = null;
  private lastBossActive: boolean | null = null;
  private lastFootSetting: boolean | null = null;

  constructor(root: HTMLElement, store: GameStore) {
    this.root = root;
    this.store = store;
  }

  async mount(): Promise<void> {
    this.manifest = await fetchAssetManifest('./');
    // Verify manifest fallback resolution on boot (non-blocking)
    resolveManifestAsset(this.manifest, 's1_hoodie_desk_shy', './');

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.store.toggleBossKey();
      }
    });

    this.store.subscribe((state) => this.syncDom(state));
    this.rebuildLayout(this.store.getState());

    // Autosave every 10s per Section 4.7
    window.setInterval(() => {
      this.store.save();
    }, 10_000);

    const loop = (now: number) => {
      const dt = Math.min(0.1, Math.max(0.001, (now - this.lastFrameTime) / 1000));
      this.lastFrameTime = now;

      this.store.tick(dt);
      this.vfx.update(dt);

      const state = this.store.getState();
      if (this.stageRenderer && !state.bossKeyActive) {
        this.stageRenderer.render(dt, state, this.vfx);
      }

      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }

  private setTemporaryBubble(key: string): void {
    this.bubbleKey = key;
    const bubbleEl = this.root.querySelector<HTMLElement>('[data-role="speech-bubble"]');
    if (bubbleEl) {
      bubbleEl.textContent = translate(this.store.getState().settings.locale, this.bubbleKey);
    }
    if (this.bubbleResetTimer !== null) {
      window.clearTimeout(this.bubbleResetTimer);
    }
    this.bubbleResetTimer = window.setTimeout(() => {
      this.bubbleKey =
        this.store.getState().hypeModeRemainingSec > 0
          ? 'heroine.bubbleHype'
          : 'heroine.bubbleIdle';
      const el = this.root.querySelector<HTMLElement>('[data-role="speech-bubble"]');
      if (el) {
        el.textContent = translate(this.store.getState().settings.locale, this.bubbleKey);
      }
    }, 2400);
  }

  private syncDom(state: GameState): void {
    document.documentElement.lang = state.settings.locale;

    const structuralChange =
      state.settings.locale !== this.lastRenderedLocale ||
      state.activeTab !== this.lastRenderedTab ||
      state.ageVerified !== this.lastAgeVerified ||
      state.bossKeyActive !== this.lastBossActive ||
      state.settings.footContent !== this.lastFootSetting;

    if (structuralChange) {
      this.rebuildLayout(state);
      return;
    }

    this.updateDynamicValues(state);
  }

  private rebuildLayout(state: GameState): void {
    const loc = state.settings.locale;
    this.lastRenderedLocale = loc;
    this.lastRenderedTab = state.activeTab;
    this.lastAgeVerified = state.ageVerified;
    this.lastBossActive = state.bossKeyActive;
    this.lastFootSetting = state.settings.footContent;

    if (state.bossKeyActive) {
      this.stageRenderer = null;
      this.root.innerHTML = `
        <div class="boss-screen" data-testid="boss-screen">
          <div class="boss-topbar">
            <strong>${translate(loc, 'bossKey.title')}</strong>
            <div>
              <span style="margin-right:12px;font-size:0.78rem;color:#64748b;">
                ${translate(loc, 'bossKey.exitHint')}
              </span>
              <button type="button" data-action="exit-boss" style="padding:6px 12px;">
                ${translate(loc, 'bossKey.returnBtn')}
              </button>
            </div>
          </div>
          <table class="boss-table">
            <thead>
              <tr>
                <th>${translate(loc, 'bossKey.colCategory')}</th>
                <th>${translate(loc, 'bossKey.colBudget')}</th>
                <th>${translate(loc, 'bossKey.colActual')}</th>
                <th>${translate(loc, 'bossKey.colStatus')}</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>${translate(loc, 'bossKey.row1')}</td><td>$1,420.00</td><td>$1,398.40</td><td>${translate(loc, 'bossKey.ok')}</td></tr>
              <tr><td>${translate(loc, 'bossKey.row2')}</td><td>$310.00</td><td>$294.15</td><td>${translate(loc, 'bossKey.ok')}</td></tr>
              <tr><td>${translate(loc, 'bossKey.row3')}</td><td>$2,850.00</td><td>$2,850.00</td><td>${translate(loc, 'bossKey.ok')}</td></tr>
              <tr><td>${translate(loc, 'bossKey.row4')}</td><td>$640.00</td><td>$612.00</td><td>${translate(loc, 'bossKey.ok')}</td></tr>
            </tbody>
          </table>
        </div>
      `;
      this.root
        .querySelector('[data-action="exit-boss"]')
        ?.addEventListener('click', () => this.store.toggleBossKey(false));
      return;
    }

    const chatHtml = getVisibleChatMessages(loc, state.settings.footContent)
      .map(
        (m) => `
        <div class="chat-line">
          ${m.badge !== 'none' ? `<span class="chat-badge">${m.badge}</span>` : ''}
          <strong style="color:${m.color}">${m.user}:</strong>
          <span>${m.text}</span>
        </div>`
      )
      .join('');

    this.root.innerHTML = `
      <div class="shell-wrapper">
        <header class="platform-bar">
          <div class="brand-group">
            <span class="brand-title">${translate(loc, 'app.platform')} · ${translate(loc, 'app.title')}</span>
            <span class="phase-pill">${translate(loc, 'app.phaseBadge')}</span>
          </div>
          <div class="quick-actions">
            <button type="button" class="mini-btn" data-action="toggle-lang">
              ${loc === 'en' ? 'RU' : 'EN'}
            </button>
            <button type="button" class="mini-btn" data-action="toggle-blur" data-role="blur-btn">
              ${translate(loc, state.settings.streamerSafe ? 'hud.safeBlurOn' : 'hud.safeBlurOff')}
            </button>
            <button type="button" class="mini-btn" data-action="boss-key">
              ${translate(loc, 'hud.bossKeyBtn')}
            </button>
          </div>
        </header>

        <section class="hud-grid">
          <div class="stat-box">
            <div class="stat-label">${translate(loc, 'hud.coins')}</div>
            <div class="stat-value" data-role="val-coins"></div>
            <div class="stat-sub" data-role="val-cps"></div>
          </div>
          <div class="stat-box">
            <div class="stat-label">${translate(loc, 'hud.subs')}</div>
            <div class="stat-value" data-role="val-subs"></div>
          </div>
          <div class="stat-box">
            <div class="stat-label">${translate(loc, 'hud.viewers')}</div>
            <div class="stat-value" data-role="val-viewers"></div>
          </div>
          <div class="stat-box">
            <div class="stat-label">${translate(loc, 'hud.hype')}</div>
            <div class="stat-value" data-role="val-hype"></div>
          </div>
        </section>

        <section class="rent-bar-wrap">
          <div class="rent-bar-header">
            <strong>${translate(loc, 'hud.metaGoalTitle')}</strong>
            <span data-role="val-rent"></span>
          </div>
          <div class="rent-bar-track">
            <div class="rent-bar-fill" data-role="fill-rent" style="width:0%"></div>
          </div>
        </section>

        <main class="stage-section">
          <div class="camera-toolbar">
            <div class="cam-toggle-group">
              <button type="button" class="cam-btn" data-cam="room">
                ${translate(loc, 'camera.room')}
              </button>
              <button type="button" class="cam-btn" data-cam="pov">
                ${translate(loc, 'camera.pov')}
              </button>
            </div>
            <div class="live-indicator">
              <span class="live-dot"></span>
              <span data-role="cam-badge"></span>
            </div>
          </div>

          <div class="canvas-frame ${state.settings.streamerSafe ? 'streamer-safe' : ''}" data-role="canvas-frame">
            <div class="speech-bubble" data-role="speech-bubble">
              ${translate(loc, this.bubbleKey)}
            </div>
            <canvas class="stage-canvas" data-role="stage-canvas"></canvas>
            <div class="tap-hint-pill" data-role="tap-hint"></div>
          </div>

          <div class="meters-row">
            <div class="meter-pill">
              <div class="meter-pill-top">
                <span>${translate(loc, 'meters.shyness')}</span>
                <span data-role="m-shy"></span>
              </div>
              <div class="meter-mini-track">
                <div class="meter-mini-fill" data-role="f-shy" style="background:#ff85d0;width:92%"></div>
              </div>
            </div>
            <div class="meter-pill">
              <div class="meter-pill-top">
                <span>${translate(loc, 'meters.thrill')}</span>
                <span data-role="m-thrill"></span>
              </div>
              <div class="meter-mini-track">
                <div class="meter-mini-fill" data-role="f-thrill" style="background:#b06cff;width:8%"></div>
              </div>
            </div>
            <div class="meter-pill">
              <div class="meter-pill-top">
                <span>${translate(loc, 'meters.banRisk')}</span>
                <span data-role="m-ban"></span>
              </div>
              <div class="meter-mini-track">
                <div class="meter-mini-fill" data-role="f-ban" style="background:#ffd166;width:4%"></div>
              </div>
            </div>
            <div class="meter-pill">
              <div class="meter-pill-top">
                <span>${translate(loc, 'meters.footAppeal')}</span>
                <span data-role="m-foot"></span>
              </div>
              <div class="meter-mini-track">
                <div class="meter-mini-fill" data-role="f-foot" style="background:#6be8ff;width:10%"></div>
              </div>
            </div>
          </div>

          <div class="chat-box" aria-label="${translate(loc, 'chat.header')}">
            ${chatHtml}
          </div>
        </main>

        ${this.renderActiveTabPanel(state)}

        <nav class="bottom-tabs">
          ${TABS.map(
            (tab) => `
            <button
              type="button"
              class="tab-btn ${state.activeTab === tab ? 'active' : ''}"
              data-tab="${tab}"
            >
              ${translate(loc, `tabs.${tab}`)}
            </button>`
          ).join('')}
        </nav>

        <div class="canon-footer-note">${translate(loc, 'app.canonPending')}</div>
      </div>

      ${!state.ageVerified ? this.renderAgeGateModal(state) : ''}
    `;

    this.bindEvents();
    const canvas = this.root.querySelector<HTMLCanvasElement>('[data-role="stage-canvas"]');
    if (canvas) {
      this.stageRenderer = new HeroineStage(canvas);
    }
    this.updateDynamicValues(state);
  }

  private renderActiveTabPanel(state: GameState): string {
    const loc = state.settings.locale;
    if (state.activeTab === 'stream') {
      return '';
    }

    if (state.activeTab === 'upgrades') {
      const visibleKeys = UPGRADE_KEYS.filter(
        (k) => k !== 'u_cozy_socks' || state.settings.footContent
      );
      return `
        <section class="tab-panel">
          <h2 class="panel-heading">${translate(loc, 'upgrades.header')}</h2>
          <div class="upgrade-list">
            ${visibleKeys
              .map((key) => {
                const lvl = state.upgrades[key];
                const cost = calculateUpgradeCost(UPGRADE_BASE_COSTS[key], lvl);
                return `
                  <div class="upgrade-card">
                    <div>
                      <div class="upgrade-title">
                        ${translate(loc, `upgrades.${key}.name`)}
                        <span style="color:#6be8ff;font-size:0.72rem;">
                          (${translate(loc, 'upgrades.lvl', { lvl })})
                        </span>
                      </div>
                      <div class="upgrade-desc">${translate(loc, `upgrades.${key}.desc`)}</div>
                    </div>
                    <button
                      type="button"
                      class="buy-btn"
                      data-buy="${key}"
                      data-role="buy-${key}"
                    >
                      ${translate(loc, 'upgrades.buy')} · ${formatCurrency(cost)}
                    </button>
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>
      `;
    }

    if (state.activeTab === 'wardrobe') {
      return `
        <section class="tab-panel">
          <h2 class="panel-heading">${translate(loc, 'placeholders.wardrobeTitle')}</h2>
          <p class="upgrade-desc">${translate(loc, 'placeholders.wardrobeBody')}</p>
        </section>
      `;
    }

    if (state.activeTab === 'story') {
      return `
        <section class="tab-panel">
          <h2 class="panel-heading">${translate(loc, 'placeholders.storyTitle')}</h2>
          <p class="upgrade-desc">${translate(loc, 'placeholders.storyBody')}</p>
        </section>
      `;
    }

    if (state.activeTab === 'gallery') {
      return `
        <section class="tab-panel">
          <h2 class="panel-heading">${translate(loc, 'placeholders.galleryTitle')}</h2>
          <p class="upgrade-desc">${translate(loc, 'placeholders.galleryBody')}</p>
        </section>
      `;
    }

    // Settings tab
    return `
      <section class="tab-panel">
        <h2 class="panel-heading">${translate(loc, 'settings.header')}</h2>
        <div class="settings-list">
          <div class="setting-row">
            <span>${translate(loc, 'settings.language')}</span>
            <button type="button" class="mini-btn" data-action="toggle-lang">
              ${loc.toUpperCase()}
            </button>
          </div>
          <div class="setting-row">
            <span>${translate(loc, 'settings.footContent')}</span>
            <button type="button" class="mini-btn" data-action="toggle-foot">
              ${translate(loc, state.settings.footContent ? 'settings.on' : 'settings.off')}
            </button>
          </div>
          <div class="setting-row">
            <span>${translate(loc, 'settings.streamerSafe')}</span>
            <button type="button" class="mini-btn" data-action="toggle-blur">
              ${translate(loc, state.settings.streamerSafe ? 'settings.on' : 'settings.off')}
            </button>
          </div>
          <div class="setting-row">
            <span>${translate(loc, 'settings.reduceMotion')}</span>
            <button type="button" class="mini-btn" data-action="toggle-motion" data-role="motion-btn">
              ${translate(loc, state.settings.reduceMotion ? 'settings.on' : 'settings.off')}
            </button>
          </div>
          <button type="button" class="mini-btn" data-action="reset-save" style="padding:8px;">
            ${translate(loc, 'settings.resetSave')}
          </button>
        </div>
      </section>
    `;
  }

  private renderAgeGateModal(state: GameState): string {
    const loc = state.settings.locale;
    return `
      <div class="age-modal-backdrop" role="dialog" aria-modal="true" data-testid="age-gate">
        <div class="age-modal-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="age-badge">${translate(loc, 'ageGate.badge')}</span>
            <button type="button" class="mini-btn" data-action="toggle-lang">
              ${loc === 'en' ? 'RU' : 'EN'}
            </button>
          </div>
          <h1 style="font-size:1.15rem;margin:6px 0 10px;">${translate(loc, 'ageGate.title')}</h1>
          <p style="font-size:0.8rem;line-height:1.45;color:#d6c6eb;margin:0;">
            ${translate(loc, 'ageGate.disclaimer')}
          </p>
          <label class="age-check-label">
            <input type="checkbox" data-role="age-checkbox" style="margin-top:3px;transform:scale(1.2);" />
            <span>${translate(loc, 'ageGate.checkbox')}</span>
          </label>
          <button type="button" class="age-enter-btn" data-role="age-enter" disabled>
            ${translate(loc, 'ageGate.enterBtn')}
          </button>
        </div>
      </div>
    `;
  }

  private bindEvents(): void {
    this.root.querySelectorAll('[data-action="toggle-lang"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = this.store.getState().settings.locale;
        this.store.updateSettings({ locale: cur === 'en' ? 'ru' : 'en' });
      });
    });

    this.root.querySelectorAll('[data-action="toggle-blur"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cur = this.store.getState().settings.streamerSafe;
        this.store.updateSettings({ streamerSafe: !cur });
      });
    });

    this.root.querySelector('[data-action="toggle-foot"]')?.addEventListener('click', () => {
      const cur = this.store.getState().settings.footContent;
      this.store.updateSettings({ footContent: !cur });
    });

    this.root.querySelector('[data-action="toggle-motion"]')?.addEventListener('click', () => {
      const cur = this.store.getState().settings.reduceMotion;
      this.store.updateSettings({ reduceMotion: !cur });
    });

    this.root.querySelector('[data-action="reset-save"]')?.addEventListener('click', () => {
      this.store.resetDemoSave();
    });

    this.root.querySelector('[data-action="boss-key"]')?.addEventListener('click', () => {
      this.store.toggleBossKey(true);
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.cam === 'pov' ? 'pov' : 'room';
        this.store.setCameraMode(mode);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = (btn.dataset.tab as TabId) || 'stream';
        this.store.setActiveTab(tab);
      });
    });

    this.root.querySelectorAll<HTMLButtonElement>('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.buy as keyof UpgradeLevels;
        const ok = this.store.buyUpgrade(key);
        if (ok) {
          this.rebuildLayout(this.store.getState());
        }
      });
    });

    const canvas = this.root.querySelector<HTMLCanvasElement>('[data-role="stage-canvas"]');
    canvas?.addEventListener('pointerdown', (ev) => {
      const state = this.store.getState();
      if (!state.ageVerified) return;

      const isPov = state.cameraMode === 'pov';
      const result = this.store.tapStream(isPov);
      const rect = canvas.getBoundingClientRect();
      const dpr = canvas.width / Math.max(1, rect.width);
      const x = (ev.clientX - rect.left) * dpr;
      const y = (ev.clientY - rect.top) * dpr;

      const loc = state.settings.locale;
      const sfxKey = result.isSuperBoop
        ? 'vfx.superChat'
        : isPov
          ? 'vfx.boop'
          : 'vfx.doki';

      this.vfx.spawnTapPopup({
        x,
        y,
        amountText: `+${formatCurrency(result.earned)}`,
        sfxText: translate(loc, sfxKey),
        color: result.isSuperBoop ? '#ffd166' : isPov ? '#6be8ff' : '#ff85d0',
        reduceMotion: state.settings.reduceMotion,
        isBoop: isPov,
        footContent: state.settings.footContent,
      });

      if (result.hypeTriggered) {
        this.setTemporaryBubble('heroine.bubbleHype');
      } else if (isPov) {
        this.setTemporaryBubble(
          state.settings.footContent ? 'heroine.bubblePovFoot' : 'heroine.bubblePovFinger'
        );
      } else {
        this.setTemporaryBubble('heroine.bubbleTap');
      }
    });

    const ageCheck = this.root.querySelector<HTMLInputElement>('[data-role="age-checkbox"]');
    const ageEnter = this.root.querySelector<HTMLButtonElement>('[data-role="age-enter"]');
    if (ageCheck && ageEnter) {
      ageCheck.addEventListener('change', () => {
        ageEnter.disabled = !ageCheck.checked;
      });
      ageEnter.addEventListener('click', () => {
        if (ageCheck.checked) {
          this.store.confirmAgeGate();
        }
      });
    }
  }

  private updateDynamicValues(state: GameState): void {
    const loc = state.settings.locale;
    const hypeActive = state.hypeModeRemainingSec > 0;
    const cps = calculatePassivePerSec(state.subs, 0.5, hypeActive);

    const setTxt = (role: string, val: string) => {
      const el = this.root.querySelector(`[data-role="${role}"]`);
      if (el && el.textContent !== val) el.textContent = val;
    };

    setTxt('val-coins', formatCurrency(state.coins));
    setTxt('val-cps', translate(loc, 'hud.perSec', { val: formatCurrency(cps) }));
    setTxt('val-subs', formatCompactNumber(state.subs));
    setTxt('val-viewers', formatCompactNumber(state.viewers));
    setTxt(
      'val-hype',
      hypeActive ? translate(loc, 'hud.hypeActive') : `${Math.round(state.hype)}%`
    );

    const rentPct = Math.min(100, (state.lifetimeCoins / state.rentGoal) * 100);
    setTxt(
      'val-rent',
      `${formatCurrency(Math.min(state.rentGoal, Math.floor(state.lifetimeCoins)))} / ${formatCurrency(state.rentGoal)}`
    );
    const rentFill = this.root.querySelector<HTMLElement>('[data-role="fill-rent"]');
    if (rentFill) rentFill.style.width = `${rentPct.toFixed(1)}%`;

    setTxt(
      'cam-badge',
      state.cameraMode === 'pov' ? translate(loc, 'camera.rec') : translate(loc, 'camera.live')
    );
    setTxt(
      'tap-hint',
      state.cameraMode === 'pov'
        ? translate(loc, 'camera.tapHintPov')
        : translate(loc, 'camera.tapHintRoom')
    );

    this.root.querySelectorAll<HTMLButtonElement>('[data-cam]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cam === state.cameraMode);
    });

    const frame = this.root.querySelector<HTMLElement>('[data-role="canvas-frame"]');
    frame?.classList.toggle('streamer-safe', state.settings.streamerSafe);

    const blurBtn = this.root.querySelector<HTMLElement>('[data-role="blur-btn"]');
    if (blurBtn) {
      blurBtn.textContent = translate(
        loc,
        state.settings.streamerSafe ? 'hud.safeBlurOn' : 'hud.safeBlurOff'
      );
    }

    const motionBtn = this.root.querySelector<HTMLElement>('[data-role="motion-btn"]');
    if (motionBtn) {
      motionBtn.textContent = translate(
        loc,
        state.settings.reduceMotion ? 'settings.on' : 'settings.off'
      );
    }

    setTxt('m-shy', `${Math.round(state.shyness)}%`);
    setTxt('m-thrill', `${Math.round(state.thrill)}%`);
    setTxt('m-ban', `${Math.round(state.banRisk)}%`);
    setTxt('m-foot', `${Math.round(state.footAppeal)}`);

    const setWidth = (role: string, pct: number) => {
      const el = this.root.querySelector<HTMLElement>(`[data-role="${role}"]`);
      if (el) el.style.width = `${Math.max(0, Math.min(100, pct))}%`;
    };
    setWidth('f-shy', state.shyness);
    setWidth('f-thrill', state.thrill);
    setWidth('f-ban', state.banRisk);
    setWidth('f-foot', Math.min(100, state.footAppeal * 2));

    for (const key of UPGRADE_KEYS) {
      const btn = this.root.querySelector<HTMLButtonElement>(`[data-role="buy-${key}"]`);
      if (btn) {
        const cost = calculateUpgradeCost(UPGRADE_BASE_COSTS[key], state.upgrades[key]);
        btn.disabled = state.coins < cost;
      }
    }
  }
}
