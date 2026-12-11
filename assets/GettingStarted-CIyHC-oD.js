import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{l as t,s as n}from"./blocks-C07icwtd.js";import{i as r}from"./react-CTu1bdxn.js";import{s as i}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as a}from"./mdx-react-shim-DtoZ3pii.js";import{i as o,r as s}from"./DocTable-CWfT-TMc.js";function c(e){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(n,{title:`Introduction/Getting Started`}),`
`,(0,u.jsx)(t.h1,{id:`getting-started`,children:`Getting Started`}),`
`,(0,u.jsx)(t.h2,{id:`run-it-locally`,children:`Run it locally`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-bash`,children:`cd new-ui/storybook
npm install          # first time only
npm run storybook    # → http://localhost:6010
`})}),`
`,(0,u.jsx)(t.p,{children:`The dev server hot-reloads: edit a story, a product component or a UI-library component and the page updates.`}),`
`,(0,u.jsx)(s,{rows:[[`Script`,`What it does`],["`npm run storybook`",`Dev server on port **6010**.`],["`npm run build-storybook`","Static site in `storybook-static/` — host it anywhere (S3, Nginx, GitHub Pages)."],["`npm run preview-static`",`Serves the built site on port 6007 to check it before publishing.`],["`node scripts/smoke-test.mjs [--filter=<id>] [--shots]`","Opens every story headless and reports render errors, exceptions and failing `play` tests; `--shots` saves screenshots to `smoke-shots/`."]]}),`
`,(0,u.jsx)(t.h2,{id:`how-the-workspace-is-wired`,children:`How the workspace is wired`}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{children:`new-ui/
├─ motadata-ui-vue3/            → M* component library   (@ui, @motadata/ui)
├─ motadata-itsm-frontend-vue3/ → product + Floto*         (@, @components, @state …)
└─ storybook/                   → this workspace (stories only, no copied code)
`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Sources are read in place.`}),` `,(0,u.jsx)(t.code,{children:`.storybook/main.js`}),` mirrors the product's Vite config: the same path aliases
(`,(0,u.jsx)(t.code,{children:`@components`}),`, `,(0,u.jsx)(t.code,{children:`@ui`}),`, `,(0,u.jsx)(t.code,{children:`@state`}),`, `,(0,u.jsx)(t.code,{children:`@assets`}),` …), the same Vite plugins loaded from the product's own
`,(0,u.jsx)(t.code,{children:`node_modules`}),` (`,(0,u.jsx)(t.code,{children:`@vitejs/plugin-vue`}),`, `,(0,u.jsx)(t.code,{children:`@tailwindcss/vite`}),`, `,(0,u.jsx)(t.code,{children:`vite-svg-loader`}),`), and the same LESS globals
(`,(0,u.jsx)(t.code,{children:`variables.less`}),`, `,(0,u.jsx)(t.code,{children:`variable.less`}),`, `,(0,u.jsx)(t.code,{children:`design/index.less`}),`).`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`One copy of each runtime.`}),` `,(0,u.jsx)(t.code,{children:`vue`}),`, `,(0,u.jsx)(t.code,{children:`ant-design-vue`}),`, `,(0,u.jsx)(t.code,{children:`pinia`}),`, `,(0,u.jsx)(t.code,{children:`vue-router`}),` and `,(0,u.jsx)(t.code,{children:`vue-i18n`}),` are `,(0,u.jsx)(t.code,{children:`file:`}),` links
to the product's copies and deduped, so the product, the library and Storybook share a single instance.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Same app setup.`}),` `,(0,u.jsx)(t.code,{children:`.storybook/preview.js`}),` boots each story like `,(0,u.jsx)(t.code,{children:`src/main.js`}),`: Pinia, a memory router,
`,(0,u.jsx)(t.code,{children:`app.use(ui)`}),`, PortalVue, i18n, plugin components, `,(0,u.jsx)(t.code,{children:`registerBaseComponents()`}),` (all `,(0,u.jsx)(t.code,{children:`Floto*`}),`), the rich
editor and directives — then wraps the story in Ant's `,(0,u.jsx)(t.code,{children:`ConfigProvider`}),` with the product's token bridge.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Styles.`}),` `,(0,u.jsx)(t.code,{children:`stories/_shared/tailwind.css`}),` imports the product's `,(0,u.jsx)(t.code,{children:`src/style.css`}),` and tells Tailwind to scan
the product, the library and the stories; then `,(0,u.jsx)(t.code,{children:`src/design/app.less`}),` is loaded exactly as in the app.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Icons.`}),` All icon registrations from `,(0,u.jsx)(t.code,{children:`src/assets/icons/`}),` are awaited before a story renders, so `,(0,u.jsx)(t.code,{children:`<MIcon>`}),`
never flashes empty.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Translations`}),` come from the API at runtime in the product. Here a missing key falls back to readable text
(`,(0,u.jsx)(t.code,{children:`request.due_by`}),` → `,(0,u.jsx)(t.em,{children:`Due By`}),`).`]}),`
`]}),`
`,(0,u.jsxs)(t.p,{children:[(0,u.jsx)(t.code,{children:`@sb`}),` is an extra alias for `,(0,u.jsx)(t.code,{children:`stories/_shared/`}),` (fixtures and helpers).`]}),`
`,(0,u.jsx)(t.h2,{id:`api-mocking`,children:`API mocking`}),`
`,(0,u.jsxs)(t.p,{children:[`No story talks to a backend. `,(0,u.jsx)(t.code,{children:`stories/_shared/mock-api.js`}),` replaces axios' adapter `,(0,u.jsx)(t.strong,{children:`before`}),` the product creates
its API client, so every product request — from stores, pickers, composables — is answered locally.`]}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Shared lookups are always on.`}),` Priority, urgency, impact, status, department, location, technician/user
and group endpoints return realistic fixtures (`,(0,u.jsx)(t.code,{children:`stories/_shared/fixtures.js`}),`: `,(0,u.jsx)(t.code,{children:`PRIORITIES`}),`, `,(0,u.jsx)(t.code,{children:`STATUSES`}),`,
`,(0,u.jsx)(t.code,{children:`USERS`}),` …). Pickers just work.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Per-story routes`}),` go in `,(0,u.jsx)(t.code,{children:`parameters.mockApi`}),`. Use them for list data, slow responses and failures:`]}),`
`]}),`
`,(0,u.jsx)(t.pre,{children:(0,u.jsx)(t.code,{className:`language-js`,children:`export const SlowAndFailing = {
  parameters: {
    mockApi: [
      { method: 'post', url: /\\/request\\/search/, response: { objectList: ROWS, totalCount: 42 } },
      { url: /\\/category\\//, delay: 1500, response: { objectList: [] } },               // loading state
      { url: /\\/category\\//, status: 500, response: { userMessage: 'Server error' } },  // error state
    ],
  },
}
`})}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.code,{children:`url`}),` is a substring or RegExp; `,(0,u.jsx)(t.code,{children:`response`}),` can be a function of the axios config. Unmatched requests get
`,(0,u.jsx)(t.code,{children:`{ objectList: [], totalCount: 0 }`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[`Every request made by the current story is recorded in `,(0,u.jsx)(t.code,{children:`requestLog`}),` (`,(0,u.jsx)(t.code,{children:`window.__sbRequestLog`}),` in the console) —
handy for asserting in a `,(0,u.jsx)(t.code,{children:`play`}),` function that a component called the right endpoint.`]}),`
`,(0,u.jsxs)(t.li,{children:[`Responses must be `,(0,u.jsx)(t.strong,{children:`server-shaped`}),` — the product's `,(0,u.jsx)(t.code,{children:`src/data/*.js`}),` transforms run on them exactly as in the app.`]}),`
`]}),`
`,(0,u.jsx)(t.h2,{id:`the-user-toolbar`,children:`The User toolbar`}),`
`,(0,u.jsxs)(t.p,{children:[`Many components behave differently per role, and product stores only fetch lookups when someone is signed in.
The `,(0,u.jsx)(t.strong,{children:`User`}),` toolbar patches the auth store before each story:`]}),`
`,(0,u.jsx)(s,{rows:[[`Option`,`Session`],[`Technician (default)`,`Aarav Shah, technician portal`],[`Admin`,`Admin User, technician portal`],[`Requester`,"Priya Nair, **support portal** (`loginType: 'support-portal'`) — portal-specific labels and endpoints"],[`Signed out`,`no user / token — public endpoints, login-only UI`]]}),`
`,(0,u.jsxs)(t.p,{children:[`A story can pin its own role with `,(0,u.jsx)(t.code,{children:`parameters: { session: 'requester' }`}),`.`]}),`
`,(0,u.jsx)(t.h2,{id:`troubleshooting`,children:`Troubleshooting`}),`
`,(0,u.jsxs)(t.ul,{children:[`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`A component renders empty`}),` — it probably calls an endpoint that isn't mocked. Check `,(0,u.jsx)(t.code,{children:`window.__sbRequestLog`}),`
and add a `,(0,u.jsx)(t.code,{children:`mockApi`}),` route.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`"No such validator"`}),` — import the product's rules in the story: `,(0,u.jsx)(t.code,{children:`import '@/validations'`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Popup content not found in a test`}),` — dropdowns, modals and toasts render in `,(0,u.jsx)(t.code,{children:`document.body`}),`; query them with
`,(0,u.jsx)(t.code,{children:`within(document.body)`}),`.`]}),`
`,(0,u.jsxs)(t.li,{children:[(0,u.jsx)(t.strong,{children:`Styles look off only here`}),` — check Dark/RTL toolbar state first, then compare with the product. Do not patch
styles in a story; report the difference.`]}),`
`]})]})}function l(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,u.jsx)(t,{...e,children:(0,u.jsx)(c,{...e})}):c(e)}var u;e((()=>{u=i(),a(),t(),o()}))();export{l as default};