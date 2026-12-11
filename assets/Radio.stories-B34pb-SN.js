import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{i as s,n as c,r as l,t as u}from"./RadioGroup-BVnDJLdu.js";import{n as d,t as f}from"./iframe-Be0r8N0f.js";import{n as p,r as m,t as h}from"./VariantSheet-D-YiejSQ.js";import{a as g,i as _,n as v,r as y,t as b}from"./_variant-items-BVap0D92.js";var x,S=e((()=>{c(),f(),c(),x=d(u)})),C,w=e((()=>{s(),f(),s(),C=d(l)})),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U;e((()=>{n(),a(),S(),w(),p(),v(),t(),{fn:T,expect:E,userEvent:D,within:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A=[{value:`all`,label:`All approvers`},{value:`any`,label:`Any one approver`},{value:`majority`,label:`Majority`}],j={title:`Components/Radio`,component:x,subcomponents:{MRadio:C},argTypes:{modelValue:{control:`select`,options:[void 0,...A.map(e=>e.value)],description:"Selected value (`v-model`)."},options:{control:`object`,description:"`{ value, label | text | title, disabled }[]`"},asButton:{control:`boolean`,description:"Render options as `Radio.Button`.",table:{defaultValue:{summary:`false`}}},buttonStyle:{control:`inline-radio`,options:[`solid`,`outline`],table:{defaultValue:{summary:`solid`}}},variant:{control:`inline-radio`,options:[void 0,`white`],description:"`white` = light segmented style (forces outline)."},block:{control:`boolean`,description:`Segmented bar stretches to full width.`},size:{control:`inline-radio`,options:[`small`,`default`,`large`],table:{defaultValue:{summary:`default`}}},disabled:{control:`boolean`},name:{control:`text`,description:"Native `name` for all inputs."},defaultValue:{control:!1},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},onChange:{action:`change`,description:"Native change event (`event.target.value`).",table:{category:`Events`}},default:{control:!1,description:"`MRadio` children (replaces `options`).",table:{category:`Slots`}},option:{control:!1,description:"Custom label, scoped `{ option }`.",table:{category:`Slots`}}},args:{options:A,modelValue:`all`,name:`approval-type`,asButton:!1,buttonStyle:`solid`,block:!1,size:`default`,disabled:!1,onChange:T(),"onUpdate:modelValue":T()},render:e=>({components:{MRadioGroup:x},setup(){let t=r(e.modelValue),n=o(()=>{let{modelValue:t,...n}=e;return n});return i(()=>e.modelValue,e=>t.value=e),{rest:n,value:t}},template:`
      <div>
        <div class="sb-label">Approval type</div>
        <MRadioGroup v-bind="rest" v-model="value" />
        <div class="sb-label" style="margin-top:8px">Value: <code data-testid="value">{{ value }}</code></div>
      </div>`}),parameters:{docs:{description:{component:'Picks exactly one option from a short, always-visible list (2–5 items).\nUse `MRadioGroup` with `options` or `MRadio` children and bind with\n`v-model` (the group emits `update:modelValue`; this is what the product\nuses). `as-button` renders a segmented button bar, `variant="white"` the\nlight segmented style. For longer lists use **Select**; for on/off use\n**Switch**.'}}}},M={},N=[{value:`auto`,label:`Automatic`},{value:`manual`,label:`Manual`},{value:`off`,label:`Off`}],P=m(`MRadio`),F={render:()=>({components:{MRadioGroup:x},setup:()=>({a:r(`all`),b:r(`any`),c:r(`majority`),options:A}),template:`
      <div class="sb-col">
        <div class="sb-label">as-button (solid)</div>
        <MRadioGroup v-model="a" as-button :options="options" />
        <div class="sb-label">as-button, button-style="outline"</div>
        <MRadioGroup v-model="b" as-button button-style="outline" :options="options" />
        <div class="sb-label">variant="white" (segmented)</div>
        <MRadioGroup v-model="c" as-button variant="white" :options="options" />
        <div class="sb-label">variant="white" block</div>
        <div style="width:480px"><MRadioGroup v-model="c" as-button variant="white" block :options="options" /></div>
      </div>`})},I={render:()=>({components:{MRadioGroup:x},setup:()=>({options:[{value:`list`,label:`List`},{value:`kanban`,label:`Kanban`},{value:`calendar`,label:`Calendar`}]}),template:`
      <div class="sb-col">
        <MRadioGroup :model-value="'list'" as-button size="small" :options="options" />
        <MRadioGroup :model-value="'list'" as-button :options="options" />
        <MRadioGroup :model-value="'list'" as-button size="large" :options="options" />
      </div>`})},L={render:()=>({components:{MRadioGroup:x,MRadio:C},setup:()=>({value:r(`round_robin`)}),template:`
      <MRadioGroup v-model="value" class="!flex !flex-col" style="display:flex;flex-direction:column;gap:10px">
        <MRadio value="round_robin">Round robin <span class="text-neutral-light">— rotate through the group</span></MRadio>
        <MRadio value="load_balanced">Load balanced <span class="text-neutral-light">— fewest open requests first</span></MRadio>
        <MRadio value="manual">Manual <span class="text-neutral-light">— group lead assigns</span></MRadio>
      </MRadioGroup>`})},R={render:()=>({components:{MRadioGroup:x},setup:()=>({options:A,partial:A.map(e=>({...e,disabled:e.value===`majority`}))}),template:`
      <div class="sb-col">
        <div class="sb-label">Whole group disabled</div>
        <MRadioGroup :model-value="'any'" :options="options" disabled />
        <div class="sb-label">One option disabled</div>
        <MRadioGroup :model-value="'all'" :options="partial" />
        <div class="sb-label">Disabled buttons</div>
        <MRadioGroup :model-value="'any'" as-button :options="options" disabled />
      </div>`})},z={render:()=>({components:{MRadioGroup:x,MRadio:C},template:`
      <MRadioGroup :model-value="'yes'">
        <MRadio value="yes" variant="info">Yes</MRadio>
        <MRadio value="no" variant="info">No</MRadio>
      </MRadioGroup>`})},B={play:async({canvasElement:e,args:t})=>{let n=O(e),r=n.getByRole(`radio`,{name:`Any one approver`});await D.click(r),await E(r).toBeChecked(),await k(()=>E(n.getByTestId(`value`)).toHaveTextContent(`any`)),await E(t[`onUpdate:modelValue`]).toHaveBeenLastCalledWith(`any`),await D.keyboard(`{ArrowDown}`),await k(()=>E(n.getByRole(`radio`,{name:`Majority`})).toBeChecked()),await k(()=>E(n.getByTestId(`value`)).toHaveTextContent(`majority`))}},V={args:{asButton:!0,variant:`white`},play:async({canvasElement:e})=>{let t=O(e);await D.click(t.getByText(`Majority`)),await k(()=>E(t.getByTestId(`value`)).toHaveTextContent(`majority`)),await E(t.getByText(`Majority`).closest(`.ant-radio-button-wrapper`)).toHaveClass(`ant-radio-button-wrapper-checked`)}},H=h({component:x,name:`MRadioGroup`,base:{options:N,modelValue:`auto`},sections:b([_(`MRadioGroup`,`asButton`,[!1,!0],{default:!1}),_(`MRadioGroup`,`variant`,[`(none)`,`white`],{default:`(none)`,props:{asButton:!0},itemProps:e=>e===`(none)`?{}:{variant:e},hint:`white = segmented control`}),_(`MRadioGroup`,`buttonStyle`,[`solid`,`outline`],{default:`solid`,props:{asButton:!0}}),_(`MRadioGroup`,`size`,[`small`,`default`,`large`],{default:`default`,props:{asButton:!0}}),_(`MRadioGroup`,`block`,[!1,!0],{default:!1,props:{asButton:!0,variant:`white`},wrap:g(360)}),_(`MRadioGroup`,`disabled`,[!1,!0],{default:!1}),{title:`MRadio (single radio)`,hint:`${P.uses} uses`,component:C,slot:`Automatic`,items:[{label:`default`,props:{checked:!0},count:P.uses},{label:`variant info`,props:{checked:!0,variant:`info`},count:0}]},y(`MRadioGroup`,[`searchable`,`asInput`,`rules`,`vid`])])}),U=[`Playground`,`ButtonStyle`,`Sizes`,`Vertical`,`Disabled`,`InfoVariant`,`SelectBehaviour`,`ButtonBarBehaviour`,`AllVariants`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{}`,...M.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRadioGroup },
    setup: () => ({ a: ref('all'), b: ref('any'), c: ref('majority'), options: APPROVAL_TYPES }),
    template: \`
      <div class="sb-col">
        <div class="sb-label">as-button (solid)</div>
        <MRadioGroup v-model="a" as-button :options="options" />
        <div class="sb-label">as-button, button-style="outline"</div>
        <MRadioGroup v-model="b" as-button button-style="outline" :options="options" />
        <div class="sb-label">variant="white" (segmented)</div>
        <MRadioGroup v-model="c" as-button variant="white" :options="options" />
        <div class="sb-label">variant="white" block</div>
        <div style="width:480px"><MRadioGroup v-model="c" as-button variant="white" block :options="options" /></div>
      </div>\`,
  }),
}`,...F.parameters?.docs?.source},description:{story:`MRadioGroup (and MRadio) variants, with product usage.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRadioGroup },
    setup: () => ({ options: [{ value: 'list', label: 'List' }, { value: 'kanban', label: 'Kanban' }, { value: 'calendar', label: 'Calendar' }] }),
    template: \`
      <div class="sb-col">
        <MRadioGroup :model-value="'list'" as-button size="small" :options="options" />
        <MRadioGroup :model-value="'list'" as-button :options="options" />
        <MRadioGroup :model-value="'list'" as-button size="large" :options="options" />
      </div>\`,
  }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRadioGroup, MRadio },
    setup: () => ({ value: ref('round_robin') }),
    template: \`
      <MRadioGroup v-model="value" class="!flex !flex-col" style="display:flex;flex-direction:column;gap:10px">
        <MRadio value="round_robin">Round robin <span class="text-neutral-light">— rotate through the group</span></MRadio>
        <MRadio value="load_balanced">Load balanced <span class="text-neutral-light">— fewest open requests first</span></MRadio>
        <MRadio value="manual">Manual <span class="text-neutral-light">— group lead assigns</span></MRadio>
      </MRadioGroup>\`,
  }),
}`,...L.parameters?.docs?.source},description:{story:"Vertical list with `MRadio` children and a description under each option.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRadioGroup },
    setup: () => ({
      options: APPROVAL_TYPES,
      partial: APPROVAL_TYPES.map((o) => ({ ...o, disabled: o.value === 'majority' })),
    }),
    template: \`
      <div class="sb-col">
        <div class="sb-label">Whole group disabled</div>
        <MRadioGroup :model-value="'any'" :options="options" disabled />
        <div class="sb-label">One option disabled</div>
        <MRadioGroup :model-value="'all'" :options="partial" />
        <div class="sb-label">Disabled buttons</div>
        <MRadioGroup :model-value="'any'" as-button :options="options" disabled />
      </div>\`,
  }),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRadioGroup, MRadio },
    template: \`
      <MRadioGroup :model-value="'yes'">
        <MRadio value="yes" variant="info">Yes</MRadio>
        <MRadio value="no" variant="info">No</MRadio>
      </MRadioGroup>\`,
  }),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const any = canvas.getByRole('radio', { name: 'Any one approver' })
    await userEvent.click(any)
    await expect(any).toBeChecked()
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('any'))
    await expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith('any')
    await userEvent.keyboard('{ArrowDown}')
    await waitFor(() => expect(canvas.getByRole('radio', { name: 'Majority' })).toBeChecked())
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('majority'))
  },
}`,...B.parameters?.docs?.source},description:{story:`Interaction test: click an option, then use arrow keys to move the selection.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: { asButton: true, variant: 'white' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('Majority'))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('majority'))
    await expect(canvas.getByText('Majority').closest('.ant-radio-button-wrapper')).toHaveClass('ant-radio-button-wrapper-checked')
  },
}`,...V.parameters?.docs?.source},description:{story:`Interaction test: a segmented button bar switches value on click.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`allVariants({
  component: MRadioGroup,
  name: 'MRadioGroup',
  base: { options: RADIO_OPTIONS, modelValue: 'auto' },
  sections: compact([
    section('MRadioGroup', 'asButton', [false, true], { default: false }),
    section('MRadioGroup', 'variant', ['(none)', 'white'], {
      default: '(none)',
      props: { asButton: true },
      itemProps: (v) => (v === '(none)' ? {} : { variant: v }),
      hint: 'white = segmented control',
    }),
    section('MRadioGroup', 'buttonStyle', ['solid', 'outline'], { default: 'solid', props: { asButton: true } }),
    section('MRadioGroup', 'size', ['small', 'default', 'large'], { default: 'default', props: { asButton: true } }),
    section('MRadioGroup', 'block', [false, true], { default: false, props: { asButton: true, variant: 'white' }, wrap: width(360) }),
    section('MRadioGroup', 'disabled', [false, true], { default: false }),
    {
      title: 'MRadio (single radio)',
      hint: \`\${radioUse.uses} uses\`,
      component: MRadio,
      slot: 'Automatic',
      items: [
        { label: 'default', props: { checked: true }, count: radioUse.uses },
        { label: 'variant info', props: { checked: true, variant: 'info' }, count: 0 },
      ],
    },
    notProps('MRadioGroup', ['searchable', 'asInput', 'rules', 'vid']),
  ]),
})`,...H.parameters?.docs?.source}}}}))();export{H as AllVariants,V as ButtonBarBehaviour,F as ButtonStyle,R as Disabled,z as InfoVariant,M as Playground,B as SelectBehaviour,I as Sizes,L as Vertical,U as __namedExportsOrder,j as default};