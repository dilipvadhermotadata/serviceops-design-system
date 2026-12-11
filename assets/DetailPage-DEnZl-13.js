import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{l as t,n,s as r}from"./blocks-C07icwtd.js";import{i}from"./react-CTu1bdxn.js";import{s as a}from"./chunk-242VQQM5-DYVAZ2fK.js";import{t as o}from"./mdx-react-shim-DtoZ3pii.js";import{i as s,r as c}from"./DocTable-CWfT-TMc.js";import{TicketDetail as l,n as u,t as d}from"./DetailPage.stories-xrN6urhh.js";function f(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{of:d}),`
`,(0,m.jsx)(t.h1,{id:`detail-page`,children:`Detail Page`}),`
`,(0,m.jsxs)(t.p,{children:[`The record view for a ticket (incident, service request, problem, change). It answers three questions at a
glance: `,(0,m.jsx)(t.strong,{children:`what is it`}),` (header), `,(0,m.jsx)(t.strong,{children:`what happened`}),` (description, conversation, activity) and `,(0,m.jsx)(t.strong,{children:`where does it
stand`}),` (properties panel).`]}),`
`,(0,m.jsx)(n,{of:l,sourceState:`none`}),`
`,(0,m.jsx)(t.h2,{id:`anatomy`,children:`Anatomy`}),`
`,(0,m.jsx)(c,{rows:[[`Region`,`Component`,`Notes`],[`Header`,"`FlotoPageHeader` (`back-link`, `use-divider`)","Ticket ID in the `#resource-name` slot as a tinted pill; title truncates with a tooltip. Meta row (requester, created, SLA chip) in the default slot."],[`Actions`,"`#after-title` slot",'One primary action for the current stage (*Resolve*, *Approve*), secondary as `variant="default"`, the rest in the overflow menu.'],[`Description`,`plain text / rich text + attachments`,"`text-detail` colour, `--text-body` size, 1.6 line height."],[`Conversation`,"`MComment` list in an `MTab`",'Public replies on `--conversation-bubble-public-bg`, internal notes on `--conversation-bubble-internal-bg` with an "Internal note" badge.'],[`Activity`,'`MTimeline mode="left"` + `MTimelineItem :color`',`Newest last; colour by event type (green created, blue change, orange escalation, gray system).`],[`Properties`,'`FlotoFormItemReadOnly` in an `MCol :size="3"` panel',"Label above value; status/priority with a `FlotoDot` in the configured colour. In the product the panel swaps fields to inline editors on click."]]}),`
`,(0,m.jsx)(t.pre,{children:(0,m.jsx)(t.code,{className:`language-vue`,children:`<MCol :size="3" class="px-4" style="border-inline-start:1px solid var(--border-color)">
  <FlotoFormItemReadOnly label="Priority">
    <span class="flex items-center gap-2"><FlotoDot :bg="priority.color" />{{ priority.name }}</span>
  </FlotoFormItemReadOnly>
</MCol>
`})}),`
`,(0,m.jsx)(t.h2,{id:`guidelines`,children:`Guidelines`}),`
`,(0,m.jsxs)(t.ul,{children:[`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Colour from configuration.`}),` Status and priority colours come from the admin-configured `,(0,m.jsx)(t.code,{children:`colourCode`}),`
of each lookup — render them with `,(0,m.jsx)(t.code,{children:`FlotoDot`}),`, never hard-code.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Read-only first.`}),` Show values as text; switch one field to an editor when clicked. Don't render a whole
form on the detail page.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Order properties`}),` by importance: status, priority, urgency/impact, assignment, then organisation fields
and dates.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Long values`}),` (categories with a path, long names) truncate with `,(0,m.jsx)(t.code,{children:`text-ellipsis`}),`; the full value is in the
tooltip.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`Loading`}),` the page: `,(0,m.jsx)(t.code,{children:`FlotoContentLoader skeleton="detail-v2"`}),` mirrors this layout.`]}),`
`,(0,m.jsxs)(t.li,{children:[(0,m.jsx)(t.strong,{children:`RTL:`}),` the side panel uses `,(0,m.jsx)(t.code,{children:`border-inline-start`}),`, so it flips correctly — check with the Direction toolbar.`]}),`
`]})]})}function p(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,m.jsx)(t,{...e,children:(0,m.jsx)(f,{...e})}):f(e)}var m;e((()=>{m=a(),o(),t(),s(),u()}))();export{p as default};