import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{l as t,s as n}from"./blocks-C07icwtd.js";import{i as r}from"./react-CTu1bdxn.js";import{s as i}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as a}from"./mdx-react-shim-DtoZ3pii.js";import{i as o,n as s,r as c}from"./DocTable-CWfT-TMc.js";function l(e){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(n,{title:`Introduction/Contributing`}),`
`,(0,d.jsx)(t.h1,{id:`contributing`,children:`Contributing`}),`
`,(0,d.jsxs)(t.p,{children:[`The full engineering guide is `,(0,d.jsx)(t.code,{children:`stories/_shared/AUTHORING.md`}),`. This page is the short version, plus the checklist
designers use to review a story.`]}),`
`,(0,d.jsx)(t.h2,{id:`ground-rules`,children:`Ground rules`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Render the real component.`}),` Import it from the product or the library — never re-implement or copy it into
the story.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Never call a real backend.`}),` Use the shared fixtures or `,(0,d.jsx)(t.code,{children:`parameters.mockApi`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`Don't change global setup`}),` (`,(0,d.jsx)(t.code,{children:`.storybook/`}),`, the product or the UI library) to make a story work. If a
component can't render without a global change, report it instead.`]}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`where-files-go`,children:`Where files go`}),`
`,(0,d.jsx)(c,{rows:[[`What`,`Path`,`Title`],[`UI library component`,"`stories/components/<group>/<Name>.stories.js`","`Components/<Name>` (layout primitives: `Layout/<Name>`)"],[`Product component`,"`stories/product/<group>/<Name>.stories.js`","`App Components/<Group>/<Name>`"],[`Foundations page`,"`stories/foundations/*.mdx` (+ `*.stories.js` for live parts)","`Foundation/<Page>`"],[`Pattern`,"`stories/patterns/*.stories.js` / `*.mdx`","`Patterns/<Name>`"]]}),`
`,(0,d.jsxs)(t.p,{children:[`The sidebar follows the reference design system: `,(0,d.jsx)(t.em,{children:`Components`}),` is one flat A–Z list, `,(0,d.jsx)(t.em,{children:`Layout`}),` holds Grid, Layout, Affix and Divider. Every component has an `,(0,d.jsx)(t.strong,{children:`All variants`}),` story built with `,(0,d.jsx)(t.code,{children:`allVariants()`}),` from `,(0,d.jsx)(t.code,{children:`stories/_shared/VariantSheet.js`}),`, which shows how often the product uses each value (run `,(0,d.jsx)(t.code,{children:`node scripts/usage-scan.mjs`}),` to refresh the counts).`]}),`
`,(0,d.jsx)(c,{rows:[[`Import`,`From`],["`M*`","`@ui/components/<Folder>/<File>.vue` — e.g. `@ui/components/Button/Button.vue`"],["`Floto*`","`@components/_base-<name>.vue`, `@components/data-picker/_base-<name>.vue`"],[`Toast / notification / confirm`,"`@ui/services` (`successToast`, `errorNotification`, `confirm` …)"],[`Fixtures`,"`@sb/fixtures` (`PRIORITIES`, `STATUSES`, `USERS` …); new area fixtures in `stories/_shared/fixtures/<area>.js`"],[`Test helpers`,"`storybook/test` → `fn`, `expect`, `userEvent`, `within`, `waitFor`"]]}),`
`,(0,d.jsx)(t.h2,{id:`what-every-component-story-file-needs`,children:`What every component story file needs`}),`
`,(0,d.jsxs)(t.ol,{children:[`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`JSDoc on `,(0,d.jsx)(t.code,{children:`meta`})]}),` — what it is, when to use it, when `,(0,d.jsx)(t.em,{children:`not`}),` to (and the alternative). It becomes the Docs intro.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[(0,d.jsx)(t.code,{children:`argTypes`}),` for every public prop`]}),` — read `,(0,d.jsx)(t.code,{children:`defineProps`}),` / `,(0,d.jsx)(t.code,{children:`defineEmits`}),` / slots in the source and document
what is really there, with the real defaults. Events and slots go in `,(0,d.jsx)(t.code,{children:`table: { category: 'Events' | 'Slots' }`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:(0,d.jsx)(t.code,{children:`Playground`})}),` — an args-driven story wired to every control.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.strong,{children:`One story per meaningful variant`}),` — sizes, states (disabled, loading, error, read-only, empty),
with/without icons, long content, RTL-sensitive layouts. Use the `,(0,d.jsx)(t.code,{children:`.sb-row`}),` / `,(0,d.jsx)(t.code,{children:`.sb-col`}),` / `,(0,d.jsx)(t.code,{children:`.sb-label`}),` /
`,(0,d.jsx)(t.code,{children:`.sb-frame`}),` helpers for grids.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`A behaviour story with `,(0,d.jsx)(t.code,{children:`play`})]}),` — click, type, select, open/close or validate, then assert the visible result
or a `,(0,d.jsx)(t.code,{children:`fn()`}),` spy. Popups render in `,(0,d.jsx)(t.code,{children:`document.body`}),`.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsxs)(t.strong,{children:[`Working `,(0,d.jsx)(t.code,{children:`v-model`})]}),` — keep a local `,(0,d.jsx)(t.code,{children:`ref`}),` in `,(0,d.jsx)(t.code,{children:`setup()`}),` and follow the product's binding rules
(`,(0,d.jsx)(t.code,{children:`MInput v-model`}),`, `,(0,d.jsx)(t.code,{children:`MSelect v-model:value`}),`, `,(0,d.jsx)(t.code,{children:`MTab v-model:activeKey`}),`, `,(0,d.jsx)(t.code,{children:`MCheckbox :checked + @change`}),`).`]}),`
`]}),`
`,(0,d.jsx)(t.pre,{children:(0,d.jsx)(t.code,{className:`language-js`,children:`import { fn, expect, userEvent, within } from 'storybook/test'
import MButton from '@ui/components/Button/Button.vue'

/** Buttons start an action. Use one primary button per view; secondary actions use \`default\` or \`text\`. */
export default {
  title: 'Components/Button',
  component: MButton,
  args: { default: 'Create Request', variant: 'primary', onClick: fn() },
  render: (args) => ({
    components: { MButton },
    setup: () => ({ args }),
    template: '<MButton v-bind="args">{{ args.default }}</MButton>',
  }),
}
export const Playground = {}
export const Clicks = {
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button'))
    await expect(args.onClick).toHaveBeenCalled()
  },
}
`})}),`
`,(0,d.jsx)(t.h2,{id:`before-you-open-a-pull-request`,children:`Before you open a pull request`}),`
`,(0,d.jsxs)(t.ul,{children:[`
`,(0,d.jsxs)(t.li,{children:[`Content is `,(0,d.jsx)(t.strong,{children:`realistic ITSM`}),` data (ticket subjects, technicians, departments) — never lorem ipsum.`]}),`
`,(0,d.jsxs)(t.li,{children:[`Checked in `,(0,d.jsx)(t.strong,{children:`Light and Dark`}),`, and in `,(0,d.jsx)(t.strong,{children:`RTL`}),` where layout matters.`]}),`
`,(0,d.jsxs)(t.li,{children:[(0,d.jsx)(t.code,{children:`node scripts/smoke-test.mjs --filter=<story-id-fragment> --shots`}),` passes, and you opened a few screenshots in
`,(0,d.jsx)(t.code,{children:`smoke-shots/`}),` to confirm the story `,(0,d.jsx)(t.em,{children:`looks`}),` right, not just that it rendered.`]}),`
`,(0,d.jsx)(t.li,{children:`No new console errors.`}),`
`]}),`
`,(0,d.jsx)(t.h2,{id:`designer-review-checklist`,children:`Designer review checklist`}),`
`,(0,d.jsx)(t.p,{children:`Use this when reviewing a component or pattern story.`}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Visual`})}),`
`,(0,d.jsx)(s,{items:[`Colours come from tokens — matches *Foundation / Colors*; nothing looks "almost" the brand colour.`,`Type sizes are on the scale (*Foundation / Typography*); labels 500, titles 600.`,`Spacing follows the 4px rhythm; alignment is consistent with neighbouring components.`,`Radius and elevation match *Foundation / Elevation & Radius* (flat surfaces, shadows only on floating UI).`,"Icons are from the registered set, sized `md` by default, coloured through text colour."]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`States`})}),`
`,(0,d.jsx)(s,{items:[`Default, hover, focus (visible focus ring), active, disabled.`,`Loading, empty, error and read-only states exist where the component can be in them.`,`Long content: very long subjects, names and numbers truncate or wrap gracefully; tooltips show the full text.`,`Validation messages are specific and appear next to the field.`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Themes & locales`})}),`
`,(0,d.jsx)(s,{items:[`Dark theme: no white boxes, borders still visible, text legible.`,`RTL: layout mirrors, directional icons flip, text aligns to the start.`,`Labels come from i18n keys (in Storybook they appear humanised, e.g. *Due By*).`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Accessibility`})}),`
`,(0,d.jsx)(s,{items:[`Accessibility panel has no violations (or they are understood and tracked).`,`Keyboard: everything reachable with Tab, operable with Enter/Space/Arrow keys, Esc closes popups.`,`Icon-only buttons have a tooltip and accessible name; status is never conveyed by colour alone.`]}),`
`,(0,d.jsx)(t.p,{children:(0,d.jsx)(t.strong,{children:`Behaviour`})}),`
`,(0,d.jsx)(s,{items:["The Interactions panel shows the `play` test passing.",`Role-dependent UI checked with the **User** toolbar (Technician / Requester).`]})]})}function u(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,d.jsx)(t,{...e,children:(0,d.jsx)(l,{...e})}):l(e)}var d;e((()=>{d=i(),a(),t(),o()}))();export{u as default};