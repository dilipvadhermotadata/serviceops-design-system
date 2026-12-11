import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{n as r,t as i,vt as a,yt as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{o(),i(),o(),l=r(a)})),d,f,p,m,h,g,_,v,y,b,x;e((()=>{n(),u(),s(),t(),{expect:d,within:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m={title:`App Components/Pickers/Trigger View`,component:l,argTypes:{lable:{control:`text`,description:"Field label (prop name is spelled `lable`)."},value:{control:`text`},iconName:{control:`text`},customIcon:{control:`boolean`},type:{control:`select`,options:[void 0,`secondary`]},lableSlot:{name:`lable`,control:!1,table:{category:`Slots`}},valueSlot:{name:`value`,control:!1,table:{category:`Slots`}}},args:{lable:`Requester`,value:`Priya Nair`,iconName:`user`},render:e=>({components:{FlotoTriggerView:l},setup:()=>({args:e}),template:`<div style="width:260px;display:flex"><FlotoTriggerView v-bind="args" /></div>`}),parameters:{docs:{description:{component:`\`TriggerView\` is the read-only twin of the Picker Trigger: the same
"icon + label + value" layout for a field that cannot be changed (no arrow,
no click). Use it next to Picker Triggers on a detail header so read-only
fields line up; use the Picker Trigger when the value is editable.`}}}},h={play:async({canvasElement:e})=>{let t=f(e);await p(()=>d(t.getByText(`Requester`)).toBeVisible()),await p(()=>d(t.getByText(`Priya Nair`)).toBeVisible())}},g={args:{type:`secondary`}},_={args:{iconName:void 0}},v={args:{lable:`Department`,value:`Information Technology — Infrastructure & Cloud Operations`}},y={render:e=>({components:{FlotoTriggerView:l},setup:()=>({args:e}),template:`
      <div style="width:260px;display:flex">
        <FlotoTriggerView v-bind="args" lable="Due By">
          <template #value><span class="text-secondary-red">Overdue by 2 hours</span></template>
        </FlotoTriggerView>
      </div>`}),args:{iconName:`clock`}},b=c(m,`FlotoTriggerView`),x=[`Default`,`Secondary`,`WithoutIcon`,`LongValue`,`CustomValueSlot`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('Requester')).toBeVisible())
    await waitFor(() => expect(canvas.getByText('Priya Nair')).toBeVisible())
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { type: 'secondary' } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { iconName: undefined } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    lable: 'Department',
    value: 'Information Technology — Infrastructure & Cloud Operations',
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FlotoTriggerView },
    setup: () => ({ args }),
    template: \`
      <div style="width:260px;display:flex">
        <FlotoTriggerView v-bind="args" lable="Due By">
          <template #value><span class="text-secondary-red">Overdue by 2 hours</span></template>
        </FlotoTriggerView>
      </div>\`,
  }),
  args: { iconName: 'clock' },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoTriggerView')`,...b.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...b.parameters?.docs?.description}}}}))();export{b as AllVariants,y as CustomValueSlot,h as Default,v as LongValue,g as Secondary,_ as WithoutIcon,x as __namedExportsOrder,m as default};