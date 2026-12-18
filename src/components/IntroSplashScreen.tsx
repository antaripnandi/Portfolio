import { useCallback, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';

// One outline per letter, with small chips along the edges.
const letters = [
  'M116 257 L124 250 140 211 142 214 142 206 162 155 H166 L207 251 213 257 H178 L189 249 179 224 H141 L131 249 141 257 Z M143 219 H177 L159 176 Z',
  'M220 257 L229 248 V165 L221 156 H241 L270 188 268 190 274 192 306 228 V166 L294 156 H320 L311 166 V257 L234 173 V248 L246 257 Z',
  'M329 180 V156 H376 L373 160 381 156 H410 V180 L399 161 H377 V248 L389 257 H351 L362 248 V216 L365 210 362 212 V161 H340 Z',
  'M415 257 L423 249 462 155 H466 L489 209 485 213 490 212 507 251 513 257 H478 L489 249 479 224 H441 L431 249 441 257 Z M443 219 H477 L459 176 Z',
  'M522 257 L531 248 V165 L522 156 H567 C588 156 600 166 600 181 Q600 201 572 205 L605 249 614 257 H592 L557 207 H546 V248 L556 257 Z M546 161 V202 H563 Q583 202 583 181 Q583 161 563 161 Z',
  'M622 257 L631 248 V165 L622 156 H654 L645 165 V194 L642 201 645 199 V248 L654 257 Z',
  'M669 257 L677 248 V165 L669 156 H711 Q746 156 746 180 L741 185 746 183 Q744 208 710 208 H692 V248 L703 257 Z M692 161 V203 H709 Q730 203 730 182 Q730 161 709 161 Z',
];
const artworkWidth = 864;
const artworkHeight = 408;
// The fourth value selects an intact rose from the 4×4 sprite sheet.
const bloomTileSize = 84;
// Each stem runs from its root to the origin of the matching flower.
const garden = [
  { flower: [101, 220, 25, 0], stem: 'M208 223 C185 239 173 235 163 231 C155 227 146 232 143 241', leaf: [178, 236, 126] },
  { flower: [111, 109, 75, 7], stem: 'M133 232 C123 220 135 209 143 197 C149 188 147 177 153 172', leaf: [140, 202, 214] },
  { flower: [200, 83, 75, 2], stem: 'M242 260 C266 251 264 229 254 210 C242 188 237 175 242 146', leaf: [255, 213, -35] },
  { flower: [233, 225, 25, 3], stem: 'M330 228 C314 239 308 255 291 250 C284 248 280 244 275 246', leaf: [309, 247, 145] },
  { flower: [303, 94, 75, 3], stem: 'M417 226 C423 205 407 179 388 169 C373 161 355 162 345 157', leaf: [394, 172, -75] },
  { flower: [316, 258, 25, 3], stem: 'M390 221 C377 233 388 252 373 265 C366 270 362 271 358 279', leaf: [378, 259, 23] },
  { flower: [364, 208, 25, 3], stem: 'M471 215 C454 212 447 220 435 228 C425 235 415 235 406 229', leaf: [440, 226, -122] },
  { flower: [424, 39, 75, 7], stem: 'M443 253 C445 225 474 210 480 182 C486 150 471 133 466 102', leaf: [480, 176, -30] },
  { flower: [461, 71, 75, 3], stem: 'M470 133 C478 116 493 116 503 134', leaf: [486, 121, -116] },
  { flower: [496, 71, 75, 7], stem: 'M503 134 C512 142 529 141 538 134', leaf: [519, 140, 101] },
  { flower: [518, 121, 75, 2], stem: 'M541 254 C556 247 572 231 577 210 C579 198 569 188 560 184', leaf: [576, 216, -20] },
  { flower: [614, 129, 75, 3], stem: 'M685 268 C696 247 686 224 671 215 C663 209 655 202 656 192', leaf: [679, 224, -139] },
  { flower: [634, 98, 75, 3], stem: 'M671 215 C661 197 646 188 653 174 C657 165 666 162 676 161', leaf: [652, 181, -151] },
  { flower: [669, 87, 75, 7], stem: 'M676 161 C685 150 698 152 711 150', leaf: [691, 153, -69] },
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

    const revealTimer = window.setTimeout(finish, bloomDelay(garden.length - 1) + 500 + 450);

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
        <svg className="garden-intro__vines" viewBox="0 0 864 408" fill="none">
          <g fill="#efecf4" fillRule="evenodd">
            {letters.map((d, index) => (
              <path key={d} d={d} className="garden-intro__letter"
                style={{ '--letter-delay': 271.3 + index * 129.7 + 'ms' } as CSSProperties} />
            ))}
          </g>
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
        {garden.map(({ flower: [left, top, origin, tile] }, index) => (
          <span
            key={left}
            className="garden-intro__flower"
            style={{
              left: left / artworkWidth * 100 + '%',
              top: top / artworkHeight * 100 + '%',
              width: bloomTileSize / artworkWidth * 100 + '%',
              backgroundPosition: (tile % 4) / 3 * 100 + '% ' + Math.floor(tile / 4) / 3 * 100 + '%',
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
