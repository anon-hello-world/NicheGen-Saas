# Blank development dashboard: diagnosis and recovery

## Reproduced failure

Both `http://localhost:5173/app` and `/admin` returned a white page in a fresh Chrome context. The process listening on port 5173 was this repository's Vite CLI, with its working directory at `apps/dashboard`; it was not a different project or a static preview.

The HTML and `/src/app/application.tsx` returned successfully, but the entry module referenced these missing optimized modules:

```text
/node_modules/.vite/deps/react.js?v=71ce64c4
/node_modules/.vite/deps/react-dom_client.js?v=71ce64c4
/node_modules/.vite/deps/react-router-dom.js?v=71ce64c4
/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=71ce64c4
```

Chrome reported `504 (Outdated Optimize Dep)` and `net::ERR_ABORTED`. `#root` remained empty. The actual `apps/dashboard/node_modules/.vite` directory was empty while the existing server still served module references from its in-memory dependency metadata. Requesting `react.js` without the version query also produced a missing-file response and a Vite terminal diagnostic identifying the absent file.

Vite's installed optimized-dependency loader maps a failed file read for a versioned dependency request to `ERR_OUTDATED_OPTIMIZED_DEP`; its HTTP middleware returns 504 without logging that particular error. That explains why the original terminal looked ready while browser imports failed. The available evidence does not identify what removed the generated files.

## Application trace

`index.html` loads `src/app/application.tsx`. Its React, React DOM and React Router imports must resolve before `createRoot(...).render(...)` can execute. They did not, so neither the error boundary, `DemoProvider`, nor `BrowserRouter` mounted. This was not an error in `initialState` or `readDemo`: the blank page reproduced without any saved browser state.

The existing application entry point, shared providers, router and feature screens were preserved. No localStorage data was erased, no fixtures were replaced, and no backend changes were made.

## Fix and regression coverage

Stopped the affected root development process and restarted `npm run dev`. Vite regenerated the missing dependency files and metadata. Both routes then rendered their actual headings and content with no console errors, failed requests or HTTP errors.

Added `npm run test:dev`, [a dedicated Playwright configuration](../playwright.dev.config.ts) and [two focused browser checks](../tests/dashboard-dev.spec.ts). These require the Vite client script so a production preview cannot substitute for a development-server check. Each test opens both routes, asserts visible meaningful content, follows sidebar navigation, returns and refreshes. The saved-state case uses an isolated test browser, verifies its edited workspace appears in customer/admin views, and checks that the saved record remains byte-for-byte unchanged.

The prior 15-test browser pass was against static production output. That result did not verify the subsequently started Vite process; this new check closes that handoff gap. [README](../README.md) now documents it and the targeted recovery procedure.

Final checks: `npm run test:dev` passed both browser cases; `npm run check` passed application TypeScript, ESLint and all seven data tests. The new test/configuration also passed a direct TypeScript check. Chrome screenshots of both rendered development dashboards were visually inspected. No application source changed, so the production builds were not rerun for this recovery.

Working review URLs: [Customer](http://localhost:5173/app) and [Admin](http://localhost:5173/admin).
