import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{Oo as a,ko as o,n as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{o(),c(),o(),d=s(a)})),p,m,h,g,_,v,y,b,x,S,C,w;e((()=>{n(),i(),f(),l(),t(),{fn:p,expect:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`App Components/Forms/Color Select`,component:d,argTypes:{modelValue:{control:`text`,description:"Hex/rgba colour; `''` = default (`v-model`)"},getPopupContainer:{control:!1,description:`Defaults to the trigger’s parent so drawers/modals don’t close`},onChange:{action:`change`,table:{category:`Events`}}},args:{modelValue:``,onChange:p()},render:e=>({components:{FlotoColorSelect:d},setup(){return{args:e,value:r(e.modelValue)}},template:`
      <div style="width:240px; min-height:380px">
        <div class="mb-1 font-medium">Status colour</div>
        <FlotoColorSelect v-model="value" @change="args.onChange" />
        <div class="mt-2 text-sm text-neutral-regular">Value: <code data-testid="value">{{ value === '' ? "''" : value }}</code></div>
      </div>`}),parameters:{docs:{description:{component:`Colour field: a dropdown of theme presets (Default, Gray, Green, Blue, Yellow,
Orange, Red) beside a custom picker whose value lands only on Apply. Value is
a hex string (rgba once it has transparency); \`''\` means “Default”. Used for
tag, status and category colours. For a fixed palette of swatches only, use
a select with \`FlotoDot\` options.`}}}},y={},b={name:`Custom colour`,args:{modelValue:`#8e44ad`}},x={args:{modelValue:`rgba(30, 136, 229, 0.4)`}},S={name:`Pick a preset`,play:async({canvasElement:e,args:t})=>{let n=g(e);await h.click(n.getByRole(`button`,{name:/Default/}));let r=g(document.body);await _(()=>m(r.getByText(`Green`)).toBeVisible()),await h.click(r.getByText(`Green`)),await _(()=>m(t.onChange).toHaveBeenCalledWith(m.stringMatching(/^#[0-9a-f]{6}$/i))),await _(()=>m(n.getByRole(`button`,{name:/Green/})).toBeVisible())}},C=u(v,`FlotoColorSelect`),w=[`Playground`,`CustomColor`,`Transparent`,`PickPreset`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ name: 'Custom colour', args: { modelValue: '#8e44ad' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { modelValue: 'rgba(30, 136, 229, 0.4)' } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Pick a preset',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /Default/ }))
    // The colour list opens in a popup on document.body; a preset applies at once.
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Green')).toBeVisible())
    await userEvent.click(body.getByText('Green'))
    await waitFor(() => expect(args.onChange).toHaveBeenCalledWith(expect.stringMatching(/^#[0-9a-f]{6}$/i)))
    await waitFor(() => expect(canvas.getByRole('button', { name: /Green/ })).toBeVisible())
  },
}`,...S.parameters?.docs?.source},description:{story:`Open the menu and pick a preset.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoColorSelect')`,...C.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...C.parameters?.docs?.description}}}}))();export{C as AllVariants,b as CustomColor,S as PickPreset,y as Playground,x as Transparent,w as __namedExportsOrder,v as default};