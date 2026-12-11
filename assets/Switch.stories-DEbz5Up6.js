import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./Switch-C1sbTKA6.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{i as p,n as m}from"./_variant-items-BVap0D92.js";var h,g=e((()=>{s(),u(),s(),h=l(c)})),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;e((()=>{n(),a(),g(),d(),m(),t(),{fn:_,expect:v,userEvent:y,within:b,waitFor:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/Switch`,component:h,argTypes:{checked:{control:`boolean`,table:{defaultValue:{summary:`false`}}},modelValue:{control:!1,description:"Optional `v-model`; wins over `checked` when boolean."},indeterminate:{control:`boolean`,description:`No-value state; left half sets false, right half true.`},disabled:{control:`boolean`},loading:{control:`boolean`},size:{control:`inline-radio`,options:[`default`,`small`],table:{defaultValue:{summary:`default`}}},autoFocus:{control:`boolean`},onChange:{action:`change`,description:`New boolean value.`,table:{category:`Events`}},"onUpdate:checked":{action:`update:checked`,table:{category:`Events`}},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},checkedSlot:{name:`checked`,control:!1,description:`Content shown inside when on.`,table:{category:`Slots`}},uncheckedSlot:{name:`unchecked`,control:!1,description:`Content shown inside when off.`,table:{category:`Slots`}}},args:{checked:!0,indeterminate:!1,disabled:!1,loading:!1,size:`default`,onChange:_()},render:e=>({components:{MSwitch:h},setup(){let t=r(e.checked),n=o(()=>{let{checked:t,onChange:n,...r}=e;return r});return i(()=>e.checked,e=>t.value=e),{rest:n,checked:t,handle:n=>{t.value=n,e.onChange?.(n)}}},template:`
      <div class="sb-row">
        <MSwitch v-bind="rest" :checked="checked" @change="handle" aria-label="Enable SLA" />
        <span>Enable SLA for this request type</span>
        <code data-testid="value">{{ checked }}</code>
      </div>`}),parameters:{docs:{description:{component:'Turns a setting on or off with immediate effect (enable SLA, activate a\nworkflow). Bind with **`:checked` + `@change`** (`change` emits the new\nboolean; `v-model` / `v-model:checked` also work). `indeterminate` gives a\nthird "leave as is" state for bulk edit — the click side picks the value.\nFor an option that is only applied on Save use **Checkbox**.'}}}},C={},w={render:()=>({components:{MSwitch:h},template:`
      <div class="sb-row">
        <MSwitch :checked="true" />
        <MSwitch :checked="true" size="small" />
        <MSwitch :checked="false" />
        <MSwitch :checked="false" size="small" />
      </div>`})},T={render:()=>({components:{MSwitch:h},template:`
      <div class="sb-col">
        <div class="sb-row"><MSwitch :checked="false" /> Off</div>
        <div class="sb-row"><MSwitch :checked="true" /> On</div>
        <div class="sb-row"><MSwitch :checked="true" loading /> Saving…</div>
        <div class="sb-row"><MSwitch :checked="true" disabled /> Disabled on</div>
        <div class="sb-row"><MSwitch :checked="false" disabled /> Disabled off</div>
        <div class="sb-row"><MSwitch indeterminate /> Indeterminate (bulk edit — unchanged)</div>
      </div>`})},E={render:()=>({components:{MSwitch:h},setup:()=>({a:r(!0),b:r(!1)}),template:`
      <div class="sb-row">
        <MSwitch :checked="a" @change="a = $event">
          <template #checked>On</template>
          <template #unchecked>Off</template>
        </MSwitch>
        <MSwitch :checked="b" @change="b = $event">
          <template #checked>Active</template>
          <template #unchecked>Inactive</template>
        </MSwitch>
        <MSwitch :checked="true">
          <template #checked><MIcon name="check" /></template>
          <template #unchecked><MIcon name="times" /></template>
        </MSwitch>
      </div>`})},D={render:()=>({components:{MSwitch:h},setup(){return{value:r(null)}},template:`
      <div class="sb-row">
        <MSwitch :indeterminate="value === null" :checked="!!value" @change="value = $event" aria-label="Allow requester to close" />
        <span>Allow requester to close: <code data-testid="value">{{ value === null ? 'unchanged' : value }}</code></span>
        <MButton size="small" variant="default" @click="value = null">Reset</MButton>
      </div>`})},O={args:{checked:!1},play:async({canvasElement:e,args:t})=>{let n=b(e),r=n.getByRole(`switch`);await y.click(r),await v(t.onChange).toHaveBeenLastCalledWith(!0),await x(()=>v(r).toHaveAttribute(`aria-checked`,`true`)),await v(n.getByTestId(`value`)).toHaveTextContent(`true`),await y.keyboard(` `),await x(()=>v(r).toHaveAttribute(`aria-checked`,`false`)),await v(t.onChange).toHaveBeenLastCalledWith(!1)}},k={args:{disabled:!0},play:async({canvasElement:e,args:t})=>{let n=b(e).getByRole(`switch`);await y.click(n,{pointerEventsCheck:0}),await v(t.onChange).not.toHaveBeenCalled(),await v(n).toHaveAttribute(`aria-checked`,`true`)}},A=f({component:h,name:`MSwitch`,sections:[p(`MSwitch`,`size`,[`small`,`default`],{default:`default`,props:{checked:!0}}),p(`MSwitch`,`checked`,[!1,!0],{default:!1}),p(`MSwitch`,`loading`,[!1,!0],{default:!1,props:{checked:!0}}),p(`MSwitch`,`disabled`,[!1,!0],{default:!1,props:{checked:!0}}),p(`MSwitch`,`indeterminate`,[!1,!0],{default:!1}),p(`MSwitch`,`checkedChildren`,[`(none)`,`ON`],{title:`labels (checkedChildren / unCheckedChildren)`,default:`(none)`,props:{checked:!0},itemProps:e=>e===`(none)`?{}:{checkedChildren:`ON`,unCheckedChildren:`OFF`}})]}),j=[`Playground`,`Sizes`,`States`,`WithLabels`,`IndeterminateBulkEdit`,`ToggleBehaviour`,`DisabledIgnoresClick`,`AllVariants`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSwitch },
    template: \`
      <div class="sb-row">
        <MSwitch :checked="true" />
        <MSwitch :checked="true" size="small" />
        <MSwitch :checked="false" />
        <MSwitch :checked="false" size="small" />
      </div>\`,
  }),
}`,...w.parameters?.docs?.source},description:{story:`MSwitch sizes and states, with product usage.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSwitch },
    template: \`
      <div class="sb-col">
        <div class="sb-row"><MSwitch :checked="false" /> Off</div>
        <div class="sb-row"><MSwitch :checked="true" /> On</div>
        <div class="sb-row"><MSwitch :checked="true" loading /> Saving…</div>
        <div class="sb-row"><MSwitch :checked="true" disabled /> Disabled on</div>
        <div class="sb-row"><MSwitch :checked="false" disabled /> Disabled off</div>
        <div class="sb-row"><MSwitch indeterminate /> Indeterminate (bulk edit — unchanged)</div>
      </div>\`,
  }),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSwitch },
    setup: () => ({ a: ref(true), b: ref(false) }),
    template: \`
      <div class="sb-row">
        <MSwitch :checked="a" @change="a = $event">
          <template #checked>On</template>
          <template #unchecked>Off</template>
        </MSwitch>
        <MSwitch :checked="b" @change="b = $event">
          <template #checked>Active</template>
          <template #unchecked>Inactive</template>
        </MSwitch>
        <MSwitch :checked="true">
          <template #checked><MIcon name="check" /></template>
          <template #unchecked><MIcon name="times" /></template>
        </MSwitch>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSwitch },
    setup() {
      const value = ref(null)
      return { value }
    },
    template: \`
      <div class="sb-row">
        <MSwitch :indeterminate="value === null" :checked="!!value" @change="value = $event" aria-label="Allow requester to close" />
        <span>Allow requester to close: <code data-testid="value">{{ value === null ? 'unchanged' : value }}</code></span>
        <MButton size="small" variant="default" @click="value = null">Reset</MButton>
      </div>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:"Bulk-edit pattern: starts indeterminate, the parent clears `indeterminate` once a side is chosen.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { checked: false },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const sw = canvas.getByRole('switch')
    await userEvent.click(sw)
    await expect(args.onChange).toHaveBeenLastCalledWith(true)
    await waitFor(() => expect(sw).toHaveAttribute('aria-checked', 'true'))
    await expect(canvas.getByTestId('value')).toHaveTextContent('true')
    await userEvent.keyboard(' ')
    await waitFor(() => expect(sw).toHaveAttribute('aria-checked', 'false'))
    await expect(args.onChange).toHaveBeenLastCalledWith(false)
  },
}`,...O.parameters?.docs?.source},description:{story:`Interaction test: click and keyboard toggle the switch and emit the new boolean.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
  play: async ({ canvasElement, args }) => {
    const sw = within(canvasElement).getByRole('switch')
    await userEvent.click(sw, { pointerEventsCheck: 0 })
    await expect(args.onChange).not.toHaveBeenCalled()
    await expect(sw).toHaveAttribute('aria-checked', 'true')
  },
}`,...k.parameters?.docs?.source},description:{story:`A disabled switch does not emit.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`allVariants({
  component: MSwitch,
  name: 'MSwitch',
  sections: [
    section('MSwitch', 'size', ['small', 'default'], { default: 'default', props: { checked: true } }),
    section('MSwitch', 'checked', [false, true], { default: false }),
    section('MSwitch', 'loading', [false, true], { default: false, props: { checked: true } }),
    section('MSwitch', 'disabled', [false, true], { default: false, props: { checked: true } }),
    section('MSwitch', 'indeterminate', [false, true], { default: false }),
    section('MSwitch', 'checkedChildren', ['(none)', 'ON'], {
      title: 'labels (checkedChildren / unCheckedChildren)',
      default: '(none)',
      props: { checked: true },
      itemProps: (v) => (v === '(none)' ? {} : { checkedChildren: 'ON', unCheckedChildren: 'OFF' }),
    }),
  ],
})`,...A.parameters?.docs?.source}}}}))();export{A as AllVariants,k as DisabledIgnoresClick,D as IndeterminateBulkEdit,C as Playground,w as Sizes,T as States,O as ToggleBehaviour,E as WithLabels,j as __namedExportsOrder,S as default};