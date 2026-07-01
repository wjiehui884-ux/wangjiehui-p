import { useEffect, useMemo, useRef } from 'react';
import './CircularGallery.css';

function wrapPosition(value, total) {
  return ((value % total) + total) % total;
}

export default function CircularGallery({
  items,
  onSelect,
  bend = 3,
  scrollSpeed = 2,
  scrollEase = 0.055,
}) {
  const rootRef = useRef(null);
  const cardsRef = useRef([]);
  const scrollRef = useRef({ current: 0, target: 0, last: 0 });
  const dragRef = useRef({ active: false, startX: 0, startTarget: 0, moved: false });
  const frameRef = useRef(0);
  const stableItems = useMemo(() => items, [items]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !stableItems.length) return undefined;

    const spacing = Math.min(760, Math.max(500, root.clientWidth * 0.42));
    const total = spacing * stableItems.length;

    const update = () => {
      const scroll = scrollRef.current;
      scroll.current += (scroll.target - scroll.current) * scrollEase;
      const direction = scroll.current > scroll.last ? 1 : -1;
      scroll.last = scroll.current;

      cardsRef.current.forEach((card, index) => {
        if (!card) return;

        const raw = index * spacing - scroll.current;
        const wrapped = wrapPosition(raw + total / 2, total) - total / 2;
        const normalized = Math.min(1, Math.abs(wrapped) / (root.clientWidth * 0.55));
        const curve = Math.pow(normalized, 1.45) * bend * 28;
        const rotate = -wrapped / root.clientWidth * 18;
        const scale = 1 - normalized * 0.22;
        const opacity = 1 - normalized * 0.42;
        const zIndex = Math.round((1 - normalized) * 100);

        card.style.transform = `translate3d(calc(-50% + ${wrapped.toFixed(2)}px), ${curve.toFixed(2)}px, 0) rotateY(${rotate.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = String(zIndex);
        card.dataset.direction = direction > 0 ? 'right' : 'left';
      });

      frameRef.current = window.requestAnimationFrame(update);
    };

    const onWheel = (event) => {
      event.preventDefault();
      scrollRef.current.target += (event.deltaY || event.deltaX) * scrollSpeed * 0.58;
    };

    const onPointerDown = (event) => {
      dragRef.current = {
        active: true,
        startX: event.clientX,
        startTarget: scrollRef.current.target,
        moved: false,
      };
    };

    const onPointerMove = (event) => {
      const drag = dragRef.current;
      if (!drag.active) return;

      const distance = event.clientX - drag.startX;
      if (Math.abs(distance) > 6) drag.moved = true;
      scrollRef.current.target = drag.startTarget - distance * 1.45;
    };

    const onPointerUp = (event) => {
      const selectedCard = event.target.closest('.circular-gallery-card');
      if (selectedCard && !dragRef.current.moved) {
        const selectedItem = stableItems.find((item) => item.id === selectedCard.dataset.projectId);
        if (selectedItem) onSelect?.(selectedItem);
      }

      dragRef.current.active = false;
      const nearest = Math.round(scrollRef.current.target / spacing) * spacing;
      scrollRef.current.target = nearest;
    };

    const onKeyDown = (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        scrollRef.current.target += spacing;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        scrollRef.current.target -= spacing;
      }
    };

    frameRef.current = window.requestAnimationFrame(update);
    root.addEventListener('wheel', onWheel, { passive: false });
    root.addEventListener('pointerdown', onPointerDown);
    root.addEventListener('pointermove', onPointerMove);
    root.addEventListener('pointerup', onPointerUp);
    root.addEventListener('pointercancel', onPointerUp);
    root.addEventListener('keydown', onKeyDown);

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      root.removeEventListener('wheel', onWheel);
      root.removeEventListener('pointerdown', onPointerDown);
      root.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerup', onPointerUp);
      root.removeEventListener('pointercancel', onPointerUp);
      root.removeEventListener('keydown', onKeyDown);
    };
  }, [bend, onSelect, scrollEase, scrollSpeed, stableItems]);

  return (
    <div
      ref={rootRef}
      className="circular-gallery"
      tabIndex={0}
      role="region"
      aria-label="Project circular gallery"
    >
      <div className="circular-gallery-track">
        {stableItems.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              cardsRef.current[index] = node;
            }}
            className="circular-gallery-card"
            data-project-id={item.id}
            type="button"
          >
            <img src={item.image} alt={`${item.text}封面`} draggable="false" />
            <span className="circular-gallery-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="circular-gallery-label">{item.text}</span>
            <span className="circular-gallery-meta">{item.meta}</span>
          </button>
        ))}
      </div>
      <p className="circular-gallery-hint">Drag / Scroll to browse projects</p>
    </div>
  );
}
