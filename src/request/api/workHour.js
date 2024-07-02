// 工时-参与项目和新增
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    AllContract : 'oa/workhour/project/contracts',
    MyContract : 'oa/workhour/project/list',
    AddProject:'oa/workhour/project/batch/add',
    DeleteProject:'oa/workhour/project/delete',
    AddHour:'oa/workhour/job/unit/submit',
    UpdateHour:'oa/workhour/job/unit/update/unit',
    HourDetail:'oa/workhour/job/unit/info?id=',
}


/**
 * @description 获取工时详情
 */
export function getHourDetail(id){
    return apiGet(Api.HourDetail+id)
}

/**
 * @description 获取所有合同
 */
export function getAllContract(params){
    return apiPost(Api.AllContract,params)
}

/**
 * @description 获取我的合同
 */
export function getMyContract(params){
    return apiPost(Api.MyContract,params)
}

/**
 * @description 新增工时
 */
export function addHours(params){
    return apiPost(Api.AddHour,params)
}

/**
 * @description 编辑工时
 */
export function updateHours(params){
    return apiPost(Api.UpdateHour,params)
}

/**
 * @description 删除我的合同
 */
export function deleteMyContract(params){
    return apiPost(Api.DeleteProject,params)
}

/**
 * @description 添加项目
 */
export function handleAddProject(params){
    return apiPost(Api.AddProject,params)
}




// /**
//  * @description 获取用户树
//  */
// export function oaUserTreeCombo() {
//     return apiPost(Api.TreeCombo)
// }
