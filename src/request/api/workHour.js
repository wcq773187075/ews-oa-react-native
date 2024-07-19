// 工时-参与项目和新增（+部门工时报表）
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    AllContract : 'oa/workhour/project/contracts',
    MyContract : 'oa/workhour/project/list',
    AddProject:'oa/workhour/project/batch/add',
    DeleteProject:'oa/workhour/project/delete',
    AddHour:'oa/workhour/job/unit/submit',
    UpdateHour:'oa/workhour/job/unit/update/unit',
    HourDetail:'oa/workhour/job/unit/info?id=',
    DeparmentPersonsStatics:'oa/workhour/job/unit/dept/count?date=',
    DeparmentPersonsStaticsMonth:'oa/workhour/job/unit/dept/count/month?date=',
    DeparmentPersonsList:'oa/workhour/job/unit/dept/count/detail?date=',
    DeparmentPersonsMonthList:'oa/workhour/job/unit/dept/count/month/detail?date=',
    DeparmentOnePersonStatic:'oa/workhour/job/unit/dept/count/month/person?',
    ClockTime:'oa/attendance/mine/today/work_time',
}

/**
 * @description 获取打卡的开始时间和结束时间（默认给第一个项目用）
 */
export function getWorkTime(){
    return apiGet(Api.ClockTime)
}


/**
 * @description 获取部门人员工某个人员的工时统计
 */
export function getDeparmentOnePersonStatic(date,userId){
    return apiGet(Api.DeparmentOnePersonStatic+`date=${date}&userId=${userId}`)
}


/**
 * @description 获取部门人员工时统计-日
 */
export function getDeparmentPersonsStatics(date){
    return apiGet(Api.DeparmentPersonsStatics+date)
}

/**
 * @description 获取部门人员工时统计-月
 */
export function getDeparmentPersonsStaticsMonth(date){
    return apiGet(Api.DeparmentPersonsStaticsMonth+date)
}

/**
 * @description 获取部门人员工时列表
 */
export function getDeparmentPersonsList(date){
    return apiGet(Api.DeparmentPersonsList+date)
}


/**
 * @description 获取部门人员工时列表-月
 */
export function getDeparmentPersonsListMonth(date){
    return apiGet(Api.DeparmentPersonsMonthList+date)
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
