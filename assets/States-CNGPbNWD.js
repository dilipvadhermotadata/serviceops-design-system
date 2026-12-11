import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{c as t,l as n,n as r,s as i}from"./blocks-C07icwtd.js";import{i as a}from"./react-CTu1bdxn.js";import{s as o}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as s}from"./mdx-react-shim-DtoZ3pii.js";import{i as c,r as l,t as u}from"./DocTable-CWfT-TMc.js";import{EmptyStates as d,ErrorStates as f,Lifecycle as p,Skeletons as m,n as h,t as g}from"./States.stories-fWXLBVy5.js";function _(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(i,{of:g}),`
`,(0,y.jsx)(n.h1,{id:`empty-loading--error-states`,children:`Empty, Loading & Error States`}),`
`,(0,y.jsxs)(n.p,{children:[`Any region that fetches data can be `,(0,y.jsx)(n.strong,{children:`loading`}),`, `,(0,y.jsx)(n.strong,{children:`loaded`}),`, `,(0,y.jsx)(n.strong,{children:`empty`}),` or `,(0,y.jsx)(n.strong,{children:`failed`}),`. Design all four — a screen
that only has the "loaded" design will ship with a blank box in the other three.`]}),`
`,(0,y.jsx)(r,{of:p,sourceState:`none`}),`
`,(0,y.jsx)(n.pre,{children:(0,y.jsx)(n.code,{className:`language-vue`,children:`<FlotoContentLoader :loading="loading" skeleton="table">
  <FlotoLoadError v-if="error" :message="error">
    <MButton variant="default" @click="load">Try again</MButton>
  </FlotoLoadError>
  <FlotoNoData v-else-if="!rows.length">
    <template #message>No requests match your filters</template>
    <template #action><MButton @click="clearFilters">Clear filters</MButton></template>
  </FlotoNoData>
  <RequestTable v-else :rows="rows" />
</FlotoContentLoader>
`})}),`
`,(0,y.jsxs)(n.h2,{id:`loading--flotocontentloader`,children:[`Loading — `,(0,y.jsx)(n.code,{children:`FlotoContentLoader`})]}),`
`,(0,y.jsxs)(n.p,{children:[`Wrap the region and pass `,(0,y.jsx)(n.code,{children:`:loading`}),`. While loading it renders a `,(0,y.jsx)(n.strong,{children:`skeleton shaped like the content`}),`, then fades
the content in. Loaders register in a shared loading store, so a page can tell when everything has settled.`]}),`
`,(0,y.jsx)(t,{of:m}),`
`,(0,y.jsx)(l,{rows:[["`skeleton`",`Use for`],["`table`",`Grids and list pages (fills the available height).`],["`list`",`Settings lists, toggles, simple rows.`],["`form`","Create / edit pages (`show-right-panel` via `skeleton-props`)."],["`card` / `card-list`",`Card grids / stacked cards (tasks, relations).`],["`detail` / `detail-v2`",`Ticket detail pages.`],["`chart`, `kpi`, `graph`, `workflow`, `audit`, `overview`, `ai`, `admin-shell`",`Their matching widgets / screens.`],[`(none)`,`Generic default skeleton.`]]}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsxs)(n.li,{children:[`Prefer skeletons to spinners for anything that takes the full region. Use `,(0,y.jsx)(n.code,{children:`MButton :loading`}),` for actions and
`,(0,y.jsx)(n.code,{children:`loadingToast`}),` only for long background work.`]}),`
`,(0,y.jsxs)(n.li,{children:[`Don't show a skeleton for less than ~300ms of work if you can avoid it — it flickers. Do keep the previous data
visible while `,(0,y.jsx)(n.strong,{children:`re`}),`-loading a list (refresh, paging) instead of flashing the skeleton.`]}),`
`]}),`
`,(0,y.jsxs)(n.h2,{id:`empty--flotonodata`,children:[`Empty — `,(0,y.jsx)(n.code,{children:`FlotoNoData`})]}),`
`,(0,y.jsx)(t,{of:d}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsxs)(n.li,{children:[`Say `,(0,y.jsx)(n.strong,{children:`what`}),` is empty and, when useful, `,(0,y.jsx)(n.strong,{children:`why`}),` ("No requests match your filters" vs "No requests yet").`]}),`
`,(0,y.jsxs)(n.li,{children:[`Offer the next step in the `,(0,y.jsx)(n.code,{children:`#action`}),` slot: `,(0,y.jsx)(n.em,{children:`Create`}),`, `,(0,y.jsx)(n.em,{children:`Clear filters`}),`, `,(0,y.jsx)(n.em,{children:`Import`}),`. One primary action at most.`]}),`
`,(0,y.jsxs)(n.li,{children:[(0,y.jsx)(n.code,{children:`size="small"`}),` inside panels and widgets; the default (`,(0,y.jsx)(n.code,{children:`h4`}),`) for full pages. `,(0,y.jsx)(n.code,{children:`type="image"`}),` (any value other
than the default `,(0,y.jsx)(n.code,{children:`flotomate`}),`) shows the `,(0,y.jsx)(n.code,{children:`MNoData`}),` illustration for large, first-run empty states.`]}),`
`]}),`
`,(0,y.jsxs)(n.h2,{id:`error--flotoloaderror`,children:[`Error — `,(0,y.jsx)(n.code,{children:`FlotoLoadError`})]}),`
`,(0,y.jsxs)(n.p,{children:[`The component is registered as `,(0,y.jsx)(n.strong,{children:(0,y.jsx)(n.code,{children:`FlotoLoadError`})}),` (file `,(0,y.jsx)(n.code,{children:`_base-loading-error.vue`}),`).`]}),`
`,(0,y.jsx)(t,{of:f}),`
`,(0,y.jsxs)(n.ul,{children:[`
`,(0,y.jsxs)(n.li,{children:[`Put a `,(0,y.jsx)(n.strong,{children:`retry`}),` in the default slot for transient failures. It is hidden automatically for
`,(0,y.jsx)(n.code,{children:`authorization-error`}),` — retrying won't grant permission.`]}),`
`,(0,y.jsxs)(n.li,{children:[`Pass the server's `,(0,y.jsx)(n.code,{children:`userMessage`}),` as `,(0,y.jsx)(n.code,{children:`message`}),` when it is understandable; otherwise use the default text.`]}),`
`,(0,y.jsxs)(n.li,{children:[`Errors of a `,(0,y.jsx)(n.strong,{children:`user action`}),` (save, delete) are not load errors: show a notification and keep the form — see
`,(0,y.jsx)(n.em,{children:`Confirmation & Feedback`}),`.`]}),`
`]}),`
`,(0,y.jsxs)(u,{tone:`info`,title:`Storybook tip:`,children:[`Reproduce slow and failing responses with `,(0,y.jsx)(n.code,{children:`parameters.mockApi`}),` — `,(0,y.jsx)(n.code,{children:`delay: 1500`}),` for the skeleton, `,(0,y.jsx)(n.code,{children:`status: 500`}),` for the error state.`]})]})}function v(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;e((()=>{y=o(),s(),n(),c(),h()}))();export{v as default};