import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,s as r}from"./blocks-C07icwtd.js";import{i}from"./react-CTu1bdxn.js";import{s as a}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as o}from"./mdx-react-shim-DtoZ3pii.js";import{AntTokenBridge as s,RtlPreview as c,ThemeScopes as l,n as u,t as d}from"./Theming.stories-B3_j9UNA.js";function f(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{of:d}),`
`,(0,m.jsx)(n.h1,{id:`theming`,children:`Theming`}),`
`,(0,m.jsxs)(n.p,{children:[`ServiceOps supports `,(0,m.jsx)(n.strong,{children:`Light`}),` and `,(0,m.jsx)(n.strong,{children:`Dark`}),` themes, `,(0,m.jsx)(n.strong,{children:`customer branding`}),` (a custom primary colour) and
`,(0,m.jsx)(n.strong,{children:`right-to-left`}),` languages. All three are driven by CSS custom properties and attributes — no component has
theme-specific code paths.`]}),`
`,(0,m.jsx)(n.h2,{id:`light--dark`,children:`Light & dark`}),`
`,(0,m.jsxs)(n.ol,{children:[`
`,(0,m.jsxs)(n.li,{children:[`Every colour is a CSS variable declared in `,(0,m.jsx)(n.code,{children:`src/design/variable.less`}),`: light values on `,(0,m.jsx)(n.code,{children:`:root`}),`, dark
overrides in `,(0,m.jsx)(n.code,{children:`[data-theme='dark-theme']`}),`.`]}),`
`,(0,m.jsxs)(n.li,{children:[(0,m.jsx)(n.code,{children:`App.vue`}),` watches the user preference (`,(0,m.jsx)(n.code,{children:`preferenceStore.theme`}),`) and sets
`,(0,m.jsx)(n.code,{children:`document.body.setAttribute('data-theme', 'dark-theme')`}),` — or removes the attribute for light. The watcher
is `,(0,m.jsx)(n.code,{children:`flush: 'sync'`}),` so variables flip in the same tick as Ant's ConfigProvider re-renders.`]}),`
`,(0,m.jsxs)(n.li,{children:[`Components only ever reference `,(0,m.jsx)(n.code,{children:`var(--token)`}),` (directly, through LESS variables such as
`,(0,m.jsx)(n.code,{children:`@text-color: var(--page-text-color)`}),`, or through Tailwind's `,(0,m.jsx)(n.code,{children:`@theme inline`}),` mappings), so they recolour
automatically.`]}),`
`]}),`
`,(0,m.jsxs)(n.p,{children:[`In this Storybook the `,(0,m.jsx)(n.strong,{children:`Theme`}),` toolbar sets the same `,(0,m.jsx)(n.code,{children:`body[data-theme]`}),` attribute (via `,(0,m.jsx)(n.code,{children:`@storybook/addon-themes`}),`),
so what you see is exactly the product's dark mode.`]}),`
`,(0,m.jsx)(t,{of:l}),`
`,(0,m.jsxs)(n.p,{children:[`Because the selector is an attribute selector, you can scope a subtree to dark (`,(0,m.jsx)(n.code,{children:`<div data-theme="dark-theme">`}),`) —
handy for always-dark panels. The reverse does not work: a light island inside a dark page inherits the dark
values, because the light values live on `,(0,m.jsx)(n.code,{children:`:root`}),`.`]}),`
`,(0,m.jsx)(`div`,{style:{padding:`10px 14px`,borderLeft:`3px solid #e8b407`,background:`rgba(232,180,7,.08)`,borderRadius:4,fontSize:13,margin:`16px 0`},children:(0,m.jsxs)(n.p,{children:[(0,m.jsx)(`strong`,{children:`Gotcha — restate aliases.`}),` `,(0,m.jsx)(`code`,{children:`data-theme`}),` sits on `,(0,m.jsx)(`code`,{children:`<body>`}),`, not
`,(0,m.jsx)(`code`,{children:`<html>`}),`. A token declared on `,(0,m.jsx)(`code`,{children:`:root`}),` as `,(0,m.jsx)(`code`,{children:`var(--other)`}),` is resolved
`,(0,m.jsx)(`em`,{children:`at the root`}),`, i.e. against the light value of `,(0,m.jsx)(`code`,{children:`--other`}),`. Any alias that must follow the
theme has to be declared again inside the dark block — `,(0,m.jsx)(`code`,{children:`variable.less`}),` does this for the
`,(0,m.jsx)(`code`,{children:`--detail-*`}),` family. Use `,(0,m.jsx)(`em`,{children:`Foundations / Colors → All colour tokens`}),` to see which tokens
have a dark override.`]})}),`
`,(0,m.jsx)(n.h3,{id:`checklist-for-new-ui`,children:`Checklist for new UI`}),`
`,(0,m.jsxs)(n.ul,{children:[`
`,(0,m.jsx)(n.li,{children:`Use tokens for every colour, shadow and border. No hex values in components.`}),`
`,(0,m.jsxs)(n.li,{children:[`Check the story with the Theme toolbar on `,(0,m.jsx)(n.strong,{children:`Dark`}),`. Watch for white boxes (hard-coded `,(0,m.jsx)(n.code,{children:`#fff`}),`), invisible
borders, and shadows that disappear.`]}),`
`,(0,m.jsxs)(n.li,{children:[`Translucent tints: `,(0,m.jsx)(n.code,{children:`color-mix(in srgb, var(--token) 12%, transparent)`}),` works in both themes; LESS `,(0,m.jsx)(n.code,{children:`fade()`}),`
on a literal does not follow the theme.`]}),`
`,(0,m.jsx)(n.li,{children:`Images and illustrations need a dark variant or a transparent background.`}),`
`]}),`
`,(0,m.jsx)(n.h2,{id:`ant-design-token-bridge`,children:`Ant Design token bridge`}),`
`,(0,m.jsxs)(n.p,{children:[`Ant Design Vue v4 components (inside every `,(0,m.jsx)(n.code,{children:`M*`}),` component) take their text colours from the `,(0,m.jsx)(n.code,{children:`ConfigProvider`}),`
theme. `,(0,m.jsx)(n.code,{children:`App.vue`}),` passes CSS variables as token values, so Ant follows the active theme without re-rendering.
This Storybook's `,(0,m.jsx)(n.code,{children:`preview.js`}),` uses the same map.`]}),`
`,(0,m.jsx)(t,{of:s}),`
`,(0,m.jsx)(n.pre,{children:(0,m.jsx)(n.code,{className:`language-js`,children:`// App.vue
const antdTheme = computed(() => ({
  token: {
    colorText: 'var(--page-text-color)',
    colorTextSecondary: 'var(--neutral-regular)',
    colorTextPlaceholder: 'var(--neutral-light)',
    // …
  },
}))
// <ConfigProvider :theme="antdTheme"> … </ConfigProvider>
`})}),`
`,(0,m.jsxs)(n.p,{children:[`Ant tokens that are `,(0,m.jsx)(n.strong,{children:`not`}),` bridged (for example `,(0,m.jsx)(n.code,{children:`colorBorderSecondary`}),`) keep Ant's light default. Where that
shows in dark mode, the product overrides the class in `,(0,m.jsx)(n.code,{children:`src/design/*.less`}),` (see `,(0,m.jsx)(n.code,{children:`.m-interactive-card`}),`).`]}),`
`,(0,m.jsx)(n.h2,{id:`customer-branding`,children:`Customer branding`}),`
`,(0,m.jsxs)(n.p,{children:[`Admins can set a brand colour. `,(0,m.jsx)(n.code,{children:`_base-theme-component.vue`}),` (`,(0,m.jsx)(n.code,{children:`FlotoThemeComponent`}),`) computes a palette and
injects a `,(0,m.jsx)(n.code,{children:`<style>`}),` tag that rewrites `,(0,m.jsx)(n.code,{children:`--primary`}),`, `,(0,m.jsx)(n.code,{children:`--primary-alt`}),`, the primary button tokens and
`,(0,m.jsx)(n.code,{children:`--primary-contrast-text`}),` for both `,(0,m.jsx)(n.code,{children:`:root`}),` and `,(0,m.jsx)(n.code,{children:`[data-theme='dark-theme']`}),`. Text placed on a primary surface
must use `,(0,m.jsx)(n.code,{children:`.text-inverse`}),` (which reads `,(0,m.jsx)(n.code,{children:`--primary-contrast-text`}),`) so it stays legible for any brand colour.
`,(0,m.jsx)(n.code,{children:`--page-link-color`}),` only follows the brand when it has enough contrast with body text.`]}),`
`,(0,m.jsx)(n.h2,{id:`ui-library-tokens`,children:`UI library tokens`}),`
`,(0,m.jsxs)(n.p,{children:[(0,m.jsx)(n.code,{children:`motadata-ui-vue3/src/style/variables.less`}),` declares its own semantic set (`,(0,m.jsx)(n.code,{children:`--color-primary`}),`, `,(0,m.jsx)(n.code,{children:`--bg-surface`}),`,
`,(0,m.jsx)(n.code,{children:`--text-secondary`}),`, `,(0,m.jsx)(n.code,{children:`--border-color-input`}),` …) with a dark block on `,(0,m.jsx)(n.code,{children:`[data-theme='dark']`}),`. The product sets
`,(0,m.jsx)(n.code,{children:`data-theme="dark-theme"`}),`, so that block does `,(0,m.jsx)(n.strong,{children:`not`}),` activate inside the product; product tokens from
`,(0,m.jsx)(n.code,{children:`variable.less`}),` (same names for the shared `,(0,m.jsx)(n.code,{children:`--neutral-*`}),` / `,(0,m.jsx)(n.code,{children:`--border-color`}),`) take precedence. When styling
inside the product, prefer the product tokens.`]}),`
`,(0,m.jsx)(n.h2,{id:`right-to-left`,children:`Right-to-left`}),`
`,(0,m.jsxs)(n.ul,{children:[`
`,(0,m.jsxs)(n.li,{children:[`The product adds `,(0,m.jsx)(n.code,{children:`class="rtl"`}),` to `,(0,m.jsx)(n.code,{children:`<body>`}),` when the user's (or organisation's) language is RTL
(`,(0,m.jsx)(n.code,{children:`authStore.isRtl`}),`); `,(0,m.jsx)(n.code,{children:`src/design/layout.less`}),` sets `,(0,m.jsx)(n.code,{children:`body.rtl { direction: rtl }`}),` plus layout fixes for the nav.`]}),`
`,(0,m.jsxs)(n.li,{children:[`Ant components need `,(0,m.jsx)(n.code,{children:`ConfigProvider direction="rtl"`}),` to mirror popups, carets and input addons.`]}),`
`,(0,m.jsxs)(n.li,{children:[`The `,(0,m.jsx)(n.strong,{children:`Direction`}),` toolbar in this Storybook sets `,(0,m.jsx)(n.code,{children:`<html dir>`}),` and the ConfigProvider `,(0,m.jsx)(n.code,{children:`direction`}),`; it does not
add `,(0,m.jsx)(n.code,{children:`body.rtl`}),`, so nav-specific rules in `,(0,m.jsx)(n.code,{children:`layout.less`}),` are not exercised here.`]}),`
`]}),`
`,(0,m.jsx)(t,{of:c}),`
`,(0,m.jsxs)(n.p,{children:[(0,m.jsx)(n.strong,{children:`Write direction-agnostic CSS:`}),` `,(0,m.jsx)(n.code,{children:`margin-inline-start`}),`, `,(0,m.jsx)(n.code,{children:`padding-inline-end`}),`, `,(0,m.jsx)(n.code,{children:`inset-inline-start`}),`,
`,(0,m.jsx)(n.code,{children:`border-inline-start`}),`, `,(0,m.jsx)(n.code,{children:`text-align: start`}),` — and Tailwind's `,(0,m.jsx)(n.code,{children:`ms-*`}),`, `,(0,m.jsx)(n.code,{children:`me-*`}),`, `,(0,m.jsx)(n.code,{children:`ps-*`}),`, `,(0,m.jsx)(n.code,{children:`pe-*`}),`, `,(0,m.jsx)(n.code,{children:`start-*`}),`, `,(0,m.jsx)(n.code,{children:`end-*`}),`.
Flip icons that point "forward/back" (`,(0,m.jsx)(n.code,{children:`flip="horizontal"`}),`), but not icons of real-world objects (clock, phone).`]})]})}function p(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,m.jsx)(t,{...e,children:(0,m.jsx)(f,{...e})}):f(e)}var m;e((()=>{m=a(),o(),n(),u()}))();export{p as default};