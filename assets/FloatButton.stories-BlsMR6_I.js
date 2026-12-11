import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,it as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{i as s,n as c,r as l,t as u}from"./FloatButtonGroup-BsJqY-Uv.js";import{n as d,t as f}from"./iframe-Be0r8N0f.js";import{n as p,r as m,t as h}from"./VariantSheet-D-YiejSQ.js";import{n as g,t as _}from"./variant-items-BNO6Iy1r.js";import{n as v,t as y}from"./wait-for-icons-BPXHTV99.js";var b,x=e((()=>{s(),f(),s(),b=d(l)})),S,C=e((()=>{c(),f(),c(),S=d(u)})),w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;e((()=>{n(),o(),p(),_(),y(),x(),C(),t(),{fn:w,expect:T,userEvent:E,within:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Components/FloatButton`,loaders:[v],component:b,subcomponents:{MFloatButtonGroup:S},argTypes:{type:{control:`inline-radio`,options:[`default`,`primary`],description:`Ant attr: colour style`},shape:{control:`inline-radio`,options:[void 0,`circle`,`square`],description:"Defaults to `circle`, or `square` when labelled"},description:{control:`text`,description:`Label text. When set the button renders as a pill.`},tooltip:{control:`text`,description:`Ant attr: hover tooltip`},href:{control:`text`,description:`Ant attr: render as a link`},badge:{control:`object`,description:"Ant attr: `{ count, dot }`"},icon:{control:!1,description:`Icon slot`,table:{category:`Slots`}},onClick:{action:`click`,table:{category:`Events`}}},args:{type:`primary`,tooltip:`Create request`,onClick:w()},decorators:[(e,t)=>t.name===`All variants`?{template:`<story />`}:{template:`
        <div class="sb-frame" style="position:relative;height:320px;transform:translateZ(0);overflow:hidden">
          <div style="color:var(--neutral-regular)">Dashboard canvas — the float button is pinned to the bottom-right corner.</div>
          <story />
        </div>`}],render:e=>({components:{MFloatButton:b},setup:()=>({args:e}),template:`
      <MFloatButton v-bind="args">
        <template #icon><MIcon name="plus" /></template>
      </MFloatButton>`}),parameters:{docs:{description:{component:'Floating action button pinned to a page corner, for the one global action on\na canvas-like page (e.g. "Create" on dashboards). `MFloatButtonGroup` fans out\nrelated actions; `backdrop` dims the page while it is open and `Esc` closes it.\nInside a normal list/form page use a regular `MButton` instead.\n\nBoth wrap Ant Design Vue\'s `FloatButton` and pass every attribute through.\nA button with a `description` becomes a labelled pill (square shape).\nThe buttons are `position: fixed`; stories place them in a framed area.'}}}},A={},j={args:{description:`Create Dashboard`,tooltip:void 0}},M={args:{type:`default`,tooltip:`Help`},render:e=>({components:{MFloatButton:b},setup:()=>({args:e}),template:`<MFloatButton v-bind="args"><template #icon><MIcon name="info-circle" /></template></MFloatButton>`})},N={args:{type:`default`,tooltip:`Notifications`,badge:{count:5}},render:e=>({components:{MFloatButton:b},setup:()=>({args:e}),template:`<MFloatButton v-bind="args"><template #icon><MIcon name="bell" /></template></MFloatButton>`})},P={render:()=>({components:{MFloatButton:b,MFloatButtonGroup:S},template:`
      <MFloatButtonGroup shape="circle">
        <MFloatButton tooltip="Refresh"><template #icon><MIcon name="sync" /></template></MFloatButton>
        <MFloatButton tooltip="Export"><template #icon><MIcon name="download" /></template></MFloatButton>
        <MFloatButton type="primary" tooltip="Create"><template #icon><MIcon name="plus" /></template></MFloatButton>
      </MFloatButtonGroup>`})},F=e=>({components:{MFloatButton:b,MFloatButtonGroup:S},setup(){return{args:e,open:r(e.open??!1)}},template:`
    <MFloatButtonGroup v-model:open="open" trigger="click" type="primary" :backdrop="args.backdrop" @update:open="args['onUpdate:open']">
      <template #icon><MIcon name="plus" /><span class="sr-only">Create</span></template>
      <MFloatButton description="Create Dashboard" @click="args.onPick('dashboard')">
        <template #icon><MIcon name="lucide-blocks" /></template>
      </MFloatButton>
      <MFloatButton description="Create Widget" @click="args.onPick('widget')">
        <template #icon><MIcon name="lucide-activity" /></template>
      </MFloatButton>
    </MFloatButtonGroup>`}),I={args:{open:!0,backdrop:!0,onPick:w(),"onUpdate:open":w()},render:F},L={args:{open:!1,backdrop:!0,onPick:w(),"onUpdate:open":w()},render:F,play:async({canvasElement:e,args:t})=>{let n=D(e),r=e.querySelector(`.m-float-btn-group > .ant-float-btn`);await E.click(r),await O(()=>T(n.getByText(`Create Widget`)).toBeVisible()),await T(t[`onUpdate:open`]).toHaveBeenCalledWith(!0),await E.keyboard(`{Escape}`),await O(()=>T(e.querySelector(`.m-float-btn-backdrop`)).toBeNull())}},R=e=>i(a(`MIcon`),{name:e}),z=(e,{attrs:t})=>i(b,{style:`position:static`,...t},{icon:()=>R(e.iconName||`plus`)}),z.props=[`iconName`],B=(e,{attrs:t})=>i(S,{style:`position:static`,type:`primary`,...t},{icon:()=>R(`plus`),default:()=>[i(z,{iconName:`download`}),i(z,{iconName:`sync`})]}),V=(e,t,n)=>g(`MFloatButtonGroup`,e,[t],{default:n,showInvalid:!1})[0].count,H=h({component:z,name:`MFloatButton`,intro:`Shown inline here; in the product they are pinned to a page corner. Grey chip = uses in the product code. Red = offered but never used.`,sections:[{title:`type`,items:g(`MFloatButton`,`type`,[`default`,`primary`],{default:`default`})},{title:`shape`,hint:`circle unless a description is set; both product uses have a description, so they render square`,items:[{label:`circle`,props:{shape:`circle`},count:0},{label:`square`,props:{shape:`square`},count:m(`MFloatButton`).props.description?.[`(dynamic)`]||0}]},{title:`Labelled (description)`,hint:`a description turns the button into a square pill`,items:[{label:`default`,props:{description:`Create Dashboard`,iconName:`lucide-blocks`},count:m(`MFloatButton`).props.description?.[`(dynamic)`]||0},{label:`primary`,props:{type:`primary`,description:`Create Widget`,iconName:`lucide-activity`},count:0}]},{title:`With badge`,items:[{label:`count`,props:{badge:{count:5},iconName:`bell`},count:0},{label:`dot`,props:{badge:{dot:!0},iconName:`bell`},count:0}]},{title:`MFloatButtonGroup`,hint:`group of related actions (used once in the product)`,component:B,items:[{label:`trigger=click`,props:{trigger:`click`},count:V(`trigger`,`click`)},{label:`trigger=hover`,props:{trigger:`hover`},count:V(`trigger`,`hover`)},{label:`backdrop`,props:{trigger:`click`,backdrop:!0},count:V(`backdrop`,`true`)},{label:`always open (no trigger)`,props:{},count:0}]}]}),U=[`Playground`,`Labelled`,`DefaultType`,`WithBadge`,`Group`,`MenuWithBackdrop`,`OpenAndClose`,`AllVariants`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { description: 'Create Dashboard', tooltip: undefined } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { type: 'default', tooltip: 'Help' }, render: (args) => ({
  components: { MFloatButton },
  setup: () => ({ args }),
  template: '<MFloatButton v-bind="args"><template #icon><MIcon name="info-circle" /></template></MFloatButton>',
}) }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: { type: 'default', tooltip: 'Notifications', badge: { count: 5 } },
  render: (args) => ({
    components: { MFloatButton },
    setup: () => ({ args }),
    template: '<MFloatButton v-bind="args"><template #icon><MIcon name="bell" /></template></MFloatButton>',
  }),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MFloatButton, MFloatButtonGroup },
    template: \`
      <MFloatButtonGroup shape="circle">
        <MFloatButton tooltip="Refresh"><template #icon><MIcon name="sync" /></template></MFloatButton>
        <MFloatButton tooltip="Export"><template #icon><MIcon name="download" /></template></MFloatButton>
        <MFloatButton type="primary" tooltip="Create"><template #icon><MIcon name="plus" /></template></MFloatButton>
      </MFloatButtonGroup>\`,
  }),
}`,...P.parameters?.docs?.source},description:{story:`Group of actions laid out vertically (always visible, no trigger).`,...P.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { open: true, backdrop: true, onPick: fn(), 'onUpdate:open': fn() },
  render: menuRender,
}`,...I.parameters?.docs?.source},description:{story:`Click-triggered menu with labelled actions, as on the Dashboard page. Open by default.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { open: false, backdrop: true, onPick: fn(), 'onUpdate:open': fn() },
  render: menuRender,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const trigger = canvasElement.querySelector('.m-float-btn-group > .ant-float-btn')
    await userEvent.click(trigger)
    await waitFor(() => expect(canvas.getByText('Create Widget')).toBeVisible())
    await expect(args['onUpdate:open']).toHaveBeenCalledWith(true)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(canvasElement.querySelector('.m-float-btn-backdrop')).toBeNull())
  },
}`,...L.parameters?.docs?.source},description:{story:`Interaction test: the trigger opens the menu, and Esc closes it again.`,...L.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`allVariants({
  component: FB,
  name: "MFloatButton",
  intro:
    "Shown inline here; in the product they are pinned to a page corner. Grey chip = uses in the product code. Red = offered but never used.",
  sections: [
    { title: "type", items: itemsFor("MFloatButton", "type", ["default", "primary"], { default: "default" }) },
    {
      title: "shape",
      hint: "circle unless a description is set; both product uses have a description, so they render square",
      items: [
        { label: "circle", props: { shape: "circle" }, count: 0 },
        { label: "square", props: { shape: "square" }, count: usageOf("MFloatButton").props.description?.["(dynamic)"] || 0 },
      ],
    },
    {
      title: "Labelled (description)",
      hint: "a description turns the button into a square pill",
      items: [
        { label: "default", props: { description: "Create Dashboard", iconName: "lucide-blocks" }, count: usageOf("MFloatButton").props.description?.["(dynamic)"] || 0 },
        { label: "primary", props: { type: "primary", description: "Create Widget", iconName: "lucide-activity" }, count: 0 },
      ],
    },
    {
      title: "With badge",
      items: [
        { label: "count", props: { badge: { count: 5 }, iconName: "bell" }, count: 0 },
        { label: "dot", props: { badge: { dot: true }, iconName: "bell" }, count: 0 },
      ],
    },
    {
      title: "MFloatButtonGroup",
      hint: "group of related actions (used once in the product)",
      component: FBG,
      items: [
        { label: "trigger=click", props: { trigger: "click" }, count: groupCount("trigger", "click") },
        { label: "trigger=hover", props: { trigger: "hover" }, count: groupCount("trigger", "hover") },
        { label: "backdrop", props: { trigger: "click", backdrop: true }, count: groupCount("backdrop", "true") },
        { label: "always open (no trigger)", props: {}, count: 0 },
      ],
    },
  ],
})`,...H.parameters?.docs?.source},description:{story:`Every type, shape and option, with how often the product uses each one (usage.json).`,...H.parameters?.docs?.description}}}}))();export{H as AllVariants,M as DefaultType,P as Group,j as Labelled,I as MenuWithBackdrop,L as OpenAndClose,A as Playground,N as WithBadge,U as __namedExportsOrder,k as default};