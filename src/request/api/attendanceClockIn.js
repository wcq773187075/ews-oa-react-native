// 考勤打卡
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ApplyList :'oa/mobile/flow/process/applyList',
    TodayAttendanceInfo :'oa/mobile/clock/todayAttendanceInfo',
    ToClock :'oa/mobile/clock/clock',
    ClockCheck :'oa/mobile/clock/check/',
    ReplaceClock :'oa/mobile/replaceClock/abnormalRecord/',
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

// 检查是否存在各类申请单(外勤打卡的时候)
export function ClockCheck(type) {
    console.log(Api.ClockCheck+type);
    return apiGet(Api.ClockCheck+type)
}

// 补卡申请，根据日期获取当前补卡班次
export function getReplaceClock(date) {
    console.log('请求路径'+Api.ReplaceClock+date);
    return apiGet(Api.ReplaceClock+date)
}


