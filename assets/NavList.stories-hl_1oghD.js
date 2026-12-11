import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{Ta as a,n as o,t as s,wa as c}from"./iframe-Be0r8N0f.js";import{Bt as l,Mt as u,Nt as d,Rt as f}from"./suggested-BHE8RDF5.js";import{r as p,t as m}from"./AutoVariants-CdN6_Ohk.js";var h,g=e((()=>{a(),s(),a(),h=o(c)})),_,v,y,b,x,S,C,w,T,E,D,O;e((()=>{n(),i(),g(),f(),p(),t(),{expect:_,userEvent:v,within:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x={title:`App Components/Navigation/Nav List`,component:h,loaders:[l()],argTypes:{groups:{control:`object`,description:"`[{ key, name, items: [] }]`. Extra fields reach `#group-icon`."},itemKey:{control:`text`,description:`Unique field on every item (menu keys).`},ariaLabel:{control:`text`},emptyMessage:{control:`text`,description:"Shown by `FlotoNoData` when there are no groups."},row:{control:!1,description:"`{ item, group }` — the row content.",table:{category:`Slots`}},"group-icon":{control:!1,description:"`{ group }` — glyph before the group name.",table:{category:`Slots`}}},args:{groups:u,itemKey:`navKey`,ariaLabel:`Dashboards`,emptyMessage:`No dashboard found`},render:e=>({components:{FlotoNavList:h},setup(){return{args:e,active:r(`mine-0`)}},template:`
      <aside class="sb-frame flex flex-col" style="width:280px; height:420px; padding:0">
        <FlotoNavList v-bind="args">
          <template #group-icon="{ group }">
            <MIcon v-if="group.icon" :name="group.icon" size="md" class="text-(--neutral-regular)!" />
          </template>
          <template #row="{ item }">
            <div
              class="flex items-center h-full px-2.5 ps-8 rounded cursor-pointer truncate text-sm"
              :class="item.id === active ? 'bg-[var(--neutral-lightest)] font-semibold' : 'hover:bg-[var(--neutral-lightest)]'"
              @click="active = item.id"
            >{{ item.name }}</div>
          </template>
        </FlotoNavList>
      </aside>`}),parameters:{docs:{description:{component:"Grouped, collapsible side-panel list (the dashboard sidebar). Each group header\nshows a chevron, an optional `#group-icon`, the name and an item count; rows\nare drawn by the host through `#row`. Rows are a fixed 34 px and **windowed**,\nso thousands of items stay cheap. Shows `FlotoNoData` when `groups` is empty.\n\nGroups arrive pre-filtered and pre-grouped — search/tab rules belong to the\nhost. For app navigation use the layout sidebar; for flat menus use `MMenu`."}}}},S={},C={play:async({canvasElement:e})=>{let t=y(e);await t.findByText(`Change Calendar`),await v.click(t.getByText(`Shared With Me`)),await b(()=>_(t.queryByText(`Change Calendar`)).toBeNull()),await _(t.getByText(`My Open Tickets`)).toBeInTheDocument(),await v.click(t.getByText(`Shared With Me`)),await _(await t.findByText(`Change Calendar`)).toBeInTheDocument()}},w={args:{groups:d},play:async({canvasElement:e})=>{let t=y(e);await t.findByText(`Department dashboard #1`),await _(e.querySelectorAll(`.ant-menu-item`).length).toBeLessThan(60),await _(t.queryByText(`Department dashboard #400`)).toBeNull()}},T={args:{groups:[]}},E={args:{groups:u.map(({icon:e,...t})=>t)}},D=m(x,`FlotoNavList`),O=[`Playground`,`CollapseGroup`,`LargeWindowedList`,`Empty`,`WithoutGroupIcons`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText('Change Calendar')
    await userEvent.click(canvas.getByText('Shared With Me'))
    await waitFor(() => expect(canvas.queryByText('Change Calendar')).toBeNull())
    await expect(canvas.getByText('My Open Tickets')).toBeInTheDocument()
    await userEvent.click(canvas.getByText('Shared With Me'))
    await expect(await canvas.findByText('Change Calendar')).toBeInTheDocument()
  },
}`,...C.parameters?.docs?.source},description:{story:`Click a group header to collapse it; its rows unmount, the count stays.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { groups: NAV_GROUPS_LARGE },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await canvas.findByText('Department dashboard #1')
    await expect(canvasElement.querySelectorAll('.ant-menu-item').length).toBeLessThan(60)
    await expect(canvas.queryByText('Department dashboard #400')).toBeNull()
  },
}`,...w.parameters?.docs?.source},description:{story:`400 rows: only the visible window (+ buffer) is in the DOM.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { groups: [] } }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { groups: NAV_GROUPS.map(({ icon, ...g }) => g) },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoNavList')`,...D.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...D.parameters?.docs?.description}}}}))();export{D as AllVariants,C as CollapseGroup,T as Empty,w as LargeWindowedList,S as Playground,E as WithoutGroupIcons,O as __namedExportsOrder,x as default};