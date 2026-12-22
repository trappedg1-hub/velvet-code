import type { GameState } from '../core/types';
import { translate } from '../i18n';
import type { OverlayVfx } from '../vfx/OverlayVfx';

/**
 * Phase 0 Stage Renderer:
 * Renders a 60fps procedural Stage 1 room + 23-year-old adult streamer silhouette placeholder.
 * Zero AI heroine images are generated or loaded before Phase 1A-1C approval.
 */
export class HeroineStage {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private elapsed = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d');
    if (!context) {
      throw new Error('Canvas 2D context unavailable');
    }
    this.ctx = context;
  }

  resizeToDisplaySize(): void {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.max(280, Math.round(rect.width * dpr));
    const targetH = Math.max(300, Math.round(rect.height * dpr));
    if (this.canvas.width !== targetW || this.canvas.height !== targetH) {
      this.canvas.width = targetW;
      this.canvas.height = targetH;
    }
  }

  render(dt: number, state: GameState, vfx: OverlayVfx): void {
    this.resizeToDisplaySize();
    this.elapsed += state.settings.reduceMotion ? dt * 0.25 : dt;

    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const isPov = state.cameraMode === 'pov';
    const locale = state.settings.locale;

    ctx.save();
    ctx.clearRect(0, 0, w, h);

    if (vfx.shakeIntensity > 0.2 && !state.settings.reduceMotion) {
      const dx = (Math.random() - 0.5) * vfx.shakeIntensity * 2;
      const dy = (Math.random() - 0.5) * vfx.shakeIntensity * 2;
      ctx.translate(dx, dy);
    }

    // 1. Grounded Stage 1 Tiny Rented Room Backdrop
    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    if (isPov) {
      bgGrad.addColorStop(0, '#1e1633');
      bgGrad.addColorStop(1, '#120b22');
    } else {
      bgGrad.addColorStop(0, '#261742');
      bgGrad.addColorStop(0.65, '#190f2e');
      bgGrad.addColorStop(1, '#110a1f');
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Warm desk-lamp cone (budget setup instead of a pro ring light)
    const lampGlow = ctx.createRadialGradient(
      w * 0.82,
      h * 0.24,
      10,
      w * 0.65,
      h * 0.45,
      w * 0.75
    );
    lampGlow.addColorStop(0, 'rgba(255, 214, 138, 0.22)');
    lampGlow.addColorStop(0.55, 'rgba(255, 117, 195, 0.08)');
    lampGlow.addColorStop(1, 'rgba(18, 11, 34, 0)');
    ctx.fillStyle = lampGlow;
    ctx.fillRect(0, 0, w, h);

    // Poster + cardboard backdrop hint on thin apartment wall
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 2;
    ctx.fillRect(w * 0.1, h * 0.14, w * 0.2, h * 0.22);
    ctx.strokeRect(w * 0.1, h * 0.14, w * 0.2, h * 0.22);
    ctx.restore();

    // 2. Procedural 23+ Adult Streamer Silhouette Placeholder (Center of Screen)
    const breath = Math.sin(this.elapsed * 2.4) * 0.014;
    const squashX = 1 + vfx.tapSquash * 0.045;
    const squashY = (1 + breath) * (1 - vfx.tapSquash * 0.045);
    const centerX = w * 0.5;
    const baseY = isPov ? h * 0.96 : h * 0.83;
    const scaleFactor = isPov ? Math.min(w, h) * 0.0029 : Math.min(w, h) * 0.0023;

    ctx.save();
    ctx.translate(centerX, baseY);
    ctx.scale(scaleFactor * squashX, scaleFactor * squashY);

    // Soft neon rim aura behind silhouette
    const aura = ctx.createRadialGradient(0, -135, 18, 0, -135, 145);
    aura.addColorStop(
      0,
      state.hypeModeRemainingSec > 0 ? 'rgba(255, 92, 200, 0.48)' : 'rgba(176, 108, 255, 0.30)'
    );
    aura.addColorStop(1, 'rgba(176, 108, 255, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, -135, 145, 0, Math.PI * 2);
    ctx.fill();

    // Adult feminine shoulders + cozy oversized hoodie torso silhouette
    ctx.fillStyle = '#2d1c4d';
    ctx.strokeStyle = '#ff7ad9';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(-84, 0);
    ctx.quadraticCurveTo(-88, -75, -64, -112);
    ctx.quadraticCurveTo(-36, -128, 0, -128);
    ctx.quadraticCurveTo(36, -128, 64, -112);
    ctx.quadraticCurveTo(88, -75, 84, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Hoodie collar / drawstrings
    ctx.strokeStyle = 'rgba(255, 220, 250, 0.55)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-14, -118);
    ctx.lineTo(-16, -78);
    ctx.moveTo(14, -118);
    ctx.lineTo(16, -74);
    ctx.stroke();

    // Neck & mature adult oval head silhouette
    ctx.fillStyle = '#38235e';
    ctx.strokeStyle = '#ff8fe3';
    ctx.lineWidth = 2.8;
    ctx.fillRect(-13, -145, 26, 22);

    ctx.beginPath();
    ctx.ellipse(0, -182, 39, 46, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Taped-cable headphones silhouette (grounded budget gear)
    ctx.strokeStyle = '#6be8ff';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -186, 45, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.fillStyle = '#23163b';
    ctx.fillRect(-50, -192, 10, 26);
    ctx.fillRect(40, -192, 10, 26);
    // Little yellow duct-tape strip on left headphone cup!
    ctx.fillStyle = '#ffd166';
    ctx.fillRect(-51, -173, 12, 5);

    // Blinking eyes + shy blush glow inside silhouette
    const isBlinking = Math.sin(this.elapsed * 1.7) > 0.96;
    ctx.strokeStyle = '#ffe3fb';
    ctx.lineWidth = 2.6;
    if (isBlinking) {
      ctx.beginPath();
      ctx.moveTo(-20, -180);
      ctx.lineTo(-8, -180);
      ctx.moveTo(8, -180);
      ctx.lineTo(20, -180);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#f8b8ff';
      ctx.beginPath();
      ctx.ellipse(-14, -181, 5, 6.5, 0, 0, Math.PI * 2);
      ctx.ellipse(14, -181, 5, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Blush intensity driven by Shyness/Thrill
    const blushAlpha = Math.min(0.65, 0.2 + (state.shyness / 100) * 0.35);
    ctx.fillStyle = `rgba(255, 105, 180, ${blushAlpha.toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(-22, -169, 8, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(22, -169, 8, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // 3. Desk Foreground (Room Cam mode)
    if (!isPov) {
      const deskY = h * 0.81;
      ctx.fillStyle = '#1b1130';
      ctx.fillRect(0, deskY, w, h - deskY);
      ctx.strokeStyle = 'rgba(255, 122, 217, 0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, deskY);
      ctx.lineTo(w, deskY);
      ctx.stroke();

      // Secondhand laptop back + instant noodle cup silhouette
      ctx.fillStyle = '#291c45';
      ctx.strokeStyle = '#7ef9ff';
      ctx.fillRect(w * 0.2, deskY - h * 0.09, w * 0.28, h * 0.09);
      ctx.strokeRect(w * 0.2, deskY - h * 0.09, w * 0.28, h * 0.09);

      // Instant noodle cup
      ctx.fillStyle = '#ff6b9d';
      ctx.fillRect(w * 0.74, deskY - h * 0.065, w * 0.09, h * 0.065);
    }

    // 4. Placeholder Status Pill on Canvas
    ctx.save();
    const tagText = translate(locale, 'heroine.placeholderTag');
    ctx.font = `700 ${Math.max(11, Math.round(w * 0.028))}px system-ui, sans-serif`;
    const padX = 10;
    const metrics = ctx.measureText(tagText);
    const pillW = metrics.width + padX * 2;
    const pillH = 24;
    const pillX = (w - pillW) / 2;
    const pillY = isPov ? h * 0.74 : h * 0.74;
    ctx.fillStyle = 'rgba(15, 9, 28, 0.82)';
    ctx.strokeStyle = 'rgba(126, 249, 255, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(pillX, pillY, pillW, pillH, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#b8f7ff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagText, w / 2, pillY + pillH / 2);
    ctx.restore();

    // 5. WEBCAM POV (480p) Filter, Cracked Lens & Smudges (Addendum v1.2)
    if (isPov) {
      // Scanlines
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      for (let y = 0; y < h; y += 4) {
        ctx.fillRect(0, y, w, 1);
      }

      // Vignette
      const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, w * 0.72);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(5, 2, 12, 0.62)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      // Cracked-lens lines in top-right corner (starting cheap 480p webcam gag)
      ctx.save();
      ctx.strokeStyle = 'rgba(220, 245, 255, 0.42)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(w * 0.82, 0);
      ctx.lineTo(w * 0.88, h * 0.11);
      ctx.lineTo(w, h * 0.15);
      ctx.moveTo(w * 0.88, h * 0.11);
      ctx.lineTo(w * 0.84, h * 0.21);
      ctx.stroke();
      ctx.restore();

      // Fading Lens Smudges from "BOOP!" pokes
      for (const smudge of vfx.smudges) {
        ctx.save();
        const grad = ctx.createRadialGradient(
          smudge.x,
          smudge.y,
          4,
          smudge.x,
          smudge.y,
          smudge.radius
        );
        grad.addColorStop(0, `rgba(255, 215, 245, ${(smudge.alpha * 0.55).toFixed(2)})`);
        grad.addColorStop(0.6, `rgba(180, 235, 255, ${(smudge.alpha * 0.28).toFixed(2)})`);
        grad.addColorStop(1, 'rgba(180, 235, 255, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(smudge.x, smudge.y, smudge.radius, 0, Math.PI * 2);
        ctx.fill();

        if (smudge.withStripedSockHint) {
          ctx.strokeStyle = `rgba(255, 145, 220, ${(smudge.alpha * 0.5).toFixed(2)})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(smudge.x, smudge.y, smudge.radius * 0.55, 0.2, Math.PI - 0.2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // REC 480p Frame Corners
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 92, 138, 0.65)';
      ctx.lineWidth = 3;
      const m = 14;
      const L = 22;
      ctx.beginPath();
      ctx.moveTo(m, m + L);
      ctx.lineTo(m, m);
      ctx.lineTo(m + L, m);
      ctx.moveTo(w - m - L, m);
      ctx.lineTo(w - m, m);
      ctx.lineTo(w - m, m + L);
      ctx.moveTo(m, h - m - L);
      ctx.lineTo(m, h - m);
      ctx.lineTo(m + L, h - m);
      ctx.moveTo(w - m - L, h - m);
      ctx.lineTo(w - m, h - m);
      ctx.lineTo(w - m, h - m - L);
      ctx.stroke();
      ctx.restore();
    }

    // 6. Floating Comic Numbers & Onomatopoeia (+$, DOKI DOKI!, BOOP!)
    for (const item of vfx.floating) {
      const alpha = Math.max(0, item.life / item.maxLife);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `800 ${Math.max(18, Math.round(w * 0.048))}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#140826';
      ctx.fillStyle = item.color;
      ctx.strokeText(item.text, item.x, item.y);
      ctx.fillText(item.text, item.x, item.y);

      if (item.subtext) {
        ctx.font = `700 ${Math.max(12, Math.round(w * 0.03))}px system-ui, sans-serif`;
        ctx.fillStyle = '#fff59d';
        ctx.strokeText(item.subtext, item.x, item.y - 22);
        ctx.fillText(item.subtext, item.x, item.y - 22);
      }
      ctx.restore();
    }

    ctx.restore();
  }
}
