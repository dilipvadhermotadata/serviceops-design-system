import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,s as r}from"./blocks-C07icwtd.js";import{i}from"./react-CTu1bdxn.js";import{s as a}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as o}from"./mdx-react-shim-DtoZ3pii.js";import{i as s,r as c}from"./DocTable-CWfT-TMc.js";import{FontFamily as l,Headings as u,TextClasses as d,TypeScale as f,WeightsAndUtilities as p,n as m,t as h}from"./Typography.stories-Den7clO6.js";function g(e){let n={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,p:`p`,strong:`strong`,...i(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(r,{of:h}),`
`,(0,v.jsx)(n.h1,{id:`typography`,children:`Typography`}),`
`,(0,v.jsxs)(n.p,{children:[`ServiceOps is a dense, data-heavy product: most text is `,(0,v.jsx)(n.strong,{children:`12–13px`}),`, and hierarchy comes from weight and
colour more than from size. All values below are measured from the live DOM.`]}),`
`,(0,v.jsxs)(n.p,{children:[(0,v.jsx)(n.strong,{children:`Sources:`}),` `,(0,v.jsx)(n.code,{children:`src/design/variable.less`}),` (`,(0,v.jsx)(n.code,{children:`--text-*`}),` tiers), `,(0,v.jsx)(n.code,{children:`src/design/text.less`}),` (h1–h6, colour classes),
`,(0,v.jsx)(n.code,{children:`src/design/index.less`}),` (`,(0,v.jsx)(n.code,{children:`@font-family`}),`), `,(0,v.jsx)(n.code,{children:`src/style.css`}),` (Tailwind tier utilities).`]}),`
`,(0,v.jsx)(n.h2,{id:`font-family`,children:`Font family`}),`
`,(0,v.jsxs)(n.p,{children:[`The UI font is `,(0,v.jsx)(n.code,{children:`var(--app-font-family, 'Inter', sans-serif)`}),`. `,(0,v.jsx)(n.code,{children:`--app-font-family`}),` is set at runtime by
`,(0,v.jsx)(n.code,{children:`applyFontFamily()`}),` (`,(0,v.jsx)(n.code,{children:`@utils/font-family-map`}),`) when an admin picks another font in `,(0,v.jsx)(n.em,{children:`Branding`}),`; the bundled
families live in `,(0,v.jsx)(n.code,{children:`src/design/fonts/`}),` (Inter, Roboto, Open Sans, Noto Sans, Cairo for Arabic, and more).
Numbers in timers, charts and IDs use `,(0,v.jsx)(n.code,{children:`--numeric-font-family`}),` (JetBrains Mono) so digits line up.`]}),`
`,(0,v.jsx)(t,{of:l}),`
`,(0,v.jsx)(n.h2,{id:`type-scale`,children:`Type scale`}),`
`,(0,v.jsxs)(n.blockquote,{children:[`
`,(0,v.jsxs)(n.p,{children:[`"Never hardcode a font-size — snap to the nearest tier rather than adding a near-duplicate."
— `,(0,v.jsx)(n.code,{children:`variable.less`})]}),`
`]}),`
`,(0,v.jsxs)(n.p,{children:[`Use the token (`,(0,v.jsx)(n.code,{children:`font-size: var(--text-body)`}),`) in LESS, or the utility class in templates.`]}),`
`,(0,v.jsx)(t,{of:f}),`
`,(0,v.jsx)(n.h2,{id:`headings--body`,children:`Headings & body`}),`
`,(0,v.jsxs)(n.p,{children:[`Global element styles from `,(0,v.jsx)(n.code,{children:`text.less`}),`. In product screens, headings are mostly `,(0,v.jsx)(n.code,{children:`h4`}),`–`,(0,v.jsx)(n.code,{children:`h6`}),` — page titles in
`,(0,v.jsx)(n.code,{children:`FlotoPageHeader`}),` are rendered with the `,(0,v.jsx)(n.code,{children:`.h3-div`}),` class and `,(0,v.jsx)(n.code,{children:`font-semibold`}),`, not with an `,(0,v.jsx)(n.code,{children:`h1`}),`.`]}),`
`,(0,v.jsx)(t,{of:u}),`
`,(0,v.jsx)(n.h2,{id:`text-colour-classes`,children:`Text colour classes`}),`
`,(0,v.jsxs)(n.p,{children:[`Plain (un-layered) classes from `,(0,v.jsx)(n.code,{children:`text.less`}),`. Use these rather than Tailwind `,(0,v.jsx)(n.code,{children:`text-[color]`}),` utilities on `,(0,v.jsx)(n.code,{children:`span`}),`s:
the global `,(0,v.jsx)(n.code,{children:`span { color: inherit }`}),` rule in `,(0,v.jsx)(n.code,{children:`style.css`}),` outranks layered Tailwind utilities.`]}),`
`,(0,v.jsx)(t,{of:d}),`
`,(0,v.jsx)(n.h2,{id:`weights--utilities`,children:`Weights & utilities`}),`
`,(0,v.jsx)(t,{of:p}),`
`,(0,v.jsx)(n.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,v.jsx)(c,{rows:[[`Do`,`Don't`],["Use `--text-sm` (12px) for form fields, tables and menus — it is the component base size.",`Introduce 11.5px / 13.5px one-offs. Pick the nearest tier.`],["Make labels `font-500` and values regular; titles `font-600`.",`Use bold (700) for UI text — it is reserved for rich-text content.`],["Use `.text-neutral-light` / `.text-helper` for meta text (timestamps, hints).",`Lower opacity to make text "lighter" — it breaks contrast in dark mode.`],["Truncate single-line titles with `.text-ellipsis` + a tooltip with the full text (see `FlotoPageHeader`).",`Let long subjects wrap inside table cells and cards.`],[`Use the numeric font for IDs, durations and metrics.`,`Use the numeric font for prose.`]]})]})}function _(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;e((()=>{v=a(),o(),n(),s(),m()}))();export{_ as default};