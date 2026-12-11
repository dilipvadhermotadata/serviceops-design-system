import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{A as r,At as i,N as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{r as s,t as c}from"./TimelineItem-DzINu8qi.js";import{t as l}from"./Timeline-DEuKlmSl.js";import{n as u,t as d}from"./iframe-Be0r8N0f.js";import{n as f}from"./usage-H7nv_HUo.js";import{H as p,U as m}from"./suggested-BHE8RDF5.js";import{n as h,t as g}from"./VariantSheet-D-YiejSQ.js";import{a as _,t as v}from"./data-display-DyI5DX1W.js";import{n as y,t as b}from"./Button-B4tzpuDt.js";var x,S,C=e((()=>{l(),d(),l(),x=u(s),S=u(c)})),w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;e((()=>{n(),o(),h(),m(),C(),y(),_(),t(),{expect:w,userEvent:T,within:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/Timeline`,component:x,subcomponents:{MTimelineItem:S},argTypes:{mode:{control:`inline-radio`,options:[`left`,`alternate`,`right`],table:{defaultValue:{summary:`alternate`}}},reverse:{control:`boolean`,description:`Reverse item order`},pending:{control:`text`,description:`Trailing "in progress" item`,table:{category:`Slots`}},pendingDot:{control:!1,description:`Custom dot for the pending item`,table:{category:`Slots`}},default:{control:!1,description:"`MTimelineItem` children. Item prop: `color` (`blue` | `red` | `green` | `gray` | any CSS colour); slot `dot`.",table:{category:`Slots`}}},args:{mode:`left`,reverse:!1,pending:``},render:e=>({components:{MTimeline:x,MTimelineItem:S},setup:()=>({args:e}),template:`
      <div style="width:560px;padding-top:8px">
        <MTimeline :key="args.mode + args.reverse + !!args.pending" :mode="args.mode" :reverse="args.reverse">
          <MTimelineItem color="green">Request created by Meera Iyer · 10:15 AM</MTimelineItem>
          <MTimelineItem>Assigned to Priya Sharma (Service Desk) · 10:16 AM</MTimelineItem>
          <MTimelineItem color="red">Priority changed Medium → High · 10:30 AM</MTimelineItem>
          <MTimelineItem color="gray">Status changed Open → In Progress · 10:42 AM</MTimelineItem>
          <template v-if="args.pending" #pending>{{ args.pending }}</template>
        </MTimeline>
      </div>`}),parameters:{docs:{description:{component:'A vertical sequence of events — ticket activity/audit history, asset\nlocation history, approval steps. **`mode` defaults to `alternate`** in\n`MTimeline`; the product\'s audit trail uses `mode="left"`.\nFor a step-by-step process with a current step use `MSteps`.'}}}},k={},A={args:{mode:`alternate`}},j={args:{mode:`right`}},M={args:{reverse:!0}},N={args:{pending:`Waiting for requester confirmation…`}},P={render:()=>({components:{MTimeline:x,MTimelineItem:S},template:`
      <MTimeline mode="left">
        <MTimelineItem color="blue">blue — informational update</MTimelineItem>
        <MTimelineItem color="green">green — completed / approved</MTimelineItem>
        <MTimelineItem color="red">red — SLA violated / rejected</MTimelineItem>
        <MTimelineItem color="gray">gray — system / inactive</MTimelineItem>
        <MTimelineItem color="#8e5ad6">#8e5ad6 — custom colour</MTimelineItem>
      </MTimeline>`})},F={render:()=>({components:{MTimeline:x,MTimelineItem:S},setup:()=>({a:v,events:[{icon:`circle-plus`,color:`#14a37f`,who:`Meera Iyer`,what:`created the request`,when:`Today, 10:15 AM`,detail:`Via Self-Service Portal`},{icon:`user-check`,color:`#2b7de9`,who:`System`,what:`assigned the request to Priya Sharma`,when:`Today, 10:16 AM`,detail:`Rule: Round-robin · Service Desk`},{icon:`flag`,color:`#d64550`,who:`Priya Sharma`,what:`updated Priority`,when:`Today, 10:30 AM`,from:`Medium`,to:`High`},{icon:`message-square`,color:`#2b7de9`,who:`Priya Sharma`,what:`replied to the requester`,when:`Today, 10:42 AM`,detail:`Pushed VPN client 7.4.2…`},{icon:`circle-check`,color:`#14a37f`,who:`Priya Sharma`,what:`updated Status`,when:`Today, 11:35 AM`,from:`In Progress`,to:`Resolved`}]}),template:`
      <div style="width:600px">
        <MTimeline mode="left">
          <MTimelineItem v-for="(e, i) in events" :key="i">
            <template #dot><MIcon :name="e.icon" :style="{ color: e.color }" /></template>
            <div><b>{{ e.who }}</b> {{ e.what }} <small class="text-neutral">· {{ e.when }}</small></div>
            <div v-if="e.from" style="margin-top:2px">
              <del class="text-neutral">{{ e.from }}</del> <MIcon name="arrow-right" size="sm" /> <b>{{ e.to }}</b>
            </div>
            <div v-else class="text-neutral" style="margin-top:2px">{{ e.detail }}</div>
          </MTimelineItem>
        </MTimeline>
      </div>`})},I={render:()=>({components:{MTimeline:x,MTimelineItem:S,MButton:b},setup(){let e=i([`Request created by Meera Iyer`,`Assigned to Priya Sharma`]);return{items:e,add:()=>e.value.push(`Work log added (${e.value.length-1}h)`)}},template:`
      <div style="width:480px">
        <MButton size="small" style="margin-bottom:16px" @click="add">Add work log</MButton>
        <MTimeline mode="left">
          <MTimelineItem v-for="(t, i) in items" :key="i">{{ t }}</MTimelineItem>
        </MTimeline>
      </div>`}),play:async({canvasElement:e})=>{let t=E(e);await w(e.querySelectorAll(`.ant-timeline-item`)).toHaveLength(2),await T.click(t.getByRole(`button`,{name:/add work log/i})),await D(async()=>w(await t.findByText(`Work log added (1h)`)).toBeVisible()),await w(e.querySelectorAll(`.ant-timeline-item`)).toHaveLength(3)}},L=()=>[a(S,null,()=>`Request created`),a(S,{color:`green`},()=>`Assigned to Priya`),a(S,{color:`red`},()=>`SLA breached`)],R=e=>r({setup:()=>()=>a(x,{mode:`left`},()=>[a(S,{color:e},()=>e),a(S,{color:e},()=>e)])}),z=g({component:x,name:`MTimeline`,slot:L,wrap:p(300),sections:[{prop:`mode`,hint:`MTimeline defaults to alternate`,default:`alternate`,values:[`alternate`,`left`,`right`]},{prop:`reverse`,default:`false`,values:[!1,!0]},{title:`MTimelineItem color`,items:[`blue`,`green`,`red`,`gray`].map(e=>({label:e,component:R(e),count:e===`blue`?f.components.MTimelineItem?.props.color?.[`(not set)`]??0:0}))}]}),B=[`Playground`,`Alternate`,`Right`,`Reversed`,`Pending`,`Colours`,`TicketActivityHistory`,`AppendActivity`,`AllVariants`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { mode: 'alternate' } }`,...A.parameters?.docs?.source},description:{story:"Default `mode` (`alternate`) when none is passed.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { mode: 'right' } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { reverse: true } }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: { pending: 'Waiting for requester confirmation…' } }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTimeline, MTimelineItem },
    template: \`
      <MTimeline mode="left">
        <MTimelineItem color="blue">blue — informational update</MTimelineItem>
        <MTimelineItem color="green">green — completed / approved</MTimelineItem>
        <MTimelineItem color="red">red — SLA violated / rejected</MTimelineItem>
        <MTimelineItem color="gray">gray — system / inactive</MTimelineItem>
        <MTimelineItem color="#8e5ad6">#8e5ad6 — custom colour</MTimelineItem>
      </MTimeline>\`,
  }),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTimeline, MTimelineItem },
    setup: () => ({
      a: AGENTS,
      events: [
        { icon: 'circle-plus', color: '#14a37f', who: 'Meera Iyer', what: 'created the request', when: 'Today, 10:15 AM', detail: 'Via Self-Service Portal' },
        { icon: 'user-check', color: '#2b7de9', who: 'System', what: 'assigned the request to Priya Sharma', when: 'Today, 10:16 AM', detail: 'Rule: Round-robin · Service Desk' },
        { icon: 'flag', color: '#d64550', who: 'Priya Sharma', what: 'updated Priority', when: 'Today, 10:30 AM', from: 'Medium', to: 'High' },
        { icon: 'message-square', color: '#2b7de9', who: 'Priya Sharma', what: 'replied to the requester', when: 'Today, 10:42 AM', detail: 'Pushed VPN client 7.4.2…' },
        { icon: 'circle-check', color: '#14a37f', who: 'Priya Sharma', what: 'updated Status', when: 'Today, 11:35 AM', from: 'In Progress', to: 'Resolved' },
      ],
    }),
    template: \`
      <div style="width:600px">
        <MTimeline mode="left">
          <MTimelineItem v-for="(e, i) in events" :key="i">
            <template #dot><MIcon :name="e.icon" :style="{ color: e.color }" /></template>
            <div><b>{{ e.who }}</b> {{ e.what }} <small class="text-neutral">· {{ e.when }}</small></div>
            <div v-if="e.from" style="margin-top:2px">
              <del class="text-neutral">{{ e.from }}</del> <MIcon name="arrow-right" size="sm" /> <b>{{ e.to }}</b>
            </div>
            <div v-else class="text-neutral" style="margin-top:2px">{{ e.detail }}</div>
          </MTimelineItem>
        </MTimeline>
      </div>\`,
  }),
}`,...F.parameters?.docs?.source},description:{story:`Product pattern: ticket activity history with custom dots and field diffs.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTimeline, MTimelineItem, MButton },
    setup() {
      const items = ref(['Request created by Meera Iyer', 'Assigned to Priya Sharma'])
      const add = () => items.value.push(\`Work log added (\${items.value.length - 1}h)\`)
      return { items, add }
    },
    template: \`
      <div style="width:480px">
        <MButton size="small" style="margin-bottom:16px" @click="add">Add work log</MButton>
        <MTimeline mode="left">
          <MTimelineItem v-for="(t, i) in items" :key="i">{{ t }}</MTimelineItem>
        </MTimeline>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelectorAll('.ant-timeline-item')).toHaveLength(2)
    await userEvent.click(canvas.getByRole('button', { name: /add work log/i }))
    await waitFor(async () => expect(await canvas.findByText('Work log added (1h)')).toBeVisible())
    await expect(canvasElement.querySelectorAll('.ant-timeline-item')).toHaveLength(3)
  },
}`,...I.parameters?.docs?.source},description:{story:`Interaction: logging a new activity appends an item to the timeline.`,...I.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`allVariants({
  component: MTimeline,
  name: 'MTimeline',
  slot: vsItems,
  wrap: box(300),
  sections: [
    { prop: 'mode', hint: 'MTimeline defaults to alternate', default: 'alternate', values: ['alternate', 'left', 'right'] },
    { prop: 'reverse', default: 'false', values: [false, true] },
    {
      title: 'MTimelineItem color',
      items: ['blue', 'green', 'red', 'gray'].map((c) => ({ label: c, component: vsColorTimeline(c), count: c === 'blue' ? vsUsage.components.MTimelineItem?.props.color?.['(not set)'] ?? 0 : 0 })),
    },
  ],
})`,...z.parameters?.docs?.source},description:{story:`Modes and item colours, with product usage.`,...z.parameters?.docs?.description}}}}))();export{z as AllVariants,A as Alternate,I as AppendActivity,P as Colours,N as Pending,k as Playground,M as Reversed,j as Right,F as TicketActivityHistory,B as __namedExportsOrder,O as default};