/*
 * Animated "Worm on a String" cursors by food.exe
 * https://www.rw-designer.com/cursor-set/worm-on-a-string
 * License: Creative Commons Attribution (see readme.txt)
 *
 * Browsers don't play animated .ani cursors, so the frames were extracted
 * to PNG and are swapped here on the original timing (1/6 s per step).
 */
(function () {
  var base = "assets/cursors/";
  var stepMs = 167;
  var cursors = {
    "--worm-pointer": {
      frames: "WormPointer", hotspot: "0 0", fallback: "auto",
      seq: [0,0,1,0,0,2,2,2,2,2,0,0,1,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,1,0,0,0,0,0,2]
    },
    "--worm-link": {
      frames: "WormLinkSelect", hotspot: "0 0", fallback: "pointer",
      seq: [0,0,1,0,0,2,2,2,2,2,2,0,0,1,0,0,0,0,0,0,0,0,0,0,3,3,3,3,3,3,1,0,0,0,0,0]
    }
  };

  // Touch screens have no cursor: leave them alone.
  if (window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;

  var root = document.documentElement;
  var names = Object.keys(cursors);

  function value(c, frame) {
    return "url(" + base + c.frames + "-" + frame + ".png) " + c.hotspot + ", " + c.fallback;
  }

  // Preload every frame so the swap never flickers.
  names.forEach(function (name) {
    for (var i = 0; i < 4; i++) new Image().src = base + cursors[name].frames + "-" + i + ".png";
  });

  var step = 0;
  setInterval(function () {
    if (document.hidden) return;
    names.forEach(function (name) {
      var c = cursors[name];
      root.style.setProperty(name, value(c, c.seq[step % c.seq.length]));
    });
    step++;
  }, stepMs);
})();
