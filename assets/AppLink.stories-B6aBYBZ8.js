import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{a as r,r as i}from"./vue-router-Bue2sBCi.js";import{Ho as a,Uo as o,n as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{o(),c(),o(),d=s(a)})),p,m,h,g,_,v,y,b,x,S,C,w,T,E;e((()=>{n(),i(),f(),l(),t(),{expect:p,userEvent:m,within:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_={title:`App Components/Navigation/App Link`,component:d,argTypes:{asButton:{control:`boolean`,description:"Render as MButton and `router.push` on click"},to:{control:`text`,description:`Route location (attribute)`},disabled:{control:`boolean`,description:`Attribute; blocks navigation`},target:{control:`inline-radio`,options:[void 0,`_blank`],description:`Attribute`},label:{control:`text`,description:`Default slot`},icon:{control:!1,description:`Button icon (asButton only)`,table:{category:`Slots`}}},args:{asButton:!1,to:`/request/1042`,disabled:!1,label:`INC-1042 · VPN disconnects every 10 minutes`},render:e=>({components:{FlotoLink:d},setup(){return{args:e,route:r().currentRoute}},template:`
      <div class="sb-col">
        <div><FlotoLink v-bind="args">{{ args.label }}</FlotoLink></div>
        <div class="text-sm text-neutral-regular">Current route: <code data-testid="route">{{ route.fullPath }}</code></div>
      </div>`}),parameters:{docs:{description:{component:'In-app navigation (`FlotoLink`, file `_base-app-link.vue`). Renders a\n`RouterLink`, or an `MButton` that pushes the route when `asButton` is set\n(e.g. "Add Access Scope" toolbar buttons). All attributes (`to`, `target`,\n`variant` …) pass through. `disabled` blocks navigation and sets\n`aria-disabled`; `target="_blank"` gets `rel="noopener noreferrer"`.\nFor an action that doesn\'t navigate use `FlotoAnchorLink`.'}}}},v={},y={name:`As button`,args:{asButton:!0,to:`/admin/access-scope/create`,label:`Add Access Scope`}},b={name:`As button with icon`,render:()=>({components:{FlotoLink:d},template:`
      <FlotoLink as-button to="/request/create">
        <template #icon><MIcon name="plus" /></template>
        Create Request
      </FlotoLink>`})},x={args:{disabled:!0}},S={name:`New tab`,args:{target:`_blank`,label:`Open KB-311 in a new tab`,to:`/knowledge/311`}},C={args:{to:`/problem/77`,label:`PRB-77 · Recurring VPN drops`},play:async({canvasElement:e})=>{let t=h(e);await m.click(t.getByRole(`link`,{name:/PRB-77/})),await g(()=>p(t.getByTestId(`route`)).toHaveTextContent(`/problem/77`))}},w={name:`Button navigates`,args:{asButton:!0,to:`/change/create`,label:`Create Change`},play:async({canvasElement:e})=>{let t=h(e);await m.click(t.getByRole(`button`,{name:/Create Change/})),await g(()=>p(t.getByTestId(`route`)).toHaveTextContent(`/change/create`))}},T=u(_,`FlotoLink`),E=[`Playground`,`AsButton`,`AsButtonWithIcon`,`Disabled`,`NewTab`,`Navigates`,`ButtonNavigates`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ name: 'As button', args: { asButton: true, to: '/admin/access-scope/create', label: 'Add Access Scope' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'As button with icon',
  render: () => ({
    components: { FlotoLink },
    template: \`
      <FlotoLink as-button to="/request/create">
        <template #icon><MIcon name="plus" /></template>
        Create Request
      </FlotoLink>\`,
  }),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ name: 'New tab', args: { target: '_blank', label: 'Open KB-311 in a new tab', to: '/knowledge/311' } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { to: '/problem/77', label: 'PRB-77 · Recurring VPN drops' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('link', { name: /PRB-77/ }))
    await waitFor(() => expect(canvas.getByTestId('route')).toHaveTextContent('/problem/77'))
  },
}`,...C.parameters?.docs?.source},description:{story:`Clicking the link navigates the (memory) router.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Button navigates',
  args: { asButton: true, to: '/change/create', label: 'Create Change' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /Create Change/ }))
    await waitFor(() => expect(canvas.getByTestId('route')).toHaveTextContent('/change/create'))
  },
}`,...w.parameters?.docs?.source},description:{story:`As a button, a click pushes the route.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoLink')`,...T.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...T.parameters?.docs?.description}}}}))();export{T as AllVariants,y as AsButton,b as AsButtonWithIcon,w as ButtonNavigates,x as Disabled,C as Navigates,S as NewTab,v as Playground,E as __namedExportsOrder,_ as default};