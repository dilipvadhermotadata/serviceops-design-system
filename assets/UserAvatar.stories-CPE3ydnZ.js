import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{Bi as r,Vi as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{It as s,Rt as c}from"./suggested-BHE8RDF5.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{i(),o(),i(),d=a(r)})),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;e((()=>{n(),f(),c(),l(),t(),{expect:p,userEvent:m,within:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_=s(`AS`,`#3279be`),v=s(`PN`,`#f58518`),y={title:`App Components/Display/User Avatar`,component:d,argTypes:{userId:{control:`number`,description:`Resolve the user (avatar + tooltip name) by id.`},avatar:{control:`text`,description:`Image URL; wins over the resolved user avatar.`},size:{control:`select`,options:[void 0,`small`,`default`,`large`,24,32,40,64],description:"Passed to `MAvatar` (px or ant size)."},icon:{control:`text`,description:`Fallback icon (any non-empty value shows the user glyph; empty omits it).`},showOnlineStatus:{control:`boolean`},isOnline:{control:`boolean`},isCalling:{control:`boolean`,description:`Pulse animation (incoming call).`},onCall:{control:`boolean`},showTooltip:{control:`boolean`,description:"Tooltip with the user name (or `defaultText`)."},defaultText:{control:`text`,description:`Tooltip text when the user is unknown.`},default:{control:!1,description:`Avatar content (e.g. initials) when no image.`,table:{category:`Slots`}},"after-avatar":{control:!1,description:"`{ user }` — content after the avatar.",table:{category:`Slots`}}},args:{userId:void 0,avatar:_,size:40,icon:`user`,showOnlineStatus:!1,isOnline:!1,isCalling:!1,onCall:!1,showTooltip:!1,defaultText:`system`},render:e=>({components:{FlotoUserAvatar:d},setup:()=>({args:e}),template:`<FlotoUserAvatar v-bind="args" />`}),parameters:{docs:{description:{component:"Square user avatar used in ticket lists, conversations, assignee pickers and\nchat. Pass `avatar` (image URL) directly, or `userId` to resolve the user from\nthe technician store or `GET /user/{id}` (cached). Falls back to a user icon.\nOptional online-status dot, call pulse and name tooltip.\n\nFor a generic (non-user) avatar use `MAvatar`."}}}},b={},x={render:()=>({setup:()=>({src:_}),template:`
      <div class="sb-row items-end">
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="24" /><span class="sb-label">24</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="32" /><span class="sb-label">32</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="40" /><span class="sb-label">40</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="64" /><span class="sb-label">64</span></div>
      </div>`})},S={args:{avatar:void 0}},C={render:()=>({setup:()=>({a:_,p:v}),template:`
      <div class="sb-row">
        <div class="sb-col"><FlotoUserAvatar :avatar="a" :size="40" show-online-status is-online /><span class="sb-label">Online</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="p" :size="40" show-online-status /><span class="sb-label">Offline</span></div>
      </div>`})},w={args:{userId:101,avatar:v,showTooltip:!0},parameters:{mockApi:[{method:`get`,url:/(^|\/)user\/[^/]+$/,response:{id:101,name:`Priya Nair`,email:`priya.nair@example.com`,userType:`technician`}}]},play:async({canvasElement:e})=>{let t=await h(e).findByRole(`img`);await m.hover(t),await g(()=>p(h(document.body).getByText(`Priya Nair`)).toBeInTheDocument())}},T={args:{userId:104,avatar:void 0,showTooltip:!0},parameters:{mockApi:[{method:`get`,url:/\/user\/[^/]+$/,response:{id:104,name:`Kenji Tanaka`,email:`kenji.tanaka@example.com`,userType:`technician`}}]}},E={render:()=>({setup:()=>({a:_}),template:`
      <div class="flex items-center gap-2">
        <FlotoUserAvatar :avatar="a" :size="24" />
        <span>Aarav Shah</span>
        <small class="text-neutral-light">· Service Desk</small>
      </div>`})},D=u(y,`FlotoUserAvatar`,{skip:[`size`],sections:[{prop:`size`,hint:`named sizes and 7 different pixel sizes are used`,values:[`small`,`medium`,`large`,20,24,25,30,32,35,70]}]}),O=[`Playground`,`Sizes`,`IconFallback`,`OnlineStatus`,`WithTooltip`,`ResolvedByUserId`,`InTicketRow`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup: () => ({ src: AARAV }),
    template: \`
      <div class="sb-row items-end">
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="24" /><span class="sb-label">24</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="32" /><span class="sb-label">32</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="40" /><span class="sb-label">40</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="src" :size="64" /><span class="sb-label">64</span></div>
      </div>\`,
  }),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { avatar: undefined } }`,...S.parameters?.docs?.source},description:{story:`No image: the user icon fallback (system / unknown users).`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup: () => ({ a: AARAV, p: PRIYA }),
    template: \`
      <div class="sb-row">
        <div class="sb-col"><FlotoUserAvatar :avatar="a" :size="40" show-online-status is-online /><span class="sb-label">Online</span></div>
        <div class="sb-col"><FlotoUserAvatar :avatar="p" :size="40" show-online-status /><span class="sb-label">Offline</span></div>
      </div>\`,
  }),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { userId: 101, avatar: PRIYA, showTooltip: true },
  parameters: {
    mockApi: [
      // The product requests \`user/<encoded id>\` (no leading slash).
      { method: 'get', url: /(^|\\/)user\\/[^/]+$/, response: { id: 101, name: 'Priya Nair', email: 'priya.nair@example.com', userType: 'technician' } },
    ],
  },
  play: async ({ canvasElement }) => {
    const img = await within(canvasElement).findByRole('img')
    await userEvent.hover(img)
    await waitFor(() => expect(within(document.body).getByText('Priya Nair')).toBeInTheDocument())
  },
}`,...w.parameters?.docs?.source},description:{story:'Hover shows the user name; unknown users show `defaultText` ("System").',...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { userId: 104, avatar: undefined, showTooltip: true },
  parameters: {
    mockApi: [
      { method: 'get', url: /\\/user\\/[^/]+$/, response: { id: 104, name: 'Kenji Tanaka', email: 'kenji.tanaka@example.com', userType: 'technician' } },
    ],
  },
}`,...T.parameters?.docs?.source},description:{story:"`userId` only: resolved via `GET /user/{id}` (mocked).",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup: () => ({ a: AARAV }),
    template: \`
      <div class="flex items-center gap-2">
        <FlotoUserAvatar :avatar="a" :size="24" />
        <span>Aarav Shah</span>
        <small class="text-neutral-light">· Service Desk</small>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source},description:{story:`In context: assignee cell of a ticket row.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoUserAvatar', {
  skip: ['size'],
  sections: [
    {
      prop: 'size',
      hint: 'named sizes and 7 different pixel sizes are used',
      values: ['small', 'medium', 'large', 20, 24, 25, 30, 32, 35, 70],
    },
  ],
})`,...D.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...D.parameters?.docs?.description}}}}))();export{D as AllVariants,S as IconFallback,E as InTicketRow,C as OnlineStatus,b as Playground,T as ResolvedByUserId,x as Sizes,w as WithTooltip,O as __namedExportsOrder,y as default};