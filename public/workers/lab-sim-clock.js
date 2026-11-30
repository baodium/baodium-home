/**
 * Metronome for product lab simulation.
 * Posts ticks every 250 ms so LabRuntime can advance off the page's own setInterval.
 * Visibility is checked on the main thread before applying a tick.
 */
let timer = null;
let last = 0;

function stop() {
  if (timer != null) {
    clearInterval(timer);
    timer = null;
  }
  last = 0;
}

self.onmessage = (event) => {
  const data = event.data;
  if (data === "start" || (data && data.type === "start")) {
    stop();
    last = performance.now();
    timer = setInterval(() => {
      const at = performance.now();
      const dt = Math.min(1000, at - last);
      last = at;
      self.postMessage({ type: "tick", dt });
    }, 250);
    return;
  }
  if (data === "stop" || (data && data.type === "stop")) {
    stop();
  }
};
