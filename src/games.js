// Browser (pygbag) builds of my Python games, served from public/<folder>.
// Used by game-player.vue (the embedded player) and play.vue (full page).
export default {
  "space-esc": {
    title: "Space Escape",
    folder: "space-esc",
    width: 900,
    height: 780,
    poster: require("./assets/images/SpacePic.png"),
    github: "https://github.com/merlinzhao/space-esc",
    hint:
      "Click the game to start. Arrow keys or WASD to move, Space to shoot. Reach 1000 points to escape!",
  },
  "break-out": {
    title: "Super Break-Out",
    folder: "break-out",
    width: 1000,
    height: 680,
    poster: require("./assets/images/BreakOutPic.png"),
    github: "https://github.com/merlinzhao/Break-Out",
    hint:
      "Click the game, then press Space to start. Player 1: arrow keys, Player 2: A and D. Esc returns to the title screen.",
  },
};
