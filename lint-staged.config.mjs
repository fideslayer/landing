export default {
  "src/**/*.{ts,tsx,css}": () =>
    "pnpm exec playwright test --update-snapshots=all",
};
