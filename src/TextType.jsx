import { createElement, useEffect, useMemo, useRef, useState } from 'react';
import './TextType.css';

function TextType({
  text,
  as: Component = 'div',
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = true,
  className = '',
  showCursor = true,
  cursorCharacter = '|',
  cursorClassName = '',
  variableSpeed,
  onSentenceComplete,
  ...props
}) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const delayRef = useRef(initialDelay);

  const textArray = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);

  useEffect(() => {
    let timeout;
    const currentText = textArray[currentTextIndex] ?? '';

    const getTypingDelay = () => {
      if (!variableSpeed) return typingSpeed;
      return Math.random() * (variableSpeed.max - variableSpeed.min) + variableSpeed.min;
    };

    if (isDeleting) {
      if (displayedText === '') {
        setIsDeleting(false);

        if (currentTextIndex === textArray.length - 1 && !loop) {
          return undefined;
        }

        onSentenceComplete?.(currentText, currentTextIndex);
        setCurrentTextIndex((prev) => (prev + 1) % textArray.length);
        setCurrentCharIndex(0);
        delayRef.current = 0;
        return undefined;
      }

      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev.slice(0, -1));
      }, deletingSpeed);
    } else if (currentCharIndex < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayedText((prev) => prev + currentText[currentCharIndex]);
        setCurrentCharIndex((prev) => prev + 1);
        delayRef.current = 0;
      }, delayRef.current || getTypingDelay());
    } else if (loop || currentTextIndex < textArray.length - 1) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseDuration);
    } else {
      onSentenceComplete?.(currentText, currentTextIndex);
    }

    return () => clearTimeout(timeout);
  }, [
    currentCharIndex,
    currentTextIndex,
    deletingSpeed,
    displayedText,
    isDeleting,
    loop,
    onSentenceComplete,
    pauseDuration,
    textArray,
    typingSpeed,
    variableSpeed,
  ]);

  return createElement(
    Component,
    {
      className: `text-type ${className}`,
      ...props,
    },
    <span className="text-type__content">{displayedText}</span>,
    showCursor && (
      <span className={`text-type__cursor ${cursorClassName}`}>
        {cursorCharacter}
      </span>
    ),
  );
}

export default TextType;
