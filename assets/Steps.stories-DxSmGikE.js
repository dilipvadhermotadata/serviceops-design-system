import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{i as o,n as s,r as c,t as l}from"./Step-Bvrc7wCX.js";import{n as u,t as d}from"./iframe-Be0r8N0f.js";import{n as f,r as p,t as m}from"./VariantSheet-D-YiejSQ.js";import{n as h,t as g}from"./variant-items-BNO6Iy1r.js";import{n as _,t as v}from"./wait-for-icons-BPXHTV99.js";var y,b=e((()=>{o(),d(),o(),y=u(c)})),x,S=e((()=>{s(),d(),s(),x=u(l)})),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;e((()=>{n(),a(),f(),g(),v(),b(),S(),t(),{fn:C,expect:w,userEvent:T,within:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/Steps`,component:y,subcomponents:{MStep:x},loaders:[_],argTypes:{active:{control:{type:`number`,min:0,max:3},description:`Zero-based index of the current step`},initialActive:{control:`number`,description:"Number shown on the first step (Ant `initial`)"},direction:{control:`inline-radio`,options:[void 0,`horizontal`,`vertical`]},size:{control:`inline-radio`,options:[void 0,`default`,`small`]},status:{control:`inline-radio`,options:[void 0,`wait`,`process`,`finish`,`error`],description:`Status of the current step`},type:{control:`inline-radio`,options:[void 0,`default`,`navigation`],description:`Ant attr`},labelPlacement:{control:`inline-radio`,options:[void 0,`horizontal`,`vertical`],description:`Ant attr`},progressDot:{control:`boolean`,description:`Ant attr: dot style`},onChange:{action:`change`,description:"`(current)` — makes steps clickable",table:{category:`Events`}}},args:{active:1},render:e=>({components:{MSteps:y,MStep:x},setup:()=>({args:e}),template:`
      <MSteps v-bind="args">
        <MStep title="Upload CSV" description="requests.csv · 248 rows" />
        <MStep title="Map Fields" description="Match columns to request fields" />
        <MStep title="Preview" description="Review before import" />
        <MStep title="Import" />
      </MSteps>`}),parameters:{docs:{description:{component:"Steps shows progress through a multi-step flow — CSV import, template\nwizards, approval stages. `active` is the zero-based current step and\n`status` the state of that step (`error` when validation fails). Each\n`MStep` takes `title`, `description`, `subTitle`, `disabled` and an optional\nper-step `status`, plus `#title` / `#description` / `#icon` slots.\nOther attrs (`type`, `progressDot`, `labelPlacement`, `@change`) pass through\nto Ant's Steps; `@change` makes steps clickable.\nFor simple page sections use `MTab` instead."}}}},k={},A={args:{direction:`vertical`,active:2}},j={args:{size:`small`}},M={render:()=>({components:{MSteps:y,MStep:x},template:`
      <div class="sb-col" style="gap:28px">
        <div><div class="sb-label">active=1 status="process" (default)</div>
          <MSteps :active="1"><MStep title="Upload" /><MStep title="Map Fields" /><MStep title="Preview" /></MSteps></div>
        <div><div class="sb-label">active=1 status="error" — mapping failed</div>
          <MSteps :active="1" status="error"><MStep title="Upload" /><MStep title="Map Fields" description="2 required fields unmapped" /><MStep title="Preview" /></MSteps></div>
        <div><div class="sb-label">active=2 status="finish" — all done</div>
          <MSteps :active="2" status="finish"><MStep title="Upload" /><MStep title="Map Fields" /><MStep title="Preview" /></MSteps></div>
        <div><div class="sb-label">per-step status + disabled</div>
          <MSteps :active="1">
            <MStep title="Requested" status="finish" />
            <MStep title="Manager Approval" status="process" description="Waiting on Rahul Mehta" />
            <MStep title="IT Approval" status="wait" disabled />
          </MSteps></div>
      </div>`})},N={args:{progressDot:!0,active:2}},P={render:()=>({components:{MSteps:y,MStep:x},template:`
      <MSteps :active="1">
        <MStep title="Submitted"><template #icon><MIcon name="check-circle" size="xl" /></template></MStep>
        <MStep title="In Progress"><template #icon><MIcon name="circle-notch" size="xl" spin /></template></MStep>
        <MStep title="Resolved"><template #icon><MIcon name="lucide-ticket" size="xl" /></template></MStep>
      </MSteps>`})},F=e=>({components:{MSteps:y,MStep:x},setup(){let t=r(0);return{current:t,onChange:n=>{t.value=n,e.onChange(n)}}},template:`
    <div style="max-width:560px">
      <MSteps :active="current" @change="onChange">
        <MStep title="Template Details" />
        <MStep title="Document Setup" />
        <MStep title="Review" />
      </MSteps>
      <p class="mt-3" data-testid="current">Current step: {{ current + 1 }}</p>
    </div>`}),I={args:{onChange:C()},render:F},L={args:{onChange:C()},render:F,play:async({canvasElement:e,args:t})=>{let n=E(e);await T.click(n.getByText(`Review`)),await w(t.onChange).toHaveBeenCalledWith(2),await D(()=>w(n.getByTestId(`current`)).toHaveTextContent(`Current step: 3`))}},R=(e,{attrs:t})=>i(`div`,{style:t.direction===`vertical`?`width:200px`:`width:420px`},[i(y,{active:1,...t},()=>[i(x,{title:`Upload`,status:e.stepStatus}),i(x,{title:`Map`,status:e.stepStatus}),i(x,{title:`Import`})])]),R.props=[`stepStatus`],z=(e,t,n)=>h(`MSteps`,e,t,{default:n}),B=m({component:R,name:`MSteps`,intro:`Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not an MSteps prop.`,sections:[{title:`direction`,items:z(`direction`,[`horizontal`,`vertical`],`horizontal`)},{title:`size`,items:z(`size`,[`default`,`small`],`default`)},{title:`status (current step)`,items:z(`status`,[`wait`,`process`,`finish`,`error`],`process`)},{title:`MStep status (one step)`,items:h(`MStep`,`status`,[`wait`,`process`,`finish`,`error`],{propsFor:e=>({stepStatus:e})})},{title:`Ant attrs passed through`,items:[{label:`progressDot`,props:{progressDot:!0},count:0},{label:`type='navigation'`,props:{type:`navigation`},count:0},{label:`labelPlacement='vertical'`,props:{labelPlacement:`vertical`},count:0}]},{title:`current`,hint:`not an MSteps prop: it falls through to Ant and overrides active (two ways to say the same thing)`,items:[{label:`current`,props:{current:2},count:p(`MSteps`).props.current?.[`(dynamic)`]||0,invalid:!0}]}]}),V=[`Playground`,`Vertical`,`Small`,`Statuses`,`ProgressDot`,`WithIcons`,`Clickable`,`ClickStep`,`AllVariants`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { direction: 'vertical', active: 2 } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { size: 'small' } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSteps, MStep },
    template: \`
      <div class="sb-col" style="gap:28px">
        <div><div class="sb-label">active=1 status="process" (default)</div>
          <MSteps :active="1"><MStep title="Upload" /><MStep title="Map Fields" /><MStep title="Preview" /></MSteps></div>
        <div><div class="sb-label">active=1 status="error" — mapping failed</div>
          <MSteps :active="1" status="error"><MStep title="Upload" /><MStep title="Map Fields" description="2 required fields unmapped" /><MStep title="Preview" /></MSteps></div>
        <div><div class="sb-label">active=2 status="finish" — all done</div>
          <MSteps :active="2" status="finish"><MStep title="Upload" /><MStep title="Map Fields" /><MStep title="Preview" /></MSteps></div>
        <div><div class="sb-label">per-step status + disabled</div>
          <MSteps :active="1">
            <MStep title="Requested" status="finish" />
            <MStep title="Manager Approval" status="process" description="Waiting on Rahul Mehta" />
            <MStep title="IT Approval" status="wait" disabled />
          </MSteps></div>
      </div>\`,
  }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: { progressDot: true, active: 2 } }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSteps, MStep },
    template: \`
      <MSteps :active="1">
        <MStep title="Submitted"><template #icon><MIcon name="check-circle" size="xl" /></template></MStep>
        <MStep title="In Progress"><template #icon><MIcon name="circle-notch" size="xl" spin /></template></MStep>
        <MStep title="Resolved"><template #icon><MIcon name="lucide-ticket" size="xl" /></template></MStep>
      </MSteps>\`,
  }),
}`,...P.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{ args: { onChange: fn() }, render: clickableRender }`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { onChange: fn() },
  render: clickableRender,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('Review'))
    await expect(args.onChange).toHaveBeenCalledWith(2)
    await waitFor(() => expect(canvas.getByTestId('current')).toHaveTextContent('Current step: 3'))
  },
}`,...L.parameters?.docs?.source},description:{story:"Interaction test: clicking a step title emits `change` with its index.",...L.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`allVariants({
  component: StepsSample,
  name: 'MSteps',
  intro: 'Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not an MSteps prop.',
  sections: [
    { title: 'direction', items: stItems('direction', ['horizontal', 'vertical'], 'horizontal') },
    { title: 'size', items: stItems('size', ['default', 'small'], 'default') },
    { title: 'status (current step)', items: stItems('status', ['wait', 'process', 'finish', 'error'], 'process') },
    {
      title: 'MStep status (one step)',
      items: itemsFor('MStep', 'status', ['wait', 'process', 'finish', 'error'], { propsFor: (v) => ({ stepStatus: v }) }),
    },
    { title: 'Ant attrs passed through', items: [
      { label: 'progressDot', props: { progressDot: true }, count: 0 },
      { label: "type='navigation'", props: { type: 'navigation' }, count: 0 },
      { label: "labelPlacement='vertical'", props: { labelPlacement: 'vertical' }, count: 0 },
    ] },
    {
      title: 'current',
      hint: 'not an MSteps prop: it falls through to Ant and overrides active (two ways to say the same thing)',
      items: [{ label: 'current', props: { current: 2 }, count: usageOf('MSteps').props.current?.['(dynamic)'] || 0, invalid: true }],
    },
  ],
})`,...B.parameters?.docs?.source},description:{story:`Every option, with how often the product uses each one (usage.json).`,...B.parameters?.docs?.description}}}}))();export{B as AllVariants,L as ClickStep,I as Clickable,k as Playground,N as ProgressDot,j as Small,M as Statuses,A as Vertical,P as WithIcons,V as __namedExportsOrder,O as default};