import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{i as s,n as c,r as l,t as u}from"./CheckboxGroup-DZEqpiee.js";import{n as d,t as f}from"./iframe-Be0r8N0f.js";import{i as p,n as m}from"./RulesView-F3JWwFS5.js";import{n as h,r as g,t as _}from"./VariantSheet-D-YiejSQ.js";import{i as v,n as y,t as b}from"./_variant-items-BVap0D92.js";var x,S=e((()=>{s(),f(),s(),x=d(l)})),C,w=e((()=>{c(),f(),c(),C=d(u)})),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;e((()=>{n(),m(),a(),S(),w(),h(),y(),t(),{fn:T,expect:E,userEvent:D,within:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A=[{label:`Requester`,value:`requester`},{label:`Assigned technician`,value:`technician`},{label:`Technician group`,value:`group`},{label:`Department head`,value:`department_head`}],j={title:`Components/Checkbox`,component:x,subcomponents:{MCheckboxGroup:C},argTypes:{checked:{control:`boolean`,description:"Checked state. Bind with `:checked` + `@change`."},indeterminate:{control:`boolean`,description:`Partially-selected look (select-all with some children).`},disabled:{control:`boolean`},defaultChecked:{control:`boolean`},autoFocus:{control:`boolean`,table:{defaultValue:{summary:`false`}}},variant:{control:`inline-radio`,options:[void 0,`info`],description:"`info` adds the `checkbox-info` colour class."},value:{control:`text`,description:"Option value inside an `MCheckboxGroup`."},modelValue:{control:!1,description:"Standalone `v-model` alternative (emits `update:modelValue` only when bound)."},default:{control:`text`,description:`Label (default slot).`,table:{category:`Slots`}},onChange:{action:`change`,description:"Emits the new `checked` boolean.",table:{category:`Events`}}},args:{default:`Send e-mail notification to requester`,checked:!1,indeterminate:!1,disabled:!1,onChange:T()},render:e=>({components:{MCheckbox:x},setup(){let t=r(e.checked),n=o(()=>{let{checked:t,onChange:n,default:r,...i}=e;return i}),a=o(()=>e.default);return i(()=>e.checked,e=>t.value=e),{rest:n,checked:t,handle:n=>{t.value=n,e.onChange?.(n)},label:a}},template:`
      <div>
        <MCheckbox v-bind="rest" :checked="checked" @change="handle">{{ label }}</MCheckbox>
        <div class="sb-label" style="margin-top:8px">Checked: <code data-testid="value">{{ checked }}</code></div>
      </div>`}),parameters:{docs:{description:{component:'Turns an option on/off, or picks any number of options from a short visible\nlist (`MCheckboxGroup`). A standalone checkbox is bound with\n**`:checked` + `@change`** (`change` emits the new boolean); a group uses\n`v-model` (array). For an immediate on/off setting use **Switch**; for exactly\none choice use **Radio**; for long lists use **Select** with `mode="multiple"`.'}}}},M={},N=[{label:`Email`,value:`email`},{label:`SMS`,value:`sms`},{label:`Push`,value:`push`}],P=g(`MCheckboxGroup`),F={render:()=>({components:{MCheckbox:x},template:`
      <div class="sb-col">
        <MCheckbox :checked="false">Unchecked</MCheckbox>
        <MCheckbox :checked="true">Checked</MCheckbox>
        <MCheckbox indeterminate>Indeterminate</MCheckbox>
        <MCheckbox :checked="false" disabled>Disabled</MCheckbox>
        <MCheckbox :checked="true" disabled>Disabled checked</MCheckbox>
        <MCheckbox :checked="true" variant="info">Info variant</MCheckbox>
      </div>`})},I={render:()=>({components:{MCheckbox:x},template:`<MCheckbox :checked="true" aria-label="Select REQ-1042" />`})},L={args:{default:`Automatically close resolved requests after 7 days if the requester has not reopened them and no technician has added a note in the meantime`},decorators:[()=>({template:`<div style="width:360px"><story /></div>`})]},R={render:()=>({components:{MCheckboxGroup:C},setup:()=>({value:r([`requester`,`technician`]),options:A}),template:`
      <div>
        <div class="sb-label">Notify on status change</div>
        <MCheckboxGroup v-model="value" :options="options" />
        <div class="sb-label" style="margin-top:8px">Value: <code>{{ JSON.stringify(value) }}</code></div>
      </div>`})},z={render:()=>({components:{MCheckboxGroup:C,MCheckbox:x},setup:()=>({value:r([`email`])}),template:`
      <MCheckboxGroup v-model="value">
        <div class="sb-col" style="gap:8px">
          <MCheckbox value="email">E-mail</MCheckbox>
          <MCheckbox value="portal">Self-service portal</MCheckbox>
          <MCheckbox value="sms" disabled>SMS (not configured)</MCheckbox>
          <MCheckbox value="teams">Microsoft Teams</MCheckbox>
        </div>
      </MCheckboxGroup>`})},B={render:()=>({components:{MCheckboxGroup:C},setup:()=>({options:A}),template:`<MCheckboxGroup :model-value="['requester']" :options="options" disabled />`})},V={render:()=>({components:{MCheckbox:x,MCheckboxGroup:C},setup(){let e=A.map(e=>e.value),t=r([`requester`]),n=o(()=>t.value.length===e.length);return{value:t,allChecked:n,indeterminate:o(()=>t.value.length>0&&!n.value),toggleAll:n=>{t.value=n?[...e]:[]},options:A}},template:`
      <div class="sb-col" style="gap:8px">
        <MCheckbox :checked="allChecked" :indeterminate="indeterminate" @change="toggleAll">Select all recipients</MCheckbox>
        <div style="border-top:1px solid var(--border-color, #e5e7eb);padding-top:8px">
          <MCheckboxGroup v-model="value" :options="options" />
        </div>
        <div class="sb-label">Selected: <code data-testid="value">{{ value.length }}</code></div>
      </div>`}),play:async({canvasElement:e})=>{let t=O(e),n=t.getByRole(`checkbox`,{name:/select all/i});await D.click(n),await k(()=>E(t.getByTestId(`value`)).toHaveTextContent(`4`)),await E(n).toBeChecked(),await D.click(t.getByRole(`checkbox`,{name:`Department head`})),await k(()=>E(t.getByTestId(`value`)).toHaveTextContent(`3`)),await E(n.closest(`.ant-checkbox`)).toHaveClass(`ant-checkbox-indeterminate`),await D.click(n),await k(()=>E(t.getByTestId(`value`)).toHaveTextContent(`4`)),await D.click(n),await k(()=>E(t.getByTestId(`value`)).toHaveTextContent(`0`))}},H={play:async({canvasElement:e,args:t})=>{let n=O(e),r=n.getByRole(`checkbox`);await D.click(r),await E(r).toBeChecked(),await E(t.onChange).toHaveBeenLastCalledWith(!0),await D.keyboard(` `),await E(r).not.toBeChecked(),await E(t.onChange).toHaveBeenLastCalledWith(!1),await E(n.getByTestId(`value`)).toHaveTextContent(`false`)}},U={args:{disabled:!0},play:async({canvasElement:e,args:t})=>{let n=O(e).getByRole(`checkbox`);await D.click(n,{pointerEventsCheck:0}),await E(n).not.toBeChecked(),await E(t.onChange).not.toHaveBeenCalled()}},W=p(`Checkbox`),G=_({component:x,name:`MCheckbox`,slot:`Notify requester`,sections:b([v(`MCheckbox`,`variant`,[`default`,`info`],{default:`default`,props:{checked:!0}}),v(`MCheckbox`,`checked`,[!1,!0],{default:!1}),v(`MCheckbox`,`indeterminate`,[!1,!0],{default:!1}),v(`MCheckbox`,`disabled`,[!1,!0],{default:!1,props:{checked:!0}}),v(`MCheckbox`,`size`,[],{hint:`MCheckbox has no size prop`}),{title:`MCheckboxGroup`,hint:`${P.uses} uses in ${P.files} files`,component:C,slot:``,items:[{label:`options`,props:{options:N,modelValue:[`email`]},count:P.uses},{label:`disabled`,props:{options:N,modelValue:[`email`],disabled:!0},count:(P.props.disabled||{}).true||0}]}])}),K=[`Playground`,`States`,`WithoutLabel`,`LongLabel`,`Group`,`GroupVertical`,`GroupDisabled`,`SelectAll`,`ToggleBehaviour`,`DisabledIgnoresClick`,`Rules`,`AllVariants`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckbox },
    template: \`
      <div class="sb-col">
        <MCheckbox :checked="false">Unchecked</MCheckbox>
        <MCheckbox :checked="true">Checked</MCheckbox>
        <MCheckbox indeterminate>Indeterminate</MCheckbox>
        <MCheckbox :checked="false" disabled>Disabled</MCheckbox>
        <MCheckbox :checked="true" disabled>Disabled checked</MCheckbox>
        <MCheckbox :checked="true" variant="info">Info variant</MCheckbox>
      </div>\`,
  }),
}`,...F.parameters?.docs?.source},description:{story:`MCheckbox and MCheckboxGroup, with product usage.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckbox },
    template: \`<MCheckbox :checked="true" aria-label="Select REQ-1042" />\`,
  }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    default:
      'Automatically close resolved requests after 7 days if the requester has not reopened them and no technician has added a note in the meantime',
  },
  decorators: [() => ({ template: '<div style="width:360px"><story /></div>' })],
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckboxGroup },
    setup: () => ({ value: ref(['requester', 'technician']), options: NOTIFY_OPTIONS }),
    template: \`
      <div>
        <div class="sb-label">Notify on status change</div>
        <MCheckboxGroup v-model="value" :options="options" />
        <div class="sb-label" style="margin-top:8px">Value: <code>{{ JSON.stringify(value) }}</code></div>
      </div>\`,
  }),
}`,...R.parameters?.docs?.source},description:{story:"`MCheckboxGroup` with `options` and `v-model` (array of values).",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckboxGroup, MCheckbox },
    setup: () => ({ value: ref(['email']) }),
    template: \`
      <MCheckboxGroup v-model="value">
        <div class="sb-col" style="gap:8px">
          <MCheckbox value="email">E-mail</MCheckbox>
          <MCheckbox value="portal">Self-service portal</MCheckbox>
          <MCheckbox value="sms" disabled>SMS (not configured)</MCheckbox>
          <MCheckbox value="teams">Microsoft Teams</MCheckbox>
        </div>
      </MCheckboxGroup>\`,
  }),
}`,...z.parameters?.docs?.source},description:{story:"Group with `MCheckbox` children laid out vertically, one option disabled.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckboxGroup },
    setup: () => ({ options: NOTIFY_OPTIONS }),
    template: \`<MCheckboxGroup :model-value="['requester']" :options="options" disabled />\`,
  }),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MCheckbox, MCheckboxGroup },
    setup() {
      const all = NOTIFY_OPTIONS.map((o) => o.value)
      const value = ref(['requester'])
      const allChecked = computed(() => value.value.length === all.length)
      const indeterminate = computed(() => value.value.length > 0 && !allChecked.value)
      const toggleAll = (checked) => {
        value.value = checked ? [...all] : []
      }
      return { value, allChecked, indeterminate, toggleAll, options: NOTIFY_OPTIONS }
    },
    template: \`
      <div class="sb-col" style="gap:8px">
        <MCheckbox :checked="allChecked" :indeterminate="indeterminate" @change="toggleAll">Select all recipients</MCheckbox>
        <div style="border-top:1px solid var(--border-color, #e5e7eb);padding-top:8px">
          <MCheckboxGroup v-model="value" :options="options" />
        </div>
        <div class="sb-label">Selected: <code data-testid="value">{{ value.length }}</code></div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const selectAll = canvas.getByRole('checkbox', { name: /select all/i })
    await userEvent.click(selectAll)
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('4'))
    await expect(selectAll).toBeChecked()
    await userEvent.click(canvas.getByRole('checkbox', { name: 'Department head' }))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('3'))
    await expect(selectAll.closest('.ant-checkbox')).toHaveClass('ant-checkbox-indeterminate')
    // A half-checked "Select all" is not checked, so a click selects everything…
    await userEvent.click(selectAll)
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('4'))
    // …and a second click clears it.
    await userEvent.click(selectAll)
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('0'))
  },
}`,...V.parameters?.docs?.source},description:{story:`Select-all pattern: the header checkbox is indeterminate while only some rows are selected.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const box = canvas.getByRole('checkbox')
    await userEvent.click(box)
    await expect(box).toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith(true)
    await userEvent.keyboard(' ')
    await expect(box).not.toBeChecked()
    await expect(args.onChange).toHaveBeenLastCalledWith(false)
    await expect(canvas.getByTestId('value')).toHaveTextContent('false')
  },
}`,...H.parameters?.docs?.source},description:{story:"Interaction test: clicking and pressing Space toggle the checkbox; `change` emits the boolean.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const box = within(canvasElement).getByRole('checkbox')
    await userEvent.click(box, { pointerEventsCheck: 0 })
    await expect(box).not.toBeChecked()
    await expect(args.onChange).not.toHaveBeenCalled()
  },
}`,...U.parameters?.docs?.source},description:{story:`Disabled checkboxes ignore clicks.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`rulesStory('Checkbox')`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`allVariants({
  component: MCheckbox,
  name: 'MCheckbox',
  slot: 'Notify requester',
  sections: compact([
    section('MCheckbox', 'variant', ['default', 'info'], { default: 'default', props: { checked: true } }),
    section('MCheckbox', 'checked', [false, true], { default: false }),
    section('MCheckbox', 'indeterminate', [false, true], { default: false }),
    section('MCheckbox', 'disabled', [false, true], { default: false, props: { checked: true } }),
    section('MCheckbox', 'size', [], { hint: 'MCheckbox has no size prop' }),
    {
      title: 'MCheckboxGroup',
      hint: \`\${cbGroup.uses} uses in \${cbGroup.files} files\`,
      component: MCheckboxGroup,
      slot: '',
      items: [
        { label: 'options', props: { options: CB_OPTIONS, modelValue: ['email'] }, count: cbGroup.uses },
        { label: 'disabled', props: { options: CB_OPTIONS, modelValue: ['email'], disabled: true }, count: (cbGroup.props.disabled || {})['true'] || 0 },
      ],
    },
  ]),
})`,...G.parameters?.docs?.source}}}}))();export{G as AllVariants,U as DisabledIgnoresClick,R as Group,B as GroupDisabled,z as GroupVertical,L as LongLabel,M as Playground,W as Rules,V as SelectAll,F as States,H as ToggleBehaviour,I as WithoutLabel,K as __namedExportsOrder,j as default};