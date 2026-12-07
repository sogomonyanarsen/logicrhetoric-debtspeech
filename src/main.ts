import './styles/main.css';

import { initChiasmus } from './modules/chiasmus';
import { initHero } from './modules/hero';
import { initFx, initInterestCalc, initPlan } from './modules/interactives';
import { runIntro } from './modules/intro';
import { initNavigation } from './modules/navigation';
import { initFullscreen, initKeysCard, initNotes, initTheme } from './modules/presenter';
import { initReferences } from './modules/references';
import { initShortcuts } from './modules/shortcuts';
import { initTimer } from './modules/timer';
import { initCounters, initMarquee, initReveal, initWaffles } from './modules/visuals';

/** Runs one feature in isolation so a failure in one never breaks the others. */
function safely(name: string, init: () => void): void {
  try {
    init();
  } catch (error) {
    console.error(`[${name}] failed to initialise`, error);
  }
}

function boot(): void {
  // Content first: everything that adds DOM must run before observers start.
  safely('references', initReferences);
  safely('waffles', initWaffles);

  safely('shortcuts', initShortcuts);
  safely('timer', initTimer);
  safely('navigation', () => void initNavigation());
  safely('notes', initNotes);
  safely('theme', initTheme);
  safely('fullscreen', initFullscreen);
  safely('keys', initKeysCard);

  safely('interest', initInterestCalc);
  safely('fx', initFx);
  safely('plan', initPlan);
  safely('chiasmus', initChiasmus);

  let hero: ReturnType<typeof initHero> | undefined;
  safely('hero', () => {
    hero = initHero();
  });

  runIntro()
    .catch((error: unknown) => console.error('[intro]', error))
    .finally(() => {
      safely('reveal', initReveal);
      safely('counters', initCounters);
      safely('marquee', initMarquee);
      hero?.split();
    });
}

boot();
