import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i,y as a}from"./vue.esm-bundler-DNBgFaE9.js";import{i as o,r as s}from"./components-DiZw3HHf.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{U as u,W as d}from"./suggested-BHE8RDF5.js";import{n as f,t as p}from"./VariantSheet-D-YiejSQ.js";var m,h=e((()=>{o(),l(),o(),m=c(s)})),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;e((()=>{n(),i(),f(),u(),h(),t(),{fn:g,expect:_,userEvent:v,within:y,waitFor:b}=__STORYBOOK_MODULE_TEST__,x={title:`Components/Modal`,component:m,argTypes:{open:{control:`boolean`,description:`Controlled visibility.`},visible:{control:!1,description:"`v-model:visible` — takes precedence over `open`."},defaultOpen:{control:`boolean`,description:`Uncontrolled: open on mount.`},width:{control:`number`,description:`Dialog width in px (Ant default 520).`},centered:{control:`boolean`},closable:{control:`boolean`,description:`Show the × in the header (default **false**).`},confirmLoading:{control:`boolean`,description:`Spinner on the default OK button.`},preventAutoCloseOnConfirm:{control:`boolean`,description:`Keep open after OK (close it yourself after saving).`},overlayClassName:{control:`text`,description:`Class on the modal wrapper.`},disabled:{control:`boolean`},showDefaultTrigger:{control:`boolean`},onSuccess:{action:`success`,description:`OK clicked.`,table:{category:`Events`}},onCancel:{action:`cancel`,description:`Cancel / × / Esc.`,table:{category:`Events`}},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},"onUpdate:visible":{action:`update:visible`,table:{category:`Events`}},title:{control:!1,table:{category:`Slots`}},footer:{control:!1,description:"`{ cancel, success }`. Without it Ant renders Cancel / OK.",table:{category:`Slots`}},trigger:{control:!1,description:"`{ open, close, toggle }`",table:{category:`Slots`}}},args:{width:520,centered:!1,closable:!0,confirmLoading:!1,preventAutoCloseOnConfirm:!1,onSuccess:g(),onCancel:g()},render:e=>({components:{MModal:m},setup(){let t=r(!1);return{args:e,props:a(()=>{let{onSuccess:t,onCancel:n,...r}=e;return r}),open:t}},template:`
      <div>
        <MButton @click="open = true">Add Note</MButton>
        <MModal v-bind="props" :open="open" @success="args.onSuccess(); open = false" @cancel="args.onCancel(); open = false">
          <template #title><h4 class="m-0">Add note to INC-1042</h4></template>
          <MInput type="textarea" :rows="4" placeholder="Visible to technicians only" />
        </MModal>
      </div>`}),parameters:{docs:{description:{component:"A dialog over the page for a focused task or decision that must be finished\nbefore going back (edit a field, add a note, confirm a merge). Control it with\n`:open` (or `v-model:visible`), or let it manage itself through the `#trigger`\nslot (`{ open, close, toggle }`). The title and footer are **slots only**.\nThe mask never closes it (`maskClosable` is fixed to `false`) and content is\ndestroyed on close. For a yes/no question use the `confirm()` service; for\nlong forms or side context use `MDrawer`."}}}},S={},C=async(e,t)=>{await v.click(y(e).getByRole(`button`,{name:t})),await b(()=>_(y(document.body).getByRole(`dialog`)).toBeVisible())},w={play:async({canvasElement:e})=>{await C(e,`Add Note`),await b(()=>_(y(document.body).getByText(`Add note to INC-1042`)).toBeVisible())}},T={render:e=>({components:{MModal:m},setup:()=>({args:e}),template:`
      <MModal v-bind="args">
        <template #trigger="{ open }"><MButton variant="default" @click="open">View SLA details</MButton></template>
        <template #title><h4 class="m-0">Resolution SLA — High priority</h4></template>
        <p>Target: resolve within <b>8 business hours</b>.</p>
        <p class="m-0 text-neutral-light">Escalates to the Network team lead at 75% elapsed.</p>
      </MModal>`}),play:async({canvasElement:e})=>{await C(e,`View SLA details`),await b(()=>_(y(document.body).getByText(`Resolution SLA — High priority`)).toBeVisible())}},E=(e,t)=>({render:n=>({components:{MModal:m},setup:()=>({args:n,width:e,label:t}),template:`
      <MModal v-bind="args" :width="width">
        <template #trigger="{ open }"><MButton @click="open">Open {{ label }}</MButton></template>
        <template #title><h4 class="m-0">{{ label }} — {{ width }}px</h4></template>
        <p class="m-0">Linked assets: LAPTOP-PUN-0231, MON-PUN-0077, DOCK-PUN-0012</p>
      </MModal>`}),play:async({canvasElement:e})=>C(e,`Open ${t}`)}),D=E(400,`Small`),O=E(800,`Large`),k=E(1100,`Extra large`),A={render:e=>({components:{MModal:m},setup:()=>({args:e}),template:`
      <MModal v-bind="args" centered>
        <template #trigger="{ open }"><MButton @click="open">Merge Requests</MButton></template>
        <template #title><h4 class="m-0">Merge 3 requests into INC-1042?</h4></template>
        <p class="m-0">INC-1045 and INC-1049 will be closed and their notes and attachments copied to INC-1042.</p>
        <template #footer="{ cancel, success }">
          <div class="flex justify-between items-center">
            <a class="text-neutral-light">What does merging do?</a>
            <div class="flex gap-2">
              <MButton variant="default" @click="cancel">Cancel</MButton>
              <MButton @click="success">Merge</MButton>
            </div>
          </div>
        </template>
      </MModal>`}),play:async({canvasElement:e})=>C(e,`Merge Requests`)},j={render:e=>({components:{MModal:m},setup:()=>({args:e}),template:`
      <MModal v-bind="args" closable>
        <template #trigger="{ open }"><MButton variant="default" @click="open">Keyboard shortcuts</MButton></template>
        <template #title><h4 class="m-0">Keyboard shortcuts</h4></template>
        <ul class="m-0 pl-4"><li><b>N</b> — new request</li><li><b>/</b> — search</li><li><b>R</b> — reply</li></ul>
        <template #footer><span /></template>
      </MModal>`}),play:async({canvasElement:e})=>C(e,`Keyboard shortcuts`)},M={render:e=>({components:{MModal:m},setup(){let t=r(!1),n=r(!1);return{args:e,open:t,saving:n,save:()=>{n.value=!0,setTimeout(()=>{n.value=!1,t.value=!1,e.onSuccess()},1200)}}},template:`
      <div>
        <MButton @click="open = true">Reassign</MButton>
        <MModal :open="open" closable prevent-auto-close-on-confirm :confirm-loading="saving" @success="save" @cancel="open = false">
          <template #title><h4 class="m-0">Reassign INC-1042</h4></template>
          <p class="m-0">Assign to <b>Network Support</b> → <b>Rahul Verma</b></p>
        </MModal>
      </div>`}),play:async({canvasElement:e,args:t})=>{await C(e,`Reassign`);let n=y(document.body);await v.click(n.getByRole(`button`,{name:/ok/i})),await b(()=>_(document.querySelector(`.ant-modal .ant-btn-loading`)).toBeTruthy()),await b(()=>_(t.onSuccess).toHaveBeenCalledTimes(1),{timeout:3e3})}},N={args:{closable:!1},play:async({canvasElement:e})=>{await C(e,`Add Note`),await _(document.querySelector(`.ant-modal-close`)).toBeNull()}},P={play:async({canvasElement:e,args:t})=>{await C(e,`Add Note`);let n=y(document.body);await v.click(n.getByRole(`button`,{name:/cancel/i})),await _(t.onCancel).toHaveBeenCalledTimes(1),await b(()=>_(n.queryByRole(`dialog`)).toBeNull())}},F={play:async({canvasElement:e,args:t})=>{await C(e,`Add Note`),await v.click(document.querySelector(`.ant-modal-close`)),await _(t.onCancel).toHaveBeenCalledTimes(1),await b(()=>_(y(document.body).queryByRole(`dialog`)).toBeNull())}},I=d(m,`Open`,`Modal content`),L=p({component:I,name:`MModal`,intro:`Click Open on any cell. 27 product modals use 16 different widths. width is typed Number, so "500px"-style strings are not valid. maskClosable is not a prop (the modal always sets it to false), so the 9 product uses do nothing.`,sections:[{prop:`centered`,default:`false`,values:[!1,!0]},{prop:`closable`,default:`false`,values:[!1,!0]},{prop:`width`,hint:`ant default 520`,default:`520`,values:[400,480,520,600,640,700,720,820,900,920,1200]},{prop:`maskClosable`,hint:`not a prop of MModal`,values:[]},{prop:`destroyOnClose`,hint:`not a prop: always on`,values:[]}]}),R=[`Playground`,`Opened`,`TriggerSlot`,`SizeSmall`,`SizeLarge`,`SizeExtraLarge`,`CustomFooter`,`NoFooter`,`ConfirmLoading`,`NotClosable`,`OpenAndClose`,`CloseWithX`,`AllVariants`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{}`,...S.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await openFirstButton(canvasElement, 'Add Note')
    await waitFor(() => expect(within(document.body).getByText('Add note to INC-1042')).toBeVisible())
  },
}`,...w.parameters?.docs?.source},description:{story:`Open via the button: dialog with title, body and Ant's default Cancel / OK footer.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MModal },
    setup: () => ({ args }),
    template: \`
      <MModal v-bind="args">
        <template #trigger="{ open }"><MButton variant="default" @click="open">View SLA details</MButton></template>
        <template #title><h4 class="m-0">Resolution SLA — High priority</h4></template>
        <p>Target: resolve within <b>8 business hours</b>.</p>
        <p class="m-0 text-neutral-light">Escalates to the Network team lead at 75% elapsed.</p>
      </MModal>\`,
  }),
  play: async ({ canvasElement }) => {
    await openFirstButton(canvasElement, 'View SLA details')
    await waitFor(() => expect(within(document.body).getByText('Resolution SLA — High priority')).toBeVisible())
  },
}`,...T.parameters?.docs?.source},description:{story:"Uncontrolled: the `#trigger` slot receives `open` and the modal manages its own state.",...T.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`sizeRender(400, 'Small')`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`sizeRender(800, 'Large')`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`sizeRender(1100, 'Extra large')`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MModal },
    setup: () => ({ args }),
    template: \`
      <MModal v-bind="args" centered>
        <template #trigger="{ open }"><MButton @click="open">Merge Requests</MButton></template>
        <template #title><h4 class="m-0">Merge 3 requests into INC-1042?</h4></template>
        <p class="m-0">INC-1045 and INC-1049 will be closed and their notes and attachments copied to INC-1042.</p>
        <template #footer="{ cancel, success }">
          <div class="flex justify-between items-center">
            <a class="text-neutral-light">What does merging do?</a>
            <div class="flex gap-2">
              <MButton variant="default" @click="cancel">Cancel</MButton>
              <MButton @click="success">Merge</MButton>
            </div>
          </div>
        </template>
      </MModal>\`,
  }),
  play: async ({ canvasElement }) => openFirstButton(canvasElement, 'Merge Requests'),
}`,...A.parameters?.docs?.source},description:{story:"Custom footer through the `#footer` slot (`{ cancel, success }`).",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MModal },
    setup: () => ({ args }),
    template: \`
      <MModal v-bind="args" closable>
        <template #trigger="{ open }"><MButton variant="default" @click="open">Keyboard shortcuts</MButton></template>
        <template #title><h4 class="m-0">Keyboard shortcuts</h4></template>
        <ul class="m-0 pl-4"><li><b>N</b> — new request</li><li><b>/</b> — search</li><li><b>R</b> — reply</li></ul>
        <template #footer><span /></template>
      </MModal>\`,
  }),
  play: async ({ canvasElement }) => openFirstButton(canvasElement, 'Keyboard shortcuts'),
}`,...j.parameters?.docs?.source},description:{story:"No footer at all: pass an empty `#footer` slot.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MModal },
    setup() {
      const open = ref(false)
      const saving = ref(false)
      const save = () => {
        saving.value = true
        setTimeout(() => {
          saving.value = false
          open.value = false
          args.onSuccess()
        }, 1200)
      }
      return { args, open, saving, save }
    },
    template: \`
      <div>
        <MButton @click="open = true">Reassign</MButton>
        <MModal :open="open" closable prevent-auto-close-on-confirm :confirm-loading="saving" @success="save" @cancel="open = false">
          <template #title><h4 class="m-0">Reassign INC-1042</h4></template>
          <p class="m-0">Assign to <b>Network Support</b> → <b>Rahul Verma</b></p>
        </MModal>
      </div>\`,
  }),
  play: async ({ canvasElement, args }) => {
    await openFirstButton(canvasElement, 'Reassign')
    const body = within(document.body)
    await userEvent.click(body.getByRole('button', { name: /ok/i }))
    await waitFor(() => expect(document.querySelector('.ant-modal .ant-btn-loading')).toBeTruthy())
    await waitFor(() => expect(args.onSuccess).toHaveBeenCalledTimes(1), { timeout: 3000 })
  },
}`,...M.parameters?.docs?.source},description:{story:"Saving: `preventAutoCloseOnConfirm` keeps the dialog open and `confirmLoading`\nspins the OK button until the (fake) save finishes.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: { closable: false },
  play: async ({ canvasElement }) => {
    await openFirstButton(canvasElement, 'Add Note')
    await expect(document.querySelector('.ant-modal-close')).toBeNull()
  },
}`,...N.parameters?.docs?.source},description:{story:"Without `closable` there is no ×; only the footer buttons close it.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    await openFirstButton(canvasElement, 'Add Note')
    const body = within(document.body)
    await userEvent.click(body.getByRole('button', { name: /cancel/i }))
    await expect(args.onCancel).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(body.queryByRole('dialog')).toBeNull())
  },
}`,...P.parameters?.docs?.source},description:{story:"Open → Cancel: `cancel` fires and the dialog goes away.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    await openFirstButton(canvasElement, 'Add Note')
    await userEvent.click(document.querySelector('.ant-modal-close'))
    await expect(args.onCancel).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(within(document.body).queryByRole('dialog')).toBeNull())
  },
}`,...F.parameters?.docs?.source},description:{story:`Open → × close icon.`,...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`allVariants({
  component: VsModal,
  name: 'MModal',
  intro: 'Click Open on any cell. 27 product modals use 16 different widths. width is typed Number, so "500px"-style strings are not valid. maskClosable is not a prop (the modal always sets it to false), so the 9 product uses do nothing.',
  sections: [
    { prop: 'centered', default: 'false', values: [false, true] },
    { prop: 'closable', default: 'false', values: [false, true] },
    { prop: 'width', hint: 'ant default 520', default: '520', values: [400, 480, 520, 600, 640, 700, 720, 820, 900, 920, 1200] },
    { prop: 'maskClosable', hint: 'not a prop of MModal', values: [] },
    { prop: 'destroyOnClose', hint: 'not a prop: always on', values: [] },
  ],
})`,...L.parameters?.docs?.source},description:{story:`Options and widths, with product usage. Click Open to see each one.`,...L.parameters?.docs?.description}}}}))();export{L as AllVariants,F as CloseWithX,M as ConfirmLoading,A as CustomFooter,j as NoFooter,N as NotClosable,P as OpenAndClose,w as Opened,S as Playground,k as SizeExtraLarge,O as SizeLarge,D as SizeSmall,T as TriggerSlot,R as __namedExportsOrder,x as default};