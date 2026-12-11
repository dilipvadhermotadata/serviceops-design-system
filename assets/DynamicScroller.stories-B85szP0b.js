import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,r as n,t as r}from"./VariantSheet-D-YiejSQ.js";import{r as i,t as a}from"./_scrollers-BtBy4bW2.js";var o,s,c,l,u,d;e((()=>{t(),i(),o={title:`App Components/Third-party/Dynamic Scroller`,component:a,argTypes:{count:{control:{type:`number`,min:10,max:2e4,step:10},description:`Number of items (story only).`},minItemSize:{control:{type:`number`,min:24,max:80},description:"`min-item-size`: estimate before a row is measured."}},args:{count:2e3,minItemSize:54},parameters:{docs:{description:{component:'**Third-party** (vue-virtual-scroller), registered globally in `src/plugins.js`.\n`DynamicScroller` is the virtual list for rows of different heights: each row\nis a `DynamicScrollerItem` that measures itself. The product uses it in large\npickers, e.g. `data-picker/option-picker/requester-email-selector.vue`, with\n`min-item-size="54"`, `key-field="key"` and `:emit-update="false"`.\n\nNot restyled by the design system: the rows inside it are product components.'}}}},s={},c={name:`In the product (requester picker)`,args:{count:1e4,minItemSize:54}},l=n(`DynamicScroller`),u=r({component:a,name:`DynamicScroller`,intro:`Third-party (vue-virtual-scroller). Rows measure their own height.`,sections:[{title:`min-item-size`,items:[{label:`54 (pickers)`,props:{count:1e3,minItemSize:54},count:l.props?.minItemSize?.[`54`]??null},{label:`34 (compact lists)`,props:{count:1e3,minItemSize:34},count:l.props?.minItemSize?.[`34`]??null}]}]}),d=[`Playground`,`InTheProduct`,`AllVariants`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'In the product (requester picker)',
  args: { count: 10000, minItemSize: 54 },
}`,...c.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`allVariants({
  component: DynamicDemo,
  name: 'DynamicScroller',
  intro: 'Third-party (vue-virtual-scroller). Rows measure their own height.',
  sections: [
    {
      title: 'min-item-size',
      items: [
        { label: '54 (pickers)', props: { count: 1000, minItemSize: 54 }, count: u.props?.minItemSize?.['54'] ?? null },
        { label: '34 (compact lists)', props: { count: 1000, minItemSize: 34 }, count: u.props?.minItemSize?.['34'] ?? null },
      ],
    },
  ],
})`,...u.parameters?.docs?.source}}}}))();export{u as AllVariants,c as InTheProduct,s as Playground,d as __namedExportsOrder,o as default};