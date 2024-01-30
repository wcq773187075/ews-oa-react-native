const apiPre='oa/';
export default Api={
    party:{
          orglifeList: apiPre+'party/life/partylist',
          orglifeDetail: apiPre+'party/life/detail/',
          volunteerList: apiPre+'party/volunteer/partylist',
          volunteerDetail: apiPre+'party/volunteer/detail/',
          publicList: apiPre+'party/public/list',
          publicDetail: apiPre+'party/public/detail/'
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
    },
    my:{
        // 根据token，获取用户信息存储本地
        myUserInfo:'framework/boot/info',
        // 用户列表
        myList:apiPre+'user/list',
        // 用户详情
        myInfo:apiPre+'user/info',
        // 用户信息更新
        myUpdate:apiPre+'user/update',
    }
}
