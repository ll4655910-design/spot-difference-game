// Level definitions: where each difference sits on the 640x480 painting,
// how generous its click radius is, and what to call it when found.
export const LEVELS = [
  {
    id: 'harbor', name: 'Harbor Dawn', tagline: 'Fishing boats, first light',
    timeBonus: 180,
    differences: [
      { id: 'cloud', x: 318, y: 44, r: 44, label: 'a cloud drifted away' },
      { id: 'gull', x: 392, y: 84, r: 30, label: 'one gull is missing' },
      { id: 'stripe', x: 83, y: 222, r: 38, label: 'the lighthouse stripes changed colour' },
      { id: 'window', x: 177, y: 275, r: 26, label: 'a harbour window went dark' },
      { id: 'flag', x: 424, y: 177, r: 28, label: 'the mast flag changed colour' },
      { id: 'sail', x: 436, y: 250, r: 36, label: 'the sail stripe changed colour' },
      { id: 'lantern', x: 268, y: 344, r: 32, label: 'a dock lantern is gone' },
      { id: 'buoy', x: 560, y: 378, r: 34, label: 'the buoy was repainted' },
      { id: 'cat', x: 308, y: 402, r: 38, label: "the harbour cat's tail dropped" },
    ],
  },
  {
    id: 'garden', name: 'Tea Garden', tagline: 'Koi, blossom and a quiet bridge',
    timeBonus: 200,
    differences: [
      { id: 'pagoda', x: 147, y: 212, r: 28, label: 'a pagoda window went dark' },
      { id: 'lantern', x: 178, y: 268, r: 32, label: 'a lantern was snuffed out' },
      { id: 'blossom', x: 492, y: 202, r: 42, label: 'a blossom cluster fell' },
      { id: 'rail', x: 427, y: 298, r: 34, label: 'a bridge rail post is missing' },
      { id: 'koi', x: 392, y: 428, r: 40, label: 'the white koi turned violet' },
      { id: 'koi2', x: 300, y: 378, r: 38, label: 'the pink koi swam away' },
      { id: 'steam', x: 164, y: 356, r: 40, label: 'the tea stopped steaming' },
      { id: 'frog', x: 552, y: 420, r: 36, label: 'the frog hopped off' },
    ],
  },
  {
    id: 'market', name: 'Night Market', tagline: 'String lights and steamed buns',
    timeBonus: 220,
    differences: [
      { id: 'moon', x: 556, y: 76, r: 42, label: 'the moon waned to a crescent' },
      { id: 'star', x: 127, y: 31, r: 30, label: 'a star went out' },
      { id: 'bulb', x: 363, y: 204, r: 34, label: 'a string-light bulb is missing' },
      { id: 'cat', x: 118, y: 240, r: 38, label: 'the roof cat slipped away' },
      { id: 'steam', x: 76, y: 276, r: 34, label: 'the buns stopped steaming' },
      { id: 'jars', x: 188, y: 330, r: 32, label: 'a pickle jar was sold' },
      { id: 'balloon', x: 292, y: 276, r: 40, label: 'a balloon changed colour' },
      { id: 'awning', x: 520, y: 282, r: 52, label: 'the fruit stall awning changed colour' },
    ],
  },
];
