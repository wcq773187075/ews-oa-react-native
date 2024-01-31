const apiPre='oa/';
export default Api={
    party:{
        //组织生活列表    
        orglifeList: apiPre+'party/life/partylist',
        //组织生活详情
        orglifeDetail: apiPre+'party/life/detail/',
        //志愿服务列表
        volunteerList: apiPre+'party/volunteer/partylist',
        //志愿服务详情
        volunteerDetail: apiPre+'party/volunteer/detail/',
        //党务公开列表
        publicList: apiPre+'party/public/list',
        //党务公开详情
        publicDetail: apiPre+'party/public/detail/',
        //党务学习列表
        studyList: apiPre + 'party/study/list',
        //党务活动申请
        orgApplyList: 'flow/processInstance/myProcess?hasVars=true',
        //关联活动
        relationOrg: apiPre+'party/leave/activitylist?type='
    },
    moralEdu:{
        //班级工作
        classInfo:apiPre+'class/info/mine',
        //学生干部
        studentInfo:apiPre+'student/mine/list',
        //班级课表
        classSchedule: apiPre+'class/schedule',
        //学生详情
        studentDetail: apiPre+'student/detail/',
        //奖励表彰
        rewardList: apiPre+'reward/list',
        //综合评价
        evaluationList: apiPre+'quality/evaluation/list',
        //获取奖励
        growthList: apiPre+'growth/files/list',
        updateStudent:apiPre+'student/update',
        //班级检查列表
        classCheckList:apiPre+'class/check/list',
        classCheckSave:apiPre+'class/check/save',
        classCheckDetail:apiPre+'mobile/class/check/detail/',
        //德育活动
        moralActivityList: apiPre+'moral/activity/list',
        moralActivityDetail: apiPre+'moral/activity/view/',
        //学生社团
        clubList: apiPre+'club/achievement/list',
        clubDetail: apiPre+'club/achievement/view/',

        //毕业生风采
        graduateList:apiPre+'excellent/graduate/list',
        graduateDetail:apiPre+'excellent/graduate/detail/'

    },
    my:{
        // 根据token，获取用户信息存储本地
        myUserInfo:'framework/boot/info',
        // 用户列表
        myList:apiPre+'user/list',
        // 用户详情
        myInfo:apiPre+'user/detail',
        // 用户信息更新
        myUpdate:apiPre+'user/update',
    }
}
