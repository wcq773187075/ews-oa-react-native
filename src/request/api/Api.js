const apiPre='oa/';
export default Api={
    
    party:{
          orglifeList: apiPre+'party/life/partylist',
          orglifeDetail: apiPre+'party/life/detail/',
          volunteerList: apiPre+'party/volunteer/partylist',
          publicList: apiPre+'party/public/list'
    },
    moralEdu:{
        //班级工作
        classInfo:apiPre+'class/info/mine',
        //学生干部
        studentInfo:apiPre+'student/mine/list',
        //班级课表
        classSchedule: apiPre+'class/schedule',
        studentDetail: apiPre+'student/detail/',
        rewardList: apiPre+'reward/list'
    }
}
