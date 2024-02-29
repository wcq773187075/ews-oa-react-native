import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    List :'flow/processInstance/myProcess',
    LeaveMine :'oa/leave/mine/list',
    AbnormalClockDetail :'oa/mobile/clock/abnormalClockDetail',
    ApplyDetail :'oa/mobile/clock/applyDetail',
    OnDutyDetail :'oa/mobile/clock/onDutyDetail',
}

// 获取考勤管理
export function getManagementList(data) {
    return apiPost(Api.List,data)
}

// 获取关联申请（销假）
export function getLeaveMineList(data) {
    return apiPost(Api.LeaveMine,data)
}

// 明细详情-上下班打卡
export function getAbnormalClockDetail(date,type) {
    return apiPost(Api.AbnormalClockDetail+`/${date}/${type}`)
}

// 明细详情-假勤
export function getApplyDetail(date,type) {
    return apiPost(Api.ApplyDetail+`/${date}/${type}`)
}

// 明细详情-值班
export function getOnDutyDetail(date) {
    return apiPost(Api.OnDutyDetail+`/${date}`)
}



