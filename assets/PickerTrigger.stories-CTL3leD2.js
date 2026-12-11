import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{bt as a,n as o,t as s,xt as c}from"./iframe-Be0r8N0f.js";import{n as l,t as u}from"./_base-priority-picker-DIl6sqOd.js";import{n as d,t as f}from"./_base-status-picker-CUC-2Dm7.js";import{n as p,t as m}from"./pickers-G7y9fAry.js";import{n as h,t as g}from"./picker-stores-CMW5HZHE.js";import{r as _,t as v}from"./AutoVariants-CdN6_Ohk.js";import{n as y,t as b}from"./_helpers-B_7--SD9.js";var x,S=e((()=>{c(),s(),c(),x=o(a)})),C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{n(),i(),S(),l(),d(),p(),g(),y(),_(),t(),{expect:C,userEvent:w,within:T,waitFor:E}=__STORYBOOK_MODULE_TEST__,D={title:`App Components/Pickers/Picker Trigger`,component:x,decorators:[h],parameters:{mockApi:m,docs:{description:{component:'`FlotoDropdownTrigger` is the labelled "icon + label + value" trigger used on\nticket detail headers and cards. It is not a picker on its own: pass it to a\npicker\'s `#trigger` slot (`v-bind="slotData"` gives it `currentItem` and\n`toggle`). The icon tile takes the selected option\'s colour. `compactView`\nshrinks it to an icon with a tooltip (Kanban cards).'}}},argTypes:{currentItem:{control:`object`,description:"Selected option `{ name|text, color }`."},lable:{control:`text`,description:"Field label above the value (prop name is spelled `lable`)."},iconName:{control:`text`},customIcon:{control:`boolean`,description:"Use the product `CustomIcon` set for `iconName`."},disabled:{control:`boolean`,description:`Hides the arrow and the pointer cursor.`},type:{control:`select`,options:[void 0,`secondary`]},useMargin:{control:`boolean`},compactView:{control:`boolean`},applyColorInCompactView:{control:`boolean`},showLableInCompactView:{control:`boolean`},required:{control:`boolean`,description:`Adds the required marker to the label.`},toggle:{control:!1},onColor:{action:`color`,table:{category:`Events`}}},args:{currentItem:{name:`High`,color:`#F26B3A`},lable:`Priority`,iconName:`priority`,customIcon:!0,toggle:()=>{}},render:e=>({components:{FlotoDropdownTrigger:x},setup:()=>({args:e}),template:`<div style="width:260px;display:flex"><FlotoDropdownTrigger v-bind="args" /></div>`})},O={},k={args:{type:`secondary`}},A={args:{required:!0,currentItem:{}}},j={args:{disabled:!0}},M={args:{compactView:!0,applyColorInCompactView:!0,showLableInCompactView:!0}},N={render:()=>({components:{FlotoDropdownTrigger:x,FlotoPriorityPicker:u,FlotoStatusPicker:f},setup(){return{priority:r(3),status:r(2)}},template:`
      <div style="display:flex;gap:16px;width:560px">
        <FlotoStatusPicker v-model="status" module-name="request" data-testid="status">
          <template #trigger="slotData">
            <FlotoDropdownTrigger v-bind="slotData" lable="Status" icon-name="vector" custom-icon />
          </template>
        </FlotoStatusPicker>
        <FlotoPriorityPicker v-model="priority">
          <template #trigger="slotData">
            <FlotoDropdownTrigger v-bind="slotData" lable="Priority" icon-name="priority" custom-icon />
          </template>
        </FlotoPriorityPicker>
      </div>`}),play:async({canvasElement:e})=>{let t=T(e);await E(()=>C(t.getByText(`In Progress`)).toBeVisible()),await w.click(t.getByText(`In Progress`)),await b(`Resolved`)}},P=v(D,`FlotoDropdownTrigger`),F=[`Default`,`Secondary`,`Required`,`Disabled`,`Compact`,`InPickers`,`AllVariants`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ args: { type: 'secondary' } }`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { required: true, currentItem: {} } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { compactView: true, applyColorInCompactView: true, showLableInCompactView: true },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { FlotoDropdownTrigger, FlotoPriorityPicker, FlotoStatusPicker },
    setup() {
      const priority = ref(3)
      const status = ref(2)
      return { priority, status }
    },
    template: \`
      <div style="display:flex;gap:16px;width:560px">
        <FlotoStatusPicker v-model="status" module-name="request" data-testid="status">
          <template #trigger="slotData">
            <FlotoDropdownTrigger v-bind="slotData" lable="Status" icon-name="vector" custom-icon />
          </template>
        </FlotoStatusPicker>
        <FlotoPriorityPicker v-model="priority">
          <template #trigger="slotData">
            <FlotoDropdownTrigger v-bind="slotData" lable="Priority" icon-name="priority" custom-icon />
          </template>
        </FlotoPriorityPicker>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('In Progress')).toBeVisible())
    await userEvent.click(canvas.getByText('In Progress'))
    await expectOption('Resolved')
  },
}`,...N.parameters?.docs?.source},description:{story:"The real usage: the trigger inside pickers' `#trigger` slot, as on a ticket header.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoDropdownTrigger')`,...P.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...P.parameters?.docs?.description}}}}))();export{P as AllVariants,M as Compact,O as Default,j as Disabled,N as InPickers,A as Required,k as Secondary,F as __namedExportsOrder,D as default};