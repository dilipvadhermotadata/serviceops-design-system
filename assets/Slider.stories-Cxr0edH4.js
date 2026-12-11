import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./Slider-DCpbk9tg.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{a as p,i as m,n as h,r as g,t as _}from"./_variant-items-BVap0D92.js";var v,y=e((()=>{s(),u(),s(),v=l(c)})),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{n(),a(),y(),d(),h(),t(),{fn:b,expect:x,userEvent:S,within:C,waitFor:w,fireEvent:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/Slider`,component:v,argTypes:{modelValue:{control:`number`,description:"Bound value (`v-model`). The prop is typed Number; `range` sliders pass `[from, to]`."},min:{control:`number`,table:{defaultValue:{summary:`0`}}},max:{control:`number`,table:{defaultValue:{summary:`10`}}},step:{control:`number`,table:{defaultValue:{summary:`1`}}},dots:{control:`boolean`,description:`Dot on every step.`},disabled:{control:`boolean`},marks:{control:`object`,description:"Labelled points `{ [value]: label }` (pass-through)."},range:{control:`boolean`,description:`Two handles (pass-through).`},vertical:{control:`boolean`,description:`Pass-through.`},tooltipOpen:{control:`boolean`,description:`Force the value tooltip open / hidden (pass-through).`},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}}},args:{modelValue:7,min:0,max:10,step:1,dots:!1,disabled:!1,"onUpdate:modelValue":b()},render:e=>({components:{MSlider:v},setup(){let t=r(e.modelValue),n=o(()=>{let{modelValue:t,...n}=e;return n});return i(()=>e.modelValue,e=>t.value=e),{rest:n,value:t}},template:`
      <div style="width:420px;padding:8px 12px">
        <div class="sb-label">Graph depth</div>
        <MSlider v-bind="rest" v-model="value" />
        <div class="sb-label">Value: <code data-testid="value">{{ JSON.stringify(value) }}</code></div>
      </div>`}),parameters:{docs:{description:{component:"Picks a value on a bounded scale where the exact number matters less than\nits position — AI confidence threshold, dashboard refresh, graph depth.\nBind with `v-model`. Defaults: `min` 0, **`max` 10**, `step` 1. `marks`,\n`range`, `tooltipOpen`, `vertical` … fall through to ant `Slider`. When the\nuser needs to type an exact value use **Input Number** (or pair them)."}}}},D={},O={args:{modelValue:70,min:0,max:100,step:5,marks:{0:`0%`,50:`50%`,70:`Recommended`,100:`100%`}}},k={args:{modelValue:4,min:1,max:8,step:1,dots:!0}},A={args:{range:!0,modelValue:[4,24],min:0,max:48,marks:{0:`0h`,24:`24h`,48:`48h`}}},j={args:{disabled:!0,modelValue:3}},M={render:()=>({components:{MSlider:v},setup:()=>({v:r(6)}),template:`<div style="height:220px;padding:8px"><MSlider v-model="v" vertical :marks="{ 0: 'Low', 10: 'High' }" /></div>`})},N={render:()=>({components:{MSlider:v},setup:()=>({v:r(30)}),template:`
      <div class="sb-row" style="width:460px;flex-wrap:nowrap">
        <div style="flex:1"><MSlider v-model="v" :min="5" :max="120" :step="5" /></div>
        <MInputNumber v-model="v" :min="5" :max="120" :step="5" :precision="0" style="width:90px" />
        <span>min refresh</span>
      </div>`})},P={play:async({canvasElement:e,args:t})=>{let n=C(e),r=n.getByRole(`slider`);r.focus(),await T.keyDown(r,{key:`ArrowRight`,code:`ArrowRight`,keyCode:39}),await w(()=>x(n.getByTestId(`value`)).toHaveTextContent(`8`)),await x(t[`onUpdate:modelValue`]).toHaveBeenLastCalledWith(8),await T.keyDown(r,{key:`End`,code:`End`,keyCode:35}),await w(()=>x(r).toHaveAttribute(`aria-valuenow`,`10`))}},F={args:{modelValue:0},play:async({canvasElement:e})=>{let t=C(e),n=e.querySelector(`.ant-slider`),r=n.getBoundingClientRect();await T.mouseDown(n,{clientX:r.left+r.width*.5,clientY:r.top+r.height/2,button:0}),await T.mouseUp(document,{clientX:r.left+r.width*.5,clientY:r.top+r.height/2}),await w(()=>x(t.getByTestId(`value`)).toHaveTextContent(`5`)),await S.unhover(n)}},I=f({component:v,name:`MSlider`,base:{modelValue:4,min:0,max:10},wrap:p(220),sections:_([m(`MSlider`,`dots`,[!1,!0],{default:!1}),m(`MSlider`,`disabled`,[!1,!0],{default:!1}),m(`MSlider`,`marks`,[`(none)`,`marks`],{default:`(none)`,itemProps:e=>e===`(none)`?{}:{marks:{0:`0`,5:`5`,10:`10`}}}),g(`MSlider`,[`tooltipOpen`,`tooltipVisible`],`written in the product, passed through to Ant (tooltipVisible is deprecated)`)])}),L=[`Playground`,`Marks`,`StepsWithDots`,`Range`,`Disabled`,`Vertical`,`WithInputNumber`,`KeyboardBehaviour`,`ClickTrack`,`AllVariants`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue: 70,
    min: 0,
    max: 100,
    step: 5,
    marks: { 0: '0%', 50: '50%', 70: 'Recommended', 100: '100%' },
  },
}`,...O.parameters?.docs?.source},description:{story:`AI suggestion confidence threshold with marks (as in AI Management).`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { modelValue: 4, min: 1, max: 8, step: 1, dots: true },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { range: true, modelValue: [4, 24], min: 0, max: 48, marks: { 0: '0h', 24: '24h', 48: '48h' } },
}`,...A.parameters?.docs?.source},description:{story:"`range` gives two handles, e.g. an SLA-breach window in hours.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { disabled: true, modelValue: 3 } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSlider },
    setup: () => ({ v: ref(6) }),
    template: \`<div style="height:220px;padding:8px"><MSlider v-model="v" vertical :marks="{ 0: 'Low', 10: 'High' }" /></div>\`,
  }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MSlider },
    setup: () => ({ v: ref(30) }),
    template: \`
      <div class="sb-row" style="width:460px;flex-wrap:nowrap">
        <div style="flex:1"><MSlider v-model="v" :min="5" :max="120" :step="5" /></div>
        <MInputNumber v-model="v" :min="5" :max="120" :step="5" :precision="0" style="width:90px" />
        <span>min refresh</span>
      </div>\`,
  }),
}`,...N.parameters?.docs?.source},description:{story:`Slider paired with Input Number for exact entry.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const handle = canvas.getByRole('slider')
    handle.focus()
    // ant's Slider reads \`keyCode\`, which user-event does not set.
    await fireEvent.keyDown(handle, { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 })
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('8'))
    await expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith(8)
    await fireEvent.keyDown(handle, { key: 'End', code: 'End', keyCode: 35 })
    await waitFor(() => expect(handle).toHaveAttribute('aria-valuenow', '10'))
  },
}`,...P.parameters?.docs?.source},description:{story:"Interaction test: keyboard on the handle moves by `step` and updates `v-model`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { modelValue: 0 },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const rail = canvasElement.querySelector('.ant-slider')
    const box = rail.getBoundingClientRect()
    await fireEvent.mouseDown(rail, { clientX: box.left + box.width * 0.5, clientY: box.top + box.height / 2, button: 0 })
    await fireEvent.mouseUp(document, { clientX: box.left + box.width * 0.5, clientY: box.top + box.height / 2 })
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('5'))
    await userEvent.unhover(rail)
  },
}`,...F.parameters?.docs?.source},description:{story:`Interaction test: clicking the track jumps the handle to that position.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`allVariants({
  component: MSlider,
  name: 'MSlider',
  base: { modelValue: 4, min: 0, max: 10 },
  wrap: width(220),
  sections: compact([
    section('MSlider', 'dots', [false, true], { default: false }),
    section('MSlider', 'disabled', [false, true], { default: false }),
    section('MSlider', 'marks', ['(none)', 'marks'], {
      default: '(none)',
      itemProps: (v) => (v === '(none)' ? {} : { marks: { 0: '0', 5: '5', 10: '10' } }),
    }),
    notProps('MSlider', ['tooltipOpen', 'tooltipVisible'], 'written in the product, passed through to Ant (tooltipVisible is deprecated)'),
  ]),
})`,...I.parameters?.docs?.source},description:{story:`MSlider options, with product usage.`,...I.parameters?.docs?.description}}}}))();export{I as AllVariants,F as ClickTrack,j as Disabled,P as KeyboardBehaviour,O as Marks,D as Playground,A as Range,k as StepsWithDots,M as Vertical,N as WithInputNumber,L as __namedExportsOrder,E as default};