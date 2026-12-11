import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{A as r,At as i,N as a,it as o,t as s,y as c}from"./vue.esm-bundler-DNBgFaE9.js";import{n as l,t as u}from"./Drawer-CNQNv7vr.js";import{n as d,t as f}from"./iframe-Be0r8N0f.js";import{i as p,n as m}from"./RulesView-F3JWwFS5.js";import{U as h}from"./suggested-BHE8RDF5.js";import{n as g,t as _}from"./VariantSheet-D-YiejSQ.js";var v,y=e((()=>{l(),f(),l(),v=d(u)})),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;e((()=>{n(),m(),s(),g(),h(),y(),t(),{fn:b,expect:x,userEvent:S,within:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Drawer`,component:v,argTypes:{open:{control:`boolean`,description:`Visibility (controlled).`},placement:{control:`inline-radio`,options:[`right`,`left`,`top`,`bottom`]},width:{control:`text`,description:`Width for left/right (px number or CSS string).`},height:{control:`text`,description:`Height for top/bottom.`},closable:{control:`boolean`,description:`Show the × close button.`},push:{control:`boolean`,description:`Push the parent drawer when a child opens.`},defaultOpen:{control:!1},onClose:{action:`close`,description:"Ant event (× / mask / Esc) — set `open` to false here.",table:{category:`Events`}},title:{control:!1,description:`Header (default "Drawer Heading").`,table:{category:`Slots`}},footer:{control:!1,table:{category:`Slots`}},extra:{control:!1,description:`Header-right actions.`,table:{category:`Slots`}},trigger:{control:!1,description:"`{ open, close, toggle }` — see note above.",table:{category:`Slots`}}},args:{placement:`right`,width:`45%`,height:180,closable:!0,onClose:b()},render:e=>({components:{MDrawer:v},setup(){let t=i(!1);return{props:c(()=>{let{onClose:t,...n}=e;return n}),open:t,close:()=>{t.value=!1,e.onClose()}}},template:`
      <MDrawer v-bind="props" :open="open" @close="close">
        <template #trigger><MButton @click="open = true">Quick View</MButton></template>
        <template #title><h4 class="mb-0">INC-1042 · VPN disconnects every 10 minutes</h4></template>
        <dl class="grid gap-y-2" style="grid-template-columns: 140px 1fr">
          <dt class="text-neutral-light">Requester</dt><dd class="m-0">Priya Nair</dd>
          <dt class="text-neutral-light">Status</dt><dd class="m-0">In Progress</dd>
          <dt class="text-neutral-light">Priority</dt><dd class="m-0">High</dd>
          <dt class="text-neutral-light">Technician group</dt><dd class="m-0">Network Support</dd>
          <dt class="text-neutral-light">Due by</dt><dd class="m-0">04/12/2026 06:30 PM</dd>
        </dl>
      </MDrawer>`}),parameters:{docs:{description:{component:'A panel that slides in from an edge for side work that keeps the page in view:\nticket quick-view, filters, bulk edit, related assets. Control it with\n**`:open` + `@close`** — the visibility is taken straight from the `open` prop,\nso the built-in "Open Drawer" trigger only works if you also flip `open`.\nDefault width is `45%` (right/left) and height `180` (top/bottom); content is\ndestroyed on close and nested drawers don\'t push their parent (`push: false`).\nFor a short blocking decision use `MModal`.'}}}},E={},D=e=>async({canvasElement:t})=>{await S.click(C(t).getByRole(`button`,{name:e})),await w(()=>x(document.querySelector(`.ant-drawer-open .ant-drawer-content`)).toBeTruthy())},O={play:D(`Quick View`)},k={render:()=>({components:{MDrawer:v},setup(){return{placement:i(null),list:[`right`,`left`,`top`,`bottom`]}},template:`
      <div class="sb-row">
        <MDrawer v-for="p in list" :key="p" :placement="p" :open="placement === p" @close="placement = null">
          <template #trigger><MButton variant="default" @click="placement = p">{{ p }}</MButton></template>
          <template #title><h4 class="mb-0">Filters ({{ p }})</h4></template>
          <p class="m-0">Status: Open, In Progress · Priority: High, Urgent · Group: Network Support</p>
        </MDrawer>
      </div>`}),play:D(`left`)},A={render:()=>({components:{MDrawer:v},setup(){return{width:i(null),list:[360,600,`45%`,`80%`]}},template:`
      <div class="sb-row">
        <MDrawer v-for="w in list" :key="w" :width="w" :open="width === w" @close="width = null">
          <template #trigger><MButton variant="default" @click="width = w">Width {{ w }}</MButton></template>
          <template #title><h4 class="mb-0">Width {{ w }}</h4></template>
          <p class="m-0">Related assets for INC-1042.</p>
        </MDrawer>
      </div>`}),play:D(`Width 360`)},j={render:e=>({components:{MDrawer:v},setup(){return{args:e,open:i(!1)}},template:`
      <MDrawer :open="open" width="480" @close="open = false">
        <template #trigger><MButton @click="open = true">Bulk Edit (3)</MButton></template>
        <template #title><h4 class="mb-0">Edit 3 requests</h4></template>
        <template #extra><MTag :closable="false">3 selected</MTag></template>
        <MForm layout="vertical">
          <MFormItem label="Status"><MSelect :options="[{ value: 'open', text: 'Open' }, { value: 'pending', text: 'Pending' }, { value: 'resolved', text: 'Resolved' }]" placeholder="Keep current" /></MFormItem>
          <MFormItem label="Technician" :required="false"><MInput placeholder="Keep current" /></MFormItem>
          <template #submit><span /></template>
        </MForm>
        <template #footer>
          <div class="flex justify-end gap-2">
            <MButton variant="default" @click="open = false">Cancel</MButton>
            <MButton @click="open = false">Update</MButton>
          </div>
        </template>
      </MDrawer>`}),play:D(`Bulk Edit (3)`)},M={render:()=>({components:{MDrawer:v},setup(){return{outer:i(!1),inner:i(!1)}},template:`
      <MDrawer :open="outer" width="640" @close="outer = false">
        <template #trigger><MButton @click="outer = true">Open Request</MButton></template>
        <template #title><h4 class="mb-0">INC-1042</h4></template>
        <p>Linked asset: <b>LAPTOP-PUN-0231</b></p>
        <MDrawer :open="inner" width="420" @close="inner = false">
          <template #trigger><MButton variant="default" @click="inner = true">View Asset</MButton></template>
          <template #title><h4 class="mb-0">LAPTOP-PUN-0231</h4></template>
          <p class="m-0">Dell Latitude 7440 · Assigned to Priya Nair · Warranty until 03/2028</p>
        </MDrawer>
      </MDrawer>`}),play:async e=>{await D(`Open Request`)(e);let t=C(document.body);await S.click(await t.findByRole(`button`,{name:`View Asset`})),await w(()=>x(t.getByText(/Dell Latitude 7440/)).toBeVisible())}},N={args:{closable:!1},play:D(`Quick View`)},P={play:async e=>{await D(`Quick View`)(e),await S.click(document.querySelector(`.ant-drawer-close`)),await x(e.args.onClose).toHaveBeenCalledTimes(1),await w(()=>x(document.querySelector(`.ant-drawer-open`)).toBeNull())}},F=r({inheritAttrs:!1,setup(e,{attrs:t}){let n=i(!1);return()=>a(v,{...t,open:n.value,onHide:()=>n.value=!1,onClose:()=>n.value=!1},{trigger:()=>a(o(`MButton`),{variant:`default`,size:`small`,onClick:()=>n.value=!0},()=>`Open`),default:()=>`Drawer content`})}}),I=p(`Drawer`),L=_({component:F,name:`MDrawer`,intro:`Click Open on any cell. 8 product drawers use 7 different widths.`,sections:[{prop:`placement`,default:`right`,values:[`right`,`left`,`top`,`bottom`]},{prop:`width`,hint:`default 45%`,default:`45%`,values:[`45%`,`30%`,`50%`,`500px`,`600px`,`560`,`900`]},{prop:`closable`,default:`true`,values:[!0,!1]}]}),R=[`Playground`,`Opened`,`Placements`,`Widths`,`WithFooter`,`Nested`,`NotClosable`,`OpenAndClose`,`Rules`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ play: openWith('Quick View') }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MDrawer },
    setup() {
      const placement = ref(null)
      return { placement, list: ['right', 'left', 'top', 'bottom'] }
    },
    template: \`
      <div class="sb-row">
        <MDrawer v-for="p in list" :key="p" :placement="p" :open="placement === p" @close="placement = null">
          <template #trigger><MButton variant="default" @click="placement = p">{{ p }}</MButton></template>
          <template #title><h4 class="mb-0">Filters ({{ p }})</h4></template>
          <p class="m-0">Status: Open, In Progress · Priority: High, Urgent · Group: Network Support</p>
        </MDrawer>
      </div>\`,
  }),
  play: openWith('left'),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MDrawer },
    setup() {
      const width = ref(null)
      return { width, list: [360, 600, '45%', '80%'] }
    },
    template: \`
      <div class="sb-row">
        <MDrawer v-for="w in list" :key="w" :width="w" :open="width === w" @close="width = null">
          <template #trigger><MButton variant="default" @click="width = w">Width {{ w }}</MButton></template>
          <template #title><h4 class="mb-0">Width {{ w }}</h4></template>
          <p class="m-0">Related assets for INC-1042.</p>
        </MDrawer>
      </div>\`,
  }),
  play: openWith('Width 360'),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MDrawer },
    setup() {
      const open = ref(false)
      return { args, open }
    },
    template: \`
      <MDrawer :open="open" width="480" @close="open = false">
        <template #trigger><MButton @click="open = true">Bulk Edit (3)</MButton></template>
        <template #title><h4 class="mb-0">Edit 3 requests</h4></template>
        <template #extra><MTag :closable="false">3 selected</MTag></template>
        <MForm layout="vertical">
          <MFormItem label="Status"><MSelect :options="[{ value: 'open', text: 'Open' }, { value: 'pending', text: 'Pending' }, { value: 'resolved', text: 'Resolved' }]" placeholder="Keep current" /></MFormItem>
          <MFormItem label="Technician" :required="false"><MInput placeholder="Keep current" /></MFormItem>
          <template #submit><span /></template>
        </MForm>
        <template #footer>
          <div class="flex justify-end gap-2">
            <MButton variant="default" @click="open = false">Cancel</MButton>
            <MButton @click="open = false">Update</MButton>
          </div>
        </template>
      </MDrawer>\`,
  }),
  play: openWith('Bulk Edit (3)'),
}`,...j.parameters?.docs?.source},description:{story:"Footer + header `extra` slots: the bulk-edit pattern.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MDrawer },
    setup() {
      const outer = ref(false)
      const inner = ref(false)
      return { outer, inner }
    },
    template: \`
      <MDrawer :open="outer" width="640" @close="outer = false">
        <template #trigger><MButton @click="outer = true">Open Request</MButton></template>
        <template #title><h4 class="mb-0">INC-1042</h4></template>
        <p>Linked asset: <b>LAPTOP-PUN-0231</b></p>
        <MDrawer :open="inner" width="420" @close="inner = false">
          <template #trigger><MButton variant="default" @click="inner = true">View Asset</MButton></template>
          <template #title><h4 class="mb-0">LAPTOP-PUN-0231</h4></template>
          <p class="m-0">Dell Latitude 7440 · Assigned to Priya Nair · Warranty until 03/2028</p>
        </MDrawer>
      </MDrawer>\`,
  }),
  play: async (ctx) => {
    await openWith('Open Request')(ctx)
    const body = within(document.body)
    await userEvent.click(await body.findByRole('button', { name: 'View Asset' }))
    await waitFor(() => expect(body.getByText(/Dell Latitude 7440/)).toBeVisible())
  },
}`,...M.parameters?.docs?.source},description:{story:`A drawer opened from inside another drawer; the parent is not pushed.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: { closable: false }, play: openWith('Quick View') }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  play: async (ctx) => {
    await openWith('Quick View')(ctx)
    await userEvent.click(document.querySelector('.ant-drawer-close'))
    await expect(ctx.args.onClose).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(document.querySelector('.ant-drawer-open')).toBeNull())
  },
}`,...P.parameters?.docs?.source},description:{story:"Open, then close with ×: `close` fires and the panel slides away.",...P.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`rulesStory('Drawer')`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`allVariants({
  component: VsDrawer,
  name: 'MDrawer',
  intro: 'Click Open on any cell. 8 product drawers use 7 different widths.',
  sections: [
    { prop: 'placement', default: 'right', values: ['right', 'left', 'top', 'bottom'] },
    { prop: 'width', hint: 'default 45%', default: '45%', values: ['45%', '30%', '50%', '500px', '600px', '560', '900'] },
    { prop: 'closable', default: 'true', values: [true, false] },
  ],
})`,...L.parameters?.docs?.source},description:{story:`Placement, width and options, with product usage. Click Open to see each one.`,...L.parameters?.docs?.description}}}}))();export{L as AllVariants,M as Nested,N as NotClosable,P as OpenAndClose,O as Opened,k as Placements,E as Playground,I as Rules,A as Widths,j as WithFooter,R as __namedExportsOrder,T as default};