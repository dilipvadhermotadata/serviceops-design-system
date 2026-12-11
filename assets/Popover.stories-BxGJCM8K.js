import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{A as r,N as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./Popover-CtHJGdeF.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{B as u,U as d,V as f}from"./suggested-BHE8RDF5.js";import{n as p,t as m}from"./VariantSheet-D-YiejSQ.js";import{a as h,t as g}from"./data-display-DyI5DX1W.js";import{n as _,t as v}from"./Button-B4tzpuDt.js";var y,b=e((()=>{o(),l(),o(),y=c(s)})),x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;e((()=>{n(),a(),p(),d(),b(),_(),h(),t(),{fn:x,expect:S,userEvent:C,within:w,waitFor:T}=__STORYBOOK_MODULE_TEST__,E={title:`Components/Popover`,component:y,argTypes:{trigger:{control:`inline-radio`,options:[`click`,`hover`,`focus`,`contextmenu`],table:{defaultValue:{summary:`click`}}},placement:{control:`select`,options:[`top`,`topLeft`,`topRight`,`bottom`,`bottomLeft`,`bottomRight`,`left`,`leftTop`,`leftBottom`,`right`,`rightTop`,`rightBottom`],table:{defaultValue:{summary:`bottom`}}},mouseEnterDelay:{control:`number`},mouseLeaveDelay:{control:`number`},overlayClassName:{control:`text`},overlayStyle:{control:`object`},autoAdjustOverflow:{control:`boolean`,table:{defaultValue:{summary:`true`}}},destroyTooltipOnHide:{control:`boolean`,table:{defaultValue:{summary:`true`}}},getPopupContainer:{control:!1},transitionName:{control:`text`},visible:{control:!1,description:`Declared but unused — open state is internal`},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},triggerSlot:{name:`trigger`,control:!1,description:`Element that opens the popover`,table:{category:`Slots`}},title:{control:`text`,description:`Popover heading`,table:{category:`Slots`}},content:{control:`text`,description:`Popover body`,table:{category:`Slots`}}},args:{trigger:`click`,placement:`bottom`,autoAdjustOverflow:!0,destroyTooltipOnHide:!0,title:`SLA details`,content:`Response due in 45 minutes. Resolution due today at 18:00.`,onShow:x(),onHide:x()},render:e=>({components:{MPopover:y,MButton:v},setup:()=>({args:e,stage:u}),template:`
      <div :style="stage">
        <MPopover :key="args.trigger + args.placement" v-bind="args">
          <template #trigger><MButton variant="default">View SLA</MButton></template>
          <template #title>{{ args.title }}</template>
          <template #content><div style="max-width:260px">{{ args.content }}</div></template>
        </MPopover>
      </div>`}),parameters:{docs:{description:{component:"A floating card anchored to a trigger, for richer content than a tooltip —\na user's contact card, a quick action menu, a short form. Opens on **click**\nby default. For plain one-line hints use `MTooltip`; for full forms use a\ndrawer or modal.\n\nSlots `trigger`, `title`, `content` (and `default`) receive `{ hide, show, toggle }`.\nThe popup renders in `.__panel` when present, otherwise `document.body`."}}}},D={},O={args:{trigger:`hover`}},k={render:()=>({components:{MPopover:y,MButton:v},setup:()=>({placements:[`topLeft`,`top`,`topRight`,`left`,`right`,`bottomLeft`,`bottom`,`bottomRight`]}),template:`
      <div style="padding:60px 120px;display:grid;grid-template-columns:repeat(4,110px);gap:12px">
        <MPopover v-for="p in placements" :key="p" :placement="p" trigger="hover">
          <template #trigger><MButton variant="default" block>{{ p }}</MButton></template>
          <template #title>{{ p }}</template>
          <template #content>Placement: {{ p }}</template>
        </MPopover>
      </div>`})},A={render:()=>({components:{MPopover:y,MButton:v},setup:()=>({a:g[0]}),template:`
      <div style="padding:20px 20px 200px">
        Assigned to
        <MPopover placement="bottomLeft">
          <template #trigger><a href="javascript:;">{{ a.name }}</a></template>
          <template #content="{ hide }">
            <div style="display:flex;gap:12px;width:280px">
              <MAvatar :size="48" :src="a.avatar" :alt="a.name" />
              <div style="flex:1">
                <div style="font-weight:600">{{ a.name }}</div>
                <div class="text-neutral">{{ a.role }} · {{ a.group }}</div>
                <div style="margin-top:4px"><MIcon name="mail" size="sm" /> priya.sharma@example.com</div>
                <div style="margin-top:12px;display:flex;gap:8px">
                  <MButton size="small">Reassign</MButton>
                  <MButton size="small" variant="default" @click="hide">Close</MButton>
                </div>
              </div>
            </div>
          </template>
        </MPopover>
      </div>`})},j={...A,play:async({canvasElement:e})=>{let t=w(e),n=w(document.body);await C.click(t.getByText(g[0].name)),await T(()=>S(n.getByText(/Service Desk Analyst/)).toBeVisible()),await C.click(n.getByRole(`button`,{name:/close/i})),await T(()=>S(n.queryByText(/Service Desk Analyst/)).toBeNull())}},M={trigger:()=>i(v,{variant:`default`,size:`small`},()=>`Trigger`),default:()=>`Popover content`},N=r({inheritAttrs:!1,setup:(e,{attrs:t})=>()=>i(y,t,M)}),P=[`top`,`topLeft`,`topRight`,`bottom`,`bottomLeft`,`bottomRight`,`left`,`leftTop`,`leftBottom`,`right`,`rightTop`,`rightBottom`],F=m({component:N,name:`MPopover`,intro:`Placements are opened automatically so you can see them. Triggers are interactive: use each one.`,sections:[{prop:`placement`,default:`bottom`,values:P,wrap:f(`click`,`56px 72px`)},{prop:`trigger`,default:`click`,values:[`click`,`hover`,`focus`,`contextmenu`]},{prop:`arrow`,default:`true`,values:[!0,!1]}]}),I=[`Playground`,`HoverTrigger`,`Placements`,`UserCard`,`ClickToOpen`,`AllVariants`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { trigger: 'hover' } }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MPopover, MButton },
    setup: () => ({ placements: ['topLeft', 'top', 'topRight', 'left', 'right', 'bottomLeft', 'bottom', 'bottomRight'] }),
    template: \`
      <div style="padding:60px 120px;display:grid;grid-template-columns:repeat(4,110px);gap:12px">
        <MPopover v-for="p in placements" :key="p" :placement="p" trigger="hover">
          <template #trigger><MButton variant="default" block>{{ p }}</MButton></template>
          <template #title>{{ p }}</template>
          <template #content>Placement: {{ p }}</template>
        </MPopover>
      </div>\`,
  }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MPopover, MButton },
    setup: () => ({ a: AGENTS[0] }),
    template: \`
      <div style="padding:20px 20px 200px">
        Assigned to
        <MPopover placement="bottomLeft">
          <template #trigger><a href="javascript:;">{{ a.name }}</a></template>
          <template #content="{ hide }">
            <div style="display:flex;gap:12px;width:280px">
              <MAvatar :size="48" :src="a.avatar" :alt="a.name" />
              <div style="flex:1">
                <div style="font-weight:600">{{ a.name }}</div>
                <div class="text-neutral">{{ a.role }} · {{ a.group }}</div>
                <div style="margin-top:4px"><MIcon name="mail" size="sm" /> priya.sharma@example.com</div>
                <div style="margin-top:12px;display:flex;gap:8px">
                  <MButton size="small">Reassign</MButton>
                  <MButton size="small" variant="default" @click="hide">Close</MButton>
                </div>
              </div>
            </div>
          </template>
        </MPopover>
      </div>\`,
  }),
}`,...A.parameters?.docs?.source},description:{story:"Product pattern: user contact card that can close itself via the `hide` slot prop.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...UserCard,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await userEvent.click(canvas.getByText(AGENTS[0].name))
    await waitFor(() => expect(body.getByText(/Service Desk Analyst/)).toBeVisible())
    await userEvent.click(body.getByRole('button', { name: /close/i }))
    await waitFor(() => expect(body.queryByText(/Service Desk Analyst/)).toBeNull())
  },
}`,...j.parameters?.docs?.source},description:{story:"Interaction: click opens the popover in document.body; the slot `hide()` closes it.",...j.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`allVariants({
  component: VsPopover,
  name: 'MPopover',
  intro: 'Placements are opened automatically so you can see them. Triggers are interactive: use each one.',
  sections: [
    { prop: 'placement', default: 'bottom', values: PLACEMENTS, wrap: autoOpen('click', '56px 72px') },
    { prop: 'trigger', default: 'click', values: ['click', 'hover', 'focus', 'contextmenu'] },
    { prop: 'arrow', default: 'true', values: [true, false] },
  ],
})`,...F.parameters?.docs?.source},description:{story:`Every placement (opened) and trigger, with product usage.`,...F.parameters?.docs?.description}}}}))();export{F as AllVariants,j as ClickToOpen,O as HoverTrigger,k as Placements,D as Playground,A as UserCard,I as __namedExportsOrder,E as default};