import energy from '@/assets/tracks/energy_pop.mp3.asset.json';
import lofi from '@/assets/tracks/lofi_chill.mp3.asset.json';
import summer from '@/assets/tracks/summer_acoustic.mp3.asset.json';
import night from '@/assets/tracks/night_trap.mp3.asset.json';

export type Sound = { id: string; name: string; url: string };

export const BUILT_IN_TRACKS: (Sound & { mood: string })[] = [
  { id: 'energy', name: 'Энергия', mood: 'Танцевальный поп', url: energy.url },
  { id: 'lofi', name: 'Лоу-фай вечер', mood: 'Спокойный бит', url: lofi.url },
  { id: 'summer', name: 'Лето', mood: 'Акустика', url: summer.url },
  { id: 'night', name: 'Ночной город', mood: 'Трэп', url: night.url },
];
