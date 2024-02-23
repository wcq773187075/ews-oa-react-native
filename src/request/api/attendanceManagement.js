import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    List :'flow/processInstance/myProcess',
    LeaveMine :'oa/leave/mine/list',
}

// 获取考勤管理
export function getManagementList(data) {
    return apiPost(Api.List,data)
}

// 获取关联申请（销假）
export function getLeaveMineList(data) {
    return apiPost(Api.LeaveMine,data)
}



