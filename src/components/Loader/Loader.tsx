import { useEffect, useRef } from 'react';
import styles from './Loader.module.scss';
import mapBg from '../../assets/map-background.svg';

const COLS = 24;
const ROWS = 15;
const REVEAL_DURATION = 2000; // total ms for all blocks to clear
const FADE_EACH = 200;        // each block fades over 200ms

interface Block {
  x: number;
  y: number;
  delay: number;
  done: boolean;
}

// '#rrggbb' → 'r,g,b' so blocks can fade with rgba()
const hexToRgb = (hex: string) => {
  const m = hex.trim().match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  return m ? m.slice(1).map((h) => parseInt(h, 16)).join(',') : '255,255,255';
};

const Loader = ({ fadeOut = false }: { fadeOut?: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !canvas.parentElement) return;

    // Blocks use the theme surface colour
    const rgb = hexToRgb(
      getComputedStyle(document.documentElement).getPropertyValue('--surface'),
    );

    const W = canvas.parentElement.offsetWidth;
    const H = canvas.parentElement.offsetHeight;
    canvas.width  = W;
    canvas.height = H;

    const bw = W / COLS;
    const bh = H / ROWS;

    // Build blocks with random staggered delays
    const blocks: Block[] = [];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        blocks.push({
          x:     c * bw,
          y:     r * bh,
          delay: Math.random() * REVEAL_DURATION,
          done:  false,
        });
      }
    }

    let startTime: number | null = null;

    const animate = (ts: number) => {
      if (startTime === null) startTime = ts;
      const elapsed = ts - startTime;

      ctx.clearRect(0, 0, W, H);

      let allDone = true;

      for (const b of blocks) {
        if (b.done) continue;

        const t = elapsed - b.delay;

        if (t < 0) {
          // not yet started — solid white tile
          ctx.fillStyle = `rgb(${rgb})`;
          ctx.fillRect(b.x, b.y, bw + 0.5, bh + 0.5);
          allDone = false;
        } else if (t < FADE_EACH) {
          // fading out
          const alpha = 1 - t / FADE_EACH;
          ctx.fillStyle = `rgba(${rgb},${alpha.toFixed(3)})`;
          ctx.fillRect(b.x, b.y, bw + 0.5, bh + 0.5);
          allDone = false;
        } else {
          b.done = true;
        }
      }

      if (!allDone) requestAnimationFrame(animate);
      else ctx.clearRect(0, 0, W, H);
    };

    requestAnimationFrame(animate);
  }, []);

  return (
    <div className={`${styles.loaderWrapper} ${fadeOut ? styles.fadeOut : ''}`}>
      {/* Map always underneath */}
      <img
        src={mapBg}
        alt="map background"
        className={styles.mapBg}
        draggable={false}
      />

      {/* White block grid that dissolves away */}
      <canvas ref={canvasRef} className={styles.revealCanvas} />

      {/* Input: wipes in left → right after blocks clear */}
      <div className={styles.inputWrapper}>
        <div className={styles.searchBar} />
      </div>
    </div>
  );
};

export default Loader;
