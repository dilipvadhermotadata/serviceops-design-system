import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{n as a,t as o}from"./_base-content-loader-Cd7KvSRq.js";import{n as s,r as c,t as l}from"./AutoVariants-CdN6_Ohk.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C;e((()=>{n(),i(),a(),c(),t(),{expect:u,userEvent:d,within:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m={title:`App Components/Feedback & Loading/Content Loader`,component:o,argTypes:{loading:{control:`boolean`,description:`Show the skeleton instead of the default slot (required)`},skeleton:{control:`select`,options:[void 0,`detail`,`detail-v2`,`table`,`chart`,`kpi`,`ai`,`form`,`list`,`profile-form`,`card`,`card-list`,`overview`,`audit`,`workflow`,`graph`,`admin-shell`],description:`Which skeleton to show; empty = default skeleton`},skeletonProps:{control:`object`,description:"Props passed to the skeleton (currently used by `detail-v2`)"},classes:{control:`text`,description:`Extra classes on the wrapper`},height:{control:`number`,description:`Legacy, unused by the current markup`},width:{control:`text`,description:`Legacy, unused by the current markup`},default:{control:!1,description:`Content shown once loaded`,table:{category:`Slots`}},waiting:{control:!1,description:`Replaces the skeleton entirely`,table:{category:`Slots`}}},args:{loading:!0,skeleton:`list`,classes:``,skeletonProps:{}},render:e=>({components:{FlotoContentLoader:o},setup:()=>({args:e}),template:`
      <div class="sb-frame" style="min-height:240px;display:flex;flex-direction:column">
        <FlotoContentLoader v-bind="args">
          <h5 class="mb-2">INC-1042 · VPN disconnects every 10 minutes</h5>
          <p class="text-neutral-regular mb-0">Requester Priya Nair (Finance) reports the Cisco AnyConnect client drops the tunnel on the Bengaluru Wi-Fi. Assigned to Network Team.</p>
        </FlotoContentLoader>
      </div>`}),parameters:{docs:{description:{component:"Swaps a skeleton in while `loading` is true, then fades the real content in.\nWrap any panel that fetches data; pick the `skeleton` that matches the final\nlayout (see *Product/Feedback/Skeletons*). Loading state goes through the\nglobal loading store, so a quick true→false flip never flashes a skeleton."}}}},h={},g={args:{loading:!1}},_={name:`Table skeleton`,args:{skeleton:`table`}},v={name:`Form skeleton`,args:{skeleton:`form`}},y={name:`Default skeleton`,args:{skeleton:void 0}},b={name:`Custom #waiting slot`,render:()=>({components:{FlotoContentLoader:o},template:`
      <FlotoContentLoader :loading="true">
        <template #waiting>
          <div class="flex items-center gap-2 text-neutral-regular"><MIcon name="spinner-third" class="fa-spin" /> Fetching SLA timers…</div>
        </template>
        <div>never shown</div>
      </FlotoContentLoader>`})},x={name:`Toggle loading`,render:()=>({components:{FlotoContentLoader:o},setup(){return{loading:r(!0)}},template:`
      <div class="sb-col">
        <div><MButton id="toggle" size="small" @click="loading = !loading">{{ loading ? 'Finish loading' : 'Reload' }}</MButton></div>
        <div class="sb-frame" style="min-height:200px;display:flex;flex-direction:column">
          <FlotoContentLoader :loading="loading" skeleton="list">
            <ul class="mb-0">
              <li>REQ-2201 · New laptop for joiner – Sofia Rossi</li>
              <li>REQ-2202 · Access to Finance shared drive</li>
              <li>REQ-2203 · Replace broken monitor – Dubai office</li>
            </ul>
          </FlotoContentLoader>
        </div>
      </div>`}),play:async({canvasElement:e})=>{let t=f(e);u(t.queryByText(/REQ-2201/)).toBeNull(),await d.click(t.getByRole(`button`,{name:`Finish loading`})),await p(()=>u(t.getByText(/REQ-2201/)).toBeVisible())}},S=l(m,`FlotoContentLoader`,{auto:!1,args:{loading:!0},sections:[{title:`skeleton (while loading)`,hint:`which loading skeleton each page asks for`,prop:`skeleton`,values:[`form`,`detail-v2`,`list`,`card-list`,`chart`,`profile-form`,`workflow`,`audit`,`card`,`kpi`,`overview`,`graph`,`admin-shell`,`ai`],wrap:s(`260px`)}]}),C=[`Playground`,`Loaded`,`TableSkeleton`,`FormSkeleton`,`DefaultSkeleton`,`CustomWaitingSlot`,`ToggleLoading`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { loading: false } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ name: 'Table skeleton', args: { skeleton: 'table' } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ name: 'Form skeleton', args: { skeleton: 'form' } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ name: 'Default skeleton', args: { skeleton: undefined } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Custom #waiting slot',
  render: () => ({
    components: { FlotoContentLoader },
    template: \`
      <FlotoContentLoader :loading="true">
        <template #waiting>
          <div class="flex items-center gap-2 text-neutral-regular"><MIcon name="spinner-third" class="fa-spin" /> Fetching SLA timers…</div>
        </template>
        <div>never shown</div>
      </FlotoContentLoader>\`,
  }),
}`,...b.parameters?.docs?.source},description:{story:"`#waiting` slot replaces the skeleton with your own placeholder.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Toggle loading',
  render: () => ({
    components: { FlotoContentLoader },
    setup() {
      const loading = ref(true)
      return { loading }
    },
    template: \`
      <div class="sb-col">
        <div><MButton id="toggle" size="small" @click="loading = !loading">{{ loading ? 'Finish loading' : 'Reload' }}</MButton></div>
        <div class="sb-frame" style="min-height:200px;display:flex;flex-direction:column">
          <FlotoContentLoader :loading="loading" skeleton="list">
            <ul class="mb-0">
              <li>REQ-2201 · New laptop for joiner – Sofia Rossi</li>
              <li>REQ-2202 · Access to Finance shared drive</li>
              <li>REQ-2203 · Replace broken monitor – Dubai office</li>
            </ul>
          </FlotoContentLoader>
        </div>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    expect(canvas.queryByText(/REQ-2201/)).toBeNull()
    await userEvent.click(canvas.getByRole('button', { name: 'Finish loading' }))
    await waitFor(() => expect(canvas.getByText(/REQ-2201/)).toBeVisible())
  },
}`,...x.parameters?.docs?.source},description:{story:`Simulates a fetch: skeleton first, content when the button is clicked.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoContentLoader', {
  auto: false,
  args: { loading: true },
  sections: [
    {
      title: 'skeleton (while loading)',
      hint: 'which loading skeleton each page asks for',
      prop: 'skeleton',
      values: ['form', 'detail-v2', 'list', 'card-list', 'chart', 'profile-form', 'workflow', 'audit', 'card', 'kpi', 'overview', 'graph', 'admin-shell', 'ai'],
      wrap: box('260px'),
    },
  ],
})`,...S.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...S.parameters?.docs?.description}}}}))();export{S as AllVariants,b as CustomWaitingSlot,y as DefaultSkeleton,v as FormSkeleton,g as Loaded,h as Playground,_ as TableSkeleton,x as ToggleLoading,C as __namedExportsOrder,m as default};