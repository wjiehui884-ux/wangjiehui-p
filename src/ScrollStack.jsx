import { useCallback, useLayoutEffect, useRef } from 'react';
import './ScrollStack.css';

export function ScrollStackItem({ children, itemClassName = '' }) {
  return <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>;
}

function parsePosition(value, viewportHeight) {
  if (typeof value === 'string' && value.includes('%')) {
    return (parseFloat(value) / 100) * viewportHeight;
  }
  return Number.parseFloat(value);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function getDocumentOffsetTop(element) {
  let top = 0;
  let node = element;

  while (node) {
    top += node.offsetTop || 0;
    node = node.offsetParent;
  }

  return top;
}

export default function ScrollStack({
  children,
  className = '',
  itemDistance = 120,
  itemScale = 0.025,
  itemStackDistance = 28,
  stackPosition = '14%',
  scaleEndPosition = '8%',
  baseScale = 0.9,
  rotationAmount = 0,
  blurAmount = 0,
  onStackComplete,
}) {
  const rootRef = useRef(null);
  const cardsRef = useRef([]);
  const frameRef = useRef(0);
  const completedRef = useRef(false);

  const updateCards = useCallback(() => {
    frameRef.current = 0;
    const cards = cardsRef.current;
    if (!cards.length) return;

    const viewportHeight = window.innerHeight;
    const scrollTop = window.scrollY;
    const stackPositionPx = parsePosition(stackPosition, viewportHeight);
    const scaleEndPositionPx = parsePosition(scaleEndPosition, viewportHeight);
    const endElement = rootRef.current?.querySelector('.scroll-stack-end');
    const endTop = endElement ? getDocumentOffsetTop(endElement) : scrollTop + viewportHeight;
    const cardTops = cards.map((card) => getDocumentOffsetTop(card));

    cards.forEach((card, index) => {
      const cardTop = cardTops[index];
      const triggerStart = cardTop - stackPositionPx - itemStackDistance * index;
      const triggerEnd = cardTop - scaleEndPositionPx;
      const pinEnd = endTop - viewportHeight / 2;
      const scaleProgress = clamp((scrollTop - triggerStart) / Math.max(1, triggerEnd - triggerStart), 0, 1);
      const targetScale = baseScale + index * itemScale;
      const scale = 1 - scaleProgress * (1 - targetScale);
      const rotation = rotationAmount ? index * rotationAmount * scaleProgress : 0;
      const isPinned = scrollTop >= triggerStart && scrollTop <= pinEnd;
      const translateY = isPinned
        ? scrollTop - cardTop + stackPositionPx + itemStackDistance * index
        : scrollTop > pinEnd
          ? pinEnd - cardTop + stackPositionPx + itemStackDistance * index
          : 0;

      let blur = 0;
      if (blurAmount) {
        const topIndex = cardTops.reduce((current, itemTop, itemIndex) => {
          const itemStart = itemTop - stackPositionPx - itemStackDistance * itemIndex;
          return scrollTop >= itemStart ? itemIndex : current;
        }, 0);
        if (index < topIndex) blur = (topIndex - index) * blurAmount;
      }

      card.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(3)}) rotate(${rotation.toFixed(2)}deg)`;
      card.style.filter = blur ? `blur(${blur.toFixed(2)}px)` : '';
      card.style.zIndex = String(index + 1);

      if (index === cards.length - 1) {
        const inFinalStack = scrollTop >= triggerStart && scrollTop <= pinEnd;
        if (inFinalStack && !completedRef.current) {
          completedRef.current = true;
          onStackComplete?.();
        } else if (!inFinalStack && completedRef.current) {
          completedRef.current = false;
        }
      }
    });
  }, [
    baseScale,
    blurAmount,
    itemScale,
    itemStackDistance,
    onStackComplete,
    rotationAmount,
    scaleEndPosition,
    stackPosition,
  ]);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    cardsRef.current = Array.from(root.querySelectorAll('.scroll-stack-card'));
    cardsRef.current.forEach((card, index) => {
      card.style.marginBottom = index < cardsRef.current.length - 1 ? `${itemDistance}px` : '0';
      card.style.transformOrigin = 'top center';
      card.style.backfaceVisibility = 'hidden';
      card.style.perspective = '1000px';
      card.style.willChange = 'transform, filter';
      card.style.zIndex = String(index + 1);
    });

    const requestUpdate = () => {
      if (!frameRef.current) {
        frameRef.current = window.requestAnimationFrame(updateCards);
      }
    };

    updateCards();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);

    return () => {
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
    };
  }, [itemDistance, updateCards]);

  return (
    <div ref={rootRef} className={`scroll-stack ${className}`.trim()}>
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
}
