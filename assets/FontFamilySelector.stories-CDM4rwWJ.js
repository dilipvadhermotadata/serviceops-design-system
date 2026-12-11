import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{$a as a,Qa as o,n as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{a(),c(),a(),d=s(o)})),p,m,h,g,_,v,y,b,x,S,C;e((()=>{n(),i(),f(),l(),t(),{fn:p,expect:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`App Components/Forms/Font Family Selector`,component:d,argTypes:{modelValue:{control:`text`,description:"Font key, `''`/`null` = organisation default (`v-model`)"},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}}},args:{modelValue:``,"onUpdate:modelValue":p()},render:e=>({components:{FlotoFontFamilySelector:d},setup(){let t=r(e.modelValue);return{value:t,update:n=>{t.value=n,e[`onUpdate:modelValue`](n)}}},template:`
      <div style="width:280px">
        <div class="mb-1 font-medium">Font family</div>
        <FlotoFontFamilySelector :model-value="value" @update:model-value="update" />
        <div class="mt-2 text-sm text-neutral-regular">Value: <code data-testid="value">{{ String(value) }}</code></div>
      </div>`}),parameters:{docs:{description:{component:`Font picker for My Profile and branding: each option is previewed in its own
typeface. Options come from the bundled font catalog (no API). Clearing sends
\`null\` so the profile falls back to the organisation default.`}}}},y={},b={args:{modelValue:`inter`}},x={name:`Pick a font`,play:async({canvasElement:e,args:t})=>{let n=g(e),r=e.querySelector(`.ant-select-selector, .dropdown-trigger, input, [role="combobox"]`)||n.getAllByRole(`button`)[0];await h.click(r);let i=g(document.body),a;await _(()=>{a=document.querySelectorAll(`.picker-overlay span.truncate`)[1],m(a).toBeTruthy()}),await h.click(a),await _(()=>m(t[`onUpdate:modelValue`]).toHaveBeenCalledWith(m.any(String))),m(i).toBeTruthy()}},S=u(v,`FlotoFontFamilySelector`),C=[`Playground`,`Preselected`,`PickFont`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { modelValue: 'inter' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Pick a font',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const trigger =
      canvasElement.querySelector('.ant-select-selector, .dropdown-trigger, input, [role="combobox"]') ||
      canvas.getAllByRole('button')[0]
    await userEvent.click(trigger)
    const body = within(document.body)
    let item
    await waitFor(() => {
      item = document.querySelectorAll('.picker-overlay span.truncate')[1]
      expect(item).toBeTruthy()
    })
    await userEvent.click(item)
    await waitFor(() => expect(args['onUpdate:modelValue']).toHaveBeenCalledWith(expect.any(String)))
    expect(body).toBeTruthy()
  },
}`,...x.parameters?.docs?.source},description:{story:`Open the list and pick the second font.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoFontFamilySelector')`,...S.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...S.parameters?.docs?.description}}}}))();export{S as AllVariants,x as PickFont,y as Playground,b as Preselected,C as __namedExportsOrder,v as default};