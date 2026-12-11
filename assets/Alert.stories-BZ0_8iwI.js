import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{t as r}from"./vue.esm-bundler-DNBgFaE9.js";import{i,n as a}from"./RulesView-F3JWwFS5.js";import{H as o,U as s}from"./suggested-BHE8RDF5.js";import{n as c,t as l}from"./VariantSheet-D-YiejSQ.js";import{n as u,t as d}from"./Alert-CCbsHCv1.js";var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;e((()=>{n(),a(),r(),c(),s(),u(),t(),{expect:f,userEvent:p,within:m,waitFor:h}=__STORYBOOK_MODULE_TEST__,g={title:`Components/Alert`,component:d,argTypes:{type:{control:`inline-radio`,options:[`success`,`info`,`warning`,`error`]},banner:{control:`boolean`,description:`Compact one-line strip; content goes in the default slot.`},showIcon:{control:`boolean`},closable:{control:`boolean`},message:{control:`text`,description:"Title (`message` slot).",table:{category:`Slots`}},description:{control:`text`,description:"Body text (`description` slot).",table:{category:`Slots`}},default:{control:!1,description:`Banner content.`,table:{category:`Slots`}},icon:{control:!1,description:`Replaces the type icon.`,table:{category:`Slots`}},"close-btn":{control:!1,description:`Replaces the × close icon.`,table:{category:`Slots`}},onClose:{action:`close`,table:{category:`Events`}}},args:{type:`warning`,banner:!1,showIcon:!0,closable:!0,message:`SLA at risk`,description:`INC-1042 "VPN disconnects every 10 minutes" breaches its resolution SLA in 45 minutes.`},render:e=>({components:{MAlert:d},setup:()=>({args:e}),template:`
      <div style="max-width:640px">
        <MAlert :type="args.type" :banner="args.banner" :show-icon="args.showIcon" :closable="args.closable">
          <template v-if="args.banner">{{ args.message }}</template>
          <template #message>{{ args.message }}</template>
          <template #description>{{ args.description }}</template>
        </MAlert>
      </div>`}),parameters:{docs:{description:{component:'An inline, persistent message inside a page or form: SLA breach warnings,\nimport errors, read-only notices. Use a **banner** for a one-line strip at the\ntop of a panel. For transient feedback after an action use a toast; for\nsomething that needs a decision use a modal / `confirm()`.\n\nDefaults to `type="success"`, `closable` and `showIcon` **on**. A non-banner\nalert always renders a description — when you don\'t pass the `description`\nslot it shows the placeholder text "Some description about the message", so\nalways fill it (or use `banner`).'}}}},_={},v=(e,t,n)=>`
  <div class="ant-modal sb-dialog" style="position:static;top:0;width:520px;max-width:100%;margin:0;padding:0">
    <div class="ant-modal-content">
      <div class="ant-modal-header"><div class="ant-modal-title">${e}</div></div>
      <div class="ant-modal-body">
        <div class="flex flex-col gap-2 mb-3">
          ${t.map(([e,t,n])=>`<div class="flex items-center justify-between border border-neutral-lighter rounded px-3 py-2"><span>${e}</span><span style="color:var(${n});font-size:12px">${t}</span></div>`).join(``)}
        </div>
        ${n}
      </div>
      <div class="ant-modal-footer"><div class="flex justify-end gap-2 w-full"><MButton variant="primary">Close</MButton></div></div>
    </div>
  </div>`,y={render:()=>({components:{MAlert:d},template:`
      <div class="sb-dialogs">
        ${v(`SSL certificate applied successfully.`,[[`Web Server`,`Success`,`--secondary-green`],[`RDP`,`Success`,`--secondary-green`]],`<MAlert type="success" banner :closable="false">SSL certificate applied successfully.</MAlert>`)}
        ${v(`SSL certificate applied to some services.`,[[`Web Server`,`Success`,`--secondary-green`],[`RDP`,`Failed`,`--secondary-red`]],`<MAlert type="warning" banner :closable="false">SSL certificate applied to some services.</MAlert>`)}
        ${v(`SSL certificate apply failed.`,[[`Web Server`,`Failed`,`--secondary-red`],[`RDP`,`Failed`,`--secondary-red`]],`<MAlert type="error" banner :closable="false">SSL certificate apply failed.</MAlert>`)}
        ${v(`Apply Status`,[[`Web Server`,`Pending`,`--neutral-regular`],[`RDP`,`Pending`,`--neutral-regular`]],`<MAlert type="info" banner :closable="false">This apply status is no longer available.</MAlert>`)}
      </div>`})},b={render:()=>({components:{MAlert:d},template:`
      <div class="sb-col">
        <MAlert type="error" banner :closable="false">Requests bulk operation failed because of error. <a href="javascript:;">View error details</a></MAlert>
        <MAlert type="warning" banner :closable="false">Change schedule conflict detected. <a href="javascript:;">Click here to view.</a></MAlert>
        <MAlert type="info" banner>Configure Security Questions?</MAlert>
        <MAlert type="success" banner :closable="false">SSL certificate applied successfully.</MAlert>
      </div>`})},x={render:()=>({components:{MAlert:d},template:`
      <div class="sb-col">
        <MAlert type="error" banner :show-icon="false" :closable="false">Requests bulk operation failed because of error. <a href="javascript:;">View error details</a></MAlert>
        <MAlert type="warning" banner :show-icon="false" :closable="false">SSL certificate applied to some services.</MAlert>
        <MAlert type="info" banner :show-icon="false" :closable="false">This apply status is no longer available.</MAlert>
        <MAlert type="success" banner :show-icon="false" :closable="false">SSL certificate applied successfully.</MAlert>
      </div>`})},S={render:()=>({components:{MAlert:d},template:`
      <div style="max-width:640px">
        <MAlert type="error" banner :closable="false">
          <template #icon><MIcon name="times-circle" /></template>
          <div>Attachment "network-diagram.vsdx" exceeds the 10 MB limit.</div>
        </MAlert>
      </div>`})},C={args:{type:`error`,message:`Could not save the change request`,description:`The change window you selected (Saturday 22:00 – Sunday 02:00) overlaps the blackout period defined for the Finance department, and the CAB approval from Ravi Kumar has expired. Pick another window or request a new approval before resubmitting. If you believe this is wrong, contact the Change Manager.`}},w={play:async({canvasElement:e})=>{let t=m(e);await h(()=>f(t.getByText(`SLA at risk`)).toBeVisible()),await p.click(e.querySelector(`.ant-alert-close-icon`)),await h(()=>f(t.queryByText(`SLA at risk`)).toBeNull())}},T=i(`Alert`),E=l({component:d,name:`MAlert`,slot:`Alert message`,base:{banner:!0},wrap:o(300),intro:`73 of 74 product alerts are banners; 54 are errors.`,sections:[{prop:`type`,default:`success`,values:[`success`,`info`,`warning`,`error`]},{prop:`banner`,hint:`off = message + description block`,default:`false`,values:[!0,!1]},{prop:`showIcon`,default:`true`,values:[!0,!1]},{prop:`closable`,default:`true`,values:[!0,!1]}]}),D=[`Playground`,`Types`,`Banner`,`WithoutIcon`,`CustomIcon`,`LongContent`,`Closable`,`Rules`,`AllVariants`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAlert },
    template: \`
      <div class="sb-dialogs">
        \${sslDialog('SSL certificate applied successfully.', [['Web Server', 'Success', '--secondary-green'], ['RDP', 'Success', '--secondary-green']],
          '<MAlert type="success" banner :closable="false">SSL certificate applied successfully.</MAlert>')}
        \${sslDialog('SSL certificate applied to some services.', [['Web Server', 'Success', '--secondary-green'], ['RDP', 'Failed', '--secondary-red']],
          '<MAlert type="warning" banner :closable="false">SSL certificate applied to some services.</MAlert>')}
        \${sslDialog('SSL certificate apply failed.', [['Web Server', 'Failed', '--secondary-red'], ['RDP', 'Failed', '--secondary-red']],
          '<MAlert type="error" banner :closable="false">SSL certificate apply failed.</MAlert>')}
        \${sslDialog('Apply Status', [['Web Server', 'Pending', '--neutral-regular'], ['RDP', 'Pending', '--neutral-regular']],
          '<MAlert type="info" banner :closable="false">This apply status is no longer available.</MAlert>')}
      </div>\`,
  }),
}`,...y.parameters?.docs?.source},description:{story:`The four types where the product really shows them: the SSL certificate "Apply Status" dialog (520 px).`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAlert },
    template: \`
      <div class="sb-col">
        <MAlert type="error" banner :closable="false">Requests bulk operation failed because of error. <a href="javascript:;">View error details</a></MAlert>
        <MAlert type="warning" banner :closable="false">Change schedule conflict detected. <a href="javascript:;">Click here to view.</a></MAlert>
        <MAlert type="info" banner>Configure Security Questions?</MAlert>
        <MAlert type="success" banner :closable="false">SSL certificate applied successfully.</MAlert>
      </div>\`,
  }),
}`,...b.parameters?.docs?.source},description:{story:`Full-width banners as the product shows them: above a list, on the dashboard, in a change.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAlert },
    template: \`
      <div class="sb-col">
        <MAlert type="error" banner :show-icon="false" :closable="false">Requests bulk operation failed because of error. <a href="javascript:;">View error details</a></MAlert>
        <MAlert type="warning" banner :show-icon="false" :closable="false">SSL certificate applied to some services.</MAlert>
        <MAlert type="info" banner :show-icon="false" :closable="false">This apply status is no longer available.</MAlert>
        <MAlert type="success" banner :show-icon="false" :closable="false">SSL certificate applied successfully.</MAlert>
      </div>\`,
  }),
}`,...x.parameters?.docs?.source},description:{story:`Without the icon (showIcon off), as the product does on the bulk-operation errors above lists (35 places).
CODE: today the text touches the left edge (the product banner has no left padding without its icon).
CODE SUGGESTED: a 16 px inset left and right, in line with the list cells below; keep this for banners directly above a list.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MAlert },
    template: \`
      <div style="max-width:640px">
        <MAlert type="error" banner :closable="false">
          <template #icon><MIcon name="times-circle" /></template>
          <div>Attachment "network-diagram.vsdx" exceeds the 10 MB limit.</div>
        </MAlert>
      </div>\`,
  }),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'error',
    message: 'Could not save the change request',
    description:
      'The change window you selected (Saturday 22:00 – Sunday 02:00) overlaps the blackout period defined for the Finance department, and the CAB approval from Ravi Kumar has expired. Pick another window or request a new approval before resubmitting. If you believe this is wrong, contact the Change Manager.',
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('SLA at risk')).toBeVisible())
    await userEvent.click(canvasElement.querySelector('.ant-alert-close-icon'))
    await waitFor(() => expect(canvas.queryByText('SLA at risk')).toBeNull())
  },
}`,...w.parameters?.docs?.source},description:{story:"Clicking × removes the alert and fires `close`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`rulesStory('Alert')`,...T.parameters?.docs?.source},description:{story:`Last on the page: which variant for which use case (CODE SUGGESTED; DEV SUGGESTED has its own page).`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`allVariants({
  component: MAlert,
  name: 'MAlert',
  slot: 'Alert message',
  base: { banner: true },
  wrap: box(300),
  intro: '73 of 74 product alerts are banners; 54 are errors.',
  sections: [
    { prop: 'type', default: 'success', values: ['success', 'info', 'warning', 'error'] },
    { prop: 'banner', hint: 'off = message + description block', default: 'false', values: [true, false] },
    { prop: 'showIcon', default: 'true', values: [true, false] },
    { prop: 'closable', default: 'true', values: [true, false] },
  ],
})`,...E.parameters?.docs?.source},description:{story:`Every type and option, with product usage.`,...E.parameters?.docs?.description}}}}))();export{E as AllVariants,b as Banner,w as Closable,S as CustomIcon,C as LongContent,_ as Playground,T as Rules,y as Types,x as WithoutIcon,D as __namedExportsOrder,g as default};