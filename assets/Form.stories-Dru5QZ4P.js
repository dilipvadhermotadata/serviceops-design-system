import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,Ot as a,it as o,t as s}from"./vue.esm-bundler-DNBgFaE9.js";import{i as c,n as l,r as u,t as d}from"./FormItem-Cza09QwG.js";import{n as f,t as p}from"./iframe-Be0r8N0f.js";import{n as m,r as h,t as g}from"./VariantSheet-D-YiejSQ.js";import{n as _,t as v}from"./_known-ant-warnings-CQOMnDpo.js";import{a as y,i as b,n as x}from"./_variant-items-BVap0D92.js";var S,C=e((()=>{c(),p(),c(),S=f(u)})),w,T=e((()=>{l(),p(),l(),w=f(d)})),E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;e((()=>{n(),s(),C(),T(),v(),m(),x(),t(),{fn:E,expect:D,userEvent:O,within:k,waitFor:A}=__STORYBOOK_MODULE_TEST__,_(),j=[{value:`low`,text:`Low`},{value:`medium`,text:`Medium`},{value:`high`,text:`High`},{value:`urgent`,text:`Urgent`}],M=[{value:`network`,text:`Network`},{value:`hardware`,text:`Hardware`},{value:`software`,text:`Software`},{value:`access`,text:`Access Management`}],N=e=>t=>t!=null&&String(t).trim()!==``||`${e} is required`,P=e=>!e||/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)||`Enter a valid email address`,F=(e,t)=>n=>!n||String(n).length>=t||`${e} must be at least ${t} characters`,I={title:`Components/Form`,component:S,subcomponents:{MFormItem:w},argTypes:{layout:{control:`inline-radio`,options:[`vertical`,`horizontal`,`inline`],description:`Label position. Read once when the form mounts.`},submitText:{control:`text`},allowReset:{control:`boolean`,description:`Show the Reset button next to Submit.`},resetText:{control:`text`},loading:{control:`boolean`,description:`Spinner on the Submit button.`},hideRequiredMark:{control:`boolean`,description:"Declared; Ant renders marks from each `MFormItem`."},prefixCls:{control:`text`,table:{defaultValue:{summary:`ant-form`}}},onSubmit:{action:`submit`,table:{category:`Events`}},onReset:{action:`reset`,table:{category:`Events`}},default:{control:!1,description:`Form items.`,table:{category:`Slots`}},submit:{control:!1,description:"`{ reset }` — replaces the whole Submit / Reset row.",table:{category:`Slots`}},reset:{control:!1,description:`Replaces only the Reset button.`,table:{category:`Slots`}}},args:{layout:`vertical`,submitText:`Submit`,allowReset:!0,resetText:`Reset`,loading:!1,onSubmit:E(),onReset:E()},render:e=>({components:{MForm:S,MFormItem:w},setup(){return{args:e,form:a({subject:`Outlook keeps asking for password`,requester:`priya.nair@example.com`,priority:`medium`}),PRIORITY_OPTIONS:j}},template:`
      <div style="max-width:560px">
        <MForm :key="args.layout" v-bind="args">
          <MFormItem label="Subject"><MInput v-model="form.subject" /></MFormItem>
          <MFormItem label="Requester email"><MInput v-model="form.requester" /></MFormItem>
          <MFormItem label="Priority"><MSelect v-model:value="form.priority" :options="PRIORITY_OPTIONS" /></MFormItem>
          <MFormItem label="Notes" :required="false"><MInput type="textarea" :rows="3" placeholder="Optional" /></MFormItem>
        </MForm>
      </div>`}),parameters:{docs:{description:{component:'`MForm` lays out fields and renders the submit / reset row; `MFormItem` gives\neach field its label, required mark and help / error text. Neither validates\non its own: the product wraps them in **FlotoForm / FlotoFormItem**, which add\nvee-validate (`VForm` / `VField`). Use those in product screens; use `MForm`\ndirectly only for simple, non-validated layouts.\n\nNote: `MFormItem` is **required by default** (`required: true`) — pass\n`:required="false"` for optional fields. `layout` is read once on mount.'}}}},L={},R=()=>i(w,{label:`Subject`},{default:()=>i(o(`MInput`),{placeholder:`Short summary`})}),z=h(`MFormItem`),B={render:()=>({components:{MForm:S,MFormItem:w},setup:()=>({PRIORITY_OPTIONS:j}),template:`
      <div class="sb-col" style="max-width:640px">
        <div class="sb-label">Vertical (default) — label above field</div>
        <div class="sb-frame">
          <MForm layout="vertical">
            <MFormItem label="Subject"><MInput placeholder="Short summary of the issue" /></MFormItem>
            <MFormItem label="Priority"><MSelect :options="PRIORITY_OPTIONS" placeholder="Select priority" /></MFormItem>
          </MForm>
        </div>
        <div class="sb-label">Horizontal — label 25%, field 75%</div>
        <div class="sb-frame">
          <MForm layout="horizontal">
            <MFormItem label="Subject"><MInput placeholder="Short summary of the issue" /></MFormItem>
            <MFormItem label="Priority"><MSelect :options="PRIORITY_OPTIONS" placeholder="Select priority" /></MFormItem>
          </MForm>
        </div>
      </div>`})},V={render:()=>({components:{MForm:S,MFormItem:w},template:`
      <div style="max-width:480px">
        <MForm>
          <MFormItem label="Required (default)"><MInput placeholder="Subject" /></MFormItem>
          <MFormItem label="Optional" :required="false"><MInput placeholder="Reference number" /></MFormItem>
          <MFormItem label="With colon" colon :required="false"><MInput placeholder="Asset tag" /></MFormItem>
          <MFormItem :required="false">
            <template #label>
              <span>Custom label slot</span>
              <MTooltip title="Shown to the requester on the portal"><MIcon name="info-circle" class="ml-1 text-neutral-light" /></MTooltip>
            </template>
            <MInput placeholder="Display name" />
          </MFormItem>
          <template #submit><span /></template>
        </MForm>
      </div>`})},H={render:()=>({components:{MForm:S,MFormItem:w},template:`
      <div style="max-width:480px">
        <MForm>
          <MFormItem label="Error" validate-status="error" error="Subject is required" has-feedback><MInput /></MFormItem>
          <MFormItem label="Warning" validate-status="warning" error="This email is not in the user directory" has-feedback><MInput model-value="j.doe@contractor.io" /></MFormItem>
          <MFormItem label="Success" validate-status="success" has-feedback><MInput model-value="INC-1042" /></MFormItem>
          <MFormItem label="Validating" validate-status="validating" error="Checking for duplicate tickets…" has-feedback><MInput model-value="VPN not connecting" /></MFormItem>
          <template #submit><span /></template>
        </MForm>
      </div>`})},U={render:e=>({components:{MForm:S,MFormItem:w},setup:()=>({args:e}),template:`
      <div style="max-width:480px">
        <MForm @submit="args.onSubmit">
          <MFormItem label="Reason for closing"><MInput type="textarea" :rows="3" /></MFormItem>
          <template #submit="{ reset }">
            <div class="flex justify-end gap-2">
              <MButton variant="default" @click="reset">Cancel</MButton>
              <MButton type="submit">Close Ticket</MButton>
            </div>
          </template>
        </MForm>
      </div>`})},W={args:{loading:!0,submitText:`Saving`}},G={render:e=>({components:{MForm:S,MFormItem:w},setup(){let t=r(null);return{args:e,rules:{subject:e=>N(`Subject`)(e)===!0?F(`Subject`,5)(e):N(`Subject`)(e),requester:e=>N(`Requester email`)(e)===!0?P(e):N(`Requester email`)(e),priority:N(`Priority`),category:N(`Category`),description:N(`Description`)},onSubmit:(n,r)=>n().then(n=>{n.valid&&(t.value={...r},e.onSubmit(r))}),submitted:t,PRIORITY_OPTIONS:j,CATEGORY_OPTIONS:M}},template:`
      <div style="max-width:640px">
        <h4 class="mb-4">New Incident</h4>
        <VForm as="div" v-slot="{ validate, values, resetForm }">
          <MForm submit-text="Create Incident" allow-reset reset-text="Clear" @submit="onSubmit(validate, values)" @reset="resetForm(); submitted = null">
            <VField name="subject" label="Subject" :rules="rules.subject" v-slot="{ value, handleChange, handleBlur, errorMessage }">
              <MFormItem label="Subject" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                <MInput :model-value="value" placeholder="e.g. VPN disconnects every 10 minutes" @update:model-value="handleChange" @blur="handleBlur" />
              </MFormItem>
            </VField>
            <VField name="requester" label="Requester email" :rules="rules.requester" v-slot="{ value, handleChange, handleBlur, errorMessage }">
              <MFormItem label="Requester email" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                <MInput :model-value="value" placeholder="name@company.com" @update:model-value="handleChange" @blur="handleBlur" />
              </MFormItem>
            </VField>
            <MRow :gutter="16">
              <MCol :span="12">
                <VField name="priority" label="Priority" :rules="rules.priority" v-slot="{ value, handleChange, errorMessage }">
                  <MFormItem label="Priority" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                    <MSelect :value="value" :options="PRIORITY_OPTIONS" placeholder="Select priority" @update:value="handleChange" />
                  </MFormItem>
                </VField>
              </MCol>
              <MCol :span="12">
                <VField name="category" label="Category" :rules="rules.category" v-slot="{ value, handleChange, errorMessage }">
                  <MFormItem label="Category" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                    <MSelect :value="value" :options="CATEGORY_OPTIONS" placeholder="Select category" @update:value="handleChange" />
                  </MFormItem>
                </VField>
              </MCol>
            </MRow>
            <VField name="description" label="Description" :rules="rules.description" v-slot="{ value, handleChange, handleBlur, errorMessage }">
              <MFormItem label="Description" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                <MInput type="textarea" :rows="4" :model-value="value" placeholder="What happened, when, and who is affected?" @update:model-value="handleChange" @blur="handleBlur" />
              </MFormItem>
            </VField>
            <VField name="watchers" v-slot="{ value, handleChange }">
              <MFormItem label="Notify (CC)" :required="false">
                <MInput :model-value="value" placeholder="Optional — comma-separated emails" @update:model-value="handleChange" />
              </MFormItem>
            </VField>
          </MForm>
        </VForm>
        <MAlert v-if="submitted" type="success" :closable="false" class="mt-4">
          <template #message>Incident created</template>
          <template #description>{{ submitted.subject }}</template>
        </MAlert>
      </div>`})},K={...G,play:async({canvasElement:e,args:t})=>{let n=k(e);await O.click(n.getByRole(`button`,{name:`Create Incident`}));for(let e of[`Subject is required`,`Requester email is required`,`Priority is required`,`Category is required`,`Description is required`])await A(()=>D(n.getByText(e)).toBeVisible());await D(t.onSubmit).not.toHaveBeenCalled();let r=e.querySelectorAll(`input.ant-input`);await O.type(r[1],`priya.nair@`),await O.click(n.getByRole(`button`,{name:`Create Incident`})),await A(()=>D(n.getByText(`Enter a valid email address`)).toBeVisible())}},q={...G,play:async({canvasElement:e,args:t})=>{let n=k(e),r=k(document.body),i=e.querySelectorAll(`input.ant-input`);await O.type(i[0],`VPN disconnects every 10 minutes`),await O.type(i[1],`priya.nair@example.com`);let a=e.querySelectorAll(`.ant-select-selector`);await O.click(a[0]),await O.click(await r.findByText(`High`,{selector:`.ant-select-item-option-content`})),await O.click(a[1]),await O.click(await r.findByText(`Network`,{selector:`.ant-select-item-option-content`})),await O.type(e.querySelector(`textarea`),`Since this morning the GlobalProtect client drops the tunnel. Affects the Pune office.`),await O.click(n.getByRole(`button`,{name:`Create Incident`})),await A(()=>D(t.onSubmit).toHaveBeenCalledTimes(1)),await D(t.onSubmit.mock.calls[0][0]).toMatchObject({subject:`VPN disconnects every 10 minutes`,priority:`high`,category:`network`}),await A(()=>D(n.getByText(`Incident created`)).toBeVisible())}},J=g({component:S,name:`MForm`,slot:R,wrap:y(380),sections:[b(`MForm`,`layout`,[`vertical`,`horizontal`,`inline`],{default:`vertical`}),b(`MForm`,`hideRequiredMark`,[!1,!0],{default:!1}),b(`MForm`,`allowReset`,[!1,!0],{default:!1}),b(`MForm`,`loading`,[!1,!0],{default:!1}),{...b(`MFormItem`,`validateStatus`,[`(none)`,`success`,`warning`,`error`,`validating`],{title:`MFormItem validateStatus`,default:`(none)`,itemProps:e=>e===`(none)`?{}:{validateStatus:e,error:e===`error`?`Subject is required`:void 0,hasFeedback:!0}}),component:w,props:{label:`Subject`},slot:()=>i(o(`MInput`),{placeholder:`Short summary`}),wrap:y(260),hint:`MFormItem: ${z.uses} uses`},{...b(`MFormItem`,`required`,[!0,!1],{default:!0}),component:w,props:{label:`Subject`},slot:()=>i(o(`MInput`),{placeholder:`Short summary`}),wrap:y(260)}]}),Y=[`Playground`,`Layouts`,`LabelsAndRequiredMarks`,`ValidationStates`,`CustomSubmitRow`,`Submitting`,`NewIncident`,`NewIncidentValidation`,`NewIncidentSubmit`,`AllVariants`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MForm, MFormItem },
    setup: () => ({ PRIORITY_OPTIONS }),
    template: \`
      <div class="sb-col" style="max-width:640px">
        <div class="sb-label">Vertical (default) — label above field</div>
        <div class="sb-frame">
          <MForm layout="vertical">
            <MFormItem label="Subject"><MInput placeholder="Short summary of the issue" /></MFormItem>
            <MFormItem label="Priority"><MSelect :options="PRIORITY_OPTIONS" placeholder="Select priority" /></MFormItem>
          </MForm>
        </div>
        <div class="sb-label">Horizontal — label 25%, field 75%</div>
        <div class="sb-frame">
          <MForm layout="horizontal">
            <MFormItem label="Subject"><MInput placeholder="Short summary of the issue" /></MFormItem>
            <MFormItem label="Priority"><MSelect :options="PRIORITY_OPTIONS" placeholder="Select priority" /></MFormItem>
          </MForm>
        </div>
      </div>\`,
  }),
}`,...B.parameters?.docs?.source},description:{story:`MForm layouts and options, plus MFormItem states, with product usage.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MForm, MFormItem },
    template: \`
      <div style="max-width:480px">
        <MForm>
          <MFormItem label="Required (default)"><MInput placeholder="Subject" /></MFormItem>
          <MFormItem label="Optional" :required="false"><MInput placeholder="Reference number" /></MFormItem>
          <MFormItem label="With colon" colon :required="false"><MInput placeholder="Asset tag" /></MFormItem>
          <MFormItem :required="false">
            <template #label>
              <span>Custom label slot</span>
              <MTooltip title="Shown to the requester on the portal"><MIcon name="info-circle" class="ml-1 text-neutral-light" /></MTooltip>
            </template>
            <MInput placeholder="Display name" />
          </MFormItem>
          <template #submit><span /></template>
        </MForm>
      </div>\`,
  }),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MForm, MFormItem },
    template: \`
      <div style="max-width:480px">
        <MForm>
          <MFormItem label="Error" validate-status="error" error="Subject is required" has-feedback><MInput /></MFormItem>
          <MFormItem label="Warning" validate-status="warning" error="This email is not in the user directory" has-feedback><MInput model-value="j.doe@contractor.io" /></MFormItem>
          <MFormItem label="Success" validate-status="success" has-feedback><MInput model-value="INC-1042" /></MFormItem>
          <MFormItem label="Validating" validate-status="validating" error="Checking for duplicate tickets…" has-feedback><MInput model-value="VPN not connecting" /></MFormItem>
          <template #submit><span /></template>
        </MForm>
      </div>\`,
  }),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MForm, MFormItem },
    setup: () => ({ args }),
    template: \`
      <div style="max-width:480px">
        <MForm @submit="args.onSubmit">
          <MFormItem label="Reason for closing"><MInput type="textarea" :rows="3" /></MFormItem>
          <template #submit="{ reset }">
            <div class="flex justify-end gap-2">
              <MButton variant="default" @click="reset">Cancel</MButton>
              <MButton type="submit">Close Ticket</MButton>
            </div>
          </template>
        </MForm>
      </div>\`,
  }),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{ args: { loading: true, submitText: 'Saving' } }`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MForm, MFormItem },
    setup() {
      const submitted = ref(null)
      const rules = {
        subject: (v) => required('Subject')(v) === true ? minLength('Subject', 5)(v) : required('Subject')(v),
        requester: (v) => required('Requester email')(v) === true ? email(v) : required('Requester email')(v),
        priority: required('Priority'),
        category: required('Category'),
        description: required('Description'),
      }
      const onSubmit = (validate, values) =>
        validate().then((r) => {
          if (r.valid) {
            submitted.value = { ...values }
            args.onSubmit(values)
          }
        })
      return { args, rules, onSubmit, submitted, PRIORITY_OPTIONS, CATEGORY_OPTIONS }
    },
    template: \`
      <div style="max-width:640px">
        <h4 class="mb-4">New Incident</h4>
        <VForm as="div" v-slot="{ validate, values, resetForm }">
          <MForm submit-text="Create Incident" allow-reset reset-text="Clear" @submit="onSubmit(validate, values)" @reset="resetForm(); submitted = null">
            <VField name="subject" label="Subject" :rules="rules.subject" v-slot="{ value, handleChange, handleBlur, errorMessage }">
              <MFormItem label="Subject" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                <MInput :model-value="value" placeholder="e.g. VPN disconnects every 10 minutes" @update:model-value="handleChange" @blur="handleBlur" />
              </MFormItem>
            </VField>
            <VField name="requester" label="Requester email" :rules="rules.requester" v-slot="{ value, handleChange, handleBlur, errorMessage }">
              <MFormItem label="Requester email" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                <MInput :model-value="value" placeholder="name@company.com" @update:model-value="handleChange" @blur="handleBlur" />
              </MFormItem>
            </VField>
            <MRow :gutter="16">
              <MCol :span="12">
                <VField name="priority" label="Priority" :rules="rules.priority" v-slot="{ value, handleChange, errorMessage }">
                  <MFormItem label="Priority" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                    <MSelect :value="value" :options="PRIORITY_OPTIONS" placeholder="Select priority" @update:value="handleChange" />
                  </MFormItem>
                </VField>
              </MCol>
              <MCol :span="12">
                <VField name="category" label="Category" :rules="rules.category" v-slot="{ value, handleChange, errorMessage }">
                  <MFormItem label="Category" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                    <MSelect :value="value" :options="CATEGORY_OPTIONS" placeholder="Select category" @update:value="handleChange" />
                  </MFormItem>
                </VField>
              </MCol>
            </MRow>
            <VField name="description" label="Description" :rules="rules.description" v-slot="{ value, handleChange, handleBlur, errorMessage }">
              <MFormItem label="Description" :error="errorMessage" :validate-status="errorMessage ? 'error' : ''">
                <MInput type="textarea" :rows="4" :model-value="value" placeholder="What happened, when, and who is affected?" @update:model-value="handleChange" @blur="handleBlur" />
              </MFormItem>
            </VField>
            <VField name="watchers" v-slot="{ value, handleChange }">
              <MFormItem label="Notify (CC)" :required="false">
                <MInput :model-value="value" placeholder="Optional — comma-separated emails" @update:model-value="handleChange" />
              </MFormItem>
            </VField>
          </MForm>
        </VForm>
        <MAlert v-if="submitted" type="success" :closable="false" class="mt-4">
          <template #message>Incident created</template>
          <template #description>{{ submitted.subject }}</template>
        </MAlert>
      </div>\`,
  }),
}`,...G.parameters?.docs?.source},description:{story:"A realistic **New Incident** form, validated with vee-validate the same way\n`FlotoForm` does it (`VForm` + `VField` → `MFormItem :error`).",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...NewIncident,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Create Incident' }))
    for (const msg of ['Subject is required', 'Requester email is required', 'Priority is required', 'Category is required', 'Description is required']) {
      await waitFor(() => expect(canvas.getByText(msg)).toBeVisible())
    }
    await expect(args.onSubmit).not.toHaveBeenCalled()

    // Fixing a field with a bad value swaps the message.
    const inputs = canvasElement.querySelectorAll('input.ant-input')
    await userEvent.type(inputs[1], 'priya.nair@')
    await userEvent.click(canvas.getByRole('button', { name: 'Create Incident' }))
    await waitFor(() => expect(canvas.getByText('Enter a valid email address')).toBeVisible())
  },
}`,...K.parameters?.docs?.source},description:{story:`Submitting the empty form shows an error under every required field.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  ...NewIncident,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    const inputs = canvasElement.querySelectorAll('input.ant-input')
    await userEvent.type(inputs[0], 'VPN disconnects every 10 minutes')
    await userEvent.type(inputs[1], 'priya.nair@example.com')

    const selects = canvasElement.querySelectorAll('.ant-select-selector')
    await userEvent.click(selects[0])
    await userEvent.click(await body.findByText('High', { selector: '.ant-select-item-option-content' }))
    await userEvent.click(selects[1])
    await userEvent.click(await body.findByText('Network', { selector: '.ant-select-item-option-content' }))

    await userEvent.type(canvasElement.querySelector('textarea'), 'Since this morning the GlobalProtect client drops the tunnel. Affects the Pune office.')
    await userEvent.click(canvas.getByRole('button', { name: 'Create Incident' }))
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
    await expect(args.onSubmit.mock.calls[0][0]).toMatchObject({ subject: 'VPN disconnects every 10 minutes', priority: 'high', category: 'network' })
    await waitFor(() => expect(canvas.getByText('Incident created')).toBeVisible())
  },
}`,...q.parameters?.docs?.source},description:{story:`Filling every required field and submitting creates the incident.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`allVariants({
  component: MForm,
  name: 'MForm',
  slot: formSlot,
  wrap: width(380),
  sections: [
    section('MForm', 'layout', ['vertical', 'horizontal', 'inline'], { default: 'vertical' }),
    section('MForm', 'hideRequiredMark', [false, true], { default: false }),
    section('MForm', 'allowReset', [false, true], { default: false }),
    section('MForm', 'loading', [false, true], { default: false }),
    {
      ...section('MFormItem', 'validateStatus', ['(none)', 'success', 'warning', 'error', 'validating'], {
        title: 'MFormItem validateStatus',
        default: '(none)',
        itemProps: (v) => (v === '(none)' ? {} : { validateStatus: v, error: v === 'error' ? 'Subject is required' : undefined, hasFeedback: true }),
      }),
      component: MFormItem,
      props: { label: 'Subject' },
      slot: () => hVs(rcVs('MInput'), { placeholder: 'Short summary' }),
      wrap: width(260),
      hint: \`MFormItem: \${fi.uses} uses\`,
    },
    {
      ...section('MFormItem', 'required', [true, false], { default: true }),
      component: MFormItem,
      props: { label: 'Subject' },
      slot: () => hVs(rcVs('MInput'), { placeholder: 'Short summary' }),
      wrap: width(260),
    },
  ],
})`,...J.parameters?.docs?.source}}}}))();export{J as AllVariants,U as CustomSubmitRow,V as LabelsAndRequiredMarks,B as Layouts,G as NewIncident,q as NewIncidentSubmit,K as NewIncidentValidation,L as Playground,W as Submitting,H as ValidationStates,Y as __namedExportsOrder,I as default};