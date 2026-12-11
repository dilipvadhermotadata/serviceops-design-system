import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{N as r,it as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{n as o,t as s}from"./Dropdown-CCgw3Sft.js";import{n as c,t as l}from"./iframe-Be0r8N0f.js";import{i as u,n as d}from"./RulesView-F3JWwFS5.js";import{B as f,U as p}from"./suggested-BHE8RDF5.js";import{n as m,r as h,t as g}from"./VariantSheet-D-YiejSQ.js";import{n as _,t as v}from"./variant-items-BNO6Iy1r.js";import{n as y,t as b}from"./wait-for-icons-BPXHTV99.js";var x,S=e((()=>{o(),l(),o(),x=c(s)}));function C(){return r(x,{options:R},{trigger:()=>r(i(`MButton`),{variant:`neutral-lighter`,shape:`circle`},()=>r(i(`MIcon`),{name:`ellipsis-v`}))})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;e((()=>{n(),p(),d(),a(),m(),v(),b(),S(),t(),{fn:w,expect:T,userEvent:E,within:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Components/Dropdown`,component:x,loaders:[y],argTypes:{variant:{control:`select`,options:[`primary`,`default`,`neutral-lightest`,`text`],description:`Variant of the default trigger button`},triggerText:{control:`text`,description:`Label of the default trigger button`},trigger:{control:`inline-check`,options:[`click`,`hover`,`contextmenu`],description:"How the menu opens (array). The product almost always uses `click`."},options:{control:`object`,description:"Menu items: strings or `{ key, text }`"},placement:{control:`select`,options:[`bottomLeft`,`bottom`,`bottomRight`,`topLeft`,`top`,`topRight`]},disabled:{control:`boolean`,description:`Ant attr: the menu will not open`},getPopupContainer:{control:!1,description:"`() => HTMLElement` — where the popup mounts (default `document.body`)"},onChange:{action:`change`,description:"Option picked from `options` (the menu then closes)",table:{category:`Events`}},onShow:{action:`show`,table:{category:`Events`}},onHide:{action:`hide`,table:{category:`Events`}},triggerSlot:{name:`trigger`,control:!1,description:"Custom trigger. Scope: `{ show, hide, toggle }`",table:{category:`Slots`}},menuSlot:{name:`menu`,control:!1,description:"Whole overlay content, usually an `MMenu`",table:{category:`Slots`}},menuItemSlot:{name:`menu-item`,control:!1,description:"Render one option. Scope: `{ item, selectItem, hide }`",table:{category:`Slots`}},beforeSlot:{name:`before-content / after-content`,control:!1,description:`Non-selectable rows above/below the options`,table:{category:`Slots`}}},args:{variant:`primary`,triggerText:`Actions`,trigger:[`click`],placement:`bottomLeft`,disabled:!1,options:[{key:`assign`,text:`Assign to Me`},{key:`merge`,text:`Merge Requests`},{key:`convert`,text:`Convert to Problem`},{key:`close`,text:`Close Request`}],onChange:w()},render:e=>({components:{MDropdown:x},setup:()=>({args:e,stage:f}),template:`<div :style="stage"><MDropdown :key="String(args.placement) + String(args.trigger)" v-bind="args" /></div>`}),parameters:{docs:{description:{component:'Dropdown opens a menu of actions from a trigger. Pass simple `options`\n(`{ key, text }` or strings) for a quick list, or fill the `#menu` slot with\nan `MMenu` for icons, groups and dividers (the product\'s "action menu").\nThe `#trigger` slot replaces the default button and receives\n`{ show, hide, toggle }`. Popups render in `document.body` unless\n`getPopupContainer` is given. To pick a *value* use `MSelect` or\n`FlotoDropdownPicker` instead.'}}}},A={},j={render:e=>({components:{MDropdown:x},setup:()=>({args:e}),template:`
      <div style="min-height:260px" class="sb-row" >
        <span>INC-1042 · VPN disconnects every 10 minutes</span>
        <MDropdown placement="bottomRight" :trigger="['click']">
          <template #trigger>
            <MButton variant="neutral-lightest" shape="circle" aria-label="More actions"><MIcon name="ellipsis-v" /></MButton>
          </template>
          <template #menu>
            <MMenu class="action-menu" :selectable="false" @click="args.onChange">
              <MMenuItem key="edit"><MIcon name="pencil" class="mr-2" />Edit</MMenuItem>
              <MMenuItem key="copy"><MIcon name="copy" class="mr-2" />Copy Request</MMenuItem>
              <MMenuItem key="history"><MIcon name="history" class="mr-2" />View History</MMenuItem>
              <MMenuDivider />
              <MMenuItem key="delete" danger><MIcon name="trash-alt" class="mr-2" />Delete</MMenuItem>
            </MMenu>
          </template>
        </MDropdown>
      </div>`})},M={render:e=>({components:{MDropdown:x},setup:()=>({args:e}),template:`
      <div class="sb-row" style="min-height:220px;align-items:flex-start">
        <MDropdown :options="args.options" trigger-text="Click" :trigger="['click']" />
        <MDropdown :options="args.options" trigger-text="Hover" variant="default" :trigger="['hover']" />
        <MDropdown :options="args.options" :trigger="['contextmenu']">
          <template #trigger>
            <div class="sb-frame" style="width:220px;text-align:center;color:var(--neutral-regular)">Right-click this area</div>
          </template>
        </MDropdown>
      </div>`})},N={render:e=>({components:{MDropdown:x},setup:()=>({args:e,placements:[`bottomLeft`,`bottom`,`bottomRight`,`topLeft`,`top`,`topRight`]}),template:`
      <div class="sb-row" style="padding:160px 0">
        <MDropdown v-for="p in placements" :key="p" :placement="p" :trigger-text="p" variant="default" :options="args.options" />
      </div>`})},P={play:async({canvasElement:e})=>{await E.click(D(e).getByRole(`button`,{name:/actions/i})),await O(()=>T(D(document.body).getByText(`Merge Requests`)).toBeVisible())}},F={args:{disabled:!0},play:async({canvasElement:e})=>{await E.click(D(e).getByRole(`button`,{name:/actions/i})),await new Promise(e=>setTimeout(e,300)),await T(D(document.body).queryByText(`Merge Requests`)).toBeNull()}},I={render:e=>({components:{MDropdown:x},setup:()=>({args:e}),template:`
      <div style="min-height:280px">
        <MDropdown :options="args.options" trigger-text="Bulk Actions" @change="args.onChange">
          <template #before-content><small style="color:var(--neutral-regular)">3 requests selected</small></template>
          <template #menu-item="{ item, selectItem }">
            <a href="javascript:;" @click="selectItem(item)"><MIcon name="chevron-right" size="sm" class="mr-2" />{{ item.text }}</a>
          </template>
          <template #after-content><a href="javascript:;" style="color:var(--primary)">Manage bulk actions…</a></template>
        </MDropdown>
      </div>`}),play:async({canvasElement:e})=>{await E.click(D(e).getByRole(`button`,{name:/bulk actions/i})),await O(()=>T(D(document.body).getByText(`3 requests selected`)).toBeVisible())}},L={play:async({canvasElement:e,args:t})=>{await E.click(D(e).getByRole(`button`,{name:/actions/i}));let n=D(document.body);await O(()=>T(n.getByText(`Convert to Problem`)).toBeVisible()),await E.click(n.getByText(`Convert to Problem`)),await T(t.onChange).toHaveBeenCalledWith({key:`convert`,text:`Convert to Problem`}),await O(()=>T(n.getByText(`Convert to Problem`)).not.toBeVisible())}},R=[{key:`assign`,text:`Assign to Me`},{key:`close`,text:`Close Request`}],z=u(`Dropdown`),B=g({component:x,name:`MDropdown`,base:{triggerText:`Actions`,options:R},intro:`Closed by default: click a trigger to see the menu. Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not an MDropdown prop.`,sections:[{title:`variant (built-in trigger button)`,hint:`only applies when no #trigger slot is given`,items:_(`MDropdown`,`variant`,[`primary`,`default`,`neutral-lighter`,`transparent`,`text`],{default:`primary`})},{title:`trigger`,items:_(`MDropdown`,`trigger`,[`click`,`hover`,`contextmenu`],{default:`click`,propsFor:e=>({trigger:[e],triggerText:e})})},{title:`placement`,hint:`where the menu opens`,items:_(`MDropdown`,`placement`,[`bottomLeft`,`bottom`,`bottomRight`,`topLeft`,`top`,`topRight`],{default:`bottomLeft`,propsFor:e=>({placement:e,triggerText:e})})},{title:`States`,items:[{label:`disabled`,props:{disabled:!0},count:h(`MDropdown`).props.disabled?.[`(dynamic)`]||0},{label:`custom #trigger slot`,props:{},slot:null,count:null,component:C}]},{title:`isActionMenu`,hint:`not an MDropdown prop: falls through to Ant and does nothing`,items:_(`MDropdown`,`isActionMenu`,[])}]}),V=[`Playground`,`ActionMenu`,`Triggers`,`Placements`,`Open`,`Disabled`,`CustomContent`,`PickOption`,`Rules`,`AllVariants`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MDropdown },
    setup: () => ({ args }),
    template: \`
      <div style="min-height:260px" class="sb-row" >
        <span>INC-1042 · VPN disconnects every 10 minutes</span>
        <MDropdown placement="bottomRight" :trigger="['click']">
          <template #trigger>
            <MButton variant="neutral-lightest" shape="circle" aria-label="More actions"><MIcon name="ellipsis-v" /></MButton>
          </template>
          <template #menu>
            <MMenu class="action-menu" :selectable="false" @click="args.onChange">
              <MMenuItem key="edit"><MIcon name="pencil" class="mr-2" />Edit</MMenuItem>
              <MMenuItem key="copy"><MIcon name="copy" class="mr-2" />Copy Request</MMenuItem>
              <MMenuItem key="history"><MIcon name="history" class="mr-2" />View History</MMenuItem>
              <MMenuDivider />
              <MMenuItem key="delete" danger><MIcon name="trash-alt" class="mr-2" />Delete</MMenuItem>
            </MMenu>
          </template>
        </MDropdown>
      </div>\`,
  }),
}`,...j.parameters?.docs?.source},description:{story:"The product's action menu: custom trigger + `MMenu` in the `#menu` slot.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MDropdown },
    setup: () => ({ args }),
    template: \`
      <div class="sb-row" style="min-height:220px;align-items:flex-start">
        <MDropdown :options="args.options" trigger-text="Click" :trigger="['click']" />
        <MDropdown :options="args.options" trigger-text="Hover" variant="default" :trigger="['hover']" />
        <MDropdown :options="args.options" :trigger="['contextmenu']">
          <template #trigger>
            <div class="sb-frame" style="width:220px;text-align:center;color:var(--neutral-regular)">Right-click this area</div>
          </template>
        </MDropdown>
      </div>\`,
  }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MDropdown },
    setup: () => ({ args, placements: ['bottomLeft', 'bottom', 'bottomRight', 'topLeft', 'top', 'topRight'] }),
    template: \`
      <div class="sb-row" style="padding:160px 0">
        <MDropdown v-for="p in placements" :key="p" :placement="p" :trigger-text="p" variant="default" :options="args.options" />
      </div>\`,
  }),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /actions/i }))
    await waitFor(() => expect(within(document.body).getByText('Merge Requests')).toBeVisible())
  },
}`,...P.parameters?.docs?.source},description:{story:"Opened on load (`defaultOpen` is not a prop here — the story clicks the trigger).",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /actions/i }))
    await new Promise((r) => setTimeout(r, 300))
    await expect(within(document.body).queryByText('Merge Requests')).toBeNull()
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args) => ({
    components: { MDropdown },
    setup: () => ({ args }),
    template: \`
      <div style="min-height:280px">
        <MDropdown :options="args.options" trigger-text="Bulk Actions" @change="args.onChange">
          <template #before-content><small style="color:var(--neutral-regular)">3 requests selected</small></template>
          <template #menu-item="{ item, selectItem }">
            <a href="javascript:;" @click="selectItem(item)"><MIcon name="chevron-right" size="sm" class="mr-2" />{{ item.text }}</a>
          </template>
          <template #after-content><a href="javascript:;" style="color:var(--primary)">Manage bulk actions…</a></template>
        </MDropdown>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /bulk actions/i }))
    await waitFor(() => expect(within(document.body).getByText('3 requests selected')).toBeVisible())
  },
}`,...I.parameters?.docs?.source},description:{story:"`before-content` / `after-content` add non-selectable rows; `menu-item` customises each option.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: /actions/i }))
    const body = within(document.body)
    await waitFor(() => expect(body.getByText('Convert to Problem')).toBeVisible())
    await userEvent.click(body.getByText('Convert to Problem'))
    await expect(args.onChange).toHaveBeenCalledWith({ key: 'convert', text: 'Convert to Problem' })
    await waitFor(() => expect(body.getByText('Convert to Problem')).not.toBeVisible())
  },
}`,...L.parameters?.docs?.source},description:{story:"Interaction test: open the menu, pick an option → `change` fires with it and the menu closes.",...L.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`rulesStory('Dropdown')`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`allVariants({
  component: MDropdown,
  name: 'MDropdown',
  base: { triggerText: 'Actions', options: OPTIONS },
  intro:
    'Closed by default: click a trigger to see the menu. Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not an MDropdown prop.',
  sections: [
    {
      title: 'variant (built-in trigger button)',
      hint: 'only applies when no #trigger slot is given',
      items: itemsFor('MDropdown', 'variant', ['primary', 'default', 'neutral-lighter', 'transparent', 'text'], { default: 'primary' }),
    },
    {
      title: 'trigger',
      items: itemsFor('MDropdown', 'trigger', ['click', 'hover', 'contextmenu'], { default: 'click', propsFor: (v) => ({ trigger: [v], triggerText: v }) }),
    },
    {
      title: 'placement',
      hint: 'where the menu opens',
      items: itemsFor('MDropdown', 'placement', ['bottomLeft', 'bottom', 'bottomRight', 'topLeft', 'top', 'topRight'], {
        default: 'bottomLeft',
        propsFor: (v) => ({ placement: v, triggerText: v }),
      }),
    },
    {
      title: 'States',
      items: [
        { label: 'disabled', props: { disabled: true }, count: usageOf('MDropdown').props.disabled?.['(dynamic)'] || 0 },
        { label: 'custom #trigger slot', props: {}, slot: null, count: null, component: CustomTriggerDropdown },
      ],
    },
    {
      title: 'isActionMenu',
      hint: 'not an MDropdown prop: falls through to Ant and does nothing',
      items: itemsFor('MDropdown', 'isActionMenu', []),
    },
  ],
})`,...B.parameters?.docs?.source},description:{story:`Every option, with how often the product uses each one (usage.json). Click a trigger to open it.`,...B.parameters?.docs?.description}}}}))();export{j as ActionMenu,B as AllVariants,I as CustomContent,F as Disabled,P as Open,L as PickOption,N as Placements,A as Playground,z as Rules,M as Triggers,V as __namedExportsOrder,k as default};