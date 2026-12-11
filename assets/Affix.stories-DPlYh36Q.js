import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./Affix-BR9JVjka.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{n as u,r as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{n as p,t as m}from"./variant-items-BNO6Iy1r.js";var h,g=e((()=>{o(),l(),o(),h=c(s)})),_,v,y,b,x,S,C,w,T,E,D;e((()=>{n(),a(),u(),m(),g(),t(),{fn:_,expect:v,within:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x={title:`Layout/Affix`,component:h,argTypes:{offsetTop:{control:`number`,description:`Pin when this many px from the container top`},offsetBottom:{control:`number`,description:`Pin when this many px from the container bottom`},getAffixContainer:{control:!1,description:"`() => HTMLElement` — the scroll container"},onChange:{action:`change`,description:"`(affixed: boolean)`",table:{category:`Events`}},default:{control:!1,description:`Content to pin`,table:{category:`Slots`}}},args:{offsetTop:0,onChange:_()},render:e=>({components:{MAffix:h},setup(){let t=r(null),n=r(!1);return{args:e,scroller:t,affixed:n,onChange:t=>{n.value=t,e.onChange(t)},worklogs:Array.from({length:14},(e,t)=>({id:t,who:[`Aarav Shah`,`Priya Nair`,`Rahul Mehta`][t%3],text:[`Checked VPN client logs`,`Reset user certificate`,`Escalated to Network Team`,`Updated firewall rule`][t%4]})),getContainer:()=>t.value}},template:`
      <div ref="scroller" data-testid="scroller" class="sb-frame" style="height:340px;overflow:auto;padding:0">
        <div style="padding:16px">
          <h4>INC-1042 · VPN disconnects every 10 minutes</h4>
          <p style="color:var(--neutral-regular)">Scroll this panel — the Work Log toolbar pins to the top.</p>
        </div>
        <MAffix v-bind="args" :get-affix-container="getContainer" @change="onChange">
          <div data-testid="toolbar" style="display:flex;align-items:center;gap:8px;padding:8px 16px;background:var(--page-background-color);border-bottom:1px solid var(--border-color)">
            <b>Work Log</b>
            <span style="font-size:12px;color:var(--neutral-regular)">{{ affixed ? '(pinned)' : '' }}</span>
            <div style="flex:1" />
            <MButton size="small"><template #icon><MIcon name="plus" class="mr-1" /></template>Add Work Log</MButton>
          </div>
        </MAffix>
        <div v-for="w in worklogs" :key="w.id" style="padding:12px 16px;border-bottom:1px solid var(--border-color)">
          <b>{{ w.who }}</b> — {{ w.text }}
        </div>
      </div>`}),parameters:{docs:{description:{component:"Affix pins its content (a tab bar, a section title, a toolbar) when the\nscroll container scrolls past it. By default it attaches to the product's\nscroll panel (`.__panel`, `.ps-container` or `.main-detail-scroll`, else\n`document.body`); pass `getAffixContainer` to use another element.\nFor a permanently fixed bar use CSS `position: sticky` instead."}}}},S={},C={args:{offsetTop:24}},w={play:async({canvasElement:e,args:t})=>{let n=y(e),r=n.getByTestId(`scroller`);await new Promise(e=>setTimeout(e,200)),r.scrollTop=300,r.dispatchEvent(new Event(`scroll`)),await b(()=>v(t.onChange).toHaveBeenCalledWith(!0)),await b(()=>v(n.getByText(`(pinned)`)).toBeInTheDocument())}},T=(e,{attrs:t})=>i(`div`,{style:`width:220px;border:1px dashed var(--border-color)`},[i(h,t,()=>i(`div`,{style:`display:flex;gap:8px;align-items:center;padding:6px 8px;border-bottom:1px solid var(--border-color);font-size:12px`},[i(`b`,null,`Work Log`),i(`span`,{style:`color:var(--neutral-regular)`},`toolbar`)]))]),E=f({component:T,name:`MAffix`,intro:`Affix only changes on scroll, so each sample shows the resting toolbar. Grey chip = uses in the product code. Red = offered but never used.`,sections:[{title:`offsetTop (px)`,prop:`offsetTop`,values:[0,24,48]},{title:`offsetBottom (px)`,items:p(`MAffix`,`offsetBottom`,[0,24])},{title:`scroll container`,hint:`default finds the product panel (.__panel / .ps-container / .main-detail-scroll)`,items:[{label:`default lookup`,props:{},count:d(`MAffix`).props.getAffixContainer?.[`(not set)`]||0},{label:`getAffixContainer`,props:{getAffixContainer:()=>document.body},count:d(`MAffix`).props.getAffixContainer?.[`(dynamic)`]||0}]}]}),D=[`Playground`,`WithOffsetTop`,`PinsOnScroll`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { offsetTop: 24 } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const scroller = canvas.getByTestId('scroller')
    await new Promise((r) => setTimeout(r, 200))
    scroller.scrollTop = 300
    scroller.dispatchEvent(new Event('scroll'))
    await waitFor(() => expect(args.onChange).toHaveBeenCalledWith(true))
    await waitFor(() => expect(canvas.getByText('(pinned)')).toBeInTheDocument())
  },
}`,...w.parameters?.docs?.source},description:{story:"Interaction test: scrolling the container fires `change(true)` and pins the toolbar.",...w.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`allVariants({
  component: AffixSample,
  name: 'MAffix',
  intro: 'Affix only changes on scroll, so each sample shows the resting toolbar. Grey chip = uses in the product code. Red = offered but never used.',
  sections: [
    { title: 'offsetTop (px)', prop: 'offsetTop', values: [0, 24, 48] },
    { title: 'offsetBottom (px)', items: itemsFor('MAffix', 'offsetBottom', [0, 24]) },
    {
      title: 'scroll container',
      hint: 'default finds the product panel (.__panel / .ps-container / .main-detail-scroll)',
      items: [
        { label: 'default lookup', props: {}, count: usageOf('MAffix').props.getAffixContainer?.['(not set)'] || 0 },
        { label: 'getAffixContainer', props: { getAffixContainer: () => document.body }, count: usageOf('MAffix').props.getAffixContainer?.['(dynamic)'] || 0 },
      ],
    },
  ],
})`,...E.parameters?.docs?.source},description:{story:`Every option, with how often the product uses each one (usage.json). Scroll behaviour: see "Pins On Scroll".`,...E.parameters?.docs?.description}}}}))();export{E as AllVariants,w as PinsOnScroll,S as Playground,C as WithOffsetTop,D as __namedExportsOrder,x as default};