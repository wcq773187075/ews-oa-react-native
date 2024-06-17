// 考勤打卡
import { apiUpLoad, apiGet, apiPost } from '../../request/http';
const Api = {
    ApplyList: 'flow/process/applyList',
    TodayAttendanceInfo: 'oa/mobile/clock/todayAttendanceInfo',
    ToClock: 'oa/mobile/clock/clock',
    ClockCheck: 'oa/mobile/clock/check/',
    ReplaceClock: 'oa/mobile/replaceClock/abnormalRecord/',
    ClockStatistics: 'oa/mobile/clock/statistics/',
    DayClockRecord: 'oa/mobile/clock/dayClockRecord/',
    CategoryByGroupCode: 'flow/group/findCategoryByGroupCode/',
    //考勤相关
    attend: {
        clockInRuleInfo: 'boot/oa/user/clock/in/info',
        todayInfo:  'oa/attendance/record/today/mine/clockInfo',
        clockIn:  'oa/attendance/record/clock/in',
        clockRule:'/oa/attendance/clockIn/rule/detail/'

    }
}
export function getClockRule(id){
    return apiGet(Api.attend.clockRule+id);
}

// 获取应用列表
export function findCategoryByGroupCode(groupCode) {
    return apiGet(Api.CategoryByGroupCode + groupCode)
}

// 获取应用列表
export function getApplyList(requestList) {
    return apiPost(Api.ApplyList, requestList)
}
// 获取今日考勤信息
export function getTodayAttendanceInfo() {
    return apiGet(Api.attend.clockInRuleInfo)
}

// 打卡
export function ToClock(data) {
    return apiPost(Api.attend.clockIn, data)
}

// 检查是否存在各类申请单(外勤打卡的时候)
export function ClockCheck(type) {
    return apiGet(Api.ClockCheck + type)
}

// 补卡申请，根据日期获取当前补卡班次
export function getReplaceClock(date) {
    return apiGet(Api.ReplaceClock + date)
}

// 获取某个时间范围内的打卡考勤统计/
// day,2024-01-01
// week,month 2024-01-01~2024-01-02
export function getDateAreaClockStatistics(type, date) {
    return apiGet(Api.ClockStatistics + `${type}/${date}`)
}

// 获取某一日
// day,2024-01-01
// week,month 2024-01-01~2024-01-02
export function getDayClockRecord(date) {
    return apiPost(Api.DayClockRecord + `${date}`)
}
/**
 * 打卡统计信息-------------------------------------------------------
 */
const newApi = {
    // 个人统计——日历
    statPersonCanlader:"oa/attendance/stat/person/day_of_month?month=",
    // 个人日统计 总览
    statPersonByDay:"oa/attendance/stat/person/day",
    //周或月 个人统计总览
    statPersonBySummary:"oa/attendance/stat/person/summary/date/range",
    //周或月 个人统计 打卡列表详情
    statPersonDateRange:"oa/attendance/stat/person/clockIn/stat/date/range",
    // 周或月 个人统计 假勤列表详情
    statPersonApplyDateRange:"oa/attendance/stat/person/apply/stat/date/range",
    // ---------------------------
    // 团队统计——日历
    statTeamCanlader:"oa/attendance/stat/team/day_of_month?month=",
    //团队某天总览统计
    statTeamByDay:"oa/attendance/stat/team/summary/day?dateStr=" ,
    // 团队日期范围总览统计
    statTeamSummaryByRange:"oa/attendance/stat/team/summary/stat/date/range?dateRange=",
    //团队单天 打卡列表统计
    statTeamListByDay:"oa/attendance/stat/team/day/clockIn/stat",
    // 团队日期范围 打卡列表统计
    statTeamListDateRange : "oa/attendance/stat/team/clockIn/stat/date/range",

    //团队单天 假勤列表统计
    // statTeamListApplyDate:"oa/attendance/stat/team/apply/stat/date/",
    //团队日期范围 假勤列表统计
    statTeamListApplyDateRange :"oa/attendance/stat/team/apply/stat/date/range"
}

export function getStatTeamCanlader(yearMonth,userId){
    return apiGet(newApi.statTeamCanlader+yearMonth+'&userId='+userId)
}
export function getStatPersonCanlader (yearMonth,userId){
    return apiGet(newApi.statPersonCanlader+yearMonth+'&userId='+userId)
}
export function getStatPersonByDay(dateStr,userId){
    return apiGet(newApi.statPersonByDay+`?dateStr=${dateStr}&userId=${userId}`)
}
export function getStatPersonBySummary(dateStr,userId){
    return apiGet(newApi.statPersonBySummary+`?dateRange=${dateStr}&userId=${userId}`)
}
export function getStatPersonDateRange(dateStr,userId,type){
    return apiGet(newApi.statPersonDateRange+`?dateRange=${dateStr}&userId=${userId}&type=${type}`)
}
export function getStatPersonApplyDateRange(dateStr,userId,type){
    return apiGet(newApi.statPersonApplyDateRange+`?dateRange=${dateStr}&userId=${userId}&type=${type}`)
}
// ------
export function getStatTeamByDay(dateStr){
    return apiGet(newApi.statTeamByDay+`${dateStr}`)
}

export function getStatTeamSummaryByRange(dateStr){
    return apiGet(newApi.statTeamSummaryByRange+`${dateStr}`)
}

export function getStatTeamListByDay(dateStr,type){
    return apiGet(newApi.statTeamListByDay+`?dateStr=${dateStr}&type=${type}`)
}
export function getStatTeamListDateRange(dateStr,type){
    return apiGet(newApi.statTeamListDateRange+`?dateRange=${dateStr}&type=${type}`)
}

export function getStatTeamListApplyDateRange(dateStr,type){
    return apiGet(newApi.statTeamListApplyDateRange+`?dateRange=${dateStr}&type=${type}`)
}
