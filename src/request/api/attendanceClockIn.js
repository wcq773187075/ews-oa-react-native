// 考勤打卡
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ApplyList :'oa/mobile/flow/process/applyList',
    TodayAttendanceInfo :'oa/mobile/clock/todayAttendanceInfo',
    ToClock :'oa/mobile/clock/clock',
    CheckType :'oa/mobile/clock/check/',
}

// 获取应用列表
export function getApplyList(requestList) {
    return apiPost(Api.ApplyList,requestList)
}
// 获取今日考勤信息
export function getTodayAttendanceInfo() {
    return apiGet(Api.TodayAttendanceInfo)
}

// 打卡
export function ToClock(data) {
    return apiPost(Api.ToClock,data)
}


