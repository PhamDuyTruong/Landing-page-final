import { useEffect, useMemo, useRef, useState } from 'react';
import { propertyDetails } from '../../data/propertyLandingData';
import './styles.scss';

const COUNT_ANIMATION_DURATION = 1400;

type ParsedAnimatedValue = {
  decimals: number;
  prefix: string;
  suffix: string;
  target: number;
};

function parseAnimatedValue(value: string): ParsedAnimatedValue | null {
  const match = value.match(/^([^0-9-]*)(-?[\d,]+(?:\.\d+)?)(.*)$/);

  if (!match) {
    return null;
  }

  const [, prefix, rawNumber, suffix] = match;
  const normalizedNumber = rawNumber.replace(/,/g, '');
  const target = Number(normalizedNumber);

  if (Number.isNaN(target)) {
    return null;
  }

  return {
    decimals: normalizedNumber.split('.')[1]?.length ?? 0,
    prefix,
    suffix,
    target,
  };
}

function formatAnimatedValue(parsedValue: ParsedAnimatedValue, nextValue: number) {
  return `${parsedValue.prefix}${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: parsedValue.decimals,
    maximumFractionDigits: parsedValue.decimals,
  }).format(nextValue)}${parsedValue.suffix}`;
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);

    return () => {
      mediaQuery.removeEventListener('change', updatePreference);
    };
  }, []);

  return prefersReducedMotion;
}

function AnimatedStatValue({ shouldAnimate, value }: { shouldAnimate: boolean; value: string }) {
  const parsedValue = useMemo(() => parseAnimatedValue(value), [value]);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [displayValue, setDisplayValue] = useState(() => {
    if (!parsedValue || prefersReducedMotion) {
      return value;
    }

    return formatAnimatedValue(parsedValue, 0);
  });

  useEffect(() => {
    if (!parsedValue) {
      setDisplayValue(value);
      return;
    }

    if (prefersReducedMotion || !shouldAnimate) {
      setDisplayValue(prefersReducedMotion ? value : formatAnimatedValue(parsedValue, 0));
      return;
    }

    let animationFrameId = 0;
    const startTime = performance.now();

    const updateValue = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / COUNT_ANIMATION_DURATION, 1);
      const easedProgress = 1 - (1 - progress) ** 3;
      const nextValue = parsedValue.target * easedProgress;
      const roundedValue = Number(nextValue.toFixed(parsedValue.decimals));

      setDisplayValue(formatAnimatedValue(parsedValue, roundedValue));

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(updateValue);
      }
    };

    animationFrameId = window.requestAnimationFrame(updateValue);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [parsedValue, prefersReducedMotion, shouldAnimate, value]);

  return <span>{displayValue}</span>;
}

export function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [hasEnteredViewport, setHasEnteredViewport] = useState(false);

  useEffect(() => {
    const sectionElement = sectionRef.current;

    if (!sectionElement || hasEnteredViewport) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasEnteredViewport(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.35,
      },
    );

    observer.observe(sectionElement);

    return () => {
      observer.disconnect();
    };
  }, [hasEnteredViewport]);

  return (
    <div className="property-stats" aria-label="Property details" ref={sectionRef}>
      <dl className="property-stats__list">
        {propertyDetails.stats.map((stat) => (
          <div className="property-stats__item" key={stat.label}>
            <dt>{stat.label}</dt>
            <dd>
              <AnimatedStatValue shouldAnimate={hasEnteredViewport} value={stat.value} />
            </dd>
          </div>
        ))}
      </dl>
      <dl className="property-stats__price">
        <div>
          <dt>{propertyDetails.price.label}</dt>
          <dd>
            <AnimatedStatValue shouldAnimate={hasEnteredViewport} value={propertyDetails.price.value} />
          </dd>
        </div>
      </dl>
    </div>
  );
}
