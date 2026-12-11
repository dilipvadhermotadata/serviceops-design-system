import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{A as r,N as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./Tooltip-Cy04PwLu.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{n as u}from"./usage-H7nv_HUo.js";import{B as d,U as f,V as p}from"./suggested-BHE8RDF5.js";import{n as m,t as h}from"./VariantSheet-D-YiejSQ.js";import{n as g,t as _}from"./Button-B4tzpuDt.js";var v,y=e((()=>{o(),l(),o(),v=c(s)})),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;e((()=>{n(),a(),m(),f(),y(),g(),t(),{expect:b,userEvent:x,within:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/Tooltip`,component:v,argTypes:{placement:{control:`select`,options:[void 0,`top`,`topLeft`,`topRight`,`bottom`,`bottomLeft`,`bottomRight`,`left`,`leftTop`,`leftBottom`,`right`,`rightTop`,`rightBottom`],description:"Ant default: `top`"},trigger:{control:`inline-radio`,options:[void 0,`hover`,`click`,`focus`],description:"Ant default: `hover`"},disabled:{control:`boolean`,description:`Never show (read once at mount)`,table:{defaultValue:{summary:`false`}}},mouseEnterDelay:{control:`number`},mouseLeaveDelay:{control:`number`},overlayClassName:{control:`text`},overlayStyle:{control:`object`},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},default:{control:`text`,description:`Tooltip text`,table:{category:`Slots`}},triggerSlot:{name:`trigger`,control:!1,description:"Element the tooltip attaches to. Receives `{ show, hide, toggle }`.",table:{category:`Slots`}}},args:{placement:`top`,disabled:!1,default:`Assign to me`},render:e=>({components:{MTooltip:v,MButton:_},setup:()=>({args:e,stage:d}),template:`
      <div :style="stage">
        <MTooltip :key="String(args.disabled) + args.trigger + args.placement" v-bind="args">
          <template #trigger><MButton variant="default" shape="circle" aria-label="Assign to me"><MIcon name="user-check" /></MButton></template>
          {{ args.default }}
        </MTooltip>
      </div>`}),parameters:{docs:{description:{component:"A short, plain-text hint shown on hover/focus — icon-button labels,\ntruncated text, why an action is disabled. The **default slot is the tooltip\ntext** and the `#trigger` slot is the element it attaches to.\nFor interactive or rich content use `MPopover`."}}}},T={},E={render:()=>({components:{MTooltip:v,MButton:_},setup:()=>({placements:[`topLeft`,`top`,`topRight`,`left`,`right`,`bottomLeft`,`bottom`,`bottomRight`]}),template:`
      <div style="padding:60px 120px;display:grid;grid-template-columns:repeat(4,110px);gap:12px">
        <MTooltip v-for="p in placements" :key="p" :placement="p">
          <template #trigger><MButton variant="default" block>{{ p }}</MButton></template>
          {{ p }}
        </MTooltip>
      </div>`})},D={render:()=>({components:{MTooltip:v},template:`
      <div style="padding:100px 20px 20px">
        <MTooltip :overlay-style="{ maxWidth: '320px' }">
          <template #trigger>
            <div style="width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" tabindex="0">
              INC-1045: Payroll database running slow during month-end batch processing for all regions
            </div>
          </template>
          INC-1045: Payroll database running slow during month-end batch processing for all regions — impacting Finance in Ahmedabad, London and New York.
        </MTooltip>
      </div>`})},O={render:()=>({components:{MTooltip:v,MButton:_},template:`
      <div style="padding:80px 160px">
        <MTooltip>
          <template #trigger>
            <span data-testid="disabled-wrapper" style="display:inline-block;cursor:not-allowed">
              <MButton disabled style="pointer-events:none">Close Request</MButton>
            </span>
          </template>
          Resolve all open tasks before closing this request
        </MTooltip>
      </div>`}),play:async({canvasElement:e})=>{let t=S(e);await x.hover(t.getByTestId(`disabled-wrapper`)),await C(()=>b(S(document.body).getByRole(`tooltip`)).toHaveTextContent(/Resolve all open tasks/))}},k={args:{disabled:!0,default:`You should never see this`}},A={args:{trigger:`click`,default:`Opened on click`}},j={play:async({canvasElement:e})=>{let t=S(e),n=S(document.body),r=t.getByRole(`button`,{name:/assign to me/i});await x.hover(r),await C(()=>b(n.getByRole(`tooltip`)).toHaveTextContent(`Assign to me`)),await x.unhover(r),await C(()=>b(n.queryByRole(`tooltip`)).toBeNull(),{timeout:3e3})}},M=r({inheritAttrs:!1,setup:(e,{attrs:t})=>()=>i(v,t,{trigger:()=>i(_,{variant:`default`,size:`small`},()=>`Hover`),default:()=>`Tooltip text`})}),N=[`top`,`topLeft`,`topRight`,`bottom`,`bottomLeft`,`bottomRight`,`left`,`leftTop`,`leftBottom`,`right`,`rightTop`,`rightBottom`],P=h({component:M,name:`MTooltip`,intro:`Placements are opened automatically. 846 of 1,061 product tooltips use the default placement (top).`,sections:[{prop:`placement`,default:`top`,values:N,wrap:p(`hover`,`48px 64px`)},{prop:`trigger`,default:`hover`,values:[`hover`,`click`,`focus`]},{title:`States`,items:[{label:`disabled`,props:{disabled:!0},count:u.components.MTooltip?.props.disabled?.[`(dynamic)`]??0}]}]}),F=[`Playground`,`Placements`,`LongText`,`OnDisabledButton`,`Disabled`,`ClickTrigger`,`HoverBehaviour`,`AllVariants`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTooltip, MButton },
    setup: () => ({ placements: ['topLeft', 'top', 'topRight', 'left', 'right', 'bottomLeft', 'bottom', 'bottomRight'] }),
    template: \`
      <div style="padding:60px 120px;display:grid;grid-template-columns:repeat(4,110px);gap:12px">
        <MTooltip v-for="p in placements" :key="p" :placement="p">
          <template #trigger><MButton variant="default" block>{{ p }}</MButton></template>
          {{ p }}
        </MTooltip>
      </div>\`,
  }),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTooltip },
    template: \`
      <div style="padding:100px 20px 20px">
        <MTooltip :overlay-style="{ maxWidth: '320px' }">
          <template #trigger>
            <div style="width:220px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" tabindex="0">
              INC-1045: Payroll database running slow during month-end batch processing for all regions
            </div>
          </template>
          INC-1045: Payroll database running slow during month-end batch processing for all regions — impacting Finance in Ahmedabad, London and New York.
        </MTooltip>
      </div>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:`Truncated ticket subject with the full text in a tooltip.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MTooltip, MButton },
    template: \`
      <div style="padding:80px 160px">
        <MTooltip>
          <template #trigger>
            <span data-testid="disabled-wrapper" style="display:inline-block;cursor:not-allowed">
              <MButton disabled style="pointer-events:none">Close Request</MButton>
            </span>
          </template>
          Resolve all open tasks before closing this request
        </MTooltip>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.hover(canvas.getByTestId('disabled-wrapper'))
    await waitFor(() => expect(within(document.body).getByRole('tooltip')).toHaveTextContent(/Resolve all open tasks/))
  },
}`,...O.parameters?.docs?.source},description:{story:"Disabled buttons don't fire mouse events, so wrap them in a `span` and attach\nthe tooltip to the wrapper to explain *why* the action is unavailable.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { disabled: true, default: 'You should never see this' },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { trigger: 'click', default: 'Opened on click' },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    const button = canvas.getByRole('button', { name: /assign to me/i })
    await userEvent.hover(button)
    await waitFor(() => expect(body.getByRole('tooltip')).toHaveTextContent('Assign to me'))
    await userEvent.unhover(button)
    await waitFor(() => expect(body.queryByRole('tooltip')).toBeNull(), { timeout: 3000 })
  },
}`,...j.parameters?.docs?.source},description:{story:`Interaction: hovering the icon button shows the tooltip; leaving hides it.`,...j.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`allVariants({
  component: VsTip,
  name: 'MTooltip',
  intro: 'Placements are opened automatically. 846 of 1,061 product tooltips use the default placement (top).',
  sections: [
    { prop: 'placement', default: 'top', values: PLACEMENTS, wrap: autoOpen('hover', '48px 64px') },
    { prop: 'trigger', default: 'hover', values: ['hover', 'click', 'focus'] },
    { title: 'States', items: [{ label: 'disabled', props: { disabled: true }, count: vsUsage.components.MTooltip?.props.disabled?.['(dynamic)'] ?? 0 }] },
  ],
})`,...P.parameters?.docs?.source},description:{story:`Every placement (opened) and trigger, with product usage.`,...P.parameters?.docs?.description}}}}))();export{P as AllVariants,A as ClickTrigger,k as Disabled,j as HoverBehaviour,D as LongText,O as OnDisabledButton,E as Placements,T as Playground,F as __namedExportsOrder,w as default};