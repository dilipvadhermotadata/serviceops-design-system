import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./InputNumber-CXd7T-Kl.js";import{n as l,t as u}from"./iframe-CHAur05s.js";import{n as d,t as f}from"./VariantSheet-CyRJCRqr.js";import{a as p,i as m,n as h,r as g,t as _}from"./_variant-items-L7_JSpJw.js";var v,y=e((()=>{s(),u(),s(),v=l(c)})),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;e((()=>{n(),a(),y(),d(),h(),t(),{fn:b,expect:x,userEvent:S,within:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Input Number`,component:v,argTypes:{modelValue:{control:`number`,description:"Bound value (`v-model`). `value` is also accepted."},min:{control:`number`},max:{control:`number`},step:{control:`number`,table:{defaultValue:{summary:`1`}}},precision:{control:`number`,table:{defaultValue:{summary:`2`}}},decimalSeparator:{control:`text`,table:{defaultValue:{summary:`.`}}},defaultValue:{control:`number`,table:{defaultValue:{summary:`0`}}},size:{control:`inline-radio`,options:[void 0,`small`,`middle`,`large`]},disabled:{control:`boolean`},readOnly:{control:`boolean`},autoFocus:{control:`boolean`},placeholder:{control:`text`,description:"Passed through to ant `InputNumber`."},formatter:{control:!1,description:"Display formatter `(value) => string` (pass through)."},parser:{control:!1,description:"Inverse of `formatter` `(string) => value`."},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},onChange:{action:`change`,table:{category:`Events`}},onBlur:{action:`blur`,table:{category:`Events`}}},args:{modelValue:8,min:0,max:720,step:1,precision:0,disabled:!1,readOnly:!1,onChange:b(),"onUpdate:modelValue":b()},render:e=>({components:{MInputNumber:v},setup(){let t=r(e.modelValue),n=o(()=>{let{modelValue:t,...n}=e;return n});return i(()=>e.modelValue,e=>t.value=e),{rest:n,value:t}},template:`
      <div style="width:240px">
        <div class="sb-label">Resolution SLA (hours)</div>
        <MInputNumber v-bind="rest" v-model="value" style="width:100%" />
        <div class="sb-label" style="margin-top:8px">Value: <code data-testid="value">{{ value }}</code></div>
      </div>`}),parameters:{docs:{description:{component:'Numeric entry with stepper buttons and min/max clamping — SLA hours, retry\ncounts, cost, percentages. Bind with `v-model`. Note the defaults: `precision`\nis **2** and `defaultValue` is **0**, so pass `:precision="0"` for whole\nnumbers. For a value picked on a scale use **Slider**.'}}}},E={},D={render:()=>({components:{MInputNumber:v},template:`
      <div class="sb-row">
        <MInputNumber size="small" :model-value="1" :precision="0" />
        <MInputNumber :model-value="2" :precision="0" />
        <MInputNumber size="large" :model-value="3" :precision="0" />
      </div>`})},O={name:`Min / Max / Step`,render:()=>({components:{MInputNumber:v},setup:()=>({retries:r(3),interval:r(15)}),template:`
      <div class="sb-col" style="width:260px">
        <div class="sb-label">Retry count (1 – 5)</div>
        <MInputNumber v-model="retries" :min="1" :max="5" :precision="0" />
        <div class="sb-label">Poll interval (step 15, 0 – 120 min)</div>
        <MInputNumber v-model="interval" :min="0" :max="120" :step="15" :precision="0" />
      </div>`})},k={render:()=>({components:{MInputNumber:v},template:`
      <div class="sb-col" style="width:260px">
        <div class="sb-label">Default precision (2)</div>
        <MInputNumber :model-value="1499.5" />
        <div class="sb-label">precision 0</div>
        <MInputNumber :model-value="12" :precision="0" />
        <div class="sb-label">precision 3, step 0.001</div>
        <MInputNumber :model-value="0.125" :precision="3" :step="0.001" />
      </div>`})},A={render:()=>({components:{MInputNumber:v},setup:()=>({cost:r(2500),sla:r(95),money:e=>e===``||e==null?``:`$ ${e}`.replace(/\B(?=(\d{3})+(?!\d))/g,`,`),unmoney:e=>String(e).replace(/\$\s?|(,*)/g,``),pct:e=>e===``||e==null?``:`${e}%`,unpct:e=>String(e).replace(`%`,``)}),template:`
      <div class="sb-col" style="width:260px">
        <div class="sb-label">Asset cost</div>
        <MInputNumber v-model="cost" :formatter="money" :parser="unmoney" :precision="2" style="width:100%" />
        <div class="sb-label">SLA compliance target</div>
        <MInputNumber v-model="sla" :min="0" :max="100" :precision="0" :formatter="pct" :parser="unpct" style="width:100%" />
      </div>`})},j={render:()=>({components:{MInputNumber:v},template:`
      <div class="sb-row">
        <div class="sb-col"><span class="sb-label">Disabled</span><MInputNumber :model-value="4" :precision="0" disabled /></div>
        <div class="sb-col"><span class="sb-label">Read-only</span><MInputNumber :model-value="4" :precision="0" read-only /></div>
        <div class="sb-col"><span class="sb-label">Error</span><MInputNumber :model-value="999" :precision="0" status="error" /></div>
        <div class="sb-col"><span class="sb-label">Placeholder</span><MInputNumber :model-value="null" :precision="0" placeholder="Hours" /></div>
      </div>`})},M={args:{modelValue:4,max:5,step:1},play:async({canvasElement:e,args:t})=>{let n=C(e),r=n.getByRole(`spinbutton`);await S.click(e.querySelector(`.ant-input-number-handler-up`)),await w(()=>x(n.getByTestId(`value`)).toHaveTextContent(`5`)),await x(t.onChange).toHaveBeenLastCalledWith(5),await S.click(r),await S.keyboard(`{ArrowUp}`),await x(r).toHaveValue(`5`),await S.clear(r),await S.type(r,`3`),await w(()=>x(n.getByTestId(`value`)).toHaveTextContent(`3`))}},N=f({component:v,name:`MInputNumber`,base:{modelValue:42},wrap:p(160),sections:_([m(`MInputNumber`,`size`,[`small`,`middle`,`large`],{default:`middle`}),m(`MInputNumber`,`precision`,[0,2],{default:2}),m(`MInputNumber`,`disabled`,[!1,!0],{default:!1}),m(`MInputNumber`,`readOnly`,[!1,!0],{default:!1}),g(`MInputNumber`,[`type`,`rules`])])}),P=[`Playground`,`Sizes`,`MinMaxStep`,`Precision`,`Formatter`,`States`,`StepAndClamp`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInputNumber },
    template: \`
      <div class="sb-row">
        <MInputNumber size="small" :model-value="1" :precision="0" />
        <MInputNumber :model-value="2" :precision="0" />
        <MInputNumber size="large" :model-value="3" :precision="0" />
      </div>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:`Sizes, precision and states of MInputNumber, with product usage.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Min / Max / Step',
  render: () => ({
    components: { MInputNumber },
    setup: () => ({ retries: ref(3), interval: ref(15) }),
    template: \`
      <div class="sb-col" style="width:260px">
        <div class="sb-label">Retry count (1 – 5)</div>
        <MInputNumber v-model="retries" :min="1" :max="5" :precision="0" />
        <div class="sb-label">Poll interval (step 15, 0 – 120 min)</div>
        <MInputNumber v-model="interval" :min="0" :max="120" :step="15" :precision="0" />
      </div>\`,
  }),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInputNumber },
    template: \`
      <div class="sb-col" style="width:260px">
        <div class="sb-label">Default precision (2)</div>
        <MInputNumber :model-value="1499.5" />
        <div class="sb-label">precision 0</div>
        <MInputNumber :model-value="12" :precision="0" />
        <div class="sb-label">precision 3, step 0.001</div>
        <MInputNumber :model-value="0.125" :precision="3" :step="0.001" />
      </div>\`,
  }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInputNumber },
    setup: () => ({
      cost: ref(2500),
      sla: ref(95),
      money: (v) => (v === '' || v == null ? '' : \`$ \${v}\`.replace(/\\B(?=(\\d{3})+(?!\\d))/g, ',')),
      unmoney: (v) => String(v).replace(/\\$\\s?|(,*)/g, ''),
      pct: (v) => (v === '' || v == null ? '' : \`\${v}%\`),
      unpct: (v) => String(v).replace('%', ''),
    }),
    template: \`
      <div class="sb-col" style="width:260px">
        <div class="sb-label">Asset cost</div>
        <MInputNumber v-model="cost" :formatter="money" :parser="unmoney" :precision="2" style="width:100%" />
        <div class="sb-label">SLA compliance target</div>
        <MInputNumber v-model="sla" :min="0" :max="100" :precision="0" :formatter="pct" :parser="unpct" style="width:100%" />
      </div>\`,
  }),
}`,...A.parameters?.docs?.source},description:{story:"`formatter` + `parser` are meant to add currency / percent decorations, but MInputNumber\ndeclares them as props and never passes them to Ant's InputNumber, so they do nothing:\nthe fields below show plain numbers (2500.00, 95). For a unit use `addon-after`.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInputNumber },
    template: \`
      <div class="sb-row">
        <div class="sb-col"><span class="sb-label">Disabled</span><MInputNumber :model-value="4" :precision="0" disabled /></div>
        <div class="sb-col"><span class="sb-label">Read-only</span><MInputNumber :model-value="4" :precision="0" read-only /></div>
        <div class="sb-col"><span class="sb-label">Error</span><MInputNumber :model-value="999" :precision="0" status="error" /></div>
        <div class="sb-col"><span class="sb-label">Placeholder</span><MInputNumber :model-value="null" :precision="0" placeholder="Hours" /></div>
      </div>\`,
  }),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { modelValue: 4, max: 5, step: 1 },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByRole('spinbutton')
    await userEvent.click(canvasElement.querySelector('.ant-input-number-handler-up'))
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('5'))
    await expect(args.onChange).toHaveBeenLastCalledWith(5)
    await userEvent.click(input)
    await userEvent.keyboard('{ArrowUp}')
    await expect(input).toHaveValue('5')
    await userEvent.clear(input)
    await userEvent.type(input, '3')
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('3'))
  },
}`,...M.parameters?.docs?.source},description:{story:"Interaction test: the step-up handler increments by `step`, ArrowUp too, and `max` clamps the value.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`allVariants({
  component: MInputNumber,
  name: 'MInputNumber',
  base: { modelValue: 42 },
  wrap: width(160),
  sections: compact([
    section('MInputNumber', 'size', ['small', 'middle', 'large'], { default: 'middle' }),
    section('MInputNumber', 'precision', [0, 2], { default: 2 }),
    section('MInputNumber', 'disabled', [false, true], { default: false }),
    section('MInputNumber', 'readOnly', [false, true], { default: false }),
    notProps('MInputNumber', ['type', 'rules']),
  ]),
})`,...N.parameters?.docs?.source}}}}))();export{N as AllVariants,A as Formatter,O as MinMaxStep,E as Playground,k as Precision,D as Sizes,j as States,M as StepAndClamp,P as __namedExportsOrder,T as default};