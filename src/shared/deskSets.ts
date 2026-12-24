import type { AppConfig, DeskSetId, PaletteId, PropsConfig } from './types';

export interface DeskSet {
  id: DeskSetId;
  palette: PaletteId;
  props: PropsConfig;
}

const NO_CLASSIC_PROPS = {
  riceBowl: false,
  yellowCushion: false,
  sakuraPetals: false,
};

/** One-click combinations of palette, desk object, mug and ambient effect. */
export const DESK_SETS: DeskSet[] = [
  {
    id: 'matcha-garden',
    palette: 'matcha-garden',
    props: { ...NO_CLASSIC_PROPS, deskBuddy: 'plant', mug: true, ambient: 'leaves' },
  },
  {
    id: 'autumn-cafe',
    palette: 'autumn-cafe',
    props: { ...NO_CLASSIC_PROPS, deskBuddy: 'books', mug: true, ambient: 'autumnLeaves' },
  },
  {
    id: 'starry-night',
    palette: 'starry-night',
    props: { ...NO_CLASSIC_PROPS, deskBuddy: 'moonLamp', mug: false, ambient: 'stars' },
  },
  {
    id: 'snowy-mint',
    palette: 'snowy-mint',
    props: { ...NO_CLASSIC_PROPS, deskBuddy: 'snowGlobe', mug: true, ambient: 'snow' },
  },
];

export function isDeskSetActive(set: DeskSet, config: AppConfig): boolean {
  return (
    config.palette === set.palette &&
    (Object.keys(set.props) as Array<keyof PropsConfig>).every(
      (key) => config.props[key] === set.props[key],
    )
  );
}
