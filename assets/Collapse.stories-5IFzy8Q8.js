import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{N as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{i as a,n as o,t as s}from"./Collapse-MzM5oSko.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{i as u,n as d}from"./RulesView-F3JWwFS5.js";import{H as f,U as p}from"./suggested-BHE8RDF5.js";import{n as m,t as h}from"./VariantSheet-D-YiejSQ.js";var g,_,v=e((()=>{s(),l(),s(),g=c(a),_=c(o)})),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;e((()=>{n(),d(),i(),m(),p(),v(),t(),{expect:y,userEvent:b,within:x,waitFor:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/Collapse`,component:g,subcomponents:{MCollapsePanel:_},argTypes:{accordion:{control:`boolean`,description:`Only one panel open at a time`,table:{defaultValue:{summary:`true`}}},bordered:{control:`boolean`,table:{defaultValue:{summary:`true`}}},destroyInactivePanel:{control:`boolean`,description:`Unmount collapsed panel content`,table:{defaultValue:{summary:`false`}}},defaultActiveKey:{control:`object`,description:`Key (or keys) of panels open on mount`},ghost:{control:`boolean`,description:`Transparent, borderless (passed through to Ant)`},onChange:{action:`change`,table:{category:`Events`}},expandIcon:{control:!1,description:"Custom expand icon. Receives `{ isActive }`. Default: chevron that rotates.",table:{category:`Slots`}},default:{control:!1,description:"`MCollapsePanel` children. Panel props: `header`, `collapsible` (`header` | `icon` | `disabled`), `showArrow`, `forceRender`; slots `default`, `extra`.",table:{category:`Slots`}}},args:{accordion:!0,bordered:!0,destroyInactivePanel:!1,ghost:!1,defaultActiveKey:`details`},render:e=>({components:{MCollapse:g,MCollapsePanel:_},setup:()=>({args:e}),template:`
      <div style="width:520px">
        <MCollapse :key="String(JSON.stringify(args.defaultActiveKey)) + '-' + String(args.accordion)" v-bind="args">
          <MCollapsePanel key="details" header="Request details">
            Requester Meera Iyer reports that the VPN client disconnects every 10 minutes on Windows 11.
          </MCollapsePanel>
          <MCollapsePanel key="asset" header="Linked asset">
            LAPTOP-AHM-0381 · Dell Latitude 7440 · Ahmedabad HQ
          </MCollapsePanel>
          <MCollapsePanel key="sla" header="SLA">
            Response due in 45 minutes · Resolution due today at 18:00
          </MCollapsePanel>
        </MCollapse>
      </div>`}),parameters:{docs:{description:{component:'Collapse shows and hides grouped content — ticket detail sections, form\ngroups in a drawer, FAQ answers. It is an **accordion by default** (one panel\nopen at a time); pass `:accordion="false"` to allow several. Every\n`MCollapsePanel` needs a `key`, which `defaultActiveKey` refers to.\nFor tabbed switching between peers use `MTab` instead.'}}}},w={},T={args:{accordion:!1,defaultActiveKey:[`details`,`sla`]}},E={args:{defaultActiveKey:void 0}},D={render:()=>({components:{MCollapse:g,MCollapsePanel:_},template:`
      <div style="width:520px">
        <MCollapse default-active-key="notes">
          <MCollapsePanel key="notes" header="Resolution notes">Restarted the VPN service and updated the client to 7.4.2.</MCollapsePanel>
          <MCollapsePanel key="approval" header="Approvals (none required)" collapsible="disabled">Not shown</MCollapsePanel>
        </MCollapse>
      </div>`})},O={render:()=>({components:{MCollapse:g,MCollapsePanel:_},template:`
      <div class="sb-col" style="width:520px">
        <div class="sb-label">bordered = false</div>
        <MCollapse :bordered="false" default-active-key="a">
          <MCollapsePanel key="a" header="How do I reset my password?">Use the "Forgot password" link on the portal login page.</MCollapsePanel>
          <MCollapsePanel key="b" header="How do I request new software?">Open the Service Catalog and choose "Software Installation".</MCollapsePanel>
        </MCollapse>
        <div class="sb-label">ghost</div>
        <MCollapse ghost default-active-key="a">
          <MCollapsePanel key="a" header="How do I reset my password?">Use the "Forgot password" link on the portal login page.</MCollapsePanel>
          <MCollapsePanel key="b" header="How do I request new software?">Open the Service Catalog and choose "Software Installation".</MCollapsePanel>
        </MCollapse>
      </div>`})},k={render:()=>({components:{MCollapse:g,MCollapsePanel:_},template:`
      <div style="width:520px">
        <MCollapse default-active-key="tasks">
          <MCollapsePanel key="tasks" header="Tasks">
            <template #extra><MIcon name="plus" aria-label="Add task" /></template>
            2 of 3 tasks completed.
          </MCollapsePanel>
          <MCollapsePanel key="worklog" header="Work log (no arrow)" :show-arrow="false">
            1h 30m logged by Priya Sharma.
          </MCollapsePanel>
        </MCollapse>
      </div>`})},A={args:{defaultActiveKey:`details`},play:async({canvasElement:e})=>{let t=x(e);await S(()=>y(t.getByText(/VPN client disconnects/)).toBeVisible()),await b.click(t.getByText(`SLA`)),await S(()=>y(t.getByText(/Response due in 45 minutes/)).toBeVisible());let n=e.querySelectorAll(`.ant-collapse-item`);await S(()=>y(n[0]).not.toHaveClass(`ant-collapse-item-active`)),await y(n[2]).toHaveClass(`ant-collapse-item-active`)}},j=()=>[r(_,{header:`Panel one`},()=>`Panel one content`),r(_,{header:`Panel two`},()=>`Panel two content`)],M=u(`Collapse`),N=h({component:g,name:`MCollapse`,slot:j,base:{defaultActiveKey:`Panel one`},wrap:f(260),sections:[{prop:`bordered`,default:`true`,values:[!0,!1]},{prop:`accordion`,hint:`one panel open at a time`,default:`true`,values:[!0,!1]},{prop:`expandIconPosition`,default:`start`,values:[`start`,`end`]},{prop:`ghost`,hint:`no background`,default:`false`,values:[!1,!0]},{prop:`destroyInactivePanel`,default:`false`,values:[!1,!0]}]}),P=[`Playground`,`MultipleOpen`,`AllCollapsed`,`DisabledPanel`,`Borderless`,`WithExtraAndNoArrow`,`ExpandBehaviour`,`Rules`,`AllVariants`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { accordion: false, defaultActiveKey: ['details', 'sla'] },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { defaultActiveKey: undefined } }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCollapse, MCollapsePanel },
    template: \`
      <div style="width:520px">
        <MCollapse default-active-key="notes">
          <MCollapsePanel key="notes" header="Resolution notes">Restarted the VPN service and updated the client to 7.4.2.</MCollapsePanel>
          <MCollapsePanel key="approval" header="Approvals (none required)" collapsible="disabled">Not shown</MCollapsePanel>
        </MCollapse>
      </div>\`,
  }),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCollapse, MCollapsePanel },
    template: \`
      <div class="sb-col" style="width:520px">
        <div class="sb-label">bordered = false</div>
        <MCollapse :bordered="false" default-active-key="a">
          <MCollapsePanel key="a" header="How do I reset my password?">Use the "Forgot password" link on the portal login page.</MCollapsePanel>
          <MCollapsePanel key="b" header="How do I request new software?">Open the Service Catalog and choose "Software Installation".</MCollapsePanel>
        </MCollapse>
        <div class="sb-label">ghost</div>
        <MCollapse ghost default-active-key="a">
          <MCollapsePanel key="a" header="How do I reset my password?">Use the "Forgot password" link on the portal login page.</MCollapsePanel>
          <MCollapsePanel key="b" header="How do I request new software?">Open the Service Catalog and choose "Software Installation".</MCollapsePanel>
        </MCollapse>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCollapse, MCollapsePanel },
    template: \`
      <div style="width:520px">
        <MCollapse default-active-key="tasks">
          <MCollapsePanel key="tasks" header="Tasks">
            <template #extra><MIcon name="plus" aria-label="Add task" /></template>
            2 of 3 tasks completed.
          </MCollapsePanel>
          <MCollapsePanel key="worklog" header="Work log (no arrow)" :show-arrow="false">
            1h 30m logged by Priya Sharma.
          </MCollapsePanel>
        </MCollapse>
      </div>\`,
  }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { defaultActiveKey: 'details' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText(/VPN client disconnects/)).toBeVisible())
    await userEvent.click(canvas.getByText('SLA'))
    await waitFor(() => expect(canvas.getByText(/Response due in 45 minutes/)).toBeVisible())
    const panels = canvasElement.querySelectorAll('.ant-collapse-item')
    await waitFor(() => expect(panels[0]).not.toHaveClass('ant-collapse-item-active'))
    await expect(panels[2]).toHaveClass('ant-collapse-item-active')
  },
}`,...A.parameters?.docs?.source},description:{story:`Interaction: clicking a header opens it and (accordion) closes the other one.`,...A.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`rulesStory('Collapse')`,...M.parameters?.docs?.source},description:{story:`Bordered, accordion, icon position and ghost, with product usage.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`allVariants({
  component: MCollapse,
  name: 'MCollapse',
  slot: vsPanels,
  base: { defaultActiveKey: 'Panel one' },
  wrap: box(260),
  sections: [
    { prop: 'bordered', default: 'true', values: [true, false] },
    { prop: 'accordion', hint: 'one panel open at a time', default: 'true', values: [true, false] },
    { prop: 'expandIconPosition', default: 'start', values: ['start', 'end'] },
    { prop: 'ghost', hint: 'no background', default: 'false', values: [false, true] },
    { prop: 'destroyInactivePanel', default: 'false', values: [false, true] },
  ],
})`,...N.parameters?.docs?.source}}}}))();export{E as AllCollapsed,N as AllVariants,O as Borderless,D as DisabledPanel,A as ExpandBehaviour,T as MultipleOpen,w as Playground,M as Rules,k as WithExtraAndNoArrow,P as __namedExportsOrder,C as default};