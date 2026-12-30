module.exports = {
  ci: {
    collect: {
      url: [
        "http://127.0.0.1:3000/",
        "http://127.0.0.1:3000/about",
        "http://127.0.0.1:3000/news",
        "http://127.0.0.1:3000/projects",
        "http://127.0.0.1:3000/labs",
        "http://127.0.0.1:3000/book",
        "http://127.0.0.1:3000/book/chapter-1",
        "http://127.0.0.1:3000/labs/lessons",
        "http://127.0.0.1:3000/labs/lessons/slo",
        "http://127.0.0.1:3000/labs/exercises",
        "http://127.0.0.1:3000/labs/exercises/status-counts",
        "http://127.0.0.1:3000/labs/book",
        "http://127.0.0.1:3000/labs/book/chapter-1",
        "http://127.0.0.1:3000/labs/local",
        "http://127.0.0.1:3000/labs/incidents/larder/checkout-errors",
        "http://127.0.0.1:3000/labs/incidents/northlight/stalls",
        "http://127.0.0.1:3000/labs/incidents/porch/signin",
        "http://127.0.0.1:3000/play",
        "http://127.0.0.1:3000/play/slo-watch",
        "http://127.0.0.1:3000/sre-labs/observability",
      ],
      numberOfRuns: 1,
      settings: {
        preset: "desktop",
        formFactor: "mobile",
        throttlingMethod: "simulate",
        screenEmulation: {
          mobile: true,
          width: 390,
          height: 844,
          deviceScaleFactor: 2,
          disabled: false,
        },
        onlyCategories: ["performance", "accessibility"],
      },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.5 }],
        "largest-contentful-paint": ["error", { maxNumericValue: 2000 }],
        "cumulative-layout-shift": ["error", { maxNumericValue: 0.05 }],
        "total-blocking-time": ["error", { maxNumericValue: 150 }],
      },
    },
    upload: {
      target: "filesystem",
      outputDir: "artifacts/phase-9/lighthouse",
    },
  },
};
