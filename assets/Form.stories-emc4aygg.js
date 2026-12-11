import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{n as a,t as o}from"./_base-form-C7zhcDp7.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u,d,f,p,m,h,g,_,v,y,b;e((()=>{n(),i(),a(),s(),t(),{fn:l,expect:u,userEvent:d,within:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m={title:`App Components/Forms/Form`,component:o,argTypes:{layout:{control:`inline-radio`,options:[`vertical`,`horizontal`,`inline`]},showNotification:{control:`boolean`,description:`Error notification when validation fails`},onSubmit:{action:`submit`,description:`All fields valid`,table:{category:`Events`}},onReset:{action:`reset`,table:{category:`Events`}},default:{control:!1,description:`Fields`,table:{category:`Slots`}},submit:{control:!1,description:"Footer; receives `{ submit, reset, validate }`",table:{category:`Slots`}}},args:{layout:`vertical`,showNotification:!0,onSubmit:l(),onReset:l()},render:e=>({components:{FlotoForm:o},setup(){return{args:e,form:r({subject:``,email:``,description:``})}},template:`
      <div style="width:520px">
        <FlotoForm v-bind="args">
          <FlotoFormItem v-model="form.subject" label="Subject" rules="required|max:100" placeholder="Briefly describe the issue" />
          <FlotoFormItem v-model="form.email" label="Requester Email" rules="required|email" placeholder="name@example.com" />
          <FlotoFormItem v-model="form.description" label="Description" type="textarea" rows="3" placeholder="Steps to reproduce, error messages…" />
        </FlotoForm>
      </div>`}),parameters:{docs:{description:{component:"Validated form (`FlotoForm`): a vee-validate observer around `MForm`. Submit\nvalidates every `FlotoFormItem` inside and emits `submit` only when all pass;\notherwise an error notification is shown. A rapid double click submits once.\nEvery slot receives `{ validate, validateSilently, submit, reset }`; override\n`#submit` for your own buttons. Use this for any create/edit form; a plain\n`MForm` has no validation."}}}},h={},g={name:`Custom footer`,render:e=>({components:{FlotoForm:o},setup:()=>({args:e,form:r({name:`Network Team`,description:`Routers, switches, VPN`})}),template:`
      <div style="width:520px">
        <FlotoForm v-bind="args">
          <FlotoFormItem v-model="form.name" label="Group Name" rules="required" />
          <FlotoFormItem v-model="form.description" label="Description" />
          <template #submit="{ submit, reset }">
            <MDivider />
            <div class="flex justify-end gap-2">
              <MButton variant="default" @click="reset">Reset</MButton>
              <MButton @click="submit">Update Group</MButton>
            </div>
          </template>
        </FlotoForm>
      </div>`})},_={name:`Validation errors`,play:async({canvasElement:e,args:t})=>{let n=f(e);await d.click(n.getByRole(`button`,{name:`Submit`})),await p(()=>u(e.querySelectorAll(`.ant-form-item-explain-error`).length).toBeGreaterThan(0)),u(t.onSubmit).not.toHaveBeenCalled()}},v={name:`Successful submit`,play:async({canvasElement:e,args:t})=>{let n=f(e);await d.type(n.getByPlaceholderText(`Briefly describe the issue`),`Outlook keeps asking for password`),await d.type(n.getByPlaceholderText(`name@example.com`),`sofia.rossi@example.com`),await d.click(n.getByRole(`button`,{name:`Submit`})),await p(()=>u(t.onSubmit).toHaveBeenCalledTimes(1))}},y=c(m,`FlotoForm`),b=[`Playground`,`CustomFooter`,`ValidationErrors`,`SuccessfulSubmit`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Custom footer',
  render: (args) => ({
    components: { FlotoForm },
    setup: () => ({ args, form: ref({ name: 'Network Team', description: 'Routers, switches, VPN' }) }),
    template: \`
      <div style="width:520px">
        <FlotoForm v-bind="args">
          <FlotoFormItem v-model="form.name" label="Group Name" rules="required" />
          <FlotoFormItem v-model="form.description" label="Description" />
          <template #submit="{ submit, reset }">
            <MDivider />
            <div class="flex justify-end gap-2">
              <MButton variant="default" @click="reset">Reset</MButton>
              <MButton @click="submit">Update Group</MButton>
            </div>
          </template>
        </FlotoForm>
      </div>\`,
  }),
}`,...g.parameters?.docs?.source},description:{story:"Custom footer through `#submit`, using its `submit`/`reset` slot props.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Validation errors',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await waitFor(() => expect(canvasElement.querySelectorAll('.ant-form-item-explain-error').length).toBeGreaterThan(0))
    expect(args.onSubmit).not.toHaveBeenCalled()
  },
}`,..._.parameters?.docs?.source},description:{story:"Submitting empty shows field errors and does not emit `submit`.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Successful submit',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.type(canvas.getByPlaceholderText('Briefly describe the issue'), 'Outlook keeps asking for password')
    await userEvent.type(canvas.getByPlaceholderText('name@example.com'), 'sofia.rossi@example.com')
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }))
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
  },
}`,...v.parameters?.docs?.source},description:{story:"Filling the required fields and submitting emits `submit` once.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoForm')`,...y.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...y.parameters?.docs?.description}}}}))();export{y as AllVariants,g as CustomFooter,h as Playground,v as SuccessfulSubmit,_ as ValidationErrors,b as __namedExportsOrder,m as default};