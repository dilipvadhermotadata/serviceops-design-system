import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{To as a,n as o,t as s,wo as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{a(),s(),a(),d=o(c)})),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;e((()=>{n(),i(),f(),l(),t(),{fn:p,expect:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`App Components/Feedback & Loading/Confirm Modal`,component:d,argTypes:{modelValue:{control:`boolean`,description:"Visibility (`v-model`)"},processing:{control:`boolean`,description:`Spinner on Yes and hides No while the action runs`},noIconShadow:{control:`boolean`},icon:{control:!1,description:`Left icon column`,table:{category:`Slots`}},message:{control:!1,description:`Message column`,table:{category:`Slots`}},actions:{control:!1,description:"Replaces the footer; receives `{ success, cancel, processing }`",table:{category:`Slots`}},trigger:{control:!1,description:"Optional trigger; receives `{ open }`",table:{category:`Slots`}},onConfirm:{action:`confirm`,table:{category:`Events`}},onCancel:{action:`cancel`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}}},args:{modelValue:!1,processing:!1,noIconShadow:!1,onConfirm:p(),onCancel:p()},render:e=>({components:{FlotoConfirmModal:d},setup(){return{args:e,open:r(e.modelValue)}},template:`
      <div>
        <MButton variant="error" @click="open = true">Delete 3 requests</MButton>
        <FlotoConfirmModal v-bind="args" v-model="open">
          <template #icon><MIcon name="trash-alt" class="w-full text-secondary-red" size="2x" /></template>
          <template #message>Are you sure you want to delete 3 requests? This cannot be undone.</template>
        </FlotoConfirmModal>
      </div>`}),parameters:{docs:{description:{component:"Centered Yes/No modal for destructive or irreversible actions that deserve a\nfull stop (bulk delete, restore a workflow version, archive). Control it with\n`v-model` (or `:open`). For a single-row delete next to the item, prefer the\nlighter popconfirm in `FlotoDeleteBtn`."}}}},y={},b={args:{modelValue:!0}},x={args:{modelValue:!0,processing:!0}},S={render:()=>({components:{FlotoConfirmModal:d},setup:()=>({open:r(!0)}),template:`
      <FlotoConfirmModal v-model="open">
        <template #icon><MIcon name="undo-alt" class="w-full text-primary" size="2x" /></template>
        <template #message>Restore workflow “Auto-assign P1 incidents” to version 4? The current draft will be replaced.</template>
      </FlotoConfirmModal>`})},C={name:`Custom actions`,render:()=>({components:{FlotoConfirmModal:d},setup:()=>({open:r(!0)}),template:`
      <FlotoConfirmModal v-model="open">
        <template #icon><MIcon name="archive" class="w-full text-secondary-orange" size="2x" /></template>
        <template #message>Archive technician Daniel Brooks? Open tickets stay assigned.</template>
        <template #actions="{ cancel }">
          <MButton variant="default" class="mx-1" @click="open = false">Keep active</MButton>
          <MButton @click="open = false">Archive</MButton>
        </template>
      </FlotoConfirmModal>`})},w={name:`Confirm flow`,play:async({canvasElement:e,args:t})=>{let n=g(e);await h.click(n.getByRole(`button`,{name:/Delete 3 requests/}));let r=g(document.body);await _(()=>m(r.getByText(/cannot be undone/)).toBeVisible()),await h.click(document.getElementById(`yes-btn`)),await _(()=>m(t.onConfirm).toHaveBeenCalled()),await _(()=>m(r.queryByText(/cannot be undone/)).not.toBeVisible())}},T={name:`Cancel flow`,play:async({canvasElement:e,args:t})=>{let n=g(e);await h.click(n.getByRole(`button`,{name:/Delete 3 requests/})),await _(()=>m(document.getElementById(`no-btn`)).toBeVisible()),await h.click(document.getElementById(`no-btn`)),await _(()=>m(t.onCancel).toHaveBeenCalled()),m(t.onConfirm).not.toHaveBeenCalled()}},E=u(v,`FlotoConfirmModal`,{only:[`danger`,`noIconShadow`,`preventAutoCloseOnConfirm`,`processing`],intro:`Each sample shows the confirm trigger; click one to compare. Grey chip = uses in the product code, red = never used.`}),D=[`Playground`,`Open`,`Processing`,`Restore`,`CustomActions`,`ConfirmFlow`,`CancelFlow`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { modelValue: true } }`,...b.parameters?.docs?.source},description:{story:`Opened on load.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { modelValue: true, processing: true } }`,...x.parameters?.docs?.source},description:{story:"`processing` shows a loading Yes button and hides No.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { FlotoConfirmModal },
    setup: () => ({ open: ref(true) }),
    template: \`
      <FlotoConfirmModal v-model="open">
        <template #icon><MIcon name="undo-alt" class="w-full text-primary" size="2x" /></template>
        <template #message>Restore workflow “Auto-assign P1 incidents” to version 4? The current draft will be replaced.</template>
      </FlotoConfirmModal>\`,
  }),
}`,...S.parameters?.docs?.source},description:{story:`Non-destructive confirmation (restore a workflow version).`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Custom actions',
  render: () => ({
    components: { FlotoConfirmModal },
    setup: () => ({ open: ref(true) }),
    template: \`
      <FlotoConfirmModal v-model="open">
        <template #icon><MIcon name="archive" class="w-full text-secondary-orange" size="2x" /></template>
        <template #message>Archive technician Daniel Brooks? Open tickets stay assigned.</template>
        <template #actions="{ cancel }">
          <MButton variant="default" class="mx-1" @click="open = false">Keep active</MButton>
          <MButton @click="open = false">Archive</MButton>
        </template>
      </FlotoConfirmModal>\`,
  }),
}`,...C.parameters?.docs?.source},description:{story:"`#actions` slot replaces the default Yes/No footer.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: 'Confirm flow',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /Delete 3 requests/ }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText(/cannot be undone/)).toBeVisible())
    await userEvent.click(document.getElementById('yes-btn'))
    await waitFor(() => expect(args.onConfirm).toHaveBeenCalled())
    await waitFor(() => expect(body.queryByText(/cannot be undone/)).not.toBeVisible())
  },
}`,...w.parameters?.docs?.source},description:{story:"Open → Yes emits `confirm` and closes.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: 'Cancel flow',
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: /Delete 3 requests/ }))
    await waitFor(() => expect(document.getElementById('no-btn')).toBeVisible())
    await userEvent.click(document.getElementById('no-btn'))
    await waitFor(() => expect(args.onCancel).toHaveBeenCalled())
    expect(args.onConfirm).not.toHaveBeenCalled()
  },
}`,...T.parameters?.docs?.source},description:{story:"Open → No emits `cancel`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoConfirmModal', {
  only: ['danger', 'noIconShadow', 'preventAutoCloseOnConfirm', 'processing'],
  intro: 'Each sample shows the confirm trigger; click one to compare. Grey chip = uses in the product code, red = never used.',
})`,...E.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...E.parameters?.docs?.description}}}}))();export{E as AllVariants,T as CancelFlow,w as ConfirmFlow,C as CustomActions,b as Open,y as Playground,x as Processing,S as Restore,D as __namedExportsOrder,v as default};