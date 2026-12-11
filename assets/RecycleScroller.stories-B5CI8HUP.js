import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,r as n,t as r}from"./VariantSheet-D-YiejSQ.js";import{n as i,r as a}from"./_scrollers-BtBy4bW2.js";var o,s,c,l,u,d;e((()=>{t(),a(),o={title:`App Components/Third-party/Recycle Scroller`,component:i,argTypes:{count:{control:{type:`number`,min:10,max:2e4,step:10},description:`Number of items (story only).`},itemSize:{control:{type:`number`,min:24,max:64},description:"`item-size`: fixed row height in px."},buffer:{control:{type:`number`,min:0,max:2e3,step:100},description:"`buffer`: extra px rendered above and below."}},args:{count:5e3,itemSize:36,buffer:500},parameters:{docs:{description:{component:'**Third-party** (vue-virtual-scroller), registered globally in `src/plugins.js`.\n`RecycleScroller` renders only the rows in view and reuses them while scrolling,\nso a tree with thousands of nodes stays fast. The product uses it in\n`components/hierarchy/InfiniteTree.vue` (category, location and department\ntrees) with a fixed row height and `buffer="500"`.\n\nNot restyled by the design system: the rows inside it are product components.'}}}},s={},c={name:`In the product (InfiniteTree)`,args:{count:2e4,itemSize:36,buffer:500}},l=n(`RecycleScroller`),u=r({component:i,name:`RecycleScroller`,intro:`Third-party (vue-virtual-scroller). Only the rows in view are rendered.`,sections:[{title:`item-size`,hint:`fixed row height`,items:[{label:`36 (tree rows)`,props:{count:2e3,itemSize:36},count:l.props?.itemSize?.[`36`]??null},{label:`dynamic (rowHeight)`,props:{count:2e3,itemSize:44},count:l.props?.itemSize?.[`(dynamic)`]??null}]}]}),d=[`Playground`,`InTheProduct`,`AllVariants`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'In the product (InfiniteTree)',
  args: { count: 20000, itemSize: 36, buffer: 500 },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`allVariants({
  component: RecycleDemo,
  name: 'RecycleScroller',
  intro: 'Third-party (vue-virtual-scroller). Only the rows in view are rendered.',
  sections: [
    {
      title: 'item-size',
      hint: 'fixed row height',
      items: [
        { label: '36 (tree rows)', props: { count: 2000, itemSize: 36 }, count: u.props?.itemSize?.['36'] ?? null },
        { label: 'dynamic (rowHeight)', props: { count: 2000, itemSize: 44 }, count: u.props?.itemSize?.['(dynamic)'] ?? null },
      ],
    },
  ],
})`,...u.parameters?.docs?.source}}}}))();export{u as AllVariants,c as InTheProduct,s as Playground,d as __namedExportsOrder,o as default};