import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,it as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{c as s,i as c,n as l,o as u,t as d,u as f}from"./Menu-Q5T7MSvf.js";import{n as p,t as m}from"./iframe-Be0r8N0f.js";import{n as h,r as g,t as _}from"./VariantSheet-D-YiejSQ.js";import{n as v,t as y}from"./variant-items-BNO6Iy1r.js";import{n as b,t as x}from"./wait-for-icons-BPXHTV99.js";var S,C,w,T,E,D=e((()=>{d(),m(),d(),S=p(f),C=p(s),w=p(u),T=p(c),E=p(l)})),O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;e((()=>{n(),o(),h(),y(),x(),D(),t(),{fn:O,expect:k,userEvent:A,within:j,waitFor:M}=__STORYBOOK_MODULE_TEST__,N={title:`Components/Menu`,component:E,subcomponents:{MMenuItem:w,MSubMenu:T,MMenuItemGroup:C,MMenuDivider:S},loaders:[b],argTypes:{mode:{control:`inline-radio`,options:[`vertical`,`horizontal`,`inline`],description:"Ant attr (default `vertical`)"},theme:{control:`inline-radio`,options:[`light`,`dark`],description:`Ant attr`},selectable:{control:`boolean`,description:"Ant attr: highlight the clicked item. Action menus use `false`."},multiple:{control:`boolean`,description:`Ant attr: allow several selected items`},inlineCollapsed:{control:`boolean`,description:`Ant attr: icon-only rail (inline mode)`},selectedKeys:{control:`object`,description:"Ant attr, use `v-model:selectedKeys`"},openKeys:{control:`object`,description:"Ant attr, use `v-model:openKeys`"},onClick:{action:`click`,description:"`({ key, keyPath, item, domEvent })`",table:{category:`Events`}},onSelect:{action:`select`,table:{category:`Events`}},onOpenChange:{action:`openChange`,table:{category:`Events`}}},args:{mode:`inline`,theme:`light`,selectable:!0,multiple:!1,inlineCollapsed:!1,onClick:O()},render:e=>({components:{MMenu:E,MMenuItem:w,MSubMenu:T,MMenuItemGroup:C,MMenuDivider:S},setup(){return{args:e,selectedKeys:r([`open`]),openKeys:r([`requests`])}},template:`
      <div :style="{ width: args.mode === 'horizontal' ? '100%' : (args.inlineCollapsed ? '64px' : '240px') }">
        <MMenu v-bind="args" v-model:selectedKeys="selectedKeys" v-model:openKeys="openKeys">
          <MMenuItem key="dashboard"><template #icon><MIcon name="lucide-blocks" /></template>Dashboard</MMenuItem>
          <MSubMenu key="requests">
            <template #icon><MIcon name="lucide-ticket" /></template>
            <template #title>Requests</template>
            <MMenuItem key="open">Open Requests</MMenuItem>
            <MMenuItem key="mine">Assigned to Me</MMenuItem>
            <MMenuItem key="overdue">Overdue</MMenuItem>
          </MSubMenu>
          <MSubMenu key="problems">
            <template #icon><MIcon name="exclamation-triangle" /></template>
            <template #title>Problems</template>
            <MMenuItem key="known-errors">Known Errors</MMenuItem>
          </MSubMenu>
          <MMenuItem key="assets"><template #icon><MIcon name="archive" /></template>Assets</MMenuItem>
          <MMenuItem key="reports" disabled><template #icon><MIcon name="file-export" /></template>Reports</MMenuItem>
        </MMenu>
      </div>`}),parameters:{docs:{description:{component:'Menu lists navigation destinations or actions. In the product it is mostly\nthe body of an `MDropdown` action menu (`class="action-menu"`,\n`:selectable="false"`) and the inline left navigation. All five parts\n(`MMenu`, `MMenuItem`, `MSubMenu`, `MMenuItemGroup`, `MMenuDivider`) are thin\nwrappers that pass every attribute to Ant Design Vue\'s Menu, so Ant\'s props\napply: `mode`, `theme`, `v-model:selectedKeys`, `v-model:openKeys`,\n`inlineCollapsed`, `selectable`… Give every item a `key`.\n`MSubMenu` also accepts `menuKey` for a key that must survive re-renders.'}}}},P={},F={args:{mode:`vertical`}},I={render:()=>({components:{MMenu:E,MMenuItem:w,MSubMenu:T},setup:()=>({selected:r([`requests`])}),template:`
      <MMenu v-model:selectedKeys="selected" mode="horizontal">
        <MMenuItem key="dashboard">Dashboard</MMenuItem>
        <MMenuItem key="requests">Requests</MMenuItem>
        <MMenuItem key="problems">Problems</MMenuItem>
        <MMenuItem key="changes">Changes</MMenuItem>
        <MSubMenu key="more">
          <template #title>More <MIcon name="chevron-down" size="sm" /></template>
          <MMenuItem key="releases">Releases</MMenuItem>
          <MMenuItem key="projects">Projects</MMenuItem>
        </MSubMenu>
        <MMenuItem key="admin" disabled>Admin</MMenuItem>
      </MMenu>`})},L={args:{inlineCollapsed:!0}},R={args:{theme:`dark`}},z={render:()=>({components:{MMenu:E,MMenuItem:w,MMenuItemGroup:C,MMenuDivider:S},template:`
      <div style="width:240px" class="sb-frame">
        <MMenu class="action-menu" :selectable="false">
          <MMenuItemGroup title="Request">
            <MMenuItem key="edit"><MIcon name="pencil" class="mr-2" />Edit</MMenuItem>
            <MMenuItem key="copy"><MIcon name="copy" class="mr-2" />Copy Request</MMenuItem>
            <MMenuItem key="merge"><MIcon name="merge" class="mr-2" />Merge</MMenuItem>
          </MMenuItemGroup>
          <MMenuDivider />
          <MMenuItemGroup title="Export">
            <MMenuItem key="pdf"><MIcon name="download" class="mr-2" />Download PDF</MMenuItem>
            <MMenuItem key="print"><MIcon name="print" class="mr-2" />Print</MMenuItem>
          </MMenuItemGroup>
          <MMenuDivider />
          <MMenuItem key="delete" danger><MIcon name="trash-alt" class="mr-2" />Delete</MMenuItem>
        </MMenu>
      </div>`})},B={render:()=>({components:{MMenu:E,MMenuItem:w},setup:()=>({selected:r([`selected`])}),template:`
      <div style="width:240px" class="sb-frame">
        <MMenu v-model:selectedKeys="selected">
          <MMenuItem key="default">Default item</MMenuItem>
          <MMenuItem key="selected">Selected item</MMenuItem>
          <MMenuItem key="disabled" disabled>Disabled item</MMenuItem>
          <MMenuItem key="danger" danger>Danger item</MMenuItem>
        </MMenu>
      </div>`})},V={play:async({canvasElement:e,args:t})=>{let n=j(e);await A.click(n.getByText(`Problems`)),await M(()=>k(n.getByText(`Known Errors`)).toBeVisible()),await A.click(n.getByText(`Known Errors`)),await k(t.onClick).toHaveBeenCalledWith(k.objectContaining({key:`known-errors`})),await M(()=>k(n.getByText(`Known Errors`).closest(`li`)).toHaveClass(`ant-menu-item-selected`)),t.onClick.mockClear(),await A.click(n.getByText(`Reports`),{pointerEventsCheck:0}),await k(t.onClick).not.toHaveBeenCalled()}},H=e=>()=>i(a(`MIcon`),{name:e}),U=(e,{attrs:t})=>i(`div`,{style:`width:${t.mode===`horizontal`?360:t.inlineCollapsed?64:200}px;border:1px dashed var(--border-color)`},[i(E,{selectedKeys:[`open`],openKeys:[`requests`],...t},()=>[i(w,{key:`dashboard`},()=>[H(`lucide-blocks`)(),` Dashboard`]),i(T,{menuKey:`requests`},{title:()=>[H(`lucide-ticket`)(),` Requests`],default:()=>[i(w,{key:`open`},()=>`Open`),i(w,{key:`mine`},()=>`Mine`)]}),i(w,{key:`assets`},()=>[H(`archive`)(),` Assets`])])]),W=(e,t,n)=>v(`MMenu`,e,t,{default:n,propsFor:t=>({[e]:t===`true`||t!==`false`&&t})}),G=_({component:U,name:`MMenu`,intro:`MMenu is mostly the overlay inside MDropdown action menus (selectable=false). Grey chip = uses in the product code. Red = offered but never used.`,sections:[{title:`mode`,items:W(`mode`,[`vertical`,`horizontal`,`inline`],`vertical`)},{title:`theme`,items:W(`theme`,[`light`,`dark`],`light`).map(e=>({...e,props:{...e.props,mode:`inline`}}))},{title:`selectable`,hint:`action menus switch it off`,items:W(`selectable`,[!0,!1],`true`)},{title:`inlineCollapsed`,hint:`icon-only rail`,items:W(`inlineCollapsed`,[!1,!0],`false`).map(e=>({...e,props:{...e.props,mode:`inline`}}))},{title:`inlineIndent (px)`,items:W(`inlineIndent`,[0,24],`24`).map(e=>({...e,props:{inlineIndent:Number(e.label),mode:`inline`}}))},{title:`Menu parts`,hint:`uses of each part in the product`,items:[`MMenu`,`MMenuItem`,`MSubMenu`,`MMenuItemGroup`,`MMenuDivider`].map(e=>({label:e,props:{mode:`inline`},count:g(e).uses}))}]}),K=[`Playground`,`Vertical`,`Horizontal`,`InlineCollapsed`,`DarkTheme`,`GroupsAndDividers`,`ItemStates`,`SelectItem`,`AllVariants`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { mode: 'vertical' },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MMenu, MMenuItem, MSubMenu },
    setup: () => ({ selected: ref(['requests']) }),
    template: \`
      <MMenu v-model:selectedKeys="selected" mode="horizontal">
        <MMenuItem key="dashboard">Dashboard</MMenuItem>
        <MMenuItem key="requests">Requests</MMenuItem>
        <MMenuItem key="problems">Problems</MMenuItem>
        <MMenuItem key="changes">Changes</MMenuItem>
        <MSubMenu key="more">
          <template #title>More <MIcon name="chevron-down" size="sm" /></template>
          <MMenuItem key="releases">Releases</MMenuItem>
          <MMenuItem key="projects">Projects</MMenuItem>
        </MSubMenu>
        <MMenuItem key="admin" disabled>Admin</MMenuItem>
      </MMenu>\`,
  }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{ args: { inlineCollapsed: true } }`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{ args: { theme: 'dark' } }`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MMenu, MMenuItem, MMenuItemGroup, MMenuDivider },
    template: \`
      <div style="width:240px" class="sb-frame">
        <MMenu class="action-menu" :selectable="false">
          <MMenuItemGroup title="Request">
            <MMenuItem key="edit"><MIcon name="pencil" class="mr-2" />Edit</MMenuItem>
            <MMenuItem key="copy"><MIcon name="copy" class="mr-2" />Copy Request</MMenuItem>
            <MMenuItem key="merge"><MIcon name="merge" class="mr-2" />Merge</MMenuItem>
          </MMenuItemGroup>
          <MMenuDivider />
          <MMenuItemGroup title="Export">
            <MMenuItem key="pdf"><MIcon name="download" class="mr-2" />Download PDF</MMenuItem>
            <MMenuItem key="print"><MIcon name="print" class="mr-2" />Print</MMenuItem>
          </MMenuItemGroup>
          <MMenuDivider />
          <MMenuItem key="delete" danger><MIcon name="trash-alt" class="mr-2" />Delete</MMenuItem>
        </MMenu>
      </div>\`,
  }),
}`,...z.parameters?.docs?.source},description:{story:`Item groups and dividers, as in a "More actions" menu.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MMenu, MMenuItem },
    setup: () => ({ selected: ref(['selected']) }),
    template: \`
      <div style="width:240px" class="sb-frame">
        <MMenu v-model:selectedKeys="selected">
          <MMenuItem key="default">Default item</MMenuItem>
          <MMenuItem key="selected">Selected item</MMenuItem>
          <MMenuItem key="disabled" disabled>Disabled item</MMenuItem>
          <MMenuItem key="danger" danger>Danger item</MMenuItem>
        </MMenu>
      </div>\`,
  }),
}`,...B.parameters?.docs?.source},description:{story:`Selected, disabled and danger items side by side.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByText('Problems'))
    await waitFor(() => expect(canvas.getByText('Known Errors')).toBeVisible())
    await userEvent.click(canvas.getByText('Known Errors'))
    await expect(args.onClick).toHaveBeenCalledWith(expect.objectContaining({ key: 'known-errors' }))
    await waitFor(() => expect(canvas.getByText('Known Errors').closest('li')).toHaveClass('ant-menu-item-selected'))
    // Disabled items do not fire click
    args.onClick.mockClear()
    await userEvent.click(canvas.getByText('Reports'), { pointerEventsCheck: 0 })
    await expect(args.onClick).not.toHaveBeenCalled()
  },
}`,...V.parameters?.docs?.source},description:{story:"Interaction test: opening a sub-menu and selecting an item emits `click` with its key.",...V.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`allVariants({
  component: MenuSample,
  name: 'MMenu',
  intro:
    'MMenu is mostly the overlay inside MDropdown action menus (selectable=false). Grey chip = uses in the product code. Red = offered but never used.',
  sections: [
    { title: 'mode', items: menuItems('mode', ['vertical', 'horizontal', 'inline'], 'vertical') },
    { title: 'theme', items: menuItems('theme', ['light', 'dark'], 'light').map((i) => ({ ...i, props: { ...i.props, mode: 'inline' } })) },
    { title: 'selectable', hint: 'action menus switch it off', items: menuItems('selectable', [true, false], 'true') },
    { title: 'inlineCollapsed', hint: 'icon-only rail', items: menuItems('inlineCollapsed', [false, true], 'false').map((i) => ({ ...i, props: { ...i.props, mode: 'inline' } })) },
    { title: 'inlineIndent (px)', items: menuItems('inlineIndent', [0, 24], '24').map((i) => ({ ...i, props: { inlineIndent: Number(i.label), mode: 'inline' } })) },
    {
      title: 'Menu parts',
      hint: 'uses of each part in the product',
      items: ['MMenu', 'MMenuItem', 'MSubMenu', 'MMenuItemGroup', 'MMenuDivider'].map((n) => ({ label: n, props: { mode: 'inline' }, count: usageOf(n).uses })),
    },
  ],
})`,...G.parameters?.docs?.source},description:{story:`Every option, with how often the product uses each one (usage.json).`,...G.parameters?.docs?.description}}}}))();export{G as AllVariants,R as DarkTheme,z as GroupsAndDividers,I as Horizontal,L as InlineCollapsed,B as ItemStates,P as Playground,V as SelectItem,F as Vertical,K as __namedExportsOrder,N as default};