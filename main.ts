/**
 * Spot 7 Differences - TypeScript entry / description.
 *
 * The playable game is the offline, single-file `index.html` in this
 * repository root. Open it in a browser to play; no build step or
 * network connection is required.
 *
 * Gameplay:
 * - Two canvas scenes are shown side by side (left and right).
 * - Find the 7 differences between the two scenes.
 * - Click a difference in either scene; a hit is marked with a red circle.
 * - The header shows progress as `Found x/7` together with a timer.
 * - Finding all 7 differences shows `You win`.
 * - Use `Restart` to start a new round.
 */

export const game = {
  name: "Spot 7 Differences",
  entryFile: "index.html",
  differencesToFind: 7,
  offlineSingleFile: true,
  description:
    "Compare the left and right canvas scenes, click each of the 7 " +
    "differences in either scene to mark it with a red circle, watch " +
    "the Found x/7 counter and timer, and restart after you win.",
} as const;

export default game;
