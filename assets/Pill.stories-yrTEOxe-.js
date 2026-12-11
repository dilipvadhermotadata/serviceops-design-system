import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{_t as r,gt as i,n as a,os as o,ss as s,t as c,us as l}from"./iframe-Be0r8N0f.js";import{r as u,t as d}from"./AutoVariants-CdN6_Ohk.js";var f,p=e((()=>{r(),c(),r(),f=a(i)})),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;e((()=>{n(),p(),l(),u(),t(),{expect:m,within:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_={title:`App Components/Display/Pill`,component:f,argTypes:{label:{control:`text`,description:`Fallback text when no default slot is given.`},background:{control:`boolean`,description:"Filled pill tinted from `color` (text + border take `color`)."},color:{control:`color`,description:`Pill colour (filled) or dot colour (neutral).`},dot:{control:`boolean`,description:"Neutral chip: accent dot before the label (needs `color`)."},truncate:{control:`boolean`,description:`Bound the width and ellipsize overflowing text.`},selected:{control:`boolean`,description:`Neutral chip: primary-tinted selected state.`},accent:{control:`boolean`,description:`Neutral chip: larger accent capsule used on detail surfaces.`},default:{control:!1,table:{category:`Slots`},description:"Pill content (overrides `label`)."}},args:{label:`In Progress`,background:!1,color:`#8E44AD`,dot:!1,truncate:!1,selected:!1,accent:!1},parameters:{docs:{description:{component:"`FlotoPill` is the product-wide chip: a muted neutral chip (optionally with an\naccent dot or a selected state) or, with `background`, a filled pill tinted\nfrom `color` — used for status / priority labels, type tags and counters.\nFor a dismissible tag use `MTag`; for a ticket ID use `.resource-name-pill`."}}}},v={play:async({canvasElement:e})=>{await g(()=>m(h(e).getByText(`In Progress`)).toBeVisible())}},y={args:{label:`Incident`}},b={args:{label:`High`,dot:!0,color:`#F26B3A`}},x={args:{label:`Resolved`,background:!0,color:`#3BB273`}},S={args:{label:`Assigned to me`,selected:!0}},C={args:{label:`Current Stage: Planning`,accent:!0}},w={args:{label:`Waiting for third-party vendor confirmation on replacement hardware`,truncate:!0}},T={render:()=>({setup:()=>({STATUSES:s}),template:`<div class="sb-row" style="display:flex;gap:8px;flex-wrap:wrap">
      <FlotoPill v-for="s in STATUSES" :key="s.id" background :color="s.colourCode" :label="s.name" />
    </div>`}),play:async({canvasElement:e})=>{let t=h(e).getByText(`Resolved`).closest(`.floto-pill`);await m(t.className).toMatch(/floto-pill--filled/),await m(t.style.borderColor).not.toBe(``)}},E={render:()=>({setup:()=>({PRIORITIES:o}),template:`<div style="display:flex;gap:8px;flex-wrap:wrap">
      <FlotoPill v-for="p in PRIORITIES" :key="p.id" dot :color="p.colourCode" :label="p.name" />
    </div>`}),play:async({canvasElement:e})=>{await m(e.querySelectorAll(`.floto-pill__dot`).length).toBe(4)}},D={render:()=>({template:`<FlotoPill selected><MIcon name="user" class="mr-1" />3 watchers</FlotoPill>`})},O=d(_,`FlotoPill`,{only:[`background`,`dot`,`selected`,`accent`,`truncate`],args:{color:`var(--primary)`}}),k=[`Playground`,`Neutral`,`WithDot`,`Filled`,`Selected`,`Accent`,`Truncated`,`StatusSet`,`PrioritySet`,`SlotContent`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(within(canvasElement).getByText('In Progress')).toBeVisible())
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { label: 'Incident' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { label: 'High', dot: true, color: '#F26B3A' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { label: 'Resolved', background: true, color: '#3BB273' } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { label: 'Assigned to me', selected: true } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { label: 'Current Stage: Planning', accent: true } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { label: 'Waiting for third-party vendor confirmation on replacement hardware', truncate: true },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup: () => ({ STATUSES }),
    template: \`<div class="sb-row" style="display:flex;gap:8px;flex-wrap:wrap">
      <FlotoPill v-for="s in STATUSES" :key="s.id" background :color="s.colourCode" :label="s.name" />
    </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const pill = within(canvasElement).getByText('Resolved').closest('.floto-pill')
    await expect(pill.className).toMatch(/floto-pill--filled/)
    await expect(pill.style.borderColor).not.toBe('')
  },
}`,...T.parameters?.docs?.source},description:{story:"Status column look: filled pills from the server's `colourCode`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup: () => ({ PRIORITIES }),
    template: \`<div style="display:flex;gap:8px;flex-wrap:wrap">
      <FlotoPill v-for="p in PRIORITIES" :key="p.id" dot :color="p.colourCode" :label="p.name" />
    </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.floto-pill__dot').length).toBe(4)
  },
}`,...E.parameters?.docs?.source},description:{story:`Priority column look: neutral chip + coloured dot.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`<FlotoPill selected><MIcon name="user" class="mr-1" />3 watchers</FlotoPill>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:"Default slot wins over `label`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoPill', {
  only: ['background', 'dot', 'selected', 'accent', 'truncate'],
  args: { color: 'var(--primary)' },
})`,...O.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...O.parameters?.docs?.description}}}}))();export{C as Accent,O as AllVariants,x as Filled,y as Neutral,v as Playground,E as PrioritySet,S as Selected,D as SlotContent,T as StatusSet,w as Truncated,b as WithDot,k as __namedExportsOrder,_ as default};