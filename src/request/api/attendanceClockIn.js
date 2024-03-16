// 考勤打卡
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ApplyList :'flow/process/applyList',
    TodayAttendanceInfo :'oa/mobile/clock/todayAttendanceInfo',
    ToClock :'oa/mobile/clock/clock',
    ClockCheck :'oa/mobile/clock/check/',
    ReplaceClock :'oa/mobile/replaceClock/abnormalRecord/',
    ClockStatistics :'oa/mobile/clock/statistics/',
    DayClockRecord :'oa/mobile/clock/dayClockRecord/',
    DayClockRecord :'flow/group/findCategoryByGroupCode/',
}

// 获取应用列表
export function findCategoryByGroupCode(groupCode) {
    console.log(Api.DayClockRecord+groupCode);
    return apiGet(Api.DayClockRecord+groupCode)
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
    return apiGet(Api.ClockCheck+type)
}

// 补卡申请，根据日期获取当前补卡班次
export function getReplaceClock(date) {
    return apiGet(Api.ReplaceClock+date)
}

// 获取某个时间范围内的打卡考勤统计/
// day,2024-01-01
// week,month 2024-01-01~2024-01-02
export function getDateAreaClockStatistics(type,date) {
    return apiGet(Api.ClockStatistics+`${type}/${date}`)
}

// 获取某一日
// day,2024-01-01
// week,month 2024-01-01~2024-01-02
export function getDayClockRecord(date) {
    return apiPost(Api.DayClockRecord+`${date}`)
}



