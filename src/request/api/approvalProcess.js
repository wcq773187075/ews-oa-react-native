import {apiGet,apiPost} from '../../request/http';
const Api =  {
    ProcessDefRecord :'flow/processBus/getProcessDefRecord',
    GetProcess :'flow/process/getProcess',
    InitiateProcess : 'flow/processInstance/initiateProcess',
    GetStartForm :'flow/process/getStartForm',
    FormLink :'framework/form/form/link',
    ProcessBusTaskList :'flow/processBus/getProcessBusListener',
    GetFromInfo :'framework/form/form/info',
    isCanApproval :'flow/processInstance/needToApprovalInfo?taskId=',
    getMobilePath :'oa/finance/form/detail/',
    receiveAccount :'oa/finance/receive_account/findAll',
    payAccount :'oa/finance/pay_account/findAll',

}

/**
 * 获取付款账户
 * @returns 
 */
export function getPayAccountList(params) {
    return apiPost(Api.payAccount,params)
}

/**
 * 获取收款账户
 * @returns 
 */
export function getReceiveAccount() {
    return apiPost(Api.receiveAccount,params)
}

/**
 * 获取财务动态表单的路径
 * @param id 
 * @returns 
 */
export function getFinanceMobilePath(id) {
    return apiGet(Api.getMobilePath + id)
}

/**
 * 是否审批时有表单编辑功能
 * @param taskId 
 * @returns 
 */
export function getIsCanApproval(taskId) {
    return apiGet(Api.isCanApproval + taskId)
}

/**
 * 获取表单信息，当formId为空，说明首次挂接，将form信息返回，并根据fieldDef生成field列表；当formId不为空将原有数据返回
 * @param data
 * @returns
 */
  export function dynamicFromInfo(formDefId, formId) {
    if(formDefId && !formId){
        return apiGet(Api.GetFromInfo+`?formDefId=${formDefId}`)
    }
    if(!formDefId && formId){
        return apiGet(Api.GetFromInfo+`?formId=${formId}`)
    }

    if(formDefId && formId){
        return apiGet(Api.GetFromInfo+`?formId=${formId}&formDefId=${formDefId}`)
    }
}

/**
 * 获得审批流程
 * @param procDefId 流程id
 * @returns 
 */
export function getProcessDefRecord(processId) {
    return apiGet(Api.ProcessDefRecord+ '/' + processId)
}

// 获取流程数据
export function getProcess(category) {
    return apiGet(Api.GetProcess + '/' + category)
}

// 发起流程
export function initiateProcess(data) {
    console.log('请求的书数据，',data);
    return apiPost(Api.InitiateProcess,data)
}
// 获取异步组件地址
export function getStartForm(id) {
    return apiGet(Api.GetStartForm + '/' + id)
}
// formLink
export function formLink(data) {
    return apiPost(Api.FormLink,data)
}
/**
 * 获得监听器配置
 * @param procDefId 流程id
 * @returns
 */
export function getProcessBusListener(id) {
    return apiGet(Api.ProcessBusTaskList + '/' + id)
}

