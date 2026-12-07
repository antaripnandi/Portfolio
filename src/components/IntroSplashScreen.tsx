import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

// Horizontal cuts between glyphs in the exported wordmark, in source pixels.
const letterCuts = [116, 219, 317, 418, 520, 626, 676, 755];
const artworkWidth = 864;
const artworkHeight = 408;
const bloomTileSize = 84;
// Each stem runs from its root to the origin of the matching flower.
const garden = [
  { flower: [101, 220, 25], stem: 'M208 223 C185 239 173 235 163 231 C155 227 146 232 143 241', leaf: [178, 236, 126] },
  { flower: [111, 109, 75], stem: 'M133 232 C123 220 135 209 143 197 C149 188 147 177 153 172', leaf: [140, 202, 214] },
  { flower: [200, 83, 75], stem: 'M242 260 C266 251 264 229 254 210 C242 188 237 175 242 146', leaf: [255, 213, -35] },
  { flower: [233, 225, 25], stem: 'M330 228 C314 239 308 255 291 250 C284 248 280 244 275 246', leaf: [309, 247, 145] },
  { flower: [303, 94, 75], stem: 'M417 226 C423 205 407 179 388 169 C373 161 355 162 345 157', leaf: [394, 172, -75] },
  { flower: [316, 258, 25], stem: 'M390 221 C377 233 388 252 373 265 C366 270 362 271 358 279', leaf: [378, 259, 23] },
  { flower: [364, 208, 25], stem: 'M471 215 C454 212 447 220 435 228 C425 235 415 235 406 229', leaf: [440, 226, -122] },
  { flower: [424, 39, 75], stem: 'M443 253 C445 225 474 210 480 182 C486 150 471 133 466 102', leaf: [480, 176, -30] },
  { flower: [461, 71, 75], stem: 'M470 133 C478 116 493 116 503 134', leaf: [486, 121, -116] },
  { flower: [496, 71, 75], stem: 'M503 134 C512 142 529 141 538 134', leaf: [519, 140, 101] },
  { flower: [518, 121, 75], stem: 'M541 254 C556 247 572 231 577 210 C579 198 569 188 560 184', leaf: [576, 216, -20] },
  { flower: [614, 129, 75], stem: 'M685 268 C696 247 686 224 671 215 C663 209 655 202 656 192', leaf: [679, 224, -139] },
  { flower: [634, 98, 75], stem: 'M671 215 C661 197 646 188 653 174 C657 165 666 162 676 161', leaf: [652, 181, -151] },
  { flower: [669, 87, 75], stem: 'M676 161 C685 150 698 152 711 150', leaf: [691, 153, -69] },
];

const bloomDelay = (index: number) => 340 + index * 90;

interface IntroSplashScreenProps {
  onComplete: () => void;
}

export function IntroSplashScreen({ onComplete }: IntroSplashScreenProps) {
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const dialog = useRef<HTMLDialogElement>(null);
  const finishing = useRef(false);
  const exitTimer = useRef<number | undefined>(undefined);

  const finish = useCallback(() => {
    const overlay = dialog.current;
    if (!overlay || finishing.current) return;
    finishing.current = true;
    onComplete();
    overlay.classList.add('garden-intro--closing');
    exitTimer.current = window.setTimeout(() => setVisible(false), 360);
  }, [onComplete]);

  useLayoutEffect(() => {
    if (!visible) {
      onComplete();
      return;
    }

    const overlay = dialog.current;
    if (!overlay) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;

    window.scrollTo(0, 0);
    overlay.showModal();
    overlay.focus({ preventScroll: true });
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const blockScroll = (e: Event) => {
      e.preventDefault();
    };
    const scrollKeys = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ']);
    const blockScrollKeys = (e: KeyboardEvent) => {
      if (scrollKeys.has(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', blockScroll, { passive: false });
    window.addEventListener('touchmove', blockScroll, { passive: false });
    window.addEventListener('keydown', blockScrollKeys);

    const revealTimer = window.setTimeout(finish, 2180);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(exitTimer.current);
      window.removeEventListener('wheel', blockScroll);
      window.removeEventListener('touchmove', blockScroll);
      window.removeEventListener('keydown', blockScrollKeys);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.scrollTo(0, 0);
      if (overlay.open) overlay.close();
    };
  }, [finish, onComplete, visible]);

  if (!visible) return null;

  return (
    <dialog ref={dialog} className="garden-intro" aria-label="Portfolio intro"
      onCancel={event => { event.preventDefault(); }}
      onTransitionEnd={event => {
        if (event.target === event.currentTarget && event.propertyName === 'transform' && finishing.current) {
          setVisible(false);
        }
      }}>
      <div className="garden-intro__mark" aria-hidden="true">
        {letterCuts.slice(0, -1).map((left, index) => (
          <img
            key={left}
            className="garden-intro__letter"
            src="/intro-garden-letters.webp"
            alt=""
            width={artworkWidth}
            height={artworkHeight}
            style={{
              '--letter-delay': 271.3 + index * 129.7 + 'ms',
              clipPath: 'inset(0 ' + (1 - letterCuts[index + 1] / artworkWidth) * 100 + '% 0 ' + left / artworkWidth * 100 + '%)',
            } as CSSProperties}
          />
        ))}
        <svg className="garden-intro__vines" viewBox="0 0 864 408" fill="none">
          {garden.map(({ stem, leaf: [x, y, angle] }, index) => {
            const stemStarts = Math.max(115, bloomDelay(index) - 280);
            const stemDuration = bloomDelay(index) - stemStarts;
            return (
              <g key={stem}>
                <path
                  className="garden-intro__stem"
                  d={stem}
                  pathLength="1"
                  style={{ animationDelay: stemStarts + 'ms', animationDuration: stemDuration + 'ms' }}
                />
                <g transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ')'}>
                  <g className="garden-intro__leaf" style={{ animationDelay: stemStarts + stemDuration * .63 + 'ms' }}>
                    <path d="M0 0 C5 -11 18 -15 31 -11 C26 -1 13 6 0 0Z" />
                    <path className="garden-intro__vein" d="M1 0 Q12 -5 26 -9" />
                  </g>
                </g>
              </g>
            );
          })}
          <path className="garden-intro__stem" d="M141 222 C116 222 106 198 86 199 C67 200 52 191 54 183 C57 173 68 178 65 185" pathLength="1" style={{ animationDelay: '245ms' }} />
          <path className="garden-intro__stem" d="M691 235 C710 217 690 199 724 184 C753 171 781 179 793 160 C802 145 815 140 817 148 C820 156 807 158 808 152" pathLength="1" style={{ animationDelay: '1150ms' }} />
        </svg>
        {garden.map(({ flower: [left, top, origin] }, index) => (
          <span
            key={left}
            className="garden-intro__flower"
            style={{
              left: left / artworkWidth * 100 + '%',
              top: top / artworkHeight * 100 + '%',
              width: bloomTileSize / artworkWidth * 100 + '%',
              backgroundPosition: (index % 4) / 3 * 100 + '% ' + Math.floor(index / 4) / 3 * 100 + '%',
              transformOrigin: '50% ' + origin + '%',
              '--flower-delay': bloomDelay(index) + 'ms',
            } as CSSProperties}
          />
        ))}
        <span className="garden-intro__caret" />
      </div>
    </dialog>
  );
}
