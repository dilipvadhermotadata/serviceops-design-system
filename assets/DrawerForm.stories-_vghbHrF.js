import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{cr as a,n as o,sr as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{a(),c(),a(),d=o(s)})),p,m,h,g,_,v,y,b,x,S,C,w,T,E;e((()=>{n(),i(),f(),l(),t(),{expect:p,fn:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`App Components/Data/Drawer Form`,component:d,argTypes:{open:{control:`boolean`,description:"Controlled open state (alternatively open via the `trigger` slot)."},width:{control:`text`,description:`Drawer width (px number or CSS string).`},onSubmit:{action:`submit`,table:{category:`Events`},description:`Form validated successfully.`},onCancel:{action:`cancel`,table:{category:`Events`},description:`Drawer closed without saving.`},onShow:{action:`show`,table:{category:`Events`}},trigger:{control:!1,table:{category:`Slots`},description:"`{ open, toggle }` — element that opens the drawer."},header:{control:!1,table:{category:`Slots`}},subtitle:{control:!1,table:{category:`Slots`}},default:{control:!1,table:{category:`Slots`},description:"Form fields. `{ submit }`"},actions:{control:!1,table:{category:`Slots`},description:"`{ submit, hide, validate, reset }`"}},args:{open:!1,width:`480px`,onSubmit:m(),onCancel:m(),onShow:m()},render:e=>({setup(){return{args:e,form:r({subject:``,requester:``,description:``})}},template:`
      <FlotoDrawerForm v-bind="args">
        <template #trigger="{ open }">
          <MButton id="open-drawer-btn" @click="open">New Incident</MButton>
        </template>
        <template #header>Log an Incident</template>
        <template #subtitle>Raised on behalf of a requester</template>
        <FlotoFormItem v-model="form.subject" label="Subject" rules="required" placeholder="e.g. VPN disconnects every 10 minutes" />
        <FlotoFormItem v-model="form.requester" label="Requester Email" rules="required|email" placeholder="name@example.com" />
        <FlotoFormItem v-model="form.description" label="Description" type="textarea" :rows="4" />
        <template #actions="{ submit, hide }">
          <MButton id="drawer-submit-btn" class="mr-2" @click="submit">Create</MButton>
          <MButton variant="default" @click="hide">Cancel</MButton>
        </template>
      </FlotoDrawerForm>`}),parameters:{docs:{description:{component:"`FlotoDrawerForm` is a `FlotoDrawer` wrapped in a validating `FlotoForm`:\n`submit` only fires once every `FlotoFormItem` rule passes. It is the default\ncreate/edit form of `FlotoCrudContainer`, and is used standalone for quick\nside-panel forms. For a full-page form use `FlotoForm` inside `FlotoFixedView`;\nfor a confirmation use `FlotoConfirmModal`."}}}},y=async e=>(await h.click(g(e).getByRole(`button`,{name:`New Incident`})),_(()=>{let e=document.querySelector(`.ant-drawer-open .ant-drawer-content`);return p(e).toBeTruthy(),p(g(e).getByText(`Log an Incident`)).toBeVisible(),e})),b={},x={args:{open:!0},play:async()=>{await _(()=>p(g(document.body).getByText(`Log an Incident`)).toBeVisible())}},S={args:{open:!0,width:`70%`}},C={play:async({canvasElement:e,args:t})=>{let n=await y(e),r=g(n);await h.click(r.getByRole(`button`,{name:`Create`})),await _(()=>p(n.querySelectorAll(`.ant-form-item-has-error, .ant-form-item-explain-error`).length).toBeGreaterThan(0)),await p(t.onSubmit).not.toHaveBeenCalled();let[i,a]=n.querySelectorAll(`input`);await h.type(i,`Outlook not syncing shared calendar`),await h.type(a,`priya.nair@example.com`),await h.click(r.getByRole(`button`,{name:`Create`})),await _(()=>p(t.onSubmit).toHaveBeenCalledTimes(1))}},w={play:async({canvasElement:e,args:t})=>{let n=await y(e);await h.click(g(n).getByRole(`button`,{name:`Cancel`})),await _(()=>p(t.onCancel).toHaveBeenCalled()),await _(()=>p(document.querySelector(`.ant-drawer-open`)).toBeNull())}},T=u(v,`FlotoDrawerForm`),E=[`Playground`,`OpenByProp`,`Wide`,`ValidateAndSubmit`,`CancelCloses`,`AllVariants`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { open: true },
  play: async () => {
    await waitFor(() => expect(within(document.body).getByText('Log an Incident')).toBeVisible())
  },
}`,...x.parameters?.docs?.source},description:{story:"Opened through the `open` prop instead of the trigger.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { open: true, width: '70%' } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const drawer = await openDrawer(canvasElement)
    const d = within(drawer)
    await userEvent.click(d.getByRole('button', { name: 'Create' }))
    await waitFor(() => expect(drawer.querySelectorAll('.ant-form-item-has-error, .ant-form-item-explain-error').length).toBeGreaterThan(0))
    await expect(args.onSubmit).not.toHaveBeenCalled()

    const [subject, email] = drawer.querySelectorAll('input')
    await userEvent.type(subject, 'Outlook not syncing shared calendar')
    await userEvent.type(email, 'priya.nair@example.com')
    await userEvent.click(d.getByRole('button', { name: 'Create' }))
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
  },
}`,...C.parameters?.docs?.source},description:{story:"Empty submit is blocked by validation; a valid form emits `submit`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const drawer = await openDrawer(canvasElement)
    await userEvent.click(within(drawer).getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(args.onCancel).toHaveBeenCalled())
    await waitFor(() => expect(document.querySelector('.ant-drawer-open')).toBeNull())
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDrawerForm')`,...T.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...T.parameters?.docs?.description}}}}))();export{T as AllVariants,w as CancelCloses,x as OpenByProp,b as Playground,C as ValidateAndSubmit,S as Wide,E as __namedExportsOrder,v as default};