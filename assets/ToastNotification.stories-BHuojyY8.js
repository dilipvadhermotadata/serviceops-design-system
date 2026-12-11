import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{t as r}from"./vue.esm-bundler-DNBgFaE9.js";import{ct as i,it as a,n as o}from"./es-BnmhhsE2.js";import{n as s}from"./usage-H7nv_HUo.js";import{U as c}from"./suggested-BHE8RDF5.js";import{n as l,t as u}from"./VariantSheet-D-YiejSQ.js";import{a as d,c as f,d as p,i as m,l as h,n as g,o as _,r as v,s as y,u as b}from"./services-BLcrZRI6.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;e((()=>{n(),r(),l(),c(),o(),_(),t(),{expect:x,userEvent:S,within:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Toast & Notification`,parameters:{layout:`padded`,docs:{description:{component:"Transient feedback from the UI library services (`@ui/services`).\n\n- **Toast** — `successToast(text, duration = 3, onClose)` etc.: a short line at\n  the top centre after an action (\"Request saved\"). `loadingToast` stays until\n  closed (duration `0`). At most 3 are shown at once.\n- **Notification** — `successNotification({ message, description, duration = 3,\n  placement = 'topRight', key })`: a card in the corner for something with\n  detail (an import finished, a background job failed). Reuse a `key` to update\n  one notification instead of stacking.\n\nInside components the same functions are available as `this.$toast` /\n`this.$notification`, or via the product's `useNotifications()` composable.\nFor inline, persistent messages use `MAlert`; for a decision use `confirm()`."}}},argTypes:{text:{control:`text`,description:`Toast text / notification message.`},description:{control:`text`,description:`Notification body.`},duration:{control:`number`,description:"Seconds; `0` = until closed."},placement:{control:`select`,options:[`topRight`,`topLeft`,`bottomRight`,`bottomLeft`,`top`,`bottom`]}},args:{text:`Request INC-1042 updated`,description:`Status changed to Resolved and the requester was notified.`,duration:3,placement:`topRight`},loaders:[async()=>(i.destroy(),a.destroy(),{})]},E={render:e=>({setup(){return{toast:()=>h(e.text,e.duration),notify:()=>f({message:e.text,description:e.description,duration:e.duration,placement:e.placement})}},template:`
      <div class="sb-row" style="padding-top:60px">
        <MButton @click="toast">Show toast</MButton>
        <MButton variant="default" @click="notify">Show notification</MButton>
      </div>`})},D={render:()=>({setup(){return{success:()=>h(`Request INC-1042 saved`),error:()=>v(`Could not assign technician: group is inactive`),warning:()=>p(`Due date is outside business hours`),info:()=>d(`3 new requests in your queue`),loading:()=>y(`Exporting 1,240 requests…`),clear:()=>i.destroy()}},template:`
      <div class="sb-row" style="padding-top:60px">
        <MButton variant="success" @click="success">Success</MButton>
        <MButton variant="error" @click="error">Error</MButton>
        <MButton variant="default" @click="warning">Warning</MButton>
        <MButton variant="default" @click="info">Info</MButton>
        <MButton variant="default" @click="loading">Loading</MButton>
        <MButton variant="text" @click="clear">Clear all</MButton>
      </div>`}),play:async({canvasElement:e})=>{let t=C(e),n=C(document.body);await S.click(t.getByRole(`button`,{name:`Success`})),await w(()=>x(n.getByText(`Request INC-1042 saved`)).toBeVisible()),await S.click(t.getByRole(`button`,{name:`Error`})),await w(()=>x(n.getByText(`Could not assign technician: group is inactive`)).toBeVisible()),await S.click(t.getByRole(`button`,{name:`Warning`})),await w(()=>x(n.getByText(`Due date is outside business hours`)).toBeVisible())}},O={render:()=>({setup:()=>({show:()=>d(`3 new requests in your queue`)}),template:`<div style="padding-top:60px"><MButton @click="show">Info toast</MButton></div>`}),play:async({canvasElement:e})=>{await S.click(C(e).getByRole(`button`,{name:`Info toast`}));let t=C(document.body);await w(()=>x(t.getByRole(`alert`)).toHaveTextContent(`3 new requests in your queue`))}},k={render:()=>({setup(){return{run:()=>{y(`Exporting 1,240 requests…`),setTimeout(()=>{i.destroy(),h(`Export ready: requests-2026-12-04.xlsx`)},800)}}},template:`<div style="padding-top:60px"><MButton @click="run">Export to Excel</MButton></div>`}),play:async({canvasElement:e})=>{await S.click(C(e).getByRole(`button`,{name:`Export to Excel`}));let t=C(document.body);await w(()=>x(t.getByText(`Exporting 1,240 requests…`)).toBeVisible()),await w(()=>x(t.getByText(`Export ready: requests-2026-12-04.xlsx`)).toBeVisible(),{timeout:3e3})}},A={render:()=>({setup(){return{success:()=>f({message:`Import complete`,description:`250 users imported from users.csv. 3 rows were skipped.`,duration:0}),error:()=>g({message:`Mail server unreachable`,description:`Could not connect to imap.example.com:993. Incoming email is paused.`,duration:0}),warning:()=>b({message:`SLA at risk`,description:`INC-1042 breaches its resolution SLA in 45 minutes.`,duration:0}),info:()=>m({message:`Maintenance tonight`,description:`ServiceOps will be read-only from 22:00 to 22:30 IST.`,duration:0}),clear:()=>a.destroy()}},template:`
      <div class="sb-row">
        <MButton variant="success" @click="success">Success</MButton>
        <MButton variant="error" @click="error">Error</MButton>
        <MButton variant="default" @click="warning">Warning</MButton>
        <MButton variant="default" @click="info">Info</MButton>
        <MButton variant="text" @click="clear">Clear all</MButton>
      </div>`}),play:async({canvasElement:e})=>{let t=C(e),n=C(document.body);await S.click(t.getByRole(`button`,{name:`Success`})),await w(()=>x(n.getByText(`Import complete`)).toBeVisible()),await w(()=>x(n.getByText(/250 users imported/)).toBeVisible()),await S.click(t.getByRole(`button`,{name:`Error`})),await w(()=>x(n.getByText(`Mail server unreachable`)).toBeVisible())}},j={render:()=>({setup(){return{run:()=>{m({key:`sync`,message:`Syncing Active Directory…`,description:`Started by Aarav Shah`,duration:0}),setTimeout(()=>f({key:`sync`,message:`Active Directory synced`,description:`1,032 users, 48 groups updated`,duration:0}),700)}}},template:`<MButton @click="run">Sync now</MButton>`}),play:async({canvasElement:e})=>{await S.click(C(e).getByRole(`button`,{name:`Sync now`}));let t=C(document.body);await w(()=>x(t.getByText(`Syncing Active Directory…`)).toBeVisible()),await w(()=>x(t.getByText(`Active Directory synced`)).toBeVisible(),{timeout:3e3}),await x(document.querySelectorAll(`.ant-notification-notice`).length).toBe(1)}},M={render:()=>({setup(){return{show:e=>m({message:`Placement: ${e}`,description:`New comment on INC-1042 from Priya Nair.`,placement:e,duration:4}),list:[`topLeft`,`topRight`,`bottomLeft`,`bottomRight`]}},template:`<div class="sb-row"><MButton v-for="p in list" :key="p" variant="default" @click="show(p)">{{ p }}</MButton></div>`}),play:async({canvasElement:e})=>{await S.click(C(e).getByRole(`button`,{name:`bottomRight`})),await w(()=>x(document.querySelector(`.ant-notification-bottomRight`)).toBeTruthy())}},N={successToast:86,errorToast:49,warningToast:0,infoToast:0,loadingToast:0,successNotification:28,errorNotification:118,warningNotification:0,infoNotification:1},s.components[`@ui/services`]={uses:282,files:125,props:{}},P={successToast:h,errorToast:v,warningToast:p,infoToast:d,loadingToast:y,successNotification:f,errorNotification:g,warningNotification:b,infoNotification:m},F=e=>()=>P[e](`${e}() example`),I=u({component:`MButton`,name:`@ui/services`,intro:`Click a button to fire it. Counts are calls in the product code. Warning, info and loading toasts are never used.`,sections:[{title:`Toasts`,items:[`successToast`,`errorToast`,`warningToast`,`infoToast`,`loadingToast`].map(e=>({label:`${e}()`,props:{variant:`default`,onClick:F(e)},slot:e.replace(`Toast`,``),count:N[e]}))},{title:`Notifications`,items:[`successNotification`,`errorNotification`,`warningNotification`,`infoNotification`].map(e=>({label:`${e}()`,props:{variant:`default`,onClick:F(e)},slot:e.replace(`Notification`,``),count:N[e]}))}]}),L=[`Playground`,`Toasts`,`ToastIsAnnounced`,`LoadingThenSuccess`,`Notifications`,`UpdateByKey`,`Placements`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    setup() {
      const toast = () => successToast(args.text, args.duration)
      const notify = () =>
        successNotification({ message: args.text, description: args.description, duration: args.duration, placement: args.placement })
      return { toast, notify }
    },
    template: \`
      <div class="sb-row" style="padding-top:60px">
        <MButton @click="toast">Show toast</MButton>
        <MButton variant="default" @click="notify">Show notification</MButton>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      return {
        success: () => successToast('Request INC-1042 saved'),
        error: () => errorToast('Could not assign technician: group is inactive'),
        warning: () => warningToast('Due date is outside business hours'),
        info: () => infoToast('3 new requests in your queue'),
        loading: () => loadingToast('Exporting 1,240 requests…'),
        clear: () => message.destroy(),
      }
    },
    template: \`
      <div class="sb-row" style="padding-top:60px">
        <MButton variant="success" @click="success">Success</MButton>
        <MButton variant="error" @click="error">Error</MButton>
        <MButton variant="default" @click="warning">Warning</MButton>
        <MButton variant="default" @click="info">Info</MButton>
        <MButton variant="default" @click="loading">Loading</MButton>
        <MButton variant="text" @click="clear">Clear all</MButton>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Success' }))
    await waitFor(() => expect(body.getByText('Request INC-1042 saved')).toBeVisible())
    await userEvent.click(canvas.getByRole('button', { name: 'Error' }))
    await waitFor(() => expect(body.getByText('Could not assign technician: group is inactive')).toBeVisible())
    await userEvent.click(canvas.getByRole('button', { name: 'Warning' }))
    await waitFor(() => expect(body.getByText('Due date is outside business hours')).toBeVisible())
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup: () => ({ show: () => infoToast('3 new requests in your queue') }),
    template: \`<div style="padding-top:60px"><MButton @click="show">Info toast</MButton></div>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Info toast' }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByRole('alert')).toHaveTextContent('3 new requests in your queue'))
  },
}`,...O.parameters?.docs?.source},description:{story:'Toast text gets `role="alert"` so screen readers announce it.',...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      const run = () => {
        loadingToast('Exporting 1,240 requests…')
        setTimeout(() => {
          message.destroy()
          successToast('Export ready: requests-2026-12-04.xlsx')
        }, 800)
      }
      return { run }
    },
    template: \`<div style="padding-top:60px"><MButton @click="run">Export to Excel</MButton></div>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Export to Excel' }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Exporting 1,240 requests…')).toBeVisible())
    await waitFor(() => expect(body.getByText('Export ready: requests-2026-12-04.xlsx')).toBeVisible(), { timeout: 3000 })
  },
}`,...k.parameters?.docs?.source},description:{story:`Loading toast stays (duration 0) until replaced; here it resolves to success.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      return {
        success: () =>
          successNotification({ message: 'Import complete', description: '250 users imported from users.csv. 3 rows were skipped.', duration: 0 }),
        error: () =>
          errorNotification({ message: 'Mail server unreachable', description: 'Could not connect to imap.example.com:993. Incoming email is paused.', duration: 0 }),
        warning: () =>
          warningNotification({ message: 'SLA at risk', description: 'INC-1042 breaches its resolution SLA in 45 minutes.', duration: 0 }),
        info: () =>
          infoNotification({ message: 'Maintenance tonight', description: 'ServiceOps will be read-only from 22:00 to 22:30 IST.', duration: 0 }),
        clear: () => notification.destroy(),
      }
    },
    template: \`
      <div class="sb-row">
        <MButton variant="success" @click="success">Success</MButton>
        <MButton variant="error" @click="error">Error</MButton>
        <MButton variant="default" @click="warning">Warning</MButton>
        <MButton variant="default" @click="info">Info</MButton>
        <MButton variant="text" @click="clear">Clear all</MButton>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await userEvent.click(canvas.getByRole('button', { name: 'Success' }))
    await waitFor(() => expect(body.getByText('Import complete')).toBeVisible())
    await waitFor(() => expect(body.getByText(/250 users imported/)).toBeVisible())
    await userEvent.click(canvas.getByRole('button', { name: 'Error' }))
    await waitFor(() => expect(body.getByText('Mail server unreachable')).toBeVisible())
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      const run = () => {
        infoNotification({ key: 'sync', message: 'Syncing Active Directory…', description: 'Started by Aarav Shah', duration: 0 })
        setTimeout(
          () => successNotification({ key: 'sync', message: 'Active Directory synced', description: '1,032 users, 48 groups updated', duration: 0 }),
          700,
        )
      }
      return { run }
    },
    template: \`<MButton @click="run">Sync now</MButton>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'Sync now' }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Syncing Active Directory…')).toBeVisible())
    await waitFor(() => expect(body.getByText('Active Directory synced')).toBeVisible(), { timeout: 3000 })
    await expect(document.querySelectorAll('.ant-notification-notice').length).toBe(1)
  },
}`,...j.parameters?.docs?.source},description:{story:"Same `key` updates the notification in place instead of stacking a second one.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      const show = (placement) =>
        infoNotification({ message: \`Placement: \${placement}\`, description: 'New comment on INC-1042 from Priya Nair.', placement, duration: 4 })
      return { show, list: ['topLeft', 'topRight', 'bottomLeft', 'bottomRight'] }
    },
    template: \`<div class="sb-row"><MButton v-for="p in list" :key="p" variant="default" @click="show(p)">{{ p }}</MButton></div>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: 'bottomRight' }))
    await waitFor(() => expect(document.querySelector('.ant-notification-bottomRight')).toBeTruthy())
  },
}`,...M.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`allVariants({
  component: 'MButton',
  name: '@ui/services',
  intro: 'Click a button to fire it. Counts are calls in the product code. Warning, info and loading toasts are never used.',
  sections: [
    {
      title: 'Toasts',
      items: ['successToast', 'errorToast', 'warningToast', 'infoToast', 'loadingToast'].map((f) => ({
        label: \`\${f}()\`, props: { variant: 'default', onClick: vsFire(f) }, slot: f.replace('Toast', ''), count: SERVICE_CALLS[f],
      })),
    },
    {
      title: 'Notifications',
      items: ['successNotification', 'errorNotification', 'warningNotification', 'infoNotification'].map((f) => ({
        label: \`\${f}()\`, props: { variant: 'default', onClick: vsFire(f) }, slot: f.replace('Notification', ''), count: SERVICE_CALLS[f],
      })),
    },
  ],
})`,...I.parameters?.docs?.source},description:{story:`One button per toast and notification type, with product call counts.`,...I.parameters?.docs?.description}}}}))();export{I as AllVariants,k as LoadingThenSuccess,A as Notifications,M as Placements,E as Playground,O as ToastIsAnnounced,D as Toasts,j as UpdateByKey,L as __namedExportsOrder,T as default};