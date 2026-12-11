import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./Rate-lbmEjWc5.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{i as p,n as m}from"./_variant-items-BVap0D92.js";var h,g=e((()=>{s(),u(),s(),h=l(c)})),_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;e((()=>{n(),a(),g(),d(),m(),t(),{fn:_,expect:v,userEvent:y,within:b,waitFor:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/Rate`,component:h,argTypes:{value:{control:{type:`number`,min:0,max:10,step:.5},description:"Current score (falls through to ant `Rate`)."},count:{control:`number`,description:`Number of stars (ant default 5).`},allowHalf:{control:`boolean`,table:{defaultValue:{summary:`true`}}},allowClear:{control:`boolean`,description:`Clicking the current score again clears it.`,table:{defaultValue:{summary:`true`}}},disabled:{control:`boolean`,description:`Read-only display.`},defaultValue:{control:`number`},autoFocus:{control:`boolean`},tooltips:{control:`object`,description:`Per-star tooltip text (pass-through).`},onChange:{action:`change`,description:`New score.`,table:{category:`Events`}},default:{control:!1,description:`Custom character (replaces the star).`,table:{category:`Slots`}}},args:{value:3,count:5,allowHalf:!0,allowClear:!0,disabled:!1,onChange:_()},render:e=>({components:{MRate:h},setup(){let t=r(e.value),n=o(()=>{let{value:t,onChange:n,...r}=e;return r});return i(()=>e.value,e=>t.value=e),{rest:n,value:t,handle:n=>{t.value=n,e.onChange?.(n)}}},template:`
      <div class="sb-row">
        <MRate v-bind="rest" :value="value" @change="handle" />
        <code data-testid="value">{{ value }}</code>
      </div>`}),parameters:{docs:{description:{component:'Star rating — CSAT feedback on a resolved request, knowledge-article\nusefulness. Pass the score with `:value` and update it from `@change`\n(the wrapper does not emit `update:value`). Note `allowHalf` defaults to\n**true**; pass `:allow-half="false"` for whole stars. Read-only display:\n`disabled`. For numeric entry use **Input Number**.'}}}},C={},w={args:{value:3.5,allowHalf:!0}},T={args:{value:4,allowHalf:!1}},E={render:()=>({components:{MRate:h},template:`
      <div class="sb-row">
        <MRate :value="4.5" disabled />
        <span><strong>4.5</strong> <span class="text-neutral-light">(128 responses)</span></span>
      </div>`})},D={render:()=>({components:{MRate:h},template:`
      <div class="sb-col">
        <div class="sb-row"><span class="sb-label" style="width:70px">3 stars</span><MRate :count="3" :value="2" :allow-half="false" /></div>
        <div class="sb-row"><span class="sb-label" style="width:70px">5 stars</span><MRate :count="5" :value="4" /></div>
        <div class="sb-row"><span class="sb-label" style="width:70px">10 stars</span><MRate :count="10" :value="7" :allow-half="false" /></div>
      </div>`})},O={render:()=>({components:{MRate:h},template:`
      <div class="sb-col">
        <MRate :value="3" :allow-half="false"><MIcon name="check-circle" /></MRate>
        <MRate :value="2" :allow-half="false" :count="4"><span style="font-weight:600">$</span></MRate>
      </div>`})},k={name:`CSAT Example`,render:()=>({components:{MRate:h},setup(){let e=r(0),t=[`Very dissatisfied`,`Dissatisfied`,`Neutral`,`Satisfied`,`Very satisfied`];return{score:e,labels:t,label:o(()=>e.value?t[Math.ceil(e.value)-1]:`Tap a star to rate`)}},template:`
      <div class="sb-frame" style="width:380px;padding:16px">
        <div style="font-weight:600;margin-bottom:4px">How satisfied are you with the resolution?</div>
        <div class="text-neutral-light" style="font-size:12px;margin-bottom:12px">REQ-1042 · Unable to connect to VPN from home · Resolved by Priya Nair</div>
        <div class="sb-row">
          <MRate :value="score" :allow-half="false" :tooltips="labels" style="font-size:24px" @change="score = $event" />
          <span data-testid="csat-label">{{ label }}</span>
        </div>
        <MInput type="textarea" :rows="2" placeholder="Anything we could do better? (optional)" style="margin-top:12px" />
        <div style="margin-top:12px;text-align:right"><MButton :disabled="!score">Submit feedback</MButton></div>
      </div>`}),play:async({canvasElement:e})=>{let t=b(e),n=e.querySelectorAll(`.ant-rate-star > div`);await y.click(n[3]),await x(()=>v(t.getByTestId(`csat-label`)).toHaveTextContent(`Satisfied`)),await v(t.getByRole(`button`,{name:/submit feedback/i})).toBeEnabled()}},A={args:{value:2,allowHalf:!1},play:async({canvasElement:e,args:t})=>{let n=b(e),r=e.querySelectorAll(`.ant-rate-star > div`);await y.click(r[4]),await v(t.onChange).toHaveBeenLastCalledWith(5),await x(()=>v(n.getByTestId(`value`)).toHaveTextContent(`5`)),await x(()=>v(e.querySelectorAll(`.ant-rate-star-full`)).toHaveLength(5)),await y.click(r[4]),await v(t.onChange).toHaveBeenLastCalledWith(0)}},j=f({component:h,name:`MRate`,base:{value:3.5},sections:[p(`MRate`,`allowHalf`,[!0,!1],{default:!0,itemProps:e=>({allowHalf:e,value:e?3.5:4})}),p(`MRate`,`count`,[5,10],{default:5}),p(`MRate`,`allowClear`,[!0,!1],{default:!0}),p(`MRate`,`disabled`,[!1,!0],{default:!1})]}),M=[`Playground`,`HalfStars`,`WholeStars`,`ReadOnly`,`Count`,`CustomCharacter`,`CsatExample`,`RateBehaviour`,`AllVariants`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { value: 3.5, allowHalf: true } }`,...w.parameters?.docs?.source},description:{story:`MRate options. Not used anywhere in the product.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { value: 4, allowHalf: false } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRate },
    template: \`
      <div class="sb-row">
        <MRate :value="4.5" disabled />
        <span><strong>4.5</strong> <span class="text-neutral-light">(128 responses)</span></span>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source},description:{story:`Read-only display of an average score (e.g. technician CSAT on a profile card).`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRate },
    template: \`
      <div class="sb-col">
        <div class="sb-row"><span class="sb-label" style="width:70px">3 stars</span><MRate :count="3" :value="2" :allow-half="false" /></div>
        <div class="sb-row"><span class="sb-label" style="width:70px">5 stars</span><MRate :count="5" :value="4" /></div>
        <div class="sb-row"><span class="sb-label" style="width:70px">10 stars</span><MRate :count="10" :value="7" :allow-half="false" /></div>
      </div>\`,
  }),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MRate },
    template: \`
      <div class="sb-col">
        <MRate :value="3" :allow-half="false"><MIcon name="check-circle" /></MRate>
        <MRate :value="2" :allow-half="false" :count="4"><span style="font-weight:600">$</span></MRate>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'CSAT Example',
  render: () => ({
    components: { MRate },
    setup() {
      const score = ref(0)
      const labels = ['Very dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very satisfied']
      const label = computed(() => (score.value ? labels[Math.ceil(score.value) - 1] : 'Tap a star to rate'))
      return { score, labels, label }
    },
    template: \`
      <div class="sb-frame" style="width:380px;padding:16px">
        <div style="font-weight:600;margin-bottom:4px">How satisfied are you with the resolution?</div>
        <div class="text-neutral-light" style="font-size:12px;margin-bottom:12px">REQ-1042 · Unable to connect to VPN from home · Resolved by Priya Nair</div>
        <div class="sb-row">
          <MRate :value="score" :allow-half="false" :tooltips="labels" style="font-size:24px" @change="score = $event" />
          <span data-testid="csat-label">{{ label }}</span>
        </div>
        <MInput type="textarea" :rows="2" placeholder="Anything we could do better? (optional)" style="margin-top:12px" />
        <div style="margin-top:12px;text-align:right"><MButton :disabled="!score">Submit feedback</MButton></div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const stars = canvasElement.querySelectorAll('.ant-rate-star > div')
    await userEvent.click(stars[3])
    await waitFor(() => expect(canvas.getByTestId('csat-label')).toHaveTextContent('Satisfied'))
    await expect(canvas.getByRole('button', { name: /submit feedback/i })).toBeEnabled()
  },
}`,...k.parameters?.docs?.source},description:{story:`CSAT survey card shown to the requester after a request is resolved.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { value: 2, allowHalf: false },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const stars = canvasElement.querySelectorAll('.ant-rate-star > div')
    await userEvent.click(stars[4])
    await expect(args.onChange).toHaveBeenLastCalledWith(5)
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent('5'))
    await waitFor(() => expect(canvasElement.querySelectorAll('.ant-rate-star-full')).toHaveLength(5))
    await userEvent.click(stars[4])
    await expect(args.onChange).toHaveBeenLastCalledWith(0)
  },
}`,...A.parameters?.docs?.source},description:{story:`Interaction test: clicking the 5th star sets 5; clicking it again clears (allowClear).`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`allVariants({
  component: MRate,
  name: 'MRate',
  base: { value: 3.5 },
  sections: [
    section('MRate', 'allowHalf', [true, false], { default: true, itemProps: (v) => ({ allowHalf: v, value: v ? 3.5 : 4 }) }),
    section('MRate', 'count', [5, 10], { default: 5 }),
    section('MRate', 'allowClear', [true, false], { default: true }),
    section('MRate', 'disabled', [false, true], { default: false }),
  ],
})`,...j.parameters?.docs?.source}}}}))();export{j as AllVariants,D as Count,k as CsatExample,O as CustomCharacter,w as HalfStars,C as Playground,A as RateBehaviour,E as ReadOnly,T as WholeStars,M as __namedExportsOrder,S as default};