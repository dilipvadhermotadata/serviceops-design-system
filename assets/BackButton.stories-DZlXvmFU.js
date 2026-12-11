import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{a as r,r as i}from"./vue-router-Bue2sBCi.js";import{Ro as a,n as o,t as s,zo as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{c(),s(),c(),d=o(a)})),p,m,h,g,_,v,y,b,x;e((()=>{n(),i(),f(),l(),t(),{expect:p,userEvent:m,within:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_={title:`App Components/Navigation/Back Button`,component:d,argTypes:{to:{control:`text`,description:`Route to go back to (forwarded to FlotoLink)`}},args:{to:`/request`},render:e=>({components:{FlotoBackButton:d},setup(){let t=r();return t.replace(`/request/1042`),{args:e,route:t.currentRoute}},template:`
      <div class="sb-col">
        <div class="flex items-center gap-2">
          <FlotoBackButton v-bind="args" />
          <h5 class="mb-0">INC-1042 · VPN disconnects every 10 minutes</h5>
        </div>
        <div class="text-sm text-neutral-regular">Current route: <code data-testid="route">{{ route.fullPath }}</code></div>
      </div>`}),parameters:{docs:{description:{component:"Small square chevron that returns to the parent page (detail → list, form →\ndetail). It is a `FlotoLink`, so pass `to`. The chevron flips for RTL users.\nSits before a page title."}}}},v={},y={name:`Goes back`,play:async({canvasElement:e})=>{let t=h(e);await g(()=>p(t.getByTestId(`route`)).toHaveTextContent(`/request/1042`)),await m.click(t.getByRole(`link`,{name:/back/i})),await g(()=>p(t.getByTestId(`route`)).toHaveTextContent(/^\/request$/))}},b=u(_,`FlotoBackButton`),x=[`Playground`,`GoesBack`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Goes back',
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByTestId('route')).toHaveTextContent('/request/1042'))
    await userEvent.click(canvas.getByRole('link', { name: /back/i }))
    await waitFor(() => expect(canvas.getByTestId('route')).toHaveTextContent(/^\\/request$/))
  },
}`,...y.parameters?.docs?.source},description:{story:`Click returns to the list route.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoBackButton')`,...b.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...b.parameters?.docs?.description}}}}))();export{b as AllVariants,y as GoesBack,v as Playground,x as __namedExportsOrder,_ as default};