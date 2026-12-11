import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{$n as r,er as i,n as a,t as o}from"./iframe-Be0r8N0f.js";import{r as s,t as c}from"./AutoVariants-CdN6_Ohk.js";var l,u=e((()=>{i(),o(),i(),l=a(r)})),d,f,p,m,h,g,_,v,y,b;e((()=>{n(),u(),s(),t(),{expect:d,within:f,waitFor:p}=__STORYBOOK_MODULE_TEST__,m={title:`App Components/Pickers/Avatar Name`,component:l,argTypes:{name:{control:`text`},avatar:{control:`text`,description:`Image URL; falls back to initials/icon.`},size:{control:`select`,options:[`small`,`default`,`large`,24,32]},useIcon:{control:`boolean`,description:"Ignore `avatar` and show the generic icon."},showTooltip:{control:`boolean`,description:`Tooltip with the full name (for long names).`},default:{control:!1,table:{category:`Slots`},description:`Trailing content, e.g. load indicator.`},"availability-status":{control:!1,table:{category:`Slots`}}},args:{name:`Priya Nair`,size:`small`,showTooltip:!1,useIcon:!1},render:e=>({components:{FlotoAvatarName:l},setup:()=>({args:e}),template:`<div style="width:260px"><FlotoAvatarName v-bind="args" /></div>`}),parameters:{docs:{description:{component:`\`FlotoAvatarName\` is the option row the user pickers (technician, requester,
email) render: avatar, name (ellipsised) and an optional trailing slot for a
load indicator. It is display-only — use the Technician or Requester Picker to
choose a person.`}}}},h={play:async({canvasElement:e})=>{await p(()=>d(f(e).getByText(`Priya Nair`)).toBeVisible())}},g={args:{useIcon:!0}},_={args:{name:`Fatima Al-Sayed (fatima.alsayed@example.com) — Network Operations`,showTooltip:!0}},v={render:e=>({components:{FlotoAvatarName:l},setup:()=>({args:e}),template:`
      <div style="width:260px">
        <FlotoAvatarName v-bind="args">
          <MTag variant="warning" :closable="false">3 open</MTag>
        </FlotoAvatarName>
      </div>`})},y=c(m,`FlotoAvatarName`),b=[`Default`,`IconOnly`,`LongNameWithTooltip`,`WithLoadIndicator`,`AllVariants`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(within(canvasElement).getByText('Priya Nair')).toBeVisible())
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { useIcon: true } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    name: 'Fatima Al-Sayed (fatima.alsayed@example.com) — Network Operations',
    showTooltip: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { FlotoAvatarName },
    setup: () => ({ args }),
    template: \`
      <div style="width:260px">
        <FlotoAvatarName v-bind="args">
          <MTag variant="warning" :closable="false">3 open</MTag>
        </FlotoAvatarName>
      </div>\`,
  }),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoAvatarName')`,...y.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...y.parameters?.docs?.description}}}}))();export{y as AllVariants,h as Default,g as IconOnly,_ as LongNameWithTooltip,v as WithLoadIndicator,b as __namedExportsOrder,m as default};