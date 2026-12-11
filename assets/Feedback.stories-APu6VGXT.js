const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./es-BnmhhsE2.js","./rolldown-runtime-DAXXjFlN.js","./vue.esm-bundler-DNBgFaE9.js","./defineProperty-CTLjcUiW.js","./typeof-Ca-duI-z.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{n as r,t as i}from"./preload-helper-YAFHy2zH.js";import{At as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./Alert-CCbsHCv1.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./services-BLcrZRI6.js";import{t as b}from"./foundations-B26BIlYt.js";var x,S,C,w,T,E,D,O,k,A,j;e((()=>{n(),o(),h(),s(),b(),r(),t(),{fn:x,expect:S,userEvent:C,within:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E={title:`Patterns/Confirmation & Feedback`,component:c,tags:[`!autodocs`],parameters:{layout:`padded`,controls:{disable:!0},docs:{description:{component:"Four ways to tell the user something: toast (`message`), notification,\nconfirm dialog and inline alert. All come from `@ui/services` / `MAlert`."}}},args:{onConfirmed:x(),onCancelled:x()}},D={render:()=>({setup(){return{success:()=>p(`Request INC-1042 updated`),error:()=>g(`Could not save — the request was changed by Kenji Tanaka`),warning:()=>d(`3 of 5 requests could not be closed`),info:()=>l(`Auto-refresh paused while you edit`),loading:()=>{_(`Exporting 1,240 requests…`,0),setTimeout(()=>{i(async()=>{let{message:e}=await import(`./es-BnmhhsE2.js`).then(e=>(e.n(),e.t));return{message:e}},__vite__mapDeps([0,1,2,3,4]),import.meta.url).then(({message:e})=>e.destroy()),p(`Export ready — requests.xlsx downloaded`)},1500)}}},template:`
      <div class="sb-row">
        <MButton variant="default" data-testid="toast-success" @click="success"><MIcon name="check" class="me-1 text-success" />Success</MButton>
        <MButton variant="default" @click="error"><MIcon name="times" class="me-1 text-error" />Error</MButton>
        <MButton variant="default" @click="warning"><MIcon name="exclamation-circle" class="me-1 text-warning" />Warning</MButton>
        <MButton variant="default" @click="info"><MIcon name="info-circle" class="me-1 text-info" />Info</MButton>
        <MButton variant="default" @click="loading">Loading → success</MButton>
      </div>`}),play:async({canvasElement:e})=>{await C.click(w(e).getByTestId(`toast-success`)),await T(()=>S(w(document.body).getByText(`Request INC-1042 updated`)).toBeVisible())}},O={render:()=>({setup(){return{success:()=>u({message:`Bulk update complete`,description:`24 requests were assigned to Network Team.`}),error:()=>m({message:`Error`,description:`Request could not be created: Category "Network › VPN" is archived.`,duration:6}),warning:()=>y({message:`License limit near`,description:`95 of 100 technician seats are in use.`}),info:()=>f({message:`Scheduled maintenance`,description:`ServiceOps will be read-only on Sunday 02:00–03:00 IST.`})}},template:`
      <div class="sb-row">
        <MButton variant="default" data-testid="notify-success" @click="success">Success</MButton>
        <MButton variant="default" data-testid="notify-error" @click="error">Error</MButton>
        <MButton variant="default" @click="warning">Warning</MButton>
        <MButton variant="default" @click="info">Info</MButton>
      </div>`}),play:async({canvasElement:e})=>{await C.click(w(e).getByTestId(`notify-error`)),await T(()=>S(w(document.body).getByText(/Category "Network › VPN" is archived/)).toBeVisible())}},k={render:e=>({setup(){let t=a(!1);return{remove:()=>v({title:`Delete request INC-1042?`,message:`The request, its conversation and 2 attachments will be permanently deleted. This cannot be undone.`,okText:`Delete`,cancelText:`Cancel`}).then(()=>{t.value=!0,p(`Request INC-1042 deleted`),e.onConfirmed()}).catch(()=>e.onCancelled()),deleted:t,restore:()=>t.value=!1}},template:`
      <div class="fd-card" style="max-width:520px">
        <div v-if="!deleted" class="flex items-center justify-between">
          <div>
            <div class="font-500">INC-1042 · VPN disconnects every hour</div>
            <div class="text-neutral-light" style="font-size:var(--text-caption)">Network Team · High</div>
          </div>
          <MButton variant="error" outline data-testid="delete" @click="remove"><MIcon name="trash-alt" class="me-1" />Delete</MButton>
        </div>
        <div v-else class="flex items-center justify-between text-neutral-light">
          <span>Request deleted.</span>
          <MButton variant="text" size="small" @click="restore">Reset demo</MButton>
        </div>
      </div>`}),play:async({canvasElement:e,args:t})=>{await C.click(w(e).getByTestId(`delete`));let n=w(document.body);await T(()=>S(n.getByText(`Delete request INC-1042?`)).toBeVisible());let r=[...document.querySelectorAll(`.ant-modal-confirm-btns button`)].find(e=>e.textContent.trim()===`Delete`);await C.click(r),await T(()=>S(t.onConfirmed).toHaveBeenCalled()),await T(()=>S(w(e).getByText(`Request deleted.`)).toBeVisible())}},A={name:`Inline alerts`,render:()=>({components:{MAlert:c},template:`
      <div class="sb-col" style="max-width:720px">
        <MAlert type="info" :closable="false">
          <template #message>This request is linked to Problem PRB-77</template>
          <template #description>Updates to the problem's workaround are posted here automatically.</template>
        </MAlert>
        <MAlert type="warning">
          <template #message>Resolution SLA breaches in 45 minutes</template>
          <template #description>Escalation to Network Team lead happens on breach.</template>
        </MAlert>
        <MAlert type="error" :closable="false">
          <template #message>Outgoing email server is not reachable</template>
          <template #description>Requesters will not receive replies until smtp.example.com is back. Check Admin → Email.</template>
        </MAlert>
        <MAlert type="success">
          <template #message>Approval received</template>
          <template #description>Daniel Brooks approved this change on 3 Dec 2026.</template>
        </MAlert>
        <MAlert type="warning" banner :closable="false">Banner: you are viewing this request as a requester would see it.</MAlert>
      </div>`})},j=[`Toasts`,`Notifications`,`Confirm`,`InlineAlerts`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      const loading = () => {
        loadingToast('Exporting 1,240 requests…', 0)
        setTimeout(() => {
          // antd message: destroy the pending loading toast before the result
          import('ant-design-vue').then(({ message }) => message.destroy())
          successToast('Export ready — requests.xlsx downloaded')
        }, 1500)
      }
      return {
        success: () => successToast('Request INC-1042 updated'),
        error: () => errorToast('Could not save — the request was changed by Kenji Tanaka'),
        warning: () => warningToast('3 of 5 requests could not be closed'),
        info: () => infoToast('Auto-refresh paused while you edit'),
        loading,
      }
    },
    template: \`
      <div class="sb-row">
        <MButton variant="default" data-testid="toast-success" @click="success"><MIcon name="check" class="me-1 text-success" />Success</MButton>
        <MButton variant="default" @click="error"><MIcon name="times" class="me-1 text-error" />Error</MButton>
        <MButton variant="default" @click="warning"><MIcon name="exclamation-circle" class="me-1 text-warning" />Warning</MButton>
        <MButton variant="default" @click="info"><MIcon name="info-circle" class="me-1 text-info" />Info</MButton>
        <MButton variant="default" @click="loading">Loading → success</MButton>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByTestId('toast-success'))
    await waitFor(() => expect(within(document.body).getByText('Request INC-1042 updated')).toBeVisible())
  },
}`,...D.parameters?.docs?.source},description:{story:`Short, transient confirmation of something the user just did.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      return {
        success: () =>
          successNotification({ message: 'Bulk update complete', description: '24 requests were assigned to Network Team.' }),
        error: () =>
          errorNotification({
            message: 'Error',
            description: 'Request could not be created: Category "Network › VPN" is archived.',
            duration: 6,
          }),
        warning: () =>
          warningNotification({ message: 'License limit near', description: '95 of 100 technician seats are in use.' }),
        info: () =>
          infoNotification({ message: 'Scheduled maintenance', description: 'ServiceOps will be read-only on Sunday 02:00–03:00 IST.' }),
      }
    },
    template: \`
      <div class="sb-row">
        <MButton variant="default" data-testid="notify-success" @click="success">Success</MButton>
        <MButton variant="default" data-testid="notify-error" @click="error">Error</MButton>
        <MButton variant="default" @click="warning">Warning</MButton>
        <MButton variant="default" @click="info">Info</MButton>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByTestId('notify-error'))
    await waitFor(() => expect(within(document.body).getByText(/Category "Network › VPN" is archived/)).toBeVisible())
  },
}`,...O.parameters?.docs?.source},description:{story:`Richer, longer-lived messages with a title and description (top-right).`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    setup() {
      const deleted = ref(false)
      const remove = () =>
        confirm({
          title: 'Delete request INC-1042?',
          message: 'The request, its conversation and 2 attachments will be permanently deleted. This cannot be undone.',
          okText: 'Delete',
          cancelText: 'Cancel',
        })
          .then(() => {
            deleted.value = true
            successToast('Request INC-1042 deleted')
            args.onConfirmed()
          })
          .catch(() => args.onCancelled())
      return { remove, deleted, restore: () => (deleted.value = false) }
    },
    template: \`
      <div class="fd-card" style="max-width:520px">
        <div v-if="!deleted" class="flex items-center justify-between">
          <div>
            <div class="font-500">INC-1042 · VPN disconnects every hour</div>
            <div class="text-neutral-light" style="font-size:var(--text-caption)">Network Team · High</div>
          </div>
          <MButton variant="error" outline data-testid="delete" @click="remove"><MIcon name="trash-alt" class="me-1" />Delete</MButton>
        </div>
        <div v-else class="flex items-center justify-between text-neutral-light">
          <span>Request deleted.</span>
          <MButton variant="text" size="small" @click="restore">Reset demo</MButton>
        </div>
      </div>\`,
  }),
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByTestId('delete'))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Delete request INC-1042?')).toBeVisible())
    const ok = [...document.querySelectorAll('.ant-modal-confirm-btns button')].find((b) => b.textContent.trim() === 'Delete')
    await userEvent.click(ok)
    await waitFor(() => expect(args.onConfirmed).toHaveBeenCalled())
    await waitFor(() => expect(within(canvasElement).getByText('Request deleted.')).toBeVisible())
  },
}`,...k.parameters?.docs?.source},description:{story:"Ask before destructive or irreversible actions. `confirm()` returns a promise.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Inline alerts',
  render: () => ({
    components: { MAlert },
    template: \`
      <div class="sb-col" style="max-width:720px">
        <MAlert type="info" :closable="false">
          <template #message>This request is linked to Problem PRB-77</template>
          <template #description>Updates to the problem's workaround are posted here automatically.</template>
        </MAlert>
        <MAlert type="warning">
          <template #message>Resolution SLA breaches in 45 minutes</template>
          <template #description>Escalation to Network Team lead happens on breach.</template>
        </MAlert>
        <MAlert type="error" :closable="false">
          <template #message>Outgoing email server is not reachable</template>
          <template #description>Requesters will not receive replies until smtp.example.com is back. Check Admin → Email.</template>
        </MAlert>
        <MAlert type="success">
          <template #message>Approval received</template>
          <template #description>Daniel Brooks approved this change on 3 Dec 2026.</template>
        </MAlert>
        <MAlert type="warning" banner :closable="false">Banner: you are viewing this request as a requester would see it.</MAlert>
      </div>\`,
  }),
}`,...A.parameters?.docs?.source},description:{story:`Persistent, contextual messages that belong to a part of the page.`,...A.parameters?.docs?.description}}}}))();export{k as Confirm,A as InlineAlerts,O as Notifications,D as Toasts,j as __namedExportsOrder,E as default};