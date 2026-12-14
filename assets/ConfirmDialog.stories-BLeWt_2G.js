import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,H as i,N as a,s as o,t as s}from"./vue.esm-bundler-DNBgFaE9.js";import{D as c,n as l}from"./es-BnmhhsE2.js";import{R as u,z as d}from"./DsFileUpload-CXXH1EAY.js";import{a as f,o as p}from"./DsBadge-W5oOfy-B.js";import{a as m,i as h,r as g}from"./iframe-CHAur05s.js";import{h as _,m as v}from"./MenuChoices-QxfO9VV4.js";import{i as y,n as b}from"./RulesView-Du8EFGdr.js";import{U as x}from"./suggested-CyESN3qt.js";import{n as S,t as C}from"./VariantSheet-CyRJCRqr.js";import{l as w,o as T,t as E}from"./services-BLcrZRI6.js";function D(e={},t=`confirm`){let{title:n=`Are you sure?`,message:r,okText:s=`Yes`,cancelText:c=`No`,okType:l=`danger`,onOk:d,onCancel:p}=e,m=document.createElement(`div`);m.className=`ds-confirm-dialog`,document.body.appendChild(m);let h,g=new Promise((e,t)=>h={resolve:e,reject:t}),_=e=>{A.has(_)&&(A.delete(_),document.removeEventListener(`keydown`,y,!0),o(null,m),m.remove(),e?(d?.(),h.resolve()):(p?.(),h.reject(Error(`cancelled`))))},y=e=>{e.key===`Escape`&&(e.stopPropagation(),_(!1))},b=l===`primary`?{variant:`primary`}:l===`danger`?{variant:`secondary`,tone:`danger`}:{variant:`secondary`},x=a(v,{variant:`confirm`,title:n,size:`sm`,icon:O[t]?.[0]||O.confirm[0],iconTone:O[t]?.[1]||`warning`,inline:!1},{default:()=>r?a(u,{as:`p`,variant:`base`,class:`ds-confirm-dialog__msg`},()=>r):null,footer:()=>[a(f,{variant:`secondary`,onClick:()=>_(!1)},()=>c),a(f,{...b,onClick:()=>_(!0)},()=>s)]});return x.appContext=k(),o(x,m),A.add(_),document.addEventListener(`keydown`,y,!0),i(()=>{let e=m.querySelector(`.ds-dialog`);e?.setAttribute(`tabindex`,`-1`),e?.focus({preventScroll:!0})}),d||p?Promise.resolve({destroy:()=>_(!1)}):g}var O,k,A,j,M=e((()=>{s(),_(),p(),d(),O={confirm:[`circle-alert`,`warning`],warning:[`circle-alert`,`warning`],info:[`info`,`primary`],success:[`circle-check`,`success`],error:[`circle-x`,`danger`]},k=()=>{for(let e of document.querySelectorAll(`#storybook-root, #storybook-docs, [data-v-app]`))if(e.__vue_app__)return e.__vue_app__._context;return null},A=new Set,j=()=>[...A].forEach(e=>e(!1))})),N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;e((()=>{n(),s(),b(),S(),x(),l(),T(),h(),M(),t(),{expect:N,userEvent:P,within:F,waitFor:I}=__STORYBOOK_MODULE_TEST__,L=(e,t)=>g.value===`suggested`?D(e,t):E(e,t),R=()=>{c.destroyAll(),j()},z={title:`Components/Confirm Dialog`,parameters:{layout:`padded`,docs:{description:{component:'`confirm(options, type = \'confirm\')` from `@ui/services` opens a centred\nyes/no dialog and returns a **Promise** — resolves on OK, rejects with\n`Error(\'cancelled\')` on Cancel. Pass `onOk` / `onCancel` instead to use\ncallbacks (then it resolves immediately with the modal instance). Options:\n`title` ("Are you sure?"), `message`, `okText` ("Yes"), `okType` ("danger"),\n`cancelText` ("No"), `okButtonProps`, `cancelButtonProps`, `centered`.\n`type` can be `confirm`, `info`, `success`, `warning` or `error`.\n\nIn components it is also `this.$confirm`. For a lightweight inline question\nnext to a button use `MConfirmBtn`; for a custom form use `MModal`.'}}},argTypes:{title:{control:`text`},message:{control:`text`},okText:{control:`text`},cancelText:{control:`text`},okType:{control:`inline-radio`,options:[`danger`,`primary`,`default`]},type:{control:`inline-radio`,options:[`confirm`,`info`,`success`,`warning`,`error`],description:`Second argument.`}},args:{title:`Delete INC-1042?`,message:`The request, its notes and 2 attachments will be permanently deleted.`,okText:`Delete`,cancelText:`Cancel`,okType:`danger`,type:`confirm`},loaders:[async()=>(R(),m(),{})],render:e=>({setup(){let t=r(``);return{ask:()=>{let{type:n,...r}=e;t.value=``,L(r,n).then(()=>{t.value=`Confirmed — request deleted`,w(`INC-1042 deleted`)}).catch(()=>t.value=`Cancelled — nothing changed`)},result:t}},template:`
      <div class="sb-row">
        <MButton variant="error" @click="ask">Delete Request</MButton>
        <span v-if="result" data-testid="result">{{ result }}</span>
      </div>`})},B={},V=async(e,t=`Delete Request`)=>{await P.click(F(e).getByRole(`button`,{name:t})),await I(()=>N(F(document.body).queryByRole(`dialog`)||F(document.body).getByRole(`alertdialog`)).toBeVisible())},H={play:async({canvasElement:e})=>{await V(e),await I(()=>N(F(document.body).getByText(`Delete INC-1042?`)).toBeVisible())}},U={play:async({canvasElement:e})=>{await V(e);let t=F(document.body);await P.click(t.getByRole(`button`,{name:`Delete`})),await I(()=>N(F(e).getByTestId(`result`)).toHaveTextContent(`Confirmed`)),await I(()=>N(t.getByText(`INC-1042 deleted`)).toBeVisible())}},W={play:async({canvasElement:e})=>{await V(e),await P.click(F(document.body).getByRole(`button`,{name:`Cancel`})),await I(()=>N(F(e).getByTestId(`result`)).toHaveTextContent(`Cancelled`))}},G={args:{title:void 0,message:void 0,okText:void 0,cancelText:void 0,okType:void 0},render:()=>({setup:()=>({ask:()=>L({}).catch(()=>{})}),template:`<MButton variant="default" @click="ask">Discard draft</MButton>`}),play:async({canvasElement:e})=>{await V(e,`Discard draft`);let t=F(document.body);await I(()=>N(t.getByText(`Are you sure?`)).toBeVisible()),await I(()=>N(t.getByRole(`button`,{name:`Yes`})).toBeVisible()),await I(()=>N(t.getByRole(`button`,{name:`No`})).toBeVisible())}},K={args:{title:`Close 12 resolved requests?`,message:`Requesters will receive a closure email and can no longer reopen these requests.`,okText:`Close Requests`,okType:`primary`},play:async({canvasElement:e})=>V(e)},q={args:{type:`warning`,title:`License limit reached`,message:`All 50 technician licenses are in use. Deactivate a technician or buy more licenses.`,okText:`OK`},play:async({canvasElement:e})=>V(e)},J={render:()=>({setup(){let e=r(``);return{ask:()=>L({title:`Remove Priya Nair from watchers?`,okText:`Remove`,onOk:()=>e.value=`onOk called`,onCancel:()=>e.value=`onCancel called`}),log:e}},template:`<div class="sb-row"><MButton variant="default" @click="ask">Remove watcher</MButton><span data-testid="log">{{ log }}</span></div>`}),play:async({canvasElement:e})=>{await V(e,`Remove watcher`),await P.click(F(document.body).getByRole(`button`,{name:`Remove`})),await I(()=>N(F(e).getByTestId(`log`)).toHaveTextContent(`onOk called`))}},Y=(e,t=`danger`)=>()=>{R(),L({title:`confirm(…, '${e}')`,message:`okType: ${t}`,okType:t},e).catch(()=>{})},X=y(`ConfirmDialog`),Z=C({component:`MButton`,name:`confirm()`,intro:`confirm() from @ui/services is never called in the product. Confirmation uses FlotoConfirmModal (157 files) instead. Click a button to open that dialog type.`,sections:[{title:`type (2nd argument)`,items:[`confirm`,`info`,`success`,`warning`,`error`].map(e=>({label:e,props:{variant:`default`,onClick:Y(e)},slot:`Open ${e}`,count:0}))},{title:`okType`,items:[`danger`,`primary`,`default`].map(e=>({label:e,props:{variant:`default`,onClick:Y(`confirm`,e)},slot:`okType ${e}`,count:0}))}]}),Q=[`Playground`,`Opened`,`ConfirmResolves`,`CancelRejects`,`Defaults`,`PrimaryAction`,`WarningType`,`Callbacks`,`Rules`,`AllVariants`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{}`,...B.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement)
    await waitFor(() => expect(within(document.body).getByText('Delete INC-1042?')).toBeVisible())
  },
}`,...H.parameters?.docs?.source},description:{story:`The dialog open, for the screenshot.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement)
    const body = within(document.body)
    await userEvent.click(body.getByRole('button', { name: 'Delete' }))
    await waitFor(() => expect(within(canvasElement).getByTestId('result')).toHaveTextContent('Confirmed'))
    await waitFor(() => expect(body.getByText('INC-1042 deleted')).toBeVisible())
  },
}`,...U.parameters?.docs?.source},description:{story:`OK resolves the promise: the caller deletes and shows a toast.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement)
    await userEvent.click(within(document.body).getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(within(canvasElement).getByTestId('result')).toHaveTextContent('Cancelled'))
  },
}`,...W.parameters?.docs?.source},description:{story:`Cancel rejects the promise: nothing changes.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: { title: undefined, message: undefined, okText: undefined, cancelText: undefined, okType: undefined },
  render: () => ({
    setup: () => ({ ask: () => confirm({}).catch(() => {}) }),
    template: \`<MButton variant="default" @click="ask">Discard draft</MButton>\`,
  }),
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, 'Discard draft')
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Are you sure?')).toBeVisible())
    await waitFor(() => expect(body.getByRole('button', { name: 'Yes' })).toBeVisible())
    await waitFor(() => expect(body.getByRole('button', { name: 'No' })).toBeVisible())
  },
}`,...G.parameters?.docs?.source},description:{story:`Default texts: "Are you sure?", Yes / No.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Close 12 resolved requests?',
    message: 'Requesters will receive a closure email and can no longer reopen these requests.',
    okText: 'Close Requests',
    okType: 'primary',
  },
  play: async ({ canvasElement }) => openDialog(canvasElement),
}`,...K.parameters?.docs?.source},description:{story:`Non-danger confirm with a primary OK button.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'warning',
    title: 'License limit reached',
    message: 'All 50 technician licenses are in use. Deactivate a technician or buy more licenses.',
    okText: 'OK',
  },
  play: async ({ canvasElement }) => openDialog(canvasElement),
}`,...q.parameters?.docs?.source},description:{story:"`type: 'warning'` — single-button information dialog.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      const log = ref('')
      const ask = () =>
        confirm({
          title: 'Remove Priya Nair from watchers?',
          okText: 'Remove',
          onOk: () => (log.value = 'onOk called'),
          onCancel: () => (log.value = 'onCancel called'),
        })
      return { ask, log }
    },
    template: \`<div class="sb-row"><MButton variant="default" @click="ask">Remove watcher</MButton><span data-testid="log">{{ log }}</span></div>\`,
  }),
  play: async ({ canvasElement }) => {
    await openDialog(canvasElement, 'Remove watcher')
    await userEvent.click(within(document.body).getByRole('button', { name: 'Remove' }))
    await waitFor(() => expect(within(canvasElement).getByTestId('log')).toHaveTextContent('onOk called'))
  },
}`,...J.parameters?.docs?.source},description:{story:"Callback style: `onOk` / `onCancel` instead of the promise.",...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`rulesStory('ConfirmDialog')`,...X.parameters?.docs?.source},description:{story:`The confirm() service: one button per dialog type.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`allVariants({
  component: 'MButton',
  name: 'confirm()',
  intro: 'confirm() from @ui/services is never called in the product. Confirmation uses FlotoConfirmModal (157 files) instead. Click a button to open that dialog type.',
  sections: [
    {
      title: 'type (2nd argument)',
      items: ['confirm', 'info', 'success', 'warning', 'error'].map((t) => ({
        label: t,
        props: { variant: 'default', onClick: vsAsk(t) },
        slot: \`Open \${t}\`,
        count: 0,
      })),
    },
    {
      title: 'okType',
      items: ['danger', 'primary', 'default'].map((t) => ({
        label: t,
        props: { variant: 'default', onClick: vsAsk('confirm', t) },
        slot: \`okType \${t}\`,
        count: 0,
      })),
    },
  ],
})`,...Z.parameters?.docs?.source}}}}))();export{Z as AllVariants,J as Callbacks,W as CancelRejects,U as ConfirmResolves,G as Defaults,H as Opened,B as Playground,K as PrimaryAction,X as Rules,q as WarningType,Q as __namedExportsOrder,z as default};