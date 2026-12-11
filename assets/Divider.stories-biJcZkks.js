import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{N as t,t as n}from"./vue.esm-bundler-DNBgFaE9.js";import{n as r,t as i}from"./Divider-CoFZi6Mu.js";import{n as a,t as o}from"./iframe-Be0r8N0f.js";import{i as s,n as c}from"./RulesView-F3JWwFS5.js";import{n as l,t as u}from"./VariantSheet-D-YiejSQ.js";var d,f=e((()=>{r(),o(),r(),d=a(i)})),p,m,h,g,_,v,y,b,x,S,C,w;e((()=>{c(),n(),l(),f(),p={title:`Layout/Divider`,component:d,argTypes:{type:{control:`inline-radio`,options:[`horizontal`,`vertical`]},orientation:{control:`inline-radio`,options:[void 0,`center`,`left`,`right`,`start`,`end`],description:"Title position. `start`/`end` stretch the line to the edge (RTL-friendly aliases of left/right)."},dashed:{control:`boolean`},darkVariant:{control:`boolean`,description:"Adds the `dark-variant` class (stronger line)"},default:{control:`text`,description:`Divider title (default slot)`,table:{category:`Slots`}}},args:{type:`horizontal`,dashed:!1,darkVariant:!1,default:`Request Details`},render:e=>({components:{MDivider:d},setup:()=>({args:e}),template:`
      <div style="max-width:640px">
        <p>Subject: VPN disconnects every 10 minutes</p>
        <MDivider v-bind="args">{{ args.default }}</MDivider>
        <p>Requester: Priya Nair · Department: Finance</p>
      </div>`}),parameters:{docs:{description:{component:'Divider separates groups of content in a form, panel or menu. Use a titled\ndivider to introduce a section; use `type="vertical"` between inline actions.\nFor separating menu entries use `MMenuDivider` instead.'}}}},m={},h={args:{default:``}},g={render:()=>({components:{MDivider:d},template:`
      <div style="max-width:640px">
        <MDivider>Center (default)</MDivider>
        <MDivider orientation="left">Left</MDivider>
        <MDivider orientation="right">Right</MDivider>
        <MDivider orientation="start">Start — line stretches to end</MDivider>
        <MDivider orientation="end">Show more details</MDivider>
      </div>`})},_={render:()=>({components:{MDivider:d},template:`
      <div style="max-width:640px">
        <MDivider dashed />
        <MDivider dashed orientation="left">Approval history</MDivider>
      </div>`})},v={args:{darkVariant:!0,default:`Resolution`}},y={render:()=>({components:{MDivider:d},template:`
      <div class="sb-row" style="gap:0">
        <a href="javascript:;">Assign</a>
        <MDivider type="vertical" />
        <a href="javascript:;">Merge</a>
        <MDivider type="vertical" />
        <a href="javascript:;">Close</a>
      </div>`})},b=e=>t(`div`,{style:`width:260px`},[e]),x=e=>t(`div`,{style:`display:flex;align-items:center;height:24px`},[`Edit`,e,`Delete`]),S=s(`Divider`),C=u({component:d,name:`MDivider`,slot:`Title`,wrap:b,intro:`Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not a prop/value MDivider supports.`,sections:[{prop:`type`,default:`horizontal`,values:[`horizontal`,`vertical`],slot:e=>e.label===`vertical`?void 0:`Title`,wrap:(e,t)=>t.label===`vertical`?x(e):b(e)},{title:`orientation (title position)`,prop:`orientation`,default:`center`,values:[`center`,`left`,`right`,`start`,`end`]},{prop:`dashed`,default:`false`,values:[!1,!0]},{prop:`darkVariant`,default:`false`,values:[!1,!0]},{title:`lightVariant`,hint:`not a prop of MDivider: falls through as an HTML attribute and does nothing`,prop:`lightVariant`,values:[]},{title:`Without title`,items:[{label:`plain`,props:{},slot:null}],slot:null}]}),w=[`Playground`,`Plain`,`TitleOrientation`,`Dashed`,`DarkVariant`,`Vertical`,`Rules`,`AllVariants`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { default: '' } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MDivider },
    template: \`
      <div style="max-width:640px">
        <MDivider>Center (default)</MDivider>
        <MDivider orientation="left">Left</MDivider>
        <MDivider orientation="right">Right</MDivider>
        <MDivider orientation="start">Start — line stretches to end</MDivider>
        <MDivider orientation="end">Show more details</MDivider>
      </div>\`,
  }),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MDivider },
    template: \`
      <div style="max-width:640px">
        <MDivider dashed />
        <MDivider dashed orientation="left">Approval history</MDivider>
      </div>\`,
  }),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { darkVariant: true, default: 'Resolution' } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MDivider },
    template: \`
      <div class="sb-row" style="gap:0">
        <a href="javascript:;">Assign</a>
        <MDivider type="vertical" />
        <a href="javascript:;">Merge</a>
        <MDivider type="vertical" />
        <a href="javascript:;">Close</a>
      </div>\`,
  }),
}`,...y.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`rulesStory('Divider')`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`allVariants({
  component: MDivider,
  name: 'MDivider',
  slot: 'Title',
  wrap: dividerBox,
  intro:
    'Grey chip = uses in the product code. Red = offered but never used. Amber = written in the product but not a prop/value MDivider supports.',
  sections: [
    {
      prop: 'type',
      default: 'horizontal',
      values: ['horizontal', 'vertical'],
      slot: (i) => (i.label === 'vertical' ? undefined : 'Title'),
      wrap: (el, i) => (i.label === 'vertical' ? verticalBox(el) : dividerBox(el)),
    },
    { title: 'orientation (title position)', prop: 'orientation', default: 'center', values: ['center', 'left', 'right', 'start', 'end'] },
    { prop: 'dashed', default: 'false', values: [false, true] },
    { prop: 'darkVariant', default: 'false', values: [false, true] },
    {
      title: 'lightVariant',
      hint: 'not a prop of MDivider: falls through as an HTML attribute and does nothing',
      prop: 'lightVariant',
      values: [],
    },
    {
      title: 'Without title',
      items: [{ label: 'plain', props: {}, slot: null }],
      slot: null,
    },
  ],
})`,...C.parameters?.docs?.source},description:{story:`Every option, with how often the product uses each one (usage.json).`,...C.parameters?.docs?.description}}}}))();export{C as AllVariants,v as DarkVariant,_ as Dashed,h as Plain,m as Playground,S as Rules,g as TitleOrientation,y as Vertical,w as __namedExportsOrder,p as default};