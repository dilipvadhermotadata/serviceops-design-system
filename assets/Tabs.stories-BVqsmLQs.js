import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{i as o,n as s,r as c,t as l}from"./TabPane-D8lCy_tT.js";import{n as u,t as d}from"./iframe-Be0r8N0f.js";import{n as f,r as p,t as m}from"./VariantSheet-D-YiejSQ.js";import{n as h,t as g}from"./variant-items-BNO6Iy1r.js";import{n as _,t as v}from"./wait-for-icons-BPXHTV99.js";var y,b=e((()=>{o(),d(),o(),y=u(c)})),x,S=e((()=>{s(),d(),s(),x=u(l)})),C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;e((()=>{n(),a(),f(),g(),v(),b(),S(),t(),{fn:C,expect:w,userEvent:T,within:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/Tabs`,component:y,subcomponents:{MTabPane:x},loaders:[_],argTypes:{activeKey:{control:!1,description:"Ant attr — bind with `v-model:activeKey`"},type:{control:`inline-radio`,options:[`line`,`card`,`editable-card`]},position:{control:`inline-radio`,options:[`top`,`bottom`,`left`,`right`],description:"Tab bar position (Ant `tabPosition`)"},size:{control:`inline-radio`,options:[`small`,`default`,`large`]},animated:{control:`boolean`},tabBarGutter:{control:`number`,description:`Gap between tabs in px`},tabBarStyle:{control:`object`},variant:{control:`text`,description:`Passed to Ant as-is (no built-in values)`},value:{control:`text`,description:"Legacy: forces `activeKey` (prefer v-model:activeKey)"},defaultActive:{control:`text`,description:"Legacy: forces `activeKey` when `value` is empty"},"onUpdate:activeKey":{action:`update:activeKey`,table:{category:`Events`}},onChange:{action:`change`,description:"`(key)`",table:{category:`Events`}},onEdit:{action:`edit`,description:'editable-card: `(targetKey, "add" | "remove")`',table:{category:`Events`}}},args:{type:`line`,position:`top`,size:`default`,animated:!1,onChange:C(),"onUpdate:activeKey":C()},render:e=>({components:{MTab:y,MTabPane:x},setup(){return{args:e,active:r(`details`)}},template:`
      <div style="max-width:720px">
        <MTab v-bind="args" v-model:activeKey="active">
          <MTabPane key="details" tab="Details">Subject, requester, priority and SLA for <b>INC-1042</b>.</MTabPane>
          <MTabPane key="worklog" tab="Work Log">3 work logs · 2h 15m logged.</MTabPane>
          <MTabPane key="approvals" tab="Approvals">Manager approval pending with Rahul Mehta.</MTabPane>
          <MTabPane key="relations" tab="Relations">Linked to PRB-118 and CHG-204.</MTabPane>
        </MTab>
      </div>`}),parameters:{docs:{description:{component:"Tabs switch between views of the same object (request detail sections,\nsettings pages, picker categories). Bind with **`v-model:activeKey`** —\n`v-model` does nothing. Each `MTabPane` needs a `key` and a `tab` label (or a\n`#tab` slot for icons/badges); panes can be empty when the content is\nrendered outside, as most product pages do. Attrs such as `disabled` /\n`closable` on a pane and `@edit` / `hideAdd` on `MTab` pass through to Ant.\nUse `MSteps` for a sequential flow and `MRadioGroup` buttons for a small toggle."}}}},k={},A={args:{type:`card`}},j={args:{size:`small`}},M={args:{position:`left`}},N={args:{position:`bottom`}},P={render:()=>({components:{MTab:y,MTabPane:x},setup:()=>({active:r(`team`)}),template:`
      <MTab v-model:activeKey="active">
        <MTabPane key="team">
          <template #tab><span class="flex items-center gap-1"><MIcon name="users" />Team</span></template>
          Service Desk · 12 technicians
        </MTabPane>
        <MTabPane key="agent">
          <template #tab><span class="flex items-center gap-1"><MIcon name="user" />Agents <MBadge :count="4" /></span></template>
          4 agents online
        </MTabPane>
      </MTab>`})},F={render:()=>({components:{MTab:y,MTabPane:x},setup:()=>({active:r(`profile`)}),template:`
      <MTab v-model:activeKey="active">
        <MTabPane key="profile" tab="Profile">Name, email and contact numbers.</MTabPane>
        <MTabPane key="preference" tab="Preferences">Language, time zone, notifications.</MTabPane>
        <MTabPane key="security" tab="Security" disabled>Requires admin rights.</MTabPane>
      </MTab>`})},I={render:()=>({components:{MTab:y,MTabPane:x},setup:()=>({active:r(`t0`),tabs:[`Details`,`Work Log`,`Approvals`,`Tasks`,`Relations`,`Conversations`,`Audit Trail`,`SLA`,`Attachments`,`Assets`,`Change Impact`,`Release Notes`,`Feedback`]}),template:`
      <div style="width:520px">
        <MTab v-model:activeKey="active">
          <MTabPane v-for="(t, i) in tabs" :key="'t' + i" :tab="t">{{ t }} content</MTabPane>
        </MTab>
      </div>`})},L={args:{onEdit:C()},render:e=>({components:{MTab:y,MTabPane:x},setup(){let t=3,n=r([{key:`v1`,title:`Open Requests`},{key:`v2`,title:`My Group`},{key:`v3`,title:`Overdue`,closable:!1}]),i=r(`v1`);return{panes:n,active:i,onEdit:(r,a)=>{e.onEdit(r,a),a===`add`?(t+=1,n.value.push({key:`v`+t,title:`New View `+t}),i.value=`v`+t):(n.value=n.value.filter(e=>e.key!==r),i.value===r&&(i.value=n.value[0]?.key))}}},template:`
      <div style="max-width:720px">
        <MTab v-model:activeKey="active" type="editable-card" @edit="onEdit">
          <MTabPane v-for="p in panes" :key="p.key" :tab="p.title" :closable="p.closable">Saved view: {{ p.title }}</MTabPane>
        </MTab>
      </div>`}),play:async({canvasElement:e,args:t})=>{let n=E(e);await T.click(e.querySelector(`.ant-tabs-nav-add`)),await w(t.onEdit).toHaveBeenCalledWith(w.anything(),`add`),await D(()=>w(n.getByText(`New View 4`)).toBeInTheDocument())}},R={play:async({canvasElement:e,args:t})=>{let n=E(e);await T.click(n.getByRole(`tab`,{name:`Approvals`})),await w(t.onChange).toHaveBeenCalledWith(`approvals`),await w(t[`onUpdate:activeKey`]).toHaveBeenCalledWith(`approvals`),await D(()=>w(n.getByText(/Manager approval pending/)).toBeVisible()),await w(n.getByRole(`tab`,{name:`Approvals`})).toHaveAttribute(`aria-selected`,`true`)}},z=(e,{attrs:t})=>i(`div`,{style:[`left`,`right`].includes(t.position)?`width:320px;height:130px`:`width:320px`},[i(y,{defaultActive:`details`,...t},()=>[i(x,{key:`details`,tab:`Details`},()=>`Details`),i(x,{key:`worklog`,tab:`Work Log`},()=>`Work Log`),i(x,{key:`relations`,tab:`Relations`},()=>`Relations`)])]),B=(e,t,n)=>h(`MTab`,e,t,{default:n}),V=m({component:z,name:`MTab`,intro:`MTab is used ${p(`MTab`).uses} times with ${p(`MTabPane`).uses} MTabPane panes. Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not an MTab prop.`,sections:[{title:`type`,items:B(`type`,[`line`,`card`,`editable-card`],`line`)},{title:`size`,items:B(`size`,[`small`,`default`,`large`],`default`)},{title:`position (tab bar)`,items:B(`position`,[`top`,`bottom`,`left`,`right`],`top`)},{title:`tabPosition`,hint:`not an MTab prop: the Ant name for position falls through and also works, so the same thing is written two ways`,items:h(`MTab`,`tabPosition`,[],{propsFor:e=>({tabPosition:e})})},{title:`tabBarGutter (px)`,items:B(`tabBarGutter`,[4,16,32]).map(e=>({...e,props:{tabBarGutter:Number(e.label)}}))},{title:`animated`,items:B(`animated`,[!1,!0],`false`)},{title:`States`,items:[{label:`disabled pane`,component:()=>i(`div`,{style:`width:320px`},[i(y,{defaultActive:`a`},()=>[i(x,{key:`a`,tab:`Details`},()=>`Details`),i(x,{key:`b`,tab:`Approvals`,disabled:!0},()=>``)])]),props:{},count:p(`MTabPane`).props.disabled?.[`(dynamic)`]||0}]}]}),H=[`Playground`,`Card`,`Small`,`PositionLeft`,`PositionBottom`,`WithIconsAndCounts`,`DisabledTab`,`ManyTabsOverflow`,`EditableCard`,`SwitchTab`,`AllVariants`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { type: 'card' } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { size: 'small' } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { position: 'left' } }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: { position: 'bottom' } }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTab, MTabPane },
    setup: () => ({ active: ref('team') }),
    template: \`
      <MTab v-model:activeKey="active">
        <MTabPane key="team">
          <template #tab><span class="flex items-center gap-1"><MIcon name="users" />Team</span></template>
          Service Desk · 12 technicians
        </MTabPane>
        <MTabPane key="agent">
          <template #tab><span class="flex items-center gap-1"><MIcon name="user" />Agents <MBadge :count="4" /></span></template>
          4 agents online
        </MTabPane>
      </MTab>\`,
  }),
}`,...P.parameters?.docs?.source},description:{story:"`#tab` slot for icons and counts (as in the technician/agent picker).",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTab, MTabPane },
    setup: () => ({ active: ref('profile') }),
    template: \`
      <MTab v-model:activeKey="active">
        <MTabPane key="profile" tab="Profile">Name, email and contact numbers.</MTabPane>
        <MTabPane key="preference" tab="Preferences">Language, time zone, notifications.</MTabPane>
        <MTabPane key="security" tab="Security" disabled>Requires admin rights.</MTabPane>
      </MTab>\`,
  }),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTab, MTabPane },
    setup: () => ({
      active: ref('t0'),
      tabs: ['Details', 'Work Log', 'Approvals', 'Tasks', 'Relations', 'Conversations', 'Audit Trail', 'SLA', 'Attachments', 'Assets', 'Change Impact', 'Release Notes', 'Feedback'],
    }),
    template: \`
      <div style="width:520px">
        <MTab v-model:activeKey="active">
          <MTabPane v-for="(t, i) in tabs" :key="'t' + i" :tab="t">{{ t }} content</MTabPane>
        </MTab>
      </div>\`,
  }),
}`,...I.parameters?.docs?.source},description:{story:`Many tabs: the bar scrolls and collapses the overflow into a "more" menu.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { onEdit: fn() },
  render: (args) => ({
    components: { MTab, MTabPane },
    setup() {
      let n = 3
      const panes = ref([
        { key: 'v1', title: 'Open Requests' },
        { key: 'v2', title: 'My Group' },
        { key: 'v3', title: 'Overdue', closable: false },
      ])
      const active = ref('v1')
      const onEdit = (targetKey, action) => {
        args.onEdit(targetKey, action)
        if (action === 'add') {
          n += 1
          panes.value.push({ key: 'v' + n, title: 'New View ' + n })
          active.value = 'v' + n
        } else {
          panes.value = panes.value.filter((p) => p.key !== targetKey)
          if (active.value === targetKey) active.value = panes.value[0]?.key
        }
      }
      return { panes, active, onEdit }
    },
    template: \`
      <div style="max-width:720px">
        <MTab v-model:activeKey="active" type="editable-card" @edit="onEdit">
          <MTabPane v-for="p in panes" :key="p.key" :tab="p.title" :closable="p.closable">Saved view: {{ p.title }}</MTabPane>
        </MTab>
      </div>\`,
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvasElement.querySelector('.ant-tabs-nav-add'))
    await expect(args.onEdit).toHaveBeenCalledWith(expect.anything(), 'add')
    await waitFor(() => expect(canvas.getByText('New View 4')).toBeInTheDocument())
  },
}`,...L.parameters?.docs?.source},description:{story:'`type="editable-card"`: closable tabs with an add button; handle `@edit`.',...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('tab', { name: 'Approvals' }))
    await expect(args.onChange).toHaveBeenCalledWith('approvals')
    await expect(args['onUpdate:activeKey']).toHaveBeenCalledWith('approvals')
    await waitFor(() => expect(canvas.getByText(/Manager approval pending/)).toBeVisible())
    await expect(canvas.getByRole('tab', { name: 'Approvals' })).toHaveAttribute('aria-selected', 'true')
  },
}`,...R.parameters?.docs?.source},description:{story:"Interaction test: clicking a tab updates `v-model:activeKey`, fires `change` and shows its pane.",...R.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`allVariants({
  component: TabsSample,
  name: 'MTab',
  intro: \`MTab is used \${usageOf('MTab').uses} times with \${usageOf('MTabPane').uses} MTabPane panes. Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not an MTab prop.\`,
  sections: [
    { title: 'type', items: tbItems('type', ['line', 'card', 'editable-card'], 'line') },
    { title: 'size', items: tbItems('size', ['small', 'default', 'large'], 'default') },
    { title: 'position (tab bar)', items: tbItems('position', ['top', 'bottom', 'left', 'right'], 'top') },
    {
      title: 'tabPosition',
      hint: 'not an MTab prop: the Ant name for position falls through and also works, so the same thing is written two ways',
      items: itemsFor('MTab', 'tabPosition', [], { propsFor: (v) => ({ tabPosition: v }) }),
    },
    { title: 'tabBarGutter (px)', items: tbItems('tabBarGutter', [4, 16, 32]).map((i) => ({ ...i, props: { tabBarGutter: Number(i.label) } })) },
    { title: 'animated', items: tbItems('animated', [false, true], 'false') },
    {
      title: 'States',
      items: [
        {
          label: 'disabled pane',
          component: () =>
            h('div', { style: 'width:320px' }, [
              h(MTab, { defaultActive: 'a' }, () => [h(MTabPane, { key: 'a', tab: 'Details' }, () => 'Details'), h(MTabPane, { key: 'b', tab: 'Approvals', disabled: true }, () => '')]),
            ]),
          props: {},
          count: usageOf('MTabPane').props.disabled?.['(dynamic)'] || 0,
        },
      ],
    },
  ],
})`,...V.parameters?.docs?.source},description:{story:`Every option, with how often the product uses each one (usage.json).`,...V.parameters?.docs?.description}}}}))();export{V as AllVariants,A as Card,F as DisabledTab,L as EditableCard,I as ManyTabsOverflow,k as Playground,N as PositionBottom,M as PositionLeft,j as Small,R as SwitchTab,P as WithIconsAndCounts,H as __namedExportsOrder,O as default};