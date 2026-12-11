import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./Badge-DaXe_JdM.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{n as u}from"./usage-H7nv_HUo.js";import{i as d,n as f}from"./RulesView-F3JWwFS5.js";import{U as p}from"./suggested-BHE8RDF5.js";import{n as m,t as h}from"./VariantSheet-D-YiejSQ.js";import{n as g,t as _}from"./Button-B4tzpuDt.js";var v,y=e((()=>{o(),l(),o(),v=c(s)})),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{n(),f(),a(),m(),p(),y(),g(),t(),{expect:b,userEvent:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Badge`,component:v,argTypes:{count:{control:`number`,description:"Number to show. `0` hides the badge unless `showZero`."},dot:{control:`boolean`,description:`Show a red dot instead of a number`},overflowCount:{control:`number`,description:"Counts above this render as `N+`",table:{defaultValue:{summary:`99`}}},showZero:{control:`boolean`},status:{control:`select`,options:[void 0,`success`,`processing`,`default`,`error`,`warning`],description:`Standalone status dot`},text:{control:`text`,description:`Text next to a status dot`},offset:{control:`object`,description:"`[x, y]` offset of the badge"},numberStyle:{control:`object`,description:`Inline style for the count bubble`},title:{control:`text`,description:`Hover title of the count`},default:{control:!1,description:`Element the badge sits on`,table:{category:`Slots`}},countSlot:{name:`count`,control:!1,description:"Custom badge content (used when `count` is empty)",table:{category:`Slots`}}},args:{count:5,dot:!1,overflowCount:99,showZero:!1,title:`Unread notifications`},render:e=>({components:{MBadge:v},setup:()=>({args:e}),template:`
      <div style="padding:12px">
        <MBadge v-bind="args">
          <span style="display:inline-flex;width:40px;height:40px;border-radius:8px;background:#eef2f6;align-items:center;justify-content:center;color:#364658">
            <MIcon name="bell" size="lg" />
          </span>
        </MBadge>
      </div>`}),parameters:{docs:{description:{component:"Badges show a count or status on top of another element — unread\nnotifications, pending approvals — or a standalone status dot with text.\nA `count` of 0 hides the badge entirely unless `showZero` is set.\nFor a labelled status chip (Open, Resolved) use `MTag` instead."}}}},w={},T=`<span style="display:inline-flex;width:40px;height:40px;border-radius:8px;background:#eef2f6;align-items:center;justify-content:center;color:#364658"><MIcon name="ICON" size="lg" /></span>`,E={render:()=>({components:{MBadge:v},template:`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge :count="3" title="3 unread">${T.replace(`ICON`,`bell`)}</MBadge>
        <MBadge :count="12" title="12 pending approvals">${T.replace(`ICON`,`clipboard-check`)}</MBadge>
        <MBadge :count="0" title="hidden">${T.replace(`ICON`,`mail`)}</MBadge>
        <MBadge :count="0" show-zero title="zero shown">${T.replace(`ICON`,`mail`)}</MBadge>
      </div>`})},D={render:()=>({components:{MBadge:v},template:`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge :count="99">${T.replace(`ICON`,`inbox`)}</MBadge>
        <MBadge :count="100">${T.replace(`ICON`,`inbox`)}</MBadge>
        <MBadge :count="1250" :overflow-count="999">${T.replace(`ICON`,`inbox`)}</MBadge>
      </div>`}),play:async({canvasElement:e})=>{let t=S(e);await b(t.getByText(`99+`)).toBeInTheDocument(),await b(t.getByText(`999+`)).toBeInTheDocument()}},O={render:()=>({components:{MBadge:v},template:`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge dot>${T.replace(`ICON`,`bell`)}</MBadge>
        <MBadge dot><a href="javascript:;">New announcements</a></MBadge>
      </div>`})},k={render:()=>({components:{MBadge:v},template:`
      <div class="sb-col">
        <MBadge status="success" text="Agent online" />
        <MBadge status="processing" text="Discovery scan running" />
        <MBadge status="default" text="Agent offline" />
        <MBadge status="warning" text="SLA at risk" />
        <MBadge status="error" text="SLA violated" />
      </div>`})},A={render:()=>({components:{MBadge:v},template:`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge :count="8" :number-style="{ backgroundColor: '#14a37f' }">${T.replace(`ICON`,`circle-check`)}</MBadge>
        <MBadge :count="4" :offset="[-4, 4]">${T.replace(`ICON`,`message-square`)}</MBadge>
        <MBadge>
          <template #count><MIcon name="clock" style="color:#e8833a" /></template>
          ${T.replace(`ICON`,`file-text`)}
        </MBadge>
      </div>`})},j={render:()=>({components:{MBadge:v,MButton:_},setup(){return{count:r(2)}},template:`
      <div class="sb-row" style="gap:24px;padding:12px">
        <MBadge :count="count">${T.replace(`ICON`,`bell`)}</MBadge>
        <MButton variant="default" @click="count++">New notification</MButton>
        <MButton variant="default" @click="count = 0">Mark all read</MButton>
      </div>`}),play:async({canvasElement:e})=>{let t=S(e);await b(e.querySelector(`.ant-scroll-number`)).toBeTruthy(),await x.click(t.getByRole(`button`,{name:/new notification/i})),await b(e.querySelector(`.ant-scroll-number`).getAttribute(`title`)).toBe(`3`),await x.click(t.getByRole(`button`,{name:/mark all read/i})),await b(e.querySelector(`.ant-badge`)).toBeNull()}},M=()=>i(`span`,{style:`display:inline-block;width:36px;height:36px;border-radius:6px;background:var(--neutral-lightest)`}),N=d(`Badge`),P=h({component:v,name:`MBadge`,slot:M,sections:[{title:`count`,items:[{label:`count=5`,props:{count:5}},{label:`count=120 (99+)`,props:{count:120}},{label:`overflowCount=999`,props:{count:1200,overflowCount:999},count:u.components.MBadge?.props.overflowCount?.[`999`]??0},{label:`count=0 (hidden)`,props:{count:0}},{label:`showZero`,props:{count:0,showZero:!0},count:u.components.MBadge?.props.showZero?.true??0}]},{prop:`dot`,default:`false`,values:[!1,!0],props:{count:3}},{prop:`status`,hint:`renders a status dot + text, no child`,values:[`success`,`processing`,`default`,`error`,`warning`],slot:()=>[],props:{text:`Status`}},{prop:`color`,hint:`falls through to ant Badge`,values:[`blue`,`green`,`red`,`orange`,`purple`],props:{count:7}}]}),F=[`Playground`,`Counts`,`Overflow`,`Dot`,`Status`,`CustomStyleAndOffset`,`LiveCount`,`Rules`,`AllVariants`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MBadge },
    template: \`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge :count="3" title="3 unread">\${Box.replace('ICON', 'bell')}</MBadge>
        <MBadge :count="12" title="12 pending approvals">\${Box.replace('ICON', 'clipboard-check')}</MBadge>
        <MBadge :count="0" title="hidden">\${Box.replace('ICON', 'mail')}</MBadge>
        <MBadge :count="0" show-zero title="zero shown">\${Box.replace('ICON', 'mail')}</MBadge>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MBadge },
    template: \`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge :count="99">\${Box.replace('ICON', 'inbox')}</MBadge>
        <MBadge :count="100">\${Box.replace('ICON', 'inbox')}</MBadge>
        <MBadge :count="1250" :overflow-count="999">\${Box.replace('ICON', 'inbox')}</MBadge>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('99+')).toBeInTheDocument()
    await expect(canvas.getByText('999+')).toBeInTheDocument()
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MBadge },
    template: \`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge dot>\${Box.replace('ICON', 'bell')}</MBadge>
        <MBadge dot><a href="javascript:;">New announcements</a></MBadge>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MBadge },
    template: \`
      <div class="sb-col">
        <MBadge status="success" text="Agent online" />
        <MBadge status="processing" text="Discovery scan running" />
        <MBadge status="default" text="Agent offline" />
        <MBadge status="warning" text="SLA at risk" />
        <MBadge status="error" text="SLA violated" />
      </div>\`,
  }),
}`,...k.parameters?.docs?.source},description:{story:`Standalone status dots — no wrapped element, the text sits beside the dot.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MBadge },
    template: \`
      <div class="sb-row" style="gap:32px;padding:12px">
        <MBadge :count="8" :number-style="{ backgroundColor: '#14a37f' }">\${Box.replace('ICON', 'circle-check')}</MBadge>
        <MBadge :count="4" :offset="[-4, 4]">\${Box.replace('ICON', 'message-square')}</MBadge>
        <MBadge>
          <template #count><MIcon name="clock" style="color:#e8833a" /></template>
          \${Box.replace('ICON', 'file-text')}
        </MBadge>
      </div>\`,
  }),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MBadge, MButton },
    setup() {
      const count = ref(2)
      return { count }
    },
    template: \`
      <div class="sb-row" style="gap:24px;padding:12px">
        <MBadge :count="count">\${Box.replace('ICON', 'bell')}</MBadge>
        <MButton variant="default" @click="count++">New notification</MButton>
        <MButton variant="default" @click="count = 0">Mark all read</MButton>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvasElement.querySelector('.ant-scroll-number')).toBeTruthy()
    await userEvent.click(canvas.getByRole('button', { name: /new notification/i }))
    await expect(canvasElement.querySelector('.ant-scroll-number').getAttribute('title')).toBe('3')
    await userEvent.click(canvas.getByRole('button', { name: /mark all read/i }))
    await expect(canvasElement.querySelector('.ant-badge')).toBeNull()
  },
}`,...j.parameters?.docs?.source},description:{story:`Interaction: the count updates live and the badge disappears at zero.`,...j.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`rulesStory('Badge')`,...N.parameters?.docs?.source},description:{story:`Last on the page: which variant for which use case (CODE SUGGESTED; DEV SUGGESTED has its own page).`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`allVariants({
  component: MBadge,
  name: 'MBadge',
  slot: vsBadgeTarget,
  sections: [
    {
      title: 'count',
      items: [
        { label: 'count=5', props: { count: 5 } },
        { label: 'count=120 (99+)', props: { count: 120 } },
        { label: 'overflowCount=999', props: { count: 1200, overflowCount: 999 }, count: vsUsage.components.MBadge?.props.overflowCount?.['999'] ?? 0 },
        { label: 'count=0 (hidden)', props: { count: 0 } },
        { label: 'showZero', props: { count: 0, showZero: true }, count: vsUsage.components.MBadge?.props.showZero?.true ?? 0 },
      ],
    },
    { prop: 'dot', default: 'false', values: [false, true], props: { count: 3 } },
    { prop: 'status', hint: 'renders a status dot + text, no child', values: ['success', 'processing', 'default', 'error', 'warning'], slot: () => [], props: { text: 'Status' } },
    { prop: 'color', hint: 'falls through to ant Badge', values: ['blue', 'green', 'red', 'orange', 'purple'], props: { count: 7 } },
  ],
})`,...P.parameters?.docs?.source},description:{story:`Count, dot, status and colour, with product usage.`,...P.parameters?.docs?.description}}}}))();export{P as AllVariants,E as Counts,A as CustomStyleAndOffset,O as Dot,j as LiveCount,D as Overflow,w as Playground,N as Rules,k as Status,F as __namedExportsOrder,C as default};