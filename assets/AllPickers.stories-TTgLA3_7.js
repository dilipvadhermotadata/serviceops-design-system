import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{Ot as t,t as n}from"./vue.esm-bundler-DNBgFaE9.js";import{n as r,t as i}from"./pickers-G7y9fAry.js";import{n as a,t as o}from"./picker-stores-CMW5HZHE.js";var s,c,l,u;e((()=>{n(),r(),o(),s=[[`Priority`,`FlotoPriorityPicker`,`as-input`,3],[`Urgency`,`FlotoUrgencyPicker`,`as-input`,2],[`Impact`,`FlotoImpactPicker`,`as-input`,2],[`Status`,`FlotoStatusPicker`,`module-name="request" as-input`,1],[`Source`,`FlotoSourcePicker`,`as-input`,1],[`Category`,`FlotoCategoryPicker`,`module-name="request" as-input`,void 0],[`Service Category`,`FlotoServiceCategoryPicker`,`as-input`,void 0],[`Department`,`FlotoDepartmentPicker`,`as-input`,void 0],[`Location`,`FlotoLocationPicker`,`as-input`,void 0],[`Technician`,`FlotoTechnicianPicker`,`as-input`,101],[`Technician Group`,`FlotoTechnicianGroupPicker`,``,1],[`User Group`,`FlotoUserGroupPicker`,``,void 0],[`Requester`,`FlotoRequesterPicker`,`as-input`,void 0],[`Requester Group`,`FlotoRequesterGroupPicker`,`as-input`,void 0],[`Requester Email`,`FlotoRequesterEmail`,``,void 0],[`Role`,`FlotoRolePicker`,`as-input`,void 0],[`Support Level`,`FlotoSupportLevelPicker`,`as-input`,`tier1`],[`Business Service`,`FlotoBusinessServicePicker`,`as-input`,void 0],[`Business Hours`,`FlotoBusinessHourPicker`,``,void 0],[`Template`,`FlotoTemplatePicker`,`module-name="request" as-input`,void 0],[`Announcement`,`FlotoAnnouncementPicker`,`as-input`,void 0],[`Approval Status`,`FlotoApprovalStatusPicker`,`as-input`,void 0],[`Change Type`,`FlotoChangeTypePicker`,`as-input`,void 0],[`Reason Type`,`FlotoReasonTypePicker`,`as-input`,void 0],[`Risk Type`,`FlotoRiskTypePicker`,`as-input`,void 0],[`Target Environment`,`FlotoTargetEnvironmentPicker`,``,void 0],[`Transition Model`,`FlotoTransitionModelPicker`,`module-name="change" as-input`,void 0],[`Project Type`,`FlotoProjectTypePicker`,`as-input`,void 0],[`Task Type`,`FlotoTaskTypePicker`,`as-input`,void 0],[`Asset Type`,`FlotoAssetTypePicker`,`as-input`,void 0],[`CI Type`,`FlotoCITypePicker`,`as-input`,void 0],[`UC Escalation Level`,`FlotoUCEscalationLevelPicker`,`as-input`,void 0],[`UC Response Escalation Level`,`FlotoUCResponseEscalationLevelPicker`,`as-input`,void 0],[`Time Zone`,`FlotoTimeZonePicker`,``,`Asia/Kolkata`],[`Date`,`FlotoDatePicker`,``,void 0],[`Time`,`FlotoTimePicker`,``,void 0],[`Day / Time`,`FlotoDaytimePicker`,``,0],[`Estimated Time`,`FlotoEstimatedTimePicker`,`as-input`,0],[`Due Date`,`FlotoDueDatePicker`,`module-name="request" :status-id="1"`,Date.now()+26*3600*1e3],[`Email`,`FlotoEmailPicker`,``,[]],[`Tags`,`FlotoTagsPicker`,``,[`vpn`,`laptop`]],[`Tags Input`,`FlotoTagsInput`,``,[`finance`]]],c={title:`App Components/Pickers/All Pickers`,decorators:[a],parameters:{layout:`padded`,mockApi:i,docs:{description:{component:`Every data picker in one labelled, form-like grid — a quick visual audit of
the whole family (trigger sizes, placeholders, alignment) for designers.
Each picker is the real product component fed by mocked server data.`}}}},l={render:()=>({setup(){return{values:t(Object.fromEntries(s.map(([e,,,t])=>[e,t])))}},template:`
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 24px;max-width:1100px">
        ${s.map(([e,t,n])=>`
        <div style="display:flex;flex-direction:column;gap:6px;min-width:0" data-picker="${e}">
          <span class="sb-label" style="font-weight:600">${e}</span>
          <${t} ${n} v-model="values['${e}']" />
        </div>`).join(``)}
      </div>`})},u=[`Overview`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => ({
    setup() {
      const values = reactive(Object.fromEntries(FIELDS.map(([label, , , v]) => [label, v])))
      return { values }
    },
    template: \`
      <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px 24px;max-width:1100px">
        \${FIELDS.map(
          ([label, tag, extra]) => \`
        <div style="display:flex;flex-direction:column;gap:6px;min-width:0" data-picker="\${label}">
          <span class="sb-label" style="font-weight:600">\${label}</span>
          <\${tag} \${extra} v-model="values['\${label}']" />
        </div>\`
        ).join('')}
      </div>\`,
  }),
}`,...l.parameters?.docs?.source}}}}))();export{l as Overview,u as __namedExportsOrder,c as default};