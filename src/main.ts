import './styles/main.css';

import { initChiasmus } from './modules/chiasmus';
import { initHero } from './modules/hero';
import { initFx, initInterestCalc, initPlan } from './modules/interactives';
import { runIntro } from './modules/intro';
import { initNavigation } from './modules/navigation';
import { initFullscreen, initKeysCard, initLens, initNotes, initTheme } from './modules/presenter';
import { initAppeals, initDeviceCards, initDeviceIndex, initReferences } from './modules/rhetoric';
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
  safely('devices', initDeviceCards);
  safely('device index', initDeviceIndex);
  safely('appeals', initAppeals);
  safely('references', initReferences);
  safely('waffles', initWaffles);

  safely('shortcuts', initShortcuts);
  safely('timer', initTimer);
  safely('navigation', () => void initNavigation());
  safely('notes', initNotes);
  safely('lens', initLens);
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
