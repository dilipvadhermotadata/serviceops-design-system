import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,it as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{a as s,c,i as l,l as u,n as d,o as f,r as p,s as m,t as h,u as g}from"./Layout-BHI8ysmk.js";import{n as _,t as v}from"./iframe-Be0r8N0f.js";import{n as y,r as b,t as x}from"./VariantSheet-D-YiejSQ.js";import{n as S,t as C}from"./variant-items-BNO6Iy1r.js";import{n as w,t as T}from"./wait-for-icons-BPXHTV99.js";var E,D=e((()=>{d(),v(),d(),E=_(h)})),O,k=e((()=>{f(),v(),f(),O=_(s)})),A,j=e((()=>{l(),v(),l(),A=_(p)})),M,N=e((()=>{g(),v(),g(),M=_(u)})),P,F=e((()=>{c(),v(),c(),P=_(m)})),I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;e((()=>{n(),o(),y(),C(),T(),D(),k(),j(),N(),F(),t(),{expect:I,userEvent:L,within:R,waitFor:z}=__STORYBOOK_MODULE_TEST__,B={title:`Layout/Layout`,component:A,subcomponents:{MLayout:E,MLayoutHeader:O,MLayoutContent:M,MLayoutFooter:P},loaders:[w],parameters:{layout:`fullscreen`,docs:{description:{component:"Page-level layout frame: `MLayout` holds an `MLayoutHeader`, an optional\n`MLayoutSider` (the left nav) and `MLayoutContent`. The product's app shell\n(`views/layouts/main.vue`) is `MLayout > Header + MLayout(contentContainer) > NavBar(MLayoutSider) + MLayout > MLayoutContent`.\nUse it only for full-page shells — for sections inside a page use `MRow`/`MCol` or flex.\n\nNote: in the current library `MLayoutHeader`, `MLayoutContent` and `MLayoutFooter`\nimport Ant's root `Layout`, so they render as a nested `.ant-layout` (a flex column)\nrather than `.ant-layout-header/-content/-footer`. Height, padding and colours\ncome from the classes the product puts on them (shown inline here).\n`MLayoutSider` is the real `Layout.Sider` and passes every attr through\n(`collapsed`, `width`, `trigger`, `v-model:collapsed`…)."}}},argTypes:{theme:{control:`inline-radio`,options:[`dark`,`light`],description:"Sider theme (default `dark`)"},collapsible:{control:`boolean`,description:`Shows Ant’s collapse trigger at the bottom of the sider`},collapsed:{control:`boolean`,description:"Attr passed to Ant Sider (supports `v-model:collapsed`)"},collapsedWidth:{control:`number`,description:`Width when collapsed; the product uses 54`},width:{control:`number`,description:`Attr: expanded width; the product uses 170`},reverseArrow:{control:`boolean`},breakpoint:{control:!1,description:`Declared as Object in the wrapper (Ant expects a breakpoint name)`},trigger:{control:!1,description:`Named slot to replace the collapse trigger`,table:{category:`Slots`}},"onUpdate:collapsed":{action:`update:collapsed`,table:{category:`Events`}}},args:{theme:`light`,collapsible:!0,collapsed:!1,collapsedWidth:54,width:170,reverseArrow:!1},render:e=>({components:{MLayout:E,MLayoutHeader:O,MLayoutSider:A,MLayoutContent:M,MLayoutFooter:P},setup(){return{args:e,collapsed:r(e.collapsed),selected:r([`requests`]),nav:[{key:`dashboard`,icon:`lucide-blocks`,label:`Dashboard`},{key:`requests`,icon:`lucide-ticket`,label:`Requests`},{key:`problems`,icon:`exclamation-triangle`,label:`Problems`},{key:`changes`,icon:`sync`,label:`Changes`},{key:`assets`,icon:`archive`,label:`Assets`},{key:`knowledge`,icon:`lucide-book-open`,label:`Knowledge`}]}},template:`
      <MLayout style="height:560px">
        <MLayoutHeader style="flex:0 0 52px;flex-direction:row;align-items:center;gap:12px;padding:0 16px;background:var(--page-background-color);border-bottom:1px solid var(--border-color)">
          <a href="javascript:;" aria-label="Toggle navigation" data-testid="toggle-nav" @click="collapsed = !collapsed">
            <MIcon :name="collapsed ? 'panel-left-open' : 'panel-left-close'" size="xl" />
          </a>
          <b style="font-size:15px">ServiceOps</b>
          <div style="flex:1" />
          <MIcon name="search" size="lg" />
          <MIcon name="bell" size="lg" />
          <MAvatar size="small">AS</MAvatar>
        </MLayoutHeader>
        <MLayout style="flex-direction:row">
          <MLayoutSider :key="[args.breakpoint, args.collapsedWidth, args.collapsible, args.reverseArrow, args.theme].join('|')" v-bind="args" v-model:collapsed="collapsed" @update:collapsed="args['onUpdate:collapsed']"
                        style="border-inline-end:1px solid var(--border-color)">
            <MMenu v-model:selectedKeys="selected" mode="inline" :theme="args.theme" style="border-inline-end:0">
              <MMenuItem v-for="item in nav" :key="item.key">
                <template #icon><MIcon :name="item.icon" /></template>
                {{ item.label }}
              </MMenuItem>
            </MMenu>
          </MLayoutSider>
          <MLayout>
            <MLayoutContent style="flex:1;padding:16px;overflow:auto">
              <h4 class="mb-2">All Requests</h4>
              <div class="sb-frame" style="height:300px;color:var(--neutral-regular)">
                Page content for <b>{{ selected[0] }}</b> renders here.
              </div>
            </MLayoutContent>
            <MLayoutFooter style="flex:0 0 36px;justify-content:center;padding:0 16px;font-size:12px;color:var(--neutral-regular);border-top:1px solid var(--border-color)">
              ServiceOps · Motadata ITSM
            </MLayoutFooter>
          </MLayout>
        </MLayout>
      </MLayout>`})},V={},H={args:{theme:`dark`}},U={args:{collapsed:!0}},W={render:()=>({components:{MLayout:E,MLayoutHeader:O,MLayoutContent:M,MLayoutFooter:P},template:`
      <MLayout style="height:420px">
        <MLayoutHeader style="flex:0 0 52px;flex-direction:row;align-items:center;padding:0 16px;background:var(--primary);color:#fff">
          <b>Support Portal</b>
        </MLayoutHeader>
        <MLayoutContent style="flex:1;padding:24px">
          <h4>How can we help you today?</h4>
          <p style="color:var(--neutral-regular)">Search the knowledge base or raise a new request.</p>
        </MLayoutContent>
        <MLayoutFooter style="flex:0 0 40px;justify-content:center;align-items:center;font-size:12px;border-top:1px solid var(--border-color)">
          © Motadata
        </MLayoutFooter>
      </MLayout>`})},G={play:async({canvasElement:e,args:t})=>{let n=R(e),r=e.querySelector(`.ant-layout-sider`);await I(r).not.toHaveClass(`ant-layout-sider-collapsed`),await L.click(n.getByTestId(`toggle-nav`)),await z(()=>I(r).toHaveClass(`ant-layout-sider-collapsed`)),await z(()=>I(r.getBoundingClientRect().width).toBe(t.collapsedWidth))}},K=[[`lucide-blocks`,`Dashboard`],[`lucide-ticket`,`Requests`],[`archive`,`Assets`]],q=e=>i(E,{style:`width:280px;border:1px solid var(--border-color)`},()=>[i(O,{style:`flex:0 0 28px;padding:0 8px;justify-content:center;font-size:12px;border-bottom:1px solid var(--border-color)`},()=>`Header`),i(E,{style:`flex-direction:row`},()=>[i(A,{width:110,collapsedWidth:40,...e.sider},()=>i(a(`MMenu`),{mode:`inline`,theme:e.sider?.theme||`dark`,style:`border-inline-end:0`},()=>K.map(([e,t])=>i(a(`MMenuItem`),{key:t},()=>[i(a(`MIcon`),{name:e,class:`mr-2`}),t])))),i(M,{style:`flex:1;padding:8px;font-size:12px;color:var(--neutral-regular)`},()=>`Content`)])]),q.props=[`sider`],J=(e,t,n)=>S(`MLayoutSider`,e,t,{default:n,propsFor:t=>({sider:{[e]:t===`true`||t!==`false`&&t}})}),Y=x({component:q,name:`MLayout`,intro:`Only the app shell uses these (views/layouts). Grey chip = uses in the product code. Red = offered but never used.`,sections:[{title:`MLayoutSider theme`,items:J(`theme`,[`dark`,`light`],`dark`)},{title:`MLayoutSider collapsible`,hint:`shows the collapse trigger`,items:J(`collapsible`,[!1,!0],`false`)},{title:`MLayoutSider collapsed`,items:[{label:`expanded`,props:{sider:{theme:`light`}},count:null},{label:`collapsed`,props:{sider:{theme:`light`,collapsed:!0}},count:null}]},{title:`MLayoutSider reverseArrow`,items:J(`reverseArrow`,[!1,!0],`false`).map(e=>({...e,props:{sider:{...e.props.sider,collapsible:!0}}}))},{title:`Layout parts`,hint:`uses of each part in the product`,items:[`MLayout`,`MLayoutHeader`,`MLayoutSider`,`MLayoutContent`,`MLayoutFooter`].map(e=>({label:e,props:{sider:{theme:`light`}},count:b(e).uses}))}]}),X=[`AppShell`,`DarkSider`,`CollapsedSider`,`HeaderContentFooter`,`ToggleSider`,`AllVariants`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source},description:{story:`The app shell: header, collapsible left nav and content.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ args: { theme: 'dark' } }`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{ args: { collapsed: true } }`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MLayout, MLayoutHeader, MLayoutContent, MLayoutFooter },
    template: \`
      <MLayout style="height:420px">
        <MLayoutHeader style="flex:0 0 52px;flex-direction:row;align-items:center;padding:0 16px;background:var(--primary);color:#fff">
          <b>Support Portal</b>
        </MLayoutHeader>
        <MLayoutContent style="flex:1;padding:24px">
          <h4>How can we help you today?</h4>
          <p style="color:var(--neutral-regular)">Search the knowledge base or raise a new request.</p>
        </MLayoutContent>
        <MLayoutFooter style="flex:0 0 40px;justify-content:center;align-items:center;font-size:12px;border-top:1px solid var(--border-color)">
          © Motadata
        </MLayoutFooter>
      </MLayout>\`,
  }),
}`,...W.parameters?.docs?.source},description:{story:`Header + content + footer, no sider (e.g. the support-portal and login layouts).`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const sider = canvasElement.querySelector('.ant-layout-sider')
    await expect(sider).not.toHaveClass('ant-layout-sider-collapsed')
    await userEvent.click(canvas.getByTestId('toggle-nav'))
    await waitFor(() => expect(sider).toHaveClass('ant-layout-sider-collapsed'))
    await waitFor(() => expect(sider.getBoundingClientRect().width).toBe(args.collapsedWidth))
  },
}`,...G.parameters?.docs?.source},description:{story:`Interaction test: the header toggle collapses the sider to its 54px rail.`,...G.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`allVariants({
  component: ShellSample,
  name: 'MLayout',
  intro:
    'Only the app shell uses these (views/layouts). Grey chip = uses in the product code. Red = offered but never used.',
  sections: [
    { title: 'MLayoutSider theme', items: siderItems('theme', ['dark', 'light'], 'dark') },
    { title: 'MLayoutSider collapsible', hint: 'shows the collapse trigger', items: siderItems('collapsible', [false, true], 'false') },
    {
      title: 'MLayoutSider collapsed',
      items: [
        { label: 'expanded', props: { sider: { theme: 'light' } }, count: null },
        { label: 'collapsed', props: { sider: { theme: 'light', collapsed: true } }, count: null },
      ],
    },
    { title: 'MLayoutSider reverseArrow', items: siderItems('reverseArrow', [false, true], 'false').map((i) => ({ ...i, props: { sider: { ...i.props.sider, collapsible: true } } })) },
    {
      title: 'Layout parts',
      hint: 'uses of each part in the product',
      items: ['MLayout', 'MLayoutHeader', 'MLayoutSider', 'MLayoutContent', 'MLayoutFooter'].map((n) => ({
        label: n,
        props: { sider: { theme: 'light' } },
        count: usageOf(n).uses,
      })),
    },
  ],
})`,...Y.parameters?.docs?.source},description:{story:`Every sider option and layout part, with how often the product uses each one (usage.json).`,...Y.parameters?.docs?.description}}}}))();export{Y as AllVariants,V as AppShell,U as CollapsedSider,H as DarkSider,W as HeaderContentFooter,G as ToggleSider,X as __namedExportsOrder,B as default};