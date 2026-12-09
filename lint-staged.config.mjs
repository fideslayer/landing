export default {
  // .husky/pre-push runs `lint-staged --diff=HEAD^...HEAD`.
  // So only the last pushed commit counts.
  // Screenshots regenerate only when that commit changes a file matching this glob.
  // This is true even when the commit also includes baselines.
  // A commit that changes no matching file skips regeneration.
  // Examples: only baselines, tests or config.
  // A push of several commits regenerates only for the last one.
  "src/**/*.{ts,tsx,css}": () =>
    "pnpm exec playwright test --update-snapshots=all",
};
