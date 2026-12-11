import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{n as a,t as o}from"./_base-form-item-CXfgPu9x.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;e((()=>{n(),i(),a(),s(),t(),{fn:l,expect:u,userEvent:d,within:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m={title:`App Components/Forms/Form Item`,component:o,argTypes:{modelValue:{control:`text`,description:"`v-model`"},label:{control:`text`},rules:{control:`text`,description:`vee-validate rules string or object`},validationLabel:{control:`text`,description:"Name used in messages when it differs from `label`"},type:{control:`select`,options:[void 0,`text`,`textarea`,`password`,`number`]},inputType:{control:`text`,description:"Overrides `type` on the input"},mode:{control:`inline-radio`,options:[`aggressive`,`lazy`],description:"`aggressive` validates on every change"},immediate:{control:`boolean`,description:`Validate on mount`},hideMessage:{control:`boolean`,description:`Red border only, no message`},bordered:{control:`boolean`},placeholder:{control:`text`,description:`Forwarded to the input`},disabled:{control:`boolean`,description:`Forwarded to the input`},labelCol:{control:`object`},wrapperCol:{control:`object`},vid:{control:`text`},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},onBlur:{action:`blur`,table:{category:`Events`}},default:{control:!1,description:`Custom control instead of MInput`,table:{category:`Slots`}},"before-input":{control:!1,table:{category:`Slots`}},"after-input":{control:!1,table:{category:`Slots`}},prefix:{control:!1,description:`Forwarded to MInput`,table:{category:`Slots`}}},args:{modelValue:``,label:`Subject`,rules:`required|max:60`,placeholder:`Briefly describe the issue`,mode:`aggressive`,immediate:!1,hideMessage:!1,bordered:!0,disabled:!1,"onUpdate:modelValue":l()},render:e=>({components:{FlotoFormItem:o},setup(){return{args:e,value:r(e.modelValue)}},template:`
      <div style="width:420px">
        <FlotoForm :show-notification="false">
          <FlotoFormItem v-bind="args" v-model="value" />
          <template #submit><span /></template>
        </FlotoForm>
      </div>`}),parameters:{docs:{description:{component:'One validated field (`FlotoFormItem`): label, required mark (derived from\n`rules`), error message and — by default — an `MInput`. Put any other control\n(picker, date, switch) in the default slot and bind `v-model` on both. Rules\nare vee-validate strings (`"required|email|max:100"`) or objects. Must live in\na `FlotoForm` for submit-time validation; it also validates as you type.\nFor a display-only label/value pair use `FlotoFormItemReadOnly`.'}}}},h={},g={args:{modelValue:`Laptop battery drains in two hours`}},_={name:`Invalid on mount`,args:{immediate:!0}},v={name:`Hidden message`,args:{immediate:!0,hideMessage:!0}},y={args:{label:`Description`,type:`textarea`,rules:``,rows:4,placeholder:`Steps to reproduce…`}},b={args:{modelValue:`REQ-2201`,label:`Request ID`,disabled:!0,rules:``}},x={name:`With prefix icon`,render:()=>({components:{FlotoFormItem:o},setup:()=>({value:r(``)}),template:`
      <div style="width:420px">
        <FlotoFormItem v-model="value" label="Requester Email" rules="required|email" placeholder="name@example.com">
          <template #prefix><MIcon name="envelope" /></template>
        </FlotoFormItem>
      </div>`})},S={name:`Custom control (picker)`,render:()=>({components:{FlotoFormItem:o},setup:()=>({priority:r(void 0)}),template:`
      <div style="width:420px">
        <FlotoFormItem v-model="priority" label="Priority" rules="required" :immediate="true">
          <FlotoPriorityPicker v-model="priority" />
        </FlotoFormItem>
      </div>`})},C={name:`Validates while typing`,args:{rules:`required|max:10`},play:async({canvasElement:e})=>{let t=f(e).getByPlaceholderText(`Briefly describe the issue`);await d.type(t,`Printer jammed again`),await p(()=>u(e.querySelector(`.ant-form-item-explain-error`)).not.toBeNull()),await d.clear(t),await d.type(t,`Printer`),await p(()=>u(e.querySelector(`.ant-form-item-explain-error`)).toBeNull())}},w=c(m,`FlotoFormItem`,{only:[`type`,`size`,`disabled`,`readOnly`,`asInput`,`hideLabel`,`hideMessage`,`bordered`]}),T=[`Playground`,`Filled`,`InvalidOnMount`,`HiddenMessage`,`Textarea`,`Disabled`,`WithPrefix`,`CustomControl`,`ValidatesWhileTyping`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { modelValue: 'Laptop battery drains in two hours' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ name: 'Invalid on mount', args: { immediate: true } }`,..._.parameters?.docs?.source},description:{story:"`immediate` validates on mount, so the error shows right away.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ name: 'Hidden message', args: { immediate: true, hideMessage: true } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { label: 'Description', type: 'textarea', rules: '', rows: 4, placeholder: 'Steps to reproduce…' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { modelValue: 'REQ-2201', label: 'Request ID', disabled: true, rules: '' } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'With prefix icon',
  render: () => ({
    components: { FlotoFormItem },
    setup: () => ({ value: ref('') }),
    template: \`
      <div style="width:420px">
        <FlotoFormItem v-model="value" label="Requester Email" rules="required|email" placeholder="name@example.com">
          <template #prefix><MIcon name="envelope" /></template>
        </FlotoFormItem>
      </div>\`,
  }),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Custom control (picker)',
  render: () => ({
    components: { FlotoFormItem },
    setup: () => ({ priority: ref(undefined) }),
    template: \`
      <div style="width:420px">
        <FlotoFormItem v-model="priority" label="Priority" rules="required" :immediate="true">
          <FlotoPriorityPicker v-model="priority" />
        </FlotoFormItem>
      </div>\`,
  }),
}`,...S.parameters?.docs?.source},description:{story:`Any control can go in the default slot; validation still applies.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Validates while typing',
  args: { rules: 'required|max:10' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Briefly describe the issue')
    await userEvent.type(input, 'Printer jammed again')
    await waitFor(() => expect(canvasElement.querySelector('.ant-form-item-explain-error')).not.toBeNull())
    await userEvent.clear(input)
    await userEvent.type(input, 'Printer')
    await waitFor(() => expect(canvasElement.querySelector('.ant-form-item-explain-error')).toBeNull())
  },
}`,...C.parameters?.docs?.source},description:{story:`Typing past the max length shows the error; fixing it clears the error.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoFormItem', {
  only: ['type', 'size', 'disabled', 'readOnly', 'asInput', 'hideLabel', 'hideMessage', 'bordered'],
})`,...w.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...w.parameters?.docs?.description}}}}))();export{w as AllVariants,S as CustomControl,b as Disabled,g as Filled,v as HiddenMessage,_ as InvalidOnMount,h as Playground,y as Textarea,C as ValidatesWhileTyping,x as WithPrefix,T as __namedExportsOrder,m as default};