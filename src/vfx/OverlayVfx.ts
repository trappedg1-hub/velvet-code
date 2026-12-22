export interface FloatingTextItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  text: string;
  subtext?: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface LensSmudge {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  withStripedSockHint: boolean;
}

export class OverlayVfx {
  readonly floating: FloatingTextItem[] = [];
  readonly smudges: LensSmudge[] = [];
  shakeIntensity = 0;
  tapSquash = 0;

  spawnTapPopup(params: {
    x: number;
    y: number;
    amountText: string;
    sfxText: string;
    color: string;
    reduceMotion: boolean;
    isBoop: boolean;
    footContent: boolean;
  }): void {
    this.floating.push({
      x: params.x,
      y: params.y,
      vx: (Math.random() - 0.5) * 28,
      vy: params.reduceMotion ? -22 : -58,
      text: params.amountText,
      subtext: params.sfxText,
      color: params.color,
      life: 0.95,
      maxLife: 0.95,
    });

    if (!params.reduceMotion) {
      this.tapSquash = 1;
      if (params.isBoop) {
        this.shakeIntensity = Math.min(10, this.shakeIntensity + 6);
      }
    }

    if (params.isBoop) {
      this.smudges.push({
        x: params.x,
        y: params.y,
        radius: 34 + Math.random() * 14,
        alpha: 0.65,
        withStripedSockHint: params.footContent,
      });
      if (this.smudges.length > 5) {
        this.smudges.shift();
      }
    }
  }

  update(dt: number): void {
    for (let i = this.floating.length - 1; i >= 0; i--) {
      const item = this.floating[i];
      item.life -= dt;
      item.x += item.vx * dt;
      item.y += item.vy * dt;
      if (item.life <= 0) {
        this.floating.splice(i, 1);
      }
    }

    for (let i = this.smudges.length - 1; i >= 0; i--) {
      const s = this.smudges[i];
      s.alpha -= dt * 0.22;
      if (s.alpha <= 0) {
        this.smudges.splice(i, 1);
      }
    }

    this.shakeIntensity = Math.max(0, this.shakeIntensity - dt * 26);
    this.tapSquash = Math.max(0, this.tapSquash - dt * 5.5);
  }
}
