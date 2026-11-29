module.exports = {
  ci: {
    collect: {
      startServerCommand: "npm run start -- -p 3010",
      startServerReadyPattern: "Ready",
      url: [
        "http://127.0.0.1:3010/",
        "http://127.0.0.1:3010/book",
        "http://127.0.0.1:3010/labs",
        "http://127.0.0.1:3010/projects",
        "http://127.0.0.1:3010/labs/incidents/larder/checkout-errors",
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
      target: "temporary-public-storage",
    },
  },
};
