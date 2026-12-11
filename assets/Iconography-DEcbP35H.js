import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,n as r,s as i}from"./blocks-C07icwtd.js";import{i as a}from"./react-CTu1bdxn.js";import{s as o}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as s}from"./mdx-react-shim-DtoZ3pii.js";import{i as c,r as l}from"./DocTable-CWfT-TMc.js";import{Explorer as u,SizesAndStates as d,n as f,t as p}from"./Iconography.stories-BXh_OM9i.js";function m(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(i,{of:p}),`
`,(0,g.jsx)(n.h1,{id:`iconography`,children:`Iconography`}),`
`,(0,g.jsxs)(n.p,{children:[`All icons render through one component, `,(0,g.jsx)(n.strong,{children:(0,g.jsx)(n.code,{children:`<MIcon>`})}),` (`,(0,g.jsx)(n.code,{children:`@ui/components/Icon`}),`). It resolves a name in two
registries, both filled by the product at boot (`,(0,g.jsx)(n.code,{children:`src/assets/icons/index.js`}),`):`]}),`
`,(0,g.jsx)(l,{rows:[[`Registry`,`Registered by`,`Used when`],["`MLucideLibrary` (Lucide)","`lucide.js`, `lucide-custom.js`, `ai-icons.js`, `workflow.js`","`type` is the default `fal` **and** the name exists here — Lucide wins"],["`MIconLibrary` (Font Awesome Pro)","`light.js` (`fal`), `regular.js` (`far`), `solid.js` (`fas`), `duotone.js` (`fad`)",'everything else, and always for `type="fas"` / `"far"` / `"fad"`']]}),`
`,(0,g.jsxs)(n.p,{children:[`So `,(0,g.jsx)(n.code,{children:`<MIcon name="bell" />`}),` renders Lucide's bell if one is registered, otherwise the FA Light bell. Filled glyphs
(favourite stars, read/unread dots) need an explicit `,(0,g.jsx)(n.code,{children:`type="fas"`}),` because Lucide has no filled variants.`]}),`
`,(0,g.jsx)(n.h2,{id:`icon-explorer`,children:`Icon explorer`}),`
`,(0,g.jsxs)(n.p,{children:[`Every name below is read from the running registries, so the list is complete and current. Search, filter by
set, change the preview size, and `,(0,g.jsxs)(n.strong,{children:[`click an icon to copy its `,(0,g.jsx)(n.code,{children:`<MIcon>`}),` snippet`]}),`. FA Light names that Lucide
overrides are listed once, as Lucide.`]}),`
`,(0,g.jsx)(r,{of:u,sourceState:`none`}),`
`,(0,g.jsx)(n.h2,{id:`sizes--props`,children:`Sizes & props`}),`
`,(0,g.jsx)(t,{of:d}),`
`,(0,g.jsx)(l,{rows:[[`Prop`,`Values`,`Notes`],["`name`",`registered name`,"kebab-case, without the `fa` prefix"],["`type`","`fal` (default) · `far` · `fas` · `fad`","only `fal` can resolve to Lucide"],["`size`","`xs` · `sm` · `md` (default, 16px) · `lg` · `xl` · `2x` … `10x`","`md` is a fixed 1rem; others scale with the font size"],["`rotate`, `flip`","`90`/`180`/`270`, `horizontal`/`vertical`/`both`",`mirrored to a CSS transform for Lucide`],["`spin`, `pulse`, `fixed-width`",`boolean`,"`fixed-width` aligns icons in menus"]]}),`
`,(0,g.jsx)(n.h2,{id:`usage-guidelines`,children:`Usage guidelines`}),`
`,(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`Colour comes from text.`}),` Icons use `,(0,g.jsx)(n.code,{children:`currentColor`}),`; colour them with the text classes
(`,(0,g.jsx)(n.code,{children:`.text-neutral-light`}),`, `,(0,g.jsx)(n.code,{children:`.text-error`}),`) on the icon or its parent — never a hex value.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsxs)(n.strong,{children:[`Default size `,(0,g.jsx)(n.code,{children:`md`}),` (16px)`]}),` in buttons, inputs and menus; `,(0,g.jsx)(n.code,{children:`sm`}),` inside dense tables and chips; `,(0,g.jsx)(n.code,{children:`lg`}),`+ only for
empty states and feature tiles.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`Icon + label`}),` gap is 4px (`,(0,g.jsx)(n.code,{children:`me-1`}),`). Icon-only buttons `,(0,g.jsx)(n.strong,{children:`must`}),` have a tooltip (`,(0,g.jsx)(n.code,{children:`MTooltip`}),`) and an
`,(0,g.jsx)(n.code,{children:`aria-label`}),`.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`Meaning is not colour alone.`}),` A red icon must sit next to text ("SLA breached"), not replace it.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`Directional icons in RTL.`}),` Arrows and chevrons that mean "next / back" should flip in RTL
(`,(0,g.jsx)(n.code,{children:`flip="horizontal"`}),` when `,(0,g.jsx)(n.code,{children:`dir="rtl"`}),`); check with the Direction toolbar.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`Adding an icon:`}),` import it in the matching file under `,(0,g.jsx)(n.code,{children:`src/assets/icons/`}),` (`,(0,g.jsx)(n.code,{children:`lucide.js`}),` for Lucide,
`,(0,g.jsx)(n.code,{children:`light.js`}),` for FA Light) — the app tree-shakes icon packs, so an unregistered name renders nothing. It will
appear in the explorer above automatically.`]}),`
`]})]})}function h(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;e((()=>{g=o(),s(),n(),c(),f()}))();export{h as default};