import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{N as r,it as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./ConfirmBtn-Dryetcmy.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{i as u,n as d}from"./RulesView-F3JWwFS5.js";import{B as f,U as p}from"./suggested-BHE8RDF5.js";import{n as m,t as h}from"./VariantSheet-D-YiejSQ.js";import{i as g,n as _}from"./_variant-items-BVap0D92.js";var v,y=e((()=>{o(),l(),o(),v=c(s)})),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{n(),d(),p(),y(),a(),m(),_(),t(),{fn:b,expect:x,userEvent:S,within:C,waitFor:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/ConfirmBtn`,component:v,argTypes:{placement:{control:`select`,options:[`top`,`topLeft`,`topRight`,`bottom`,`bottomLeft`,`bottomRight`,`left`,`leftTop`,`leftBottom`,`right`,`rightTop`,`rightBottom`]},okText:{control:`text`},cancelText:{control:`text`},okType:{control:`inline-radio`,options:[`danger`,`primary`,`default`],description:`Ant button type of the OK button.`},overlayStyle:{control:`object`},getPopupContainer:{control:!1},onConfirm:{action:`confirm`,table:{category:`Events`}},onCancel:{action:`cancel`,table:{category:`Events`}},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},default:{control:!1,description:`Trigger (default: red **Delete** button).`,table:{category:`Slots`}},title:{control:!1,description:`Question (default: "Are you sure?").`,table:{category:`Slots`}},icon:{control:!1,description:`Leading icon (default: warning circle).`,table:{category:`Slots`}}},args:{placement:`rightBottom`,okText:`Yes`,cancelText:`Cancel`,okType:`danger`,onConfirm:b(),onCancel:b()},render:e=>({components:{MConfirmBtn:v},setup:()=>({args:e,stage:f,key:()=>[e.placement,e.okText,e.cancelText,e.okType,JSON.stringify(e.overlayStyle||{})].join(`|`)}),template:`<div :style="stage"><MConfirmBtn :key="key()" v-bind="args" /></div>`}),parameters:{layout:`padded`,docs:{description:{component:'A button that asks "Are you sure?" in a small popover before a destructive or\nirreversible action (delete a ticket, remove a watcher, discard a draft). Emits\n`confirm` or `cancel`. For a confirmation that needs more explanation, use the\n`confirm()` dialog service instead (Feedback / Confirm dialog). The product\'s\n`FlotoDeleteBtn` wraps this component.'}}}},E={},D=()=>r(i(`MButton`),{variant:`default`},()=>`Delete`),O={args:{okText:`Delete`,placement:`bottomLeft`},render:e=>({components:{MConfirmBtn:v},setup:()=>({args:e}),template:`
      <div style="padding:8px 8px 160px">
        <MConfirmBtn v-bind="args">
          <template #title>
            <p class="m-0 font-semibold">Delete INC-1042?</p>
            <p class="m-0 text-neutral-light">"VPN disconnects every 10 minutes" will be moved to the archive.</p>
          </template>
          <MButton variant="default"><MIcon name="trash-alt" class="mr-2" />Delete Request</MButton>
        </MConfirmBtn>
      </div>`})},k={render:e=>({components:{MConfirmBtn:v},setup:()=>({args:e}),template:`
      <div class="sb-row" style="padding:8px 8px 140px">
        <span>Watcher: Priya Nair</span>
        <MConfirmBtn v-bind="args" ok-text="Remove">
          <template #title><p class="m-0">Remove this watcher?</p></template>
          <MButton variant="text" shape="circle" aria-label="Remove watcher"><MIcon name="times" /></MButton>
        </MConfirmBtn>
      </div>`})},A={play:async({canvasElement:e})=>{await S.click(C(e).getByRole(`button`,{name:/delete/i})),await w(()=>x(C(document.body).getByText(`Are you sure?`)).toBeVisible())}},j={play:async({canvasElement:e,args:t})=>{await S.click(C(e).getByRole(`button`,{name:/delete/i}));let n=C(document.body);await S.click(await n.findByRole(`button`,{name:`Yes`})),await x(t.onConfirm).toHaveBeenCalledTimes(1),await x(t.onCancel).not.toHaveBeenCalled()}},M={play:async({canvasElement:e,args:t})=>{await S.click(C(e).getByRole(`button`,{name:/delete/i}));let n=C(document.body);await S.click(await n.findByRole(`button`,{name:`Cancel`})),await x(t.onCancel).toHaveBeenCalledTimes(1),await x(t.onConfirm).not.toHaveBeenCalled()}},N=u(`ConfirmBtn`),P=h({component:v,name:`MConfirmBtn`,slot:D,sections:[g(`MConfirmBtn`,`okType`,[`danger`,`primary`,`default`],{default:`danger`}),g(`MConfirmBtn`,`placement`,[`rightBottom`,`top`,`topLeft`,`topRight`,`bottom`,`bottomLeft`,`bottomRight`,`left`,`leftTop`,`leftBottom`,`right`,`rightTop`],{default:`rightBottom`,hint:`where the confirm opens`}),g(`MConfirmBtn`,`disabled`,[!1,!0],{default:!1})]}),F=[`Playground`,`CustomTriggerAndTitle`,`IconTrigger`,`Open`,`ConfirmFlow`,`CancelFlow`,`Rules`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { okText: 'Delete', placement: 'bottomLeft' },
  render: (args) => ({
    components: { MConfirmBtn },
    setup: () => ({ args }),
    template: \`
      <div style="padding:8px 8px 160px">
        <MConfirmBtn v-bind="args">
          <template #title>
            <p class="m-0 font-semibold">Delete INC-1042?</p>
            <p class="m-0 text-neutral-light">"VPN disconnects every 10 minutes" will be moved to the archive.</p>
          </template>
          <MButton variant="default"><MIcon name="trash-alt" class="mr-2" />Delete Request</MButton>
        </MConfirmBtn>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source},description:{story:`MConfirmBtn options. Only the trigger is shown; the confirm opens on click.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MConfirmBtn },
    setup: () => ({ args }),
    template: \`
      <div class="sb-row" style="padding:8px 8px 140px">
        <span>Watcher: Priya Nair</span>
        <MConfirmBtn v-bind="args" ok-text="Remove">
          <template #title><p class="m-0">Remove this watcher?</p></template>
          <MButton variant="text" shape="circle" aria-label="Remove watcher"><MIcon name="times" /></MButton>
        </MConfirmBtn>
      </div>\`,
  }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /delete/i }))
    await waitFor(() => expect(within(document.body).getByText('Are you sure?')).toBeVisible())
  },
}`,...A.parameters?.docs?.source},description:{story:`Open the popover and see the question — it stays open for the screenshot.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /delete/i }))
    const body = within(document.body)
    await userEvent.click(await body.findByRole('button', { name: 'Yes' }))
    await expect(args.onConfirm).toHaveBeenCalledTimes(1)
    await expect(args.onCancel).not.toHaveBeenCalled()
  },
}`,...j.parameters?.docs?.source},description:{story:"Confirm flow: open → **Yes** → `confirm` fires and the popover closes.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /delete/i }))
    const body = within(document.body)
    await userEvent.click(await body.findByRole('button', { name: 'Cancel' }))
    await expect(args.onCancel).toHaveBeenCalledTimes(1)
    await expect(args.onConfirm).not.toHaveBeenCalled()
  },
}`,...M.parameters?.docs?.source},description:{story:"Cancel flow: open → **Cancel** → `cancel` fires, nothing is deleted.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`rulesStory('ConfirmBtn')`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`allVariants({
  component: MConfirmBtn,
  name: 'MConfirmBtn',
  slot: confirmTrigger,
  sections: [
    section('MConfirmBtn', 'okType', ['danger', 'primary', 'default'], { default: 'danger' }),
    section(
      'MConfirmBtn',
      'placement',
      ['rightBottom', 'top', 'topLeft', 'topRight', 'bottom', 'bottomLeft', 'bottomRight', 'left', 'leftTop', 'leftBottom', 'right', 'rightTop'],
      { default: 'rightBottom', hint: 'where the confirm opens' },
    ),
    section('MConfirmBtn', 'disabled', [false, true], { default: false }),
  ],
})`,...P.parameters?.docs?.source}}}}))();export{P as AllVariants,M as CancelFlow,j as ConfirmFlow,O as CustomTriggerAndTitle,k as IconTrigger,A as Open,E as Playground,N as Rules,F as __namedExportsOrder,T as default};