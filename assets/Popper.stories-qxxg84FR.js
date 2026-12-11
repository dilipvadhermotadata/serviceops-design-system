import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,t as i}from"./vue.esm-bundler-DNBgFaE9.js";import{fa as a,n as o,pa as s,t as c}from"./iframe-Be0r8N0f.js";import{r as l,t as u}from"./AutoVariants-CdN6_Ohk.js";var d,f=e((()=>{s(),c(),s(),d=o(a)})),p,m,h,g,_,v,y,b,x,S,C,w,T,E;e((()=>{n(),i(),f(),l(),t(),{fn:p,expect:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v={title:`App Components/Display/Popper`,component:d,argTypes:{trigger:{control:`inline-radio`,options:[`click`,`hover`,`focus`]},placement:{control:`select`,options:[`auto`,`top`,`bottom`,`left`,`right`,`bottomLeft`,`bottomRight`,`topLeft`,`topRight`]},open:{control:`boolean`,description:"Visibility when `controlled`."},controlled:{control:`boolean`,description:"Ignore trigger interactions; `open` decides."},disabled:{control:`boolean`},overlayClassName:{control:`text`},overlayStyle:{control:`object`,description:`Style of the inner content box.`},autoAdjustOverflow:{control:`boolean`},getPopupContainer:{control:!1},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},"trigger-slot":{name:`trigger (slot)`,control:!1,table:{category:`Slots`}},default:{control:!1,description:`Popover content.`,table:{category:`Slots`}}},args:{trigger:`click`,placement:`bottomLeft`,open:!1,controlled:!1,disabled:!1,overlayStyle:{width:`280px`},autoAdjustOverflow:!0,onShow:p(),onHide:p()},render:e=>({components:{MPopper:d},setup:()=>({args:e}),template:`
      <div style="min-height:260px">
        <MPopper v-bind="args">
          <template #trigger>
            <MButton variant="neutral-lightest" :shadow="false" data-testid="trigger"><MIcon name="info-circle" class="mr-1" /> SLA details</MButton>
          </template>
          <div class="text-sm">
            <div class="font-semibold mb-1">Resolution SLA — High priority</div>
            <div class="text-neutral-light">Due by Fri, Dec 04 2026 06:00 PM</div>
            <div class="text-neutral-light">Escalation level 1 → Service Desk Manager</div>
          </div>
        </MPopper>
      </div>`}),parameters:{docs:{description:{component:"Thin wrapper over Ant's `Popover` (registered globally as **`MPopper`** — it\noverrides the library component of that name). Uncontrolled by default\n(opens on `trigger`); with `controlled` the `open` prop alone decides\nvisibility. Emits `show` / `hide`. Renders into `document.body` unless\n`getPopupContainer` says otherwise.\n\nPrefer `MPopover` from the library for new code; `MPopper` remains for the\nproduct call sites built on it."}}}},y={},b={play:async({canvasElement:e,args:t})=>{await h.click(await g(e).findByTestId(`trigger`)),await _(()=>m(g(document.body).getByText(/Resolution SLA/)).toBeVisible()),await m(t.onShow).toHaveBeenCalled()}},x={args:{trigger:`hover`}},S={args:{controlled:!0,open:!0}},C={render:e=>({components:{MPopper:d},setup(){return{args:e,open:r(!1)}},template:`
      <div style="min-height:260px" class="flex gap-3 items-start">
        <MSwitch v-model="open" data-testid="toggle" />
        <MPopper controlled :open="open" placement="bottomLeft" :overlay-style="{ width: '240px' }">
          <template #trigger><span class="text-neutral-light">Bulk update preview</span></template>
          <div class="text-sm">12 incidents will move to <b>Pending</b> and be assigned to <b>Network Team</b>.</div>
        </MPopper>
      </div>`}),play:async({canvasElement:e})=>{await h.click(g(e).getByRole(`switch`)),await _(()=>m(g(document.body).getByText(/12 incidents will move/)).toBeVisible())}},w={args:{disabled:!0}},T=u(v,`MPopper`),E=[`Playground`,`ClickToOpen`,`HoverTrigger`,`ControlledOpen`,`ExternallyControlled`,`Disabled`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    await userEvent.click(await within(canvasElement).findByTestId('trigger'))
    await waitFor(() => expect(within(document.body).getByText(/Resolution SLA/)).toBeVisible())
    await expect(args.onShow).toHaveBeenCalled()
  },
}`,...b.parameters?.docs?.source},description:{story:"Click the trigger: the popover opens and `show` fires.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { trigger: 'hover' } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { controlled: true, open: true } }`,...S.parameters?.docs?.source},description:{story:"`controlled` + `open`: always open, trigger clicks do not toggle it.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MPopper },
    setup() {
      const open = ref(false)
      return { args, open }
    },
    template: \`
      <div style="min-height:260px" class="flex gap-3 items-start">
        <MSwitch v-model="open" data-testid="toggle" />
        <MPopper controlled :open="open" placement="bottomLeft" :overlay-style="{ width: '240px' }">
          <template #trigger><span class="text-neutral-light">Bulk update preview</span></template>
          <div class="text-sm">12 incidents will move to <b>Pending</b> and be assigned to <b>Network Team</b>.</div>
        </MPopper>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('switch'))
    await waitFor(() => expect(within(document.body).getByText(/12 incidents will move/)).toBeVisible())
  },
}`,...C.parameters?.docs?.source},description:{story:`A host-driven toggle, the way call sites drive a controlled popper.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { disabled: true } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`autoVariants(meta, 'MPopper')`,...T.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...T.parameters?.docs?.description}}}}))();export{T as AllVariants,b as ClickToOpen,S as ControlledOpen,w as Disabled,C as ExternallyControlled,x as HoverTrigger,y as Playground,E as __namedExportsOrder,v as default};