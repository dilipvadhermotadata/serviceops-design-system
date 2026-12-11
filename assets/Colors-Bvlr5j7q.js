import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,s as r}from"./blocks-C07icwtd.js";import{i}from"./react-CTu1bdxn.js";import{s as a}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as o}from"./mdx-react-shim-DtoZ3pii.js";import{AllTokens as s,Borders as c,Brand as l,ChartPalette as u,KeyPairs as d,Neutrals as f,Severity as p,StatusColors as m,StatusTags as h,Surfaces as g,TextColors as _,n as v,t as y}from"./Colors.stories-CBi3CT6m.js";function b(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(r,{of:y}),`
`,(0,S.jsx)(n.h1,{id:`colors`,children:`Colors`}),`
`,(0,S.jsxs)(n.p,{children:[`Every swatch on this page is read `,(0,S.jsx)(n.strong,{children:`live`}),` from the running stylesheet with `,(0,S.jsx)(n.code,{children:`getComputedStyle`}),`, so it is
always exactly what the product renders. Switch the `,(0,S.jsx)(n.strong,{children:`Theme`}),` toolbar to `,(0,S.jsx)(n.em,{children:`Dark`}),` and the values update.
Click any token name to copy `,(0,S.jsx)(n.code,{children:`var(--token)`}),`.`]}),`
`,(0,S.jsxs)(n.p,{children:[(0,S.jsx)(n.strong,{children:`Source of truth:`}),` `,(0,S.jsx)(n.code,{children:`motadata-itsm-frontend-vue3/src/design/variable.less`}),`. The light values sit in `,(0,S.jsx)(n.code,{children:`:root`}),`;
the dark overrides live in `,(0,S.jsx)(n.code,{children:`[data-theme='dark-theme']`}),` (from about line 745). Tailwind utilities
(`,(0,S.jsx)(n.code,{children:`bg-primary`}),`, `,(0,S.jsx)(n.code,{children:`text-secondary-red`}),`, `,(0,S.jsx)(n.code,{children:`border-line`}),` …) are mapped onto the same variables in `,(0,S.jsx)(n.code,{children:`src/style.css`}),`
(`,(0,S.jsx)(n.code,{children:`@theme inline`}),`), so a utility class and a `,(0,S.jsx)(n.code,{children:`var()`}),` always agree.`]}),`
`,(0,S.jsx)(`div`,{style:{padding:`10px 14px`,borderLeft:`3px solid #e8b407`,background:`rgba(232,180,7,.08)`,borderRadius:4,fontSize:13,margin:`16px 0`},children:(0,S.jsxs)(n.p,{children:[(0,S.jsx)(`strong`,{children:`Rule of thumb:`}),` never hard-code a hex value in a component. Use a token with a matching
`,(0,S.jsx)(`em`,{children:`role`}),` (surface, text, border, status). If no token fits, add one to `,(0,S.jsx)(`code`,{children:`variable.less`}),` in
`,(0,S.jsx)(`strong`,{children:`both`}),` the light and dark blocks.`]})}),`
`,(0,S.jsx)(n.h2,{id:`text-contrast-at-a-glance`,children:`Text contrast at a glance`}),`
`,(0,S.jsxs)(n.p,{children:[`Contrast of the main text tokens against `,(0,S.jsx)(n.code,{children:`--page-background-color`}),` in the current theme (WCAG 2.1: 4.5 : 1 for body text, 3 : 1 for large text and icons).`]}),`
`,(0,S.jsx)(t,{of:d}),`
`,(0,S.jsx)(n.h2,{id:`brand--primary`,children:`Brand & primary`}),`
`,(0,S.jsxs)(n.p,{children:[`The default ServiceOps theme is monochrome: `,(0,S.jsx)(n.code,{children:`--primary`}),` is near-black in light mode and near-white in dark mode.
Customers can re-brand it (Admin → Branding); `,(0,S.jsx)(n.code,{children:`_base-theme-component.vue`}),` then rewrites `,(0,S.jsx)(n.code,{children:`--primary`}),`, the
button tokens and `,(0,S.jsx)(n.code,{children:`--primary-contrast-text`}),` at runtime. So `,(0,S.jsxs)(n.strong,{children:[`use `,(0,S.jsx)(n.code,{children:`--primary`}),` for interactive emphasis, never for
plain text`]}),`, and use `,(0,S.jsx)(n.code,{children:`--page-link-color`}),` for links.`]}),`
`,(0,S.jsx)(t,{of:l}),`
`,(0,S.jsx)(n.h2,{id:`neutrals`,children:`Neutrals`}),`
`,(0,S.jsx)(n.p,{children:`The neutral ramp carries most of the UI — text hierarchy, borders, hover and disabled states.`}),`
`,(0,S.jsx)(t,{of:f}),`
`,(0,S.jsx)(n.h2,{id:`status-secondary-colours`,children:`Status (secondary) colours`}),`
`,(0,S.jsxs)(n.p,{children:[`Semantic colours for success, warning and error. They are aliases of the severity ramp, so a "critical" chart
and an error message always match. Tailwind: `,(0,S.jsx)(n.code,{children:`text-secondary-red`}),`, `,(0,S.jsx)(n.code,{children:`bg-secondary-green`}),` …`]}),`
`,(0,S.jsx)(t,{of:m}),`
`,(0,S.jsx)(n.h2,{id:`severity`,children:`Severity`}),`
`,(0,S.jsxs)(n.p,{children:[`Monitoring / health states. Each state has a base colour (dots, chart series, icons) and a `,(0,S.jsx)(n.code,{children:`-lighter`}),` tint
(chip backgrounds, cell fills). Use them via the `,(0,S.jsx)(n.code,{children:`.severity-*`}),` classes in `,(0,S.jsx)(n.code,{children:`src/design/severity.less`}),` or the tokens directly.`]}),`
`,(0,S.jsx)(t,{of:p}),`
`,(0,S.jsx)(n.h3,{id:`status-tags-on-detail-pages`,children:`Status tags on detail pages`}),`
`,(0,S.jsx)(n.p,{children:`Tinted chips used in the ticket header meta row. These are deliberately softer than the severity ramp.`}),`
`,(0,S.jsx)(t,{of:h}),`
`,(0,S.jsx)(n.h2,{id:`chart-palette`,children:`Chart palette`}),`
`,(0,S.jsx)(n.p,{children:`Categorical series colours for Highcharts widgets, in their default order. Use them in sequence — do not pick
colours for meaning (use the severity ramp for that).`}),`
`,(0,S.jsx)(t,{of:u}),`
`,(0,S.jsx)(n.h2,{id:`surfaces`,children:`Surfaces`}),`
`,(0,S.jsx)(t,{of:g}),`
`,(0,S.jsx)(n.h2,{id:`text`,children:`Text`}),`
`,(0,S.jsx)(t,{of:_}),`
`,(0,S.jsx)(n.h2,{id:`borders`,children:`Borders`}),`
`,(0,S.jsx)(t,{of:c}),`
`,(0,S.jsx)(n.h2,{id:`all-colour-tokens`,children:`All colour tokens`}),`
`,(0,S.jsxs)(n.p,{children:[`Every colour custom property declared on `,(0,S.jsx)(n.code,{children:`:root`}),` or `,(0,S.jsx)(n.code,{children:`[data-theme='dark-theme']`}),`, discovered from the loaded
stylesheets. Tokens `,(0,S.jsx)(n.strong,{children:`without`}),` the `,(0,S.jsx)(n.em,{children:`dark`}),` badge keep their light value in dark mode — check those before using
them on a surface that must work in both themes.`]}),`
`,(0,S.jsx)(t,{of:s}),`
`,(0,S.jsx)(n.h2,{id:`notes-for-engineers`,children:`Notes for engineers`}),`
`,(0,S.jsxs)(n.ul,{children:[`
`,(0,S.jsxs)(n.li,{children:[`Reference tokens as `,(0,S.jsx)(n.code,{children:`var(--token)`}),` in CSS/LESS and inline styles; in templates prefer the Tailwind mappings
(`,(0,S.jsx)(n.code,{children:`bg-page-bg`}),`, `,(0,S.jsx)(n.code,{children:`border-line`}),`, `,(0,S.jsx)(n.code,{children:`text-primary`}),`) or the plain classes in `,(0,S.jsx)(n.code,{children:`src/design/text.less`}),`
(`,(0,S.jsx)(n.code,{children:`.text-neutral-light`}),`, `,(0,S.jsx)(n.code,{children:`.text-helper`}),`, `,(0,S.jsx)(n.code,{children:`.text-detail`}),` …).`]}),`
`,(0,S.jsxs)(n.li,{children:[`LESS functions (`,(0,S.jsx)(n.code,{children:`fade()`}),`, `,(0,S.jsx)(n.code,{children:`tint()`}),`) cannot read `,(0,S.jsx)(n.code,{children:`var()`}),` values. For a translucent variant use
`,(0,S.jsx)(n.code,{children:`color-mix(in srgb, var(--token) 12%, transparent)`}),` or declare a dedicated token.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.code,{children:`[data-theme]`}),` is set on `,(0,S.jsx)(n.code,{children:`<body>`}),`, so a token aliased with `,(0,S.jsx)(n.code,{children:`var()`}),` in `,(0,S.jsx)(n.code,{children:`:root`}),` is resolved against the
light value unless it is `,(0,S.jsx)(n.strong,{children:`restated`}),` in the dark block. See `,(0,S.jsx)(n.em,{children:`Foundations / Theming`}),`.`]}),`
`,(0,S.jsxs)(n.li,{children:[(0,S.jsx)(n.code,{children:`src/style.css`}),` still contains a temporary `,(0,S.jsx)(n.code,{children:`:root`}),` block (FullCalendar demo) that re-declares some
neutrals. Whichever loads last wins — another reason to trust the live values on this page over reading the files.`]}),`
`]})]})}function x(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;e((()=>{S=a(),o(),n(),v()}))();export{x as default};