import{n as e,r as t}from"./rolldown-runtime-DAXXjFlN.js";import{n,t as r}from"./runtime-DMGRmVmg.js";import{At as i,Ot as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s}from"./validations-BvemWiu8.js";import{l as c,o as l}from"./services-BLcrZRI6.js";import{t as u}from"./foundations-B26BIlYt.js";import{n as d,t as f}from"./_base-page-header-B7p-FYhk.js";import{n as p,t as m}from"./_base-form-C7zhcDp7.js";import{n as h,t as g}from"./_base-form-item-CXfgPu9x.js";import{n as _,t as v}from"./_base-priority-picker-DIl6sqOd.js";import{n as y,t as b}from"./_base-status-picker-CUC-2Dm7.js";import{n as x,t as S}from"./_base-urgency-picker-C6P8q6EU.js";import{n as C,t as w}from"./_base-impact-picker-DJcqXMKI.js";import{n as T,t as E}from"./_base-technician-group-picker-CYf2EvhD.js";import{n as D,t as O}from"./_base-technician-picker-8mkTsdjO.js";import{n as k,t as A}from"./pickers-G7y9fAry.js";import{n as j,t as M}from"./picker-stores-CMW5HZHE.js";var N=t({CreateIncident:()=>H,Prefilled:()=>U,__namedExportsOrder:()=>W,default:()=>z}),P,F,I,L,R,z,B,V,H,U,W,G=e((()=>{r(),s(),o(),l(),d(),p(),h(),_(),y(),x(),C(),T(),D(),k(),M(),u(),n(),{fn:P,expect:F,userEvent:I,within:L,waitFor:R}=__STORYBOOK_MODULE_TEST__,z={title:`Patterns/Form Page`,component:m,tags:[`!autodocs`],decorators:[j],parameters:{layout:`fullscreen`,mockApi:A,controls:{disable:!0},docs:{description:{component:'A complete "Create Incident" page: `FlotoPageHeader` + `FlotoForm` with\n`FlotoFormItem` fields, ITSM pickers and the submit bar. `FlotoForm`\nvalidates every field (vee-validate) before emitting `submit`, and shows the\nstandard "Validation failed" notification when something is missing.'}}},args:{onSubmit:P(),onCancel:P()}},B=[[`INC-1031`,`VPN disconnects every 60 minutes after client update`,`Resolved`],[`INC-0988`,`Cannot reach intranet over VPN from home`,`Closed`],[`KB-112`,`How to reinstall the GlobalProtect VPN client`,`Article`]],V=(e={})=>({render:t=>({components:{FlotoPageHeader:f,FlotoForm:m,FlotoFormItem:g,FlotoPriorityPicker:v,FlotoStatusPicker:b,FlotoUrgencyPicker:S,FlotoImpactPicker:w,FlotoTechnicianGroupPicker:E,FlotoTechnicianPicker:O},setup(){let n=a({subject:``,description:``,priorityId:void 0,statusId:void 0,urgencyId:void 0,impactId:void 0,groupId:void 0,technicianId:void 0,...e}),r=i(!1);return{form:n,saving:r,onSubmit:()=>{r.value=!0,setTimeout(()=>{r.value=!1,c(`Incident INC-1042 created`),t.onSubmit({...n})},400)},args:t,similar:B}},template:`
      <div style="background:var(--page-background-color);min-height:100vh">
        <FlotoPageHeader title="Create Incident" back-link="/request" use-divider>
          <template #after-title>
            <span class="text-neutral-light" style="font-size:var(--text-caption)">Fields marked * are required</span>
          </template>
        </FlotoPageHeader>
        <div class="px-4 pb-4">
          <FlotoForm data-testid="incident-form" @submit="onSubmit">
            <MRow :gutter="24">
              <MCol :size="8">
                <MRow :gutter="16">
                  <MCol :size="12">
                    <FlotoFormItem v-model="form.subject" label="Subject" rules="required|max:200"
                                   placeholder="Short summary, e.g. VPN disconnects every hour" data-testid="subject" />
                  </MCol>
                  <MCol :size="12">
                    <FlotoFormItem v-model="form.description" label="Description" type="textarea" :rows="4"
                                   placeholder="What happened, since when, and who is affected?" />
                  </MCol>
                  <MCol :size="6">
                    <FlotoFormItem v-model="form.priorityId" label="Priority" rules="required">
                      <FlotoPriorityPicker v-model="form.priorityId" as-input placeholder="Select priority" />
                    </FlotoFormItem>
                  </MCol>
                  <MCol :size="6">
                    <FlotoFormItem v-model="form.statusId" label="Status">
                      <FlotoStatusPicker v-model="form.statusId" module-name="request" as-input />
                    </FlotoFormItem>
                  </MCol>
                  <MCol :size="6">
                    <FlotoFormItem v-model="form.urgencyId" label="Urgency">
                      <FlotoUrgencyPicker v-model="form.urgencyId" as-input />
                    </FlotoFormItem>
                  </MCol>
                  <MCol :size="6">
                    <FlotoFormItem v-model="form.impactId" label="Impact">
                      <FlotoImpactPicker v-model="form.impactId" as-input />
                    </FlotoFormItem>
                  </MCol>
                  <MCol :size="6">
                    <FlotoFormItem v-model="form.groupId" label="Technician Group">
                      <FlotoTechnicianGroupPicker v-model="form.groupId" />
                    </FlotoFormItem>
                  </MCol>
                  <MCol :size="6">
                    <FlotoFormItem v-model="form.technicianId" label="Assignee">
                      <FlotoTechnicianPicker v-model="form.technicianId" :group-id="form.groupId" as-input />
                    </FlotoFormItem>
                  </MCol>
                </MRow>
              </MCol>
              <MCol :size="4">
                <div class="fd-card" style="margin-top:22px;background:var(--detail-surface)">
                  <div class="font-600" style="font-size:var(--text-title);margin-bottom:4px">Similar requests</div>
                  <div class="text-neutral-light" style="font-size:var(--text-caption);margin-bottom:12px">Check these before raising a duplicate</div>
                  <div v-for="s in similar" :key="s[0]" style="padding:8px 0;border-top:1px solid var(--border-color)">
                    <div class="flex items-center gap-2" style="font-size:var(--text-caption)">
                      <span class="text-page-link font-500">{{ s[0] }}</span>
                      <span class="fd-pill">{{ s[2] }}</span>
                    </div>
                    <div style="font-size:var(--text-body);margin-top:2px">{{ s[1] }}</div>
                  </div>
                </div>
              </MCol>
            </MRow>
            <template #submit>
              <MDivider class="!my-3" />
              <div class="flex justify-end gap-2">
                <MButton variant="default" @click="args.onCancel()">Cancel</MButton>
                <MButton type="submit" :loading="saving" data-testid="create-btn">Create Incident</MButton>
              </div>
            </template>
          </FlotoForm>
        </div>
      </div>`})}),H={...V(),name:`Create Incident`,play:async({canvasElement:e,args:t,step:n})=>{let r=await L(e).findByTestId(`create-btn`);await n(`Submitting an empty form shows inline errors and does not submit`,async()=>{await I.click(r),await R(()=>F(e.querySelectorAll(`.ant-form-item-has-error`).length).toBeGreaterThanOrEqual(2),{timeout:4e3}),await F(t.onSubmit).not.toHaveBeenCalled()}),await n(`Fill the required fields and submit`,async()=>{let n=e.querySelector(`input[placeholder^="Short summary"]`);await I.type(n,`VPN disconnects every hour since client 4.2 update`);let i=[...e.querySelectorAll(`.ant-form-item`)].find(e=>e.textContent.includes(`Priority`)),a=i.querySelector(`input, .ant-select, [role="combobox"], .dropdown-trigger, .ant-input`)||i.querySelector(`.ant-form-item-control`);await I.click(a);let o=await L(document.body).findByText(`High`,{},{timeout:4e3});await I.click(o),await I.click(r),await R(()=>F(t.onSubmit).toHaveBeenCalledTimes(1),{timeout:4e3}),await F(t.onSubmit.mock.calls[0][0]).toMatchObject({priorityId:3})})}},U={...V({subject:`Outlook keeps asking for password on Finance laptops`,description:`Started after the MFA policy change on Monday. Affects 12 users in Finance.`,priorityId:3,statusId:2,urgencyId:3,impactId:3,groupId:1})},W=[`CreateIncident`,`Prefilled`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...page(),
  name: 'Create Incident',
  play: async ({ canvasElement, args, step }) => {
    const canvas = within(canvasElement)
    const submit = await canvas.findByTestId('create-btn')

    await step('Submitting an empty form shows inline errors and does not submit', async () => {
      await userEvent.click(submit)
      await waitFor(() => expect(canvasElement.querySelectorAll('.ant-form-item-has-error').length).toBeGreaterThanOrEqual(2), { timeout: 4000 })
      await expect(args.onSubmit).not.toHaveBeenCalled()
    })

    await step('Fill the required fields and submit', async () => {
      const subject = canvasElement.querySelector('input[placeholder^="Short summary"]')
      await userEvent.type(subject, 'VPN disconnects every hour since client 4.2 update')
      // Pick "High" in the priority picker (popup renders in document.body)
      const priorityItem = [...canvasElement.querySelectorAll('.ant-form-item')].find((n) => n.textContent.includes('Priority'))
      const trigger = priorityItem.querySelector('input, .ant-select, [role="combobox"], .dropdown-trigger, .ant-input') || priorityItem.querySelector('.ant-form-item-control')
      await userEvent.click(trigger)
      const body = within(document.body)
      const option = await body.findByText('High', {}, { timeout: 4000 })
      await userEvent.click(option)
      await userEvent.click(submit)
      await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1), { timeout: 4000 })
      await expect(args.onSubmit.mock.calls[0][0]).toMatchObject({ priorityId: 3 })
    })
  },
}`,...H.parameters?.docs?.source},description:{story:`The complete page, empty — ready to fill in.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...page({
    subject: 'Outlook keeps asking for password on Finance laptops',
    description: 'Started after the MFA policy change on Monday. Affects 12 users in Finance.',
    priorityId: 3,
    statusId: 2,
    urgencyId: 3,
    impactId: 3,
    groupId: 1,
  }),
}`,...U.parameters?.docs?.source},description:{story:`Editing an existing ticket: the same form, pre-filled.`,...U.parameters?.docs?.description}}}}));G();export{H as CreateIncident,U as Prefilled,W as __namedExportsOrder,z as default,G as n,N as t};