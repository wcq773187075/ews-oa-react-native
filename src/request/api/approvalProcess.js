import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ProcessDefRecord :'/flow/process/getProcessDefRecord',
    GetProcess :'/flow/process/getProcess',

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
