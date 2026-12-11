import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{i as a,n as o,r as s,t as c}from"./DataError-C6LVacOv.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d}from"./usage-H7nv_HUo.js";import{i as f,n as p}from"./RulesView-F3JWwFS5.js";import{H as m,U as h}from"./suggested-BHE8RDF5.js";import{n as g,t as _}from"./VariantSheet-D-YiejSQ.js";var v,y=e((()=>{a(),u(),a(),v=l(s)})),b,x=e((()=>{o(),u(),o(),b=l(c)})),S,C,w,T,E,D,O,k,A,j,M,N,P;e((()=>{n(),p(),i(),g(),h(),y(),x(),t(),{expect:S,userEvent:C,within:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/Empty States`,component:v,subcomponents:{MDataError:b},argTypes:{size:{control:`inline-radio`,options:[`default`,`small`],description:"Adds `ant-empty-<size>`."},default:{control:`text`,description:`Message (default slot).`,table:{category:`Slots`}}},args:{size:`default`,default:`No requests match your filters`},render:e=>({components:{MNoData:v},setup:()=>({args:e}),template:`<MNoData :size="args.size">{{ args.default }}</MNoData>`}),parameters:{docs:{description:{component:'Empty and error states for lists, tables and widgets. `MNoData` (grey box) says\n"nothing here yet"; `MDataError` (red box) says "we couldn\'t load this". The\ndefault slot is the message — add a next step (create, clear filters, retry).\n`size` adds `ant-empty-<size>` (`default`, `small`). In product screens use\n`FlotoNoData` / `FlotoLoadingError`, which wrap these.'}}}},D={},O={render:()=>({components:{MNoData:v},template:`
      <div class="sb-frame" style="max-width:480px">
        <MNoData>
          <div>No requests match your filters</div>
          <MButton variant="link" class="mt-2">Clear filters</MButton>
        </MNoData>
      </div>`})},k={render:()=>({components:{MDataError:b},template:`
      <div class="sb-frame" style="max-width:480px">
        <MDataError>
          <div>Could not load the SLA report</div>
          <MButton variant="default" class="mt-2">Retry</MButton>
        </MDataError>
      </div>`})},A={render:()=>({components:{MNoData:v,MDataError:b},template:`
      <div class="sb-row" style="align-items:flex-start">
        <div class="sb-frame" style="width:260px"><div class="sb-label">NoData · default</div><MNoData>No attachments</MNoData></div>
        <div class="sb-frame" style="width:260px"><div class="sb-label">NoData · small</div><MNoData size="small">No attachments</MNoData></div>
        <div class="sb-frame" style="width:260px"><div class="sb-label">DataError · small</div><MDataError size="small">Widget failed to load</MDataError></div>
      </div>`})},j={render:()=>({components:{MNoData:v,MDataError:b},setup:()=>({failed:r(!0)}),template:`
      <div class="sb-frame" style="max-width:480px">
        <MDataError v-if="failed">
          <div>Could not load "My open approvals"</div>
          <MButton variant="default" class="mt-2" @click="failed = false">Retry</MButton>
        </MDataError>
        <MNoData v-else>You have no pending approvals</MNoData>
      </div>`}),play:async({canvasElement:e})=>{let t=w(e);await C.click(t.getByRole(`button`,{name:`Retry`})),await T(async()=>S(await t.findByText(`You have no pending approvals`)).toBeVisible())}},M=f(`EmptyState`),N=_({component:v,name:`MNoData`,slot:`No data`,wrap:m(220),intro:`Both are used once in the product. Screens use FlotoNoData (69 files) and FlotoLoadError (24) instead.`,sections:[{title:`MNoData size`,prop:`size`,default:`default`,values:[`default`,`small`]},{title:`MDataError size`,items:[`default`,`small`].map(e=>({label:e,component:b,props:{size:e},slot:`Failed to load`,count:e==="default"?d.components.MDataError?.uses??0:0}))}]}),P=[`Playground`,`NoData`,`DataError`,`Sizes`,`RetryToEmpty`,`Rules`,`AllVariants`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MNoData },
    template: \`
      <div class="sb-frame" style="max-width:480px">
        <MNoData>
          <div>No requests match your filters</div>
          <MButton variant="link" class="mt-2">Clear filters</MButton>
        </MNoData>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MDataError },
    template: \`
      <div class="sb-frame" style="max-width:480px">
        <MDataError>
          <div>Could not load the SLA report</div>
          <MButton variant="default" class="mt-2">Retry</MButton>
        </MDataError>
      </div>\`,
  }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MNoData, MDataError },
    template: \`
      <div class="sb-row" style="align-items:flex-start">
        <div class="sb-frame" style="width:260px"><div class="sb-label">NoData · default</div><MNoData>No attachments</MNoData></div>
        <div class="sb-frame" style="width:260px"><div class="sb-label">NoData · small</div><MNoData size="small">No attachments</MNoData></div>
        <div class="sb-frame" style="width:260px"><div class="sb-label">DataError · small</div><MDataError size="small">Widget failed to load</MDataError></div>
      </div>\`,
  }),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MNoData, MDataError },
    setup: () => ({ failed: ref(true) }),
    template: \`
      <div class="sb-frame" style="max-width:480px">
        <MDataError v-if="failed">
          <div>Could not load "My open approvals"</div>
          <MButton variant="default" class="mt-2" @click="failed = false">Retry</MButton>
        </MDataError>
        <MNoData v-else>You have no pending approvals</MNoData>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Retry' }))
    await waitFor(async () => expect(await canvas.findByText('You have no pending approvals')).toBeVisible())
  },
}`,...j.parameters?.docs?.source},description:{story:`Error → Retry → empty list: the usual sequence when a widget recovers.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`rulesStory('EmptyState')`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`allVariants({
  component: MNoData,
  name: 'MNoData',
  slot: 'No data',
  wrap: box(220),
  intro: 'Both are used once in the product. Screens use FlotoNoData (69 files) and FlotoLoadError (24) instead.',
  sections: [
    { title: 'MNoData size', prop: 'size', default: 'default', values: ['default', 'small'] },
    {
      title: 'MDataError size',
      items: ['default', 'small'].map((s) => ({
        label: s,
        component: MDataError,
        props: { size: s },
        slot: 'Failed to load',
        count: s === 'default' ? vsUsage.components.MDataError?.uses ?? 0 : 0,
      })),
    },
  ],
})`,...N.parameters?.docs?.source},description:{story:`Empty-state sizes for MNoData and MDataError, with product usage.`,...N.parameters?.docs?.description}}}}))();export{N as AllVariants,k as DataError,O as NoData,D as Playground,j as RetryToEmpty,M as Rules,A as Sizes,P as __namedExportsOrder,E as default};