import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{n as r,t as i,vo as a,yo as o}from"./iframe-Be0r8N0f.js";import{i as s,r as c,t as l}from"./AutoVariants-CdN6_Ohk.js";var u,d=e((()=>{o(),i(),o(),u=r(a)})),f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;e((()=>{n(),d(),c(),t(),{fn:f,expect:p,userEvent:m,within:h,waitFor:g}=__STORYBOOK_MODULE_TEST__,_={title:`App Components/Actions/Delete Button`,component:u,argTypes:{message:{control:`text`,description:`Popconfirm question (required)`},okText:{control:`text`,description:`Defaults to “Yes”`},cancelText:{control:`text`,description:`Defaults to “Cancel”`},placement:{control:`select`,options:[`top`,`topLeft`,`topRight`,`bottom`,`bottomLeft`,`bottomRight`,`left`,`right`]},maxWidth:{control:`text`,description:`Popconfirm max width (CSS)`},showTooltip:{control:`boolean`,description:`“Delete” tooltip on the button`},onlyIcon:{control:`boolean`,description:`Compact icon-only trigger`},size:{control:`inline-radio`,options:[`xs`,`sm`,`md`,`lg`,`xl`],description:`Icon size`},ariaLabel:{control:`text`},disabled:{control:`boolean`},border:{control:`boolean`,description:`Declared but unused by the markup`},onConfirm:{action:`confirm`,table:{category:`Events`}},onCancel:{action:`cancel`,table:{category:`Events`}},onTrigger:{action:`trigger`,table:{category:`Events`}},trigger:{control:!1,description:`Replaces the whole trigger`,table:{category:`Slots`}},default:{control:!1,description:`Replaces the icon/button inside the default link trigger`,table:{category:`Slots`}}},args:{message:`Are you sure you want to delete technician group “Field Support”?`,placement:`bottomRight`,showTooltip:!0,onlyIcon:!1,size:`md`,disabled:!1,onConfirm:f(),onCancel:f(),onTrigger:f()},render:e=>({components:{FlotoDeleteBtn:u},setup:()=>({args:e}),template:`<div style="padding:8px 0 0 360px"><FlotoDeleteBtn v-bind="args" /></div>`}),parameters:{docs:{description:{component:"Trash button with an inline popconfirm (`FlotoDeleteBtn`). Use it for\ndeleting one row or item in place; `confirm` fires only after the user says\nYes. For bulk or high-impact deletes use `FlotoConfirmModal`."}}}},v={},y={name:`Only icon`,args:{onlyIcon:!0,size:`lg`}},b={name:`No tooltip`,args:{showTooltip:!1}},x={args:{disabled:!0}},S={name:`In a table row`,render:()=>({components:{FlotoDeleteBtn:u},template:`
      <table style="width:560px">
        <tbody>
          <tr v-for="n in ['FIN-LT-0231', 'HR-DT-0112']" :key="n">
            <td class="py-2">{{ n }}</td><td>Windows 11 Enterprise</td>
            <td class="text-right"><FlotoDeleteBtn only-icon size="lg" :message="'Are you sure you want to delete endpoint ' + n + '?'" /></td>
          </tr>
        </tbody>
      </table>`})},C={name:`Custom trigger`,args:{okText:`Delete`,cancelText:`Keep`},render:e=>({components:{FlotoDeleteBtn:u},setup:()=>({args:e}),template:`
      <div style="padding-left:200px">
        <FlotoDeleteBtn v-bind="args" placement="bottom">
          <template #trigger><MButton variant="error">Delete group</MButton></template>
        </FlotoDeleteBtn>
      </div>`})},w={name:`Confirm flow`,play:async({canvasElement:e,args:t})=>{let n=h(e);await m.click(n.getByRole(`link`,{name:`Delete`}));let r=h(document.body);await g(()=>p(r.getByText(/Field Support/)).toBeVisible()),p(t.onConfirm).not.toHaveBeenCalled(),await m.click(r.getByRole(`button`,{name:`Yes`})),await g(()=>p(t.onConfirm).toHaveBeenCalledTimes(1))}},T={name:`Cancel flow`,play:async({canvasElement:e,args:t})=>{let n=h(e);await m.click(n.getByRole(`link`,{name:`Delete`}));let r=h(document.body);await g(()=>p(r.getByRole(`button`,{name:`Cancel`})).toBeVisible()),await m.click(r.getByRole(`button`,{name:`Cancel`})),await g(()=>p(t.onCancel).toHaveBeenCalled()),p(t.onConfirm).not.toHaveBeenCalled()}},E=l(_,`FlotoDeleteBtn`,{only:[`onlyIcon`,`size`,`showTooltip`,`border`,`disabled`],wrap:s()}),D=[`Playground`,`OnlyIcon`,`NoTooltip`,`Disabled`,`InTableRow`,`CustomTrigger`,`ConfirmFlow`,`CancelFlow`,`AllVariants`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ name: 'Only icon', args: { onlyIcon: true, size: 'lg' } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ name: 'No tooltip', args: { showTooltip: false } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'In a table row',
  render: () => ({
    components: { FlotoDeleteBtn },
    template: \`
      <table style="width:560px">
        <tbody>
          <tr v-for="n in ['FIN-LT-0231', 'HR-DT-0112']" :key="n">
            <td class="py-2">{{ n }}</td><td>Windows 11 Enterprise</td>
            <td class="text-right"><FlotoDeleteBtn only-icon size="lg" :message="'Are you sure you want to delete endpoint ' + n + '?'" /></td>
          </tr>
        </tbody>
      </table>\`,
  }),
}`,...S.parameters?.docs?.source},description:{story:"In a table row, as `FlotoComputerList` renders it.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Custom trigger',
  args: { okText: 'Delete', cancelText: 'Keep' },
  render: (args) => ({
    components: { FlotoDeleteBtn },
    setup: () => ({ args }),
    template: \`
      <div style="padding-left:200px">
        <FlotoDeleteBtn v-bind="args" placement="bottom">
          <template #trigger><MButton variant="error">Delete group</MButton></template>
        </FlotoDeleteBtn>
      </div>\`,
  }),
}`,...C.parameters?.docs?.source},description:{story:"Custom trigger via the `#trigger` slot, custom button labels.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Confirm flow',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('link', { name: 'Delete' }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText(/Field Support/)).toBeVisible())
    expect(args.onConfirm).not.toHaveBeenCalled()
    await userEvent.click(body.getByRole('button', { name: 'Yes' }))
    await waitFor(() => expect(args.onConfirm).toHaveBeenCalledTimes(1))
  },
}`,...w.parameters?.docs?.source},description:{story:"Click trash → popconfirm → Yes emits `confirm`.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Cancel flow',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('link', { name: 'Delete' }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByRole('button', { name: 'Cancel' })).toBeVisible())
    await userEvent.click(body.getByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(args.onCancel).toHaveBeenCalled())
    expect(args.onConfirm).not.toHaveBeenCalled()
  },
}`,...T.parameters?.docs?.source},description:{story:"Click trash → Cancel emits `cancel`, not `confirm`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDeleteBtn', {
  only: ['onlyIcon', 'size', 'showTooltip', 'border', 'disabled'],
  wrap: inline(),
})`,...E.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...E.parameters?.docs?.description}}}}))();export{E as AllVariants,T as CancelFlow,w as ConfirmFlow,C as CustomTrigger,x as Disabled,S as InTableRow,b as NoTooltip,y as OnlyIcon,v as Playground,D as __namedExportsOrder,_ as default};