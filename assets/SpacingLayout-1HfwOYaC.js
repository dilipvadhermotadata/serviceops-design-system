import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,s as r}from"./blocks-C07icwtd.js";import{i}from"./react-CTu1bdxn.js";import{s as a}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as o}from"./mdx-react-shim-DtoZ3pii.js";import{i as s,r as c}from"./DocTable-CWfT-TMc.js";import{Grid as l,PageLayout as u,SpacingScale as d,n as f,t as p}from"./SpacingLayout.stories-Co-hV8gh.js";function m(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(r,{of:p}),`
`,(0,g.jsx)(n.h1,{id:`spacing--layout`,children:`Spacing & Layout`}),`
`,(0,g.jsx)(n.h2,{id:`spacing-scale`,children:`Spacing scale`}),`
`,(0,g.jsxs)(n.p,{children:[`ServiceOps uses the `,(0,g.jsx)(n.strong,{children:`Tailwind v4 spacing scale`}),` (4px base) for padding, margin and gaps. There are no
separate spacing tokens: write `,(0,g.jsx)(n.code,{children:`p-3`}),`, `,(0,g.jsx)(n.code,{children:`gap-2`}),`, `,(0,g.jsx)(n.code,{children:`mt-4`}),` in templates, or `,(0,g.jsx)(n.code,{children:`calc(var(--spacing) * 3)`}),` in LESS.
The steps below cover almost every layout in the product — `,(0,g.jsx)(n.code,{children:`2`}),` (8px) and `,(0,g.jsx)(n.code,{children:`1`}),` (4px) are by far the most common.`]}),`
`,(0,g.jsx)(t,{of:d}),`
`,(0,g.jsx)(n.p,{children:(0,g.jsx)(n.strong,{children:`Rhythm used in the product`})}),`
`,(0,g.jsxs)(n.ul,{children:[`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`4px`}),` between an icon and its label (`,(0,g.jsx)(n.code,{children:`mr-1`}),` / `,(0,g.jsx)(n.code,{children:`gap-1`}),`).`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`8px`}),` between related controls (buttons in a group, a field and its addon).`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`12px`}),` page-header and panel padding (`,(0,g.jsx)(n.code,{children:`p-3`}),`).`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`16px`}),` card and section padding; also the column gutter in forms.`]}),`
`,(0,g.jsxs)(n.li,{children:[(0,g.jsx)(n.strong,{children:`24px`}),` between unrelated sections on a page.`]}),`
`]}),`
`,(0,g.jsxs)(n.p,{children:[`In RTL, prefer logical utilities (`,(0,g.jsx)(n.code,{children:`ms-*`}),`, `,(0,g.jsx)(n.code,{children:`me-*`}),`, `,(0,g.jsx)(n.code,{children:`ps-*`}),`, `,(0,g.jsx)(n.code,{children:`pe-*`}),`, `,(0,g.jsx)(n.code,{children:`start-*`}),`) over `,(0,g.jsx)(n.code,{children:`ml-*`}),`/`,(0,g.jsx)(n.code,{children:`mr-*`}),`. Existing
`,(0,g.jsx)(n.code,{children:`mr-1`}),` icon gaps are common in the codebase; new code should use `,(0,g.jsx)(n.code,{children:`me-1`}),`.`]}),`
`,(0,g.jsxs)(n.h2,{id:`grid--mrow--mcol`,children:[`Grid — `,(0,g.jsx)(n.code,{children:`MRow`}),` / `,(0,g.jsx)(n.code,{children:`MCol`})]}),`
`,(0,g.jsxs)(n.p,{children:[(0,g.jsx)(n.code,{children:`MRow`}),` and `,(0,g.jsx)(n.code,{children:`MCol`}),` wrap Ant Design's grid. `,(0,g.jsxs)(n.strong,{children:[(0,g.jsx)(n.code,{children:`MCol :size`}),` is out of 12`]}),` — the component doubles it onto Ant's
24-column grid — and the responsive props (`,(0,g.jsx)(n.code,{children:`xs`}),`, `,(0,g.jsx)(n.code,{children:`sm`}),`, `,(0,g.jsx)(n.code,{children:`md`}),`, `,(0,g.jsx)(n.code,{children:`lg`}),`, `,(0,g.jsx)(n.code,{children:`xl`}),`, `,(0,g.jsx)(n.code,{children:`xxl`}),`) take the same 1–12 values.
`,(0,g.jsx)(n.code,{children:`auto-size`}),` makes a column shrink to its content (`,(0,g.jsx)(n.code,{children:`flex: auto`}),`); a column without `,(0,g.jsx)(n.code,{children:`size`}),` grows to fill.
The default gutter is responsive (`,(0,g.jsx)(n.code,{children:`{ xs: 8, sm: 24, md: 12, lg: 12 }`}),`); pass `,(0,g.jsx)(n.code,{children:`:gutter="0"`}),` for flush rows such as headers.`]}),`
`,(0,g.jsx)(t,{of:l}),`
`,(0,g.jsx)(n.pre,{children:(0,g.jsx)(n.code,{className:`language-vue`,children:`<MRow>
  <MCol :size="6"><FlotoFormItem label="Subject" v-model="form.subject" /></MCol>
  <MCol :size="6"><FlotoFormItem label="Requester" v-model="form.requester" /></MCol>
</MRow>
`})}),`
`,(0,g.jsx)(n.h2,{id:`page-layout`,children:`Page layout`}),`
`,(0,g.jsxs)(n.p,{children:[`Every module page follows the same frame: a `,(0,g.jsx)(n.code,{children:`FlotoPageHeader`}),` (title, back link, actions in the
`,(0,g.jsx)(n.code,{children:`after-title`}),` slot, optional divider), an optional toolbar, then the content on `,(0,g.jsx)(n.code,{children:`--common-main-bg`}),`.
Wrap content that loads in `,(0,g.jsx)(n.code,{children:`FlotoContentLoader`}),` (see `,(0,g.jsx)(n.em,{children:`Patterns / Empty, Loading & Error States`}),`).`]}),`
`,(0,g.jsx)(t,{of:u}),`
`,(0,g.jsx)(c,{rows:[[`Region`,`Component / class`,`Spacing`],[`Page header`,"`FlotoPageHeader` (`use-divider`, `back-link`, `#after-title`)","`p-3`; title truncates at 100 chars with a tooltip"],[`Toolbar`,'`MRow :gutter="8"` + `MCol auto-size`',"`px-3 pb-2`"],[`Content`,"`FlotoContentLoader` → list / form / detail","`p-3`, cards `p-4`"],[`Side panel`,'`MCol :size="3"` or `4`',"`border-l`, `px-4`"]]})]})}function h(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;e((()=>{g=a(),o(),n(),s(),f()}))();export{h as default};