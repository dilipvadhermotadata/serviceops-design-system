import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./_base-form-item-read-only-Bbis7T4T.js";import{r,t as i}from"./AutoVariants-CdN6_Ohk.js";var a,o,s,c,l,u,d;e((()=>{t(),r(),a={title:`App Components/Forms/Form Item Read Only`,component:n,argTypes:{label:{control:`text`},value:{control:`text`,description:`Default slot content`},default:{control:!1,description:`Value`,table:{category:`Slots`}}},args:{label:`Assigned Group`,value:`Network Team`},render:e=>({components:{FlotoFormItemReadOnly:n},setup:()=>({args:e}),template:`<div style="width:320px"><FlotoFormItemReadOnly :label="args.label">{{ args.value }}</FlotoFormItemReadOnly></div>`}),parameters:{docs:{description:{component:`Label + value laid out exactly like a form field, but not editable — for
view-mode details (execution logs, approval summaries) next to real fields.
Long values truncate. For an editable field use \`FlotoFormItem\`.`}}}},o={},s={name:`Detail row`,render:()=>({components:{FlotoFormItemReadOnly:n},template:`
      <div class="flex" style="width:820px">
        <FlotoFormItemReadOnly label="Start Time" class="px-2 w-1/4">04 Dec 2026, 09:12</FlotoFormItemReadOnly>
        <FlotoFormItemReadOnly label="End Time" class="px-2 w-1/4">04 Dec 2026, 09:13</FlotoFormItemReadOnly>
        <FlotoFormItemReadOnly label="Duration" class="px-2 w-1/4">48 sec</FlotoFormItemReadOnly>
        <FlotoFormItemReadOnly label="Status" class="px-2 w-1/4"><MTag :closable="false" color="green">Completed</MTag></FlotoFormItemReadOnly>
      </div>`})},c={name:`Long value`,args:{label:`Subject`,value:`Users in the Dubai branch cannot reach the SharePoint intranet over VPN since the firewall change on Monday`}},l={name:`Custom label slot`,render:()=>({components:{FlotoFormItemReadOnly:n},template:`
      <div style="width:320px">
        <FlotoFormItemReadOnly>
          <template #label><span class="inline-flex items-center gap-1"><MIcon name="lock" size="sm" /> Asset Tag</span></template>
          AST-00231
        </FlotoFormItemReadOnly>
      </div>`})},u=i(a,`FlotoFormItemReadOnly`),d=[`Playground`,`DetailRow`,`LongValue`,`CustomLabel`,`AllVariants`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Detail row',
  render: () => ({
    components: { FlotoFormItemReadOnly },
    template: \`
      <div class="flex" style="width:820px">
        <FlotoFormItemReadOnly label="Start Time" class="px-2 w-1/4">04 Dec 2026, 09:12</FlotoFormItemReadOnly>
        <FlotoFormItemReadOnly label="End Time" class="px-2 w-1/4">04 Dec 2026, 09:13</FlotoFormItemReadOnly>
        <FlotoFormItemReadOnly label="Duration" class="px-2 w-1/4">48 sec</FlotoFormItemReadOnly>
        <FlotoFormItemReadOnly label="Status" class="px-2 w-1/4"><MTag :closable="false" color="green">Completed</MTag></FlotoFormItemReadOnly>
      </div>\`,
  }),
}`,...s.parameters?.docs?.source},description:{story:`Execution log header row, as in the advanced workflow module.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Long value',
  args: {
    label: 'Subject',
    value: 'Users in the Dubai branch cannot reach the SharePoint intranet over VPN since the firewall change on Monday',
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Custom label slot',
  render: () => ({
    components: { FlotoFormItemReadOnly },
    template: \`
      <div style="width:320px">
        <FlotoFormItemReadOnly>
          <template #label><span class="inline-flex items-center gap-1"><MIcon name="lock" size="sm" /> Asset Tag</span></template>
          AST-00231
        </FlotoFormItemReadOnly>
      </div>\`,
  }),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoFormItemReadOnly')`,...u.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...u.parameters?.docs?.description}}}}))();export{u as AllVariants,l as CustomLabel,s as DetailRow,c as LongValue,o as Playground,d as __namedExportsOrder,a as default};