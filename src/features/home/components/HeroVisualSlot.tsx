import { startTransition, useEffect, useState } from 'react';
import type { HeroItem } from '../data/heroItems';
import { HeroVisual } from './HeroVisual';

export function HeroVisualSlot({ items }: { items: HeroItem[] }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => startTransition(() => setReady(true)));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, []);

  if (ready) return <HeroVisual items={items} />;
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[36rem] lg:max-w-none">
      <div className="aspect-[1/0.86]" />
      <div className="mt-5 min-h-[10.5rem] min-[360px]:min-h-[9rem] sm:min-h-[8rem]" />
      <div className="mt-2 h-24 sm:h-11" />
    </div>
  );
}
