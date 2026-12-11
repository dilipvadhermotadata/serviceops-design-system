import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{t as a}from"./Tag-oOK2FRcI.js";import{n as o,t as s}from"./Tags-B-9-rrqa.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{n as u}from"./usage-H7nv_HUo.js";import{U as d}from"./suggested-BHE8RDF5.js";import{n as f,t as p}from"./VariantSheet-D-YiejSQ.js";import{a as m,n as h}from"./data-display-DyI5DX1W.js";var g,_,v=e((()=>{s(),l(),s(),g=c(a),_=c(o)})),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{n(),i(),f(),d(),v(),m(),t(),{fn:y,expect:b,userEvent:x,within:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/Tag`,component:g,subcomponents:{MCheckableTag:_},argTypes:{variant:{control:`select`,options:[void 0,`primary`,`success`,`error`,`warning`,`orange`,`neutral-lighter`,`default`,`dropdown-trigger`],description:"Named colour from the UI palette (ignored when `color` is set)"},color:{control:`text`,description:"Any Ant preset (`blue`, `green`…) or hex colour"},closable:{control:`boolean`,table:{defaultValue:{summary:`true`}}},confirmable:{control:`boolean`,description:"Ask for confirmation (MConfirmBtn) before emitting `close`"},okText:{control:`text`,table:{defaultValue:{summary:`Yes`}}},cancelText:{control:`text`,table:{defaultValue:{summary:`Cancel`}}},rounded:{control:`boolean`,description:`Pill shape`},visible:{control:`boolean`,table:{defaultValue:{summary:`true`}}},onClose:{action:`close`,table:{category:`Events`}},onClick:{action:`click`,table:{category:`Events`}},default:{control:`text`,description:`Label`,table:{category:`Slots`}},"confirm-title":{control:!1,description:"Confirmation question when `confirmable`",table:{category:`Slots`}}},args:{default:`Network`,variant:`primary`,closable:!0,confirmable:!1,rounded:!1,visible:!0,onClose:y(),onClick:y()},render:e=>({components:{MTag:g},setup:()=>({args:e}),template:`<MTag v-bind="args">{{ args.default }}<template #confirm-title>Remove this tag?</template></MTag>`}),parameters:{docs:{description:{component:'Tags label, categorise or mark status — ticket status, selected filter values,\nkeywords. **`closable` defaults to `true`**: pass `:closable="false"` for\nread-only labels. Closing only emits `close`; the parent removes the tag\n(or sets `:visible="false"`). `MCheckableTag` is a toggleable chip for\nfilters (`v-model:checked`). For counts on an icon use `MBadge`.'}}}},T={},E={render:()=>({components:{MTag:g},setup:()=>({variants:[`primary`,`success`,`error`,`warning`,`orange`,`neutral-lighter`,`default`]}),template:`
      <div class="sb-col">
        <div class="sb-label">variant</div>
        <div class="sb-row"><MTag v-for="v in variants" :key="v" :variant="v" :closable="false">{{ v }}</MTag></div>
        <div class="sb-label">rounded</div>
        <div class="sb-row"><MTag v-for="v in variants" :key="v" :variant="v" :closable="false" rounded>{{ v }}</MTag></div>
      </div>`})},D={render:()=>({components:{MTag:g},setup:()=>({colors:[`blue`,`green`,`red`,`orange`,`gold`,`purple`,`cyan`,`magenta`,`#2b7de9`,`#8e5ad6`]}),template:`<div class="sb-row"><MTag v-for="c in colors" :key="c" :color="c" :closable="false">{{ c }}</MTag></div>`})},O={render:()=>({components:{MTag:g},setup:()=>({STATUS_TAG:h}),template:`
      <div class="sb-row">
        <MTag v-for="(variant, status) in STATUS_TAG" :key="status" :variant="variant" :closable="false" rounded>{{ status }}</MTag>
      </div>`})},k={render:()=>({components:{MTag:g},template:`
      <div style="width:260px" class="sb-row">
        <MTag variant="neutral-lighter" style="max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" :closable="false">Database Team — Tier 2 Escalations (EMEA)</MTag>
      </div>`})},A={render:()=>({components:{MTag:g},setup(){let e=r([`VPN`,`Windows 11`,`Network`,`Remote Work`]);return{tags:e,remove:t=>e.value=e.value.filter(e=>e!==t)}},template:`
      <div class="sb-row">
        <MTag v-for="t in tags" :key="t" variant="neutral-lighter" :data-tag="t" @close="remove(t)">{{ t }}</MTag>
      </div>`}),play:async({canvasElement:e})=>{let t=S(e),n=t.getByText(`Network`).closest(`.ant-tag`);await x.click(n.querySelector(`a`)),await C(()=>b(t.queryByText(`Network`)).toBeNull()),await b(e.querySelectorAll(`.ant-tag`)).toHaveLength(3)}},j={args:{confirmable:!0,default:`Finance`,variant:`warning`},play:async({canvasElement:e,args:t})=>{await x.click(e.querySelector(`#close-button`));let n=S(document.body);await C(()=>b(n.getByText(`Remove this tag?`)).toBeVisible()),await x.click(n.getByRole(`button`,{name:/yes/i})),await C(()=>b(t.onClose).toHaveBeenCalledTimes(1))}},M={render:()=>({components:{MCheckableTag:_},setup(){return{filters:r({Open:!0,"In Progress":!0,Pending:!1,Resolved:!1,Closed:!1})}},template:`
      <div class="sb-row">
        <span class="text-neutral">Status:</span>
        <MCheckableTag v-for="(on, name) in filters" :key="name" v-model:checked="filters[name]">{{ name }}</MCheckableTag>
      </div>`})},N={render:()=>({components:{MCheckableTag:_},setup(){let e=[`Low`,`Medium`,`High`,`Urgent`],t=r([`High`]);return{priorities:e,selected:t,toggle:(e,n)=>t.value=n?[...t.value,e]:t.value.filter(t=>t!==e)}},template:`
      <div class="sb-col">
        <div class="sb-row">
          <MCheckableTag v-for="p in priorities" :key="p" :checked="selected.includes(p)" @change="toggle(p, $event)">{{ p }}</MCheckableTag>
        </div>
        <div data-testid="selection">Showing: {{ selected.join(', ') || 'all priorities' }}</div>
      </div>`}),play:async({canvasElement:e})=>{let t=S(e);await b(t.getByText(`High`)).toHaveClass(`ant-tag-checkable-checked`),await x.click(t.getByText(`Urgent`)),await b(t.getByTestId(`selection`)).toHaveTextContent(`Showing: High, Urgent`),await b(t.getByText(`Urgent`)).toHaveClass(`ant-tag-checkable-checked`),await x.click(t.getByText(`High`)),await b(t.getByTestId(`selection`)).toHaveTextContent(`Showing: Urgent`)}},P=p({component:g,name:`MTag`,slot:`Tag`,base:{closable:!1},intro:`Note: closable is ON by default, but 90 of 97 product tags switch it off.`,sections:[{prop:`variant`,hint:`mapped to colours in style/colorPalette.js`,default:`none`,values:[`none`,`primary`,`success`,`error`,`warning`,`orange`,`neutral-lighter`,`default`,`dropdown-trigger`]},{prop:`color`,hint:`overrides variant; any ant preset or colour`,values:[`blue`,`green`,`red`,`orange`,`purple`,`cyan`]},{prop:`closable`,default:`true`,values:[!0,!1]},{prop:`rounded`,default:`false`,values:[!1,!0]},{prop:`confirmable`,hint:`asks before closing`,default:`false`,values:[!1,!0],props:{closable:!0}},{prop:`size`,hint:`MTag has no size prop`,values:[]},{title:`MCheckableTag`,items:[{label:`checked`,component:_,props:{checked:!0},slot:`Checked`,count:u.components.MCheckableTag?.uses??0},{label:`unchecked`,component:_,props:{checked:!1},slot:`Unchecked`}]},{title:`States`,items:[{label:`disabled (not a prop)`,props:{disabled:!0},count:u.components.MTag?.props.disabled?.true??0,invalid:!0}]}]}),F=[`Playground`,`Variants`,`PresetAndCustomColors`,`StatusTags`,`LongLabel`,`ClosableBehaviour`,`ConfirmBeforeClose`,`CheckableTags`,`CheckableFilterBehaviour`,`AllVariants`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTag },
    setup: () => ({ variants: ['primary', 'success', 'error', 'warning', 'orange', 'neutral-lighter', 'default'] }),
    template: \`
      <div class="sb-col">
        <div class="sb-label">variant</div>
        <div class="sb-row"><MTag v-for="v in variants" :key="v" :variant="v" :closable="false">{{ v }}</MTag></div>
        <div class="sb-label">rounded</div>
        <div class="sb-row"><MTag v-for="v in variants" :key="v" :variant="v" :closable="false" rounded>{{ v }}</MTag></div>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTag },
    setup: () => ({ colors: ['blue', 'green', 'red', 'orange', 'gold', 'purple', 'cyan', 'magenta', '#2b7de9', '#8e5ad6'] }),
    template: \`<div class="sb-row"><MTag v-for="c in colors" :key="c" :color="c" :closable="false">{{ c }}</MTag></div>\`,
  }),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTag },
    setup: () => ({ STATUS_TAG }),
    template: \`
      <div class="sb-row">
        <MTag v-for="(variant, status) in STATUS_TAG" :key="status" :variant="variant" :closable="false" rounded>{{ status }}</MTag>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source},description:{story:`Ticket status chips as shown in request lists and details.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTag },
    template: \`
      <div style="width:260px" class="sb-row">
        <MTag variant="neutral-lighter" style="max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" :closable="false">Database Team — Tier 2 Escalations (EMEA)</MTag>
      </div>\`,
  }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTag },
    setup() {
      const tags = ref(['VPN', 'Windows 11', 'Network', 'Remote Work'])
      const remove = (t) => (tags.value = tags.value.filter((x) => x !== t))
      return { tags, remove }
    },
    template: \`
      <div class="sb-row">
        <MTag v-for="t in tags" :key="t" variant="neutral-lighter" :data-tag="t" @close="remove(t)">{{ t }}</MTag>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const tag = canvas.getByText('Network').closest('.ant-tag')
    await userEvent.click(tag.querySelector('a'))
    await waitFor(() => expect(canvas.queryByText('Network')).toBeNull())
    await expect(canvasElement.querySelectorAll('.ant-tag')).toHaveLength(3)
  },
}`,...A.parameters?.docs?.source},description:{story:"Interaction: closing a tag emits `close`; the parent list removes it.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { confirmable: true, default: 'Finance', variant: 'warning' },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(canvasElement.querySelector('#close-button'))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Remove this tag?')).toBeVisible())
    await userEvent.click(body.getByRole('button', { name: /yes/i }))
    await waitFor(() => expect(args.onClose).toHaveBeenCalledTimes(1))
  },
}`,...j.parameters?.docs?.source},description:{story:"Interaction: `confirmable` asks before emitting `close`.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckableTag },
    setup() {
      const filters = ref({ Open: true, 'In Progress': true, Pending: false, Resolved: false, Closed: false })
      return { filters }
    },
    template: \`
      <div class="sb-row">
        <span class="text-neutral">Status:</span>
        <MCheckableTag v-for="(on, name) in filters" :key="name" v-model:checked="filters[name]">{{ name }}</MCheckableTag>
      </div>\`,
  }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckableTag },
    setup() {
      const priorities = ['Low', 'Medium', 'High', 'Urgent']
      const selected = ref(['High'])
      const toggle = (p, on) => (selected.value = on ? [...selected.value, p] : selected.value.filter((x) => x !== p))
      return { priorities, selected, toggle }
    },
    template: \`
      <div class="sb-col">
        <div class="sb-row">
          <MCheckableTag v-for="p in priorities" :key="p" :checked="selected.includes(p)" @change="toggle(p, $event)">{{ p }}</MCheckableTag>
        </div>
        <div data-testid="selection">Showing: {{ selected.join(', ') || 'all priorities' }}</div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByText('High')).toHaveClass('ant-tag-checkable-checked')
    await userEvent.click(canvas.getByText('Urgent'))
    await expect(canvas.getByTestId('selection')).toHaveTextContent('Showing: High, Urgent')
    await expect(canvas.getByText('Urgent')).toHaveClass('ant-tag-checkable-checked')
    await userEvent.click(canvas.getByText('High'))
    await expect(canvas.getByTestId('selection')).toHaveTextContent('Showing: Urgent')
  },
}`,...N.parameters?.docs?.source},description:{story:`Interaction: toggling filter chips updates the selection.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`allVariants({
  component: MTag,
  name: 'MTag',
  slot: 'Tag',
  base: { closable: false },
  intro: 'Note: closable is ON by default, but 90 of 97 product tags switch it off.',
  sections: [
    { prop: 'variant', hint: 'mapped to colours in style/colorPalette.js', default: 'none', values: ['none', 'primary', 'success', 'error', 'warning', 'orange', 'neutral-lighter', 'default', 'dropdown-trigger'] },
    { prop: 'color', hint: 'overrides variant; any ant preset or colour', values: ['blue', 'green', 'red', 'orange', 'purple', 'cyan'] },
    { prop: 'closable', default: 'true', values: [true, false] },
    { prop: 'rounded', default: 'false', values: [false, true] },
    { prop: 'confirmable', hint: 'asks before closing', default: 'false', values: [false, true], props: { closable: true } },
    { prop: 'size', hint: 'MTag has no size prop', values: [] },
    {
      title: 'MCheckableTag',
      items: [
        { label: 'checked', component: MCheckableTag, props: { checked: true }, slot: 'Checked', count: vsUsage.components.MCheckableTag?.uses ?? 0 },
        { label: 'unchecked', component: MCheckableTag, props: { checked: false }, slot: 'Unchecked' },
      ],
    },
    { title: 'States', items: [{ label: 'disabled (not a prop)', props: { disabled: true }, count: vsUsage.components.MTag?.props.disabled?.true ?? 0, invalid: true }] },
  ],
})`,...P.parameters?.docs?.source},description:{story:`Every variant, colour and option, with product usage.`,...P.parameters?.docs?.description}}}}))();export{P as AllVariants,N as CheckableFilterBehaviour,M as CheckableTags,A as ClosableBehaviour,j as ConfirmBeforeClose,k as LongLabel,T as Playground,D as PresetAndCustomColors,O as StatusTags,E as Variants,F as __namedExportsOrder,w as default};