import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,s as r}from"./blocks-C07icwtd.js";import{i}from"./react-CTu1bdxn.js";import{s as a}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as o}from"./mdx-react-shim-DtoZ3pii.js";import{i as s,r as c}from"./DocTable-CWfT-TMc.js";import{Borders as l,Radius as u,Shadows as d,n as f,t as p}from"./ElevationRadius.stories-a6NP1DS-.js";function m(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{of:p}),`
`,(0,g.jsx)(n.h1,{id:`elevation--radius`,children:`Elevation & Radius`}),`
`,(0,g.jsxs)(n.p,{children:[`ServiceOps is a `,(0,g.jsx)(n.strong,{children:`flat`}),` interface. Surfaces are separated by `,(0,g.jsx)(n.code,{children:`1px`}),` borders in `,(0,g.jsx)(n.code,{children:`--border-color`}),` and by the
change from `,(0,g.jsx)(n.code,{children:`--common-main-bg`}),` (canvas) to `,(0,g.jsx)(n.code,{children:`--page-background-color`}),` (cards). Shadows are reserved for things
that float `,(0,g.jsx)(n.strong,{children:`above`}),` the page: popovers, tooltips, drawers and hover-lift on interactive cards.
All values below are measured from the rendered elements in the current theme.`]}),`
`,(0,g.jsx)(n.h2,{id:`shadows`,children:`Shadows`}),`
`,(0,g.jsx)(t,{of:d}),`
`,(0,g.jsx)(c,{rows:[[`Level`,`Use`,`Token / class`],[`0 — flat`,`Cards, widgets, tables, forms`,"`.bordered` / `border border-line`"],[`1 — raised`,`Feature cards at rest`,"`var(--shadow-feature-card)`"],[`2 — lifted`,`Hovered interactive cards`,"`var(--shadow-feature-card-hover)`"],[`3 — floating`,`Popovers, dropdowns, pickers`,"`.shadow-popover` (Ant popups bring their own)"],[`4 — overlay`,`Drawers, floating panels`,"`.shadow-overlay-panel`"]]}),`
`,(0,g.jsxs)(n.p,{children:[`Dark mode restates `,(0,g.jsx)(n.code,{children:`--shadow-feature-card*`}),` and `,(0,g.jsx)(n.code,{children:`--tooltip-box-shadow`}),` with stronger black alphas — a light
shadow is invisible on a dark surface. If you add a shadow, add it as a token in `,(0,g.jsx)(n.strong,{children:`both`}),` theme blocks.`]}),`
`,(0,g.jsx)(n.h2,{id:`radius`,children:`Radius`}),`
`,(0,g.jsx)(t,{of:u}),`
`,(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`4px`}),` (`,(0,g.jsx)(n.code,{children:`rounded`}),`) is the default for inputs, tags and small containers — the most-used radius in the codebase.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`8px`}),` (`,(0,g.jsx)(n.code,{children:`rounded-lg`}),`) for cards, panels and buttons (`,(0,g.jsx)(n.code,{children:`@btn-radius: 8px`}),` in `,(0,g.jsx)(n.code,{children:`index.less`}),`).`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`12px`}),` (`,(0,g.jsx)(n.code,{children:`rounded-xl`}),`) for large interactive cards (`,(0,g.jsx)(n.code,{children:`.m-interactive-card`}),`) and modal shells.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`Full`}),` for avatars, status dots and pill counters.`]}),`
`,(0,g.jsx)(n.li,{children:`Nested corners: inner radius = outer radius − padding. A 4px chip inside an 8px card is correct.`}),`
`]}),`
`,(0,g.jsx)(n.h2,{id:`borders`,children:`Borders`}),`
`,(0,g.jsx)(t,{of:l}),`
`,(0,g.jsxs)(n.p,{children:[`Always use the tokens — `,(0,g.jsx)(n.code,{children:`--border-color`}),` (default), `,(0,g.jsx)(n.code,{children:`--border-color-hover`}),` (interactive hover),
`,(0,g.jsx)(n.code,{children:`--secondary-red`}),` (error) — never a literal grey. Ant components already read the same colours through the
LESS overrides in `,(0,g.jsx)(n.code,{children:`src/design/*.less`}),`.`]})]})}function h(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;e((()=>{g=a(),o(),n(),s(),f()}))();export{h as default};