import { check } from "react-native-permissions";

const apiPre = 'oa/';
export default Api = {
    // 校园新闻
    campusNews: {
        list: apiPre + 'news/list',
        info: apiPre + 'news/detail/'
    },
    report: {//汇报
        // 汇报人员/组织获取
        reportUser: '/boot/oa/user/info',
        // 汇报提交
        reportSubmit: apiPre + 'work/report/add',
        // 我收到的
        reportReceive: apiPre + 'work/report/receivePage',
        // 我发起的
        reportInitiate: apiPre + 'work/report/initiatePage',
        // 汇报详情
        reportDetail: apiPre + 'work/report/detail/',
        // 最近接收汇报人员获取
        historyReceiver:apiPre+'work/report/historyReceiver/'
    },
    addressTel: {// 通讯录
        list: apiPre + 'mobile/address/book/list',
        search: apiPre + 'mobile/address/book/queryByName'
    },
    application: {//应用管理
        // 所有应用
        allApp: apiPre + 'mobile/menu/getMenus',
        // 保存常用应用
        saveAllApps: apiPre + 'person/app/saveAllApps?mobile=true',
        // 常用应用
        commonApps: apiPre + 'person/app/list'
    },
    allApply: {//发起申请
        list: 'flow/process/applyList'
    },
    notice: {//通知公告
        noticeList: apiPre + 'notice/list',
        noticeInfo: apiPre + 'notice/detail/'
    },
    appVersion: apiPre + 'app_info/current_version',
    document: apiPre + 'mobile/file/list',
    flow: {
        //我的申请
        myProcess: 'flow/processInstance/myProcess?hasVars=true'
    },
    party: {
        //组织生活列表
        orglifeList: apiPre + 'party/life/partylist',
        //组织生活详情
        orglifeDetail: apiPre + 'party/life/detail/',
        //志愿服务列表
        volunteerList: apiPre + 'party/volunteer/partylist',
        //志愿服务详情
        volunteerDetail: apiPre + 'party/volunteer/detail/',
        //党务公开列表
        publicList: apiPre + 'party/public/list',
        //党务公开详情
        publicDetail: apiPre + 'party/public/detail/',
        //党务活动请假关联活动
        relationOrg: apiPre + 'party/leave/activitylist?type=',
        //活动签到
        orgSign: apiPre + 'mobile/party/sign'
    },
    moralEdu: {
        //班级工作
        classInfo: apiPre + 'class/info/mine',
        //学生干部
        studentInfo: apiPre + 'student/mine/list',
        //班级课表
        classSchedule: apiPre + 'class/schedule',
        //学生详情
        studentDetail: apiPre + 'student/detail/',
        myWork: apiPre + 'mobile/class/schedule/my/work',
        //奖励表彰
        rewardList: apiPre + 'reward/list',
        //综合评价
        evaluationList: apiPre + 'quality/evaluation/list',
        //获取奖励
        growthList: apiPre + 'growth/files/list',
        updateStudent: apiPre + 'student/update',
        //班级检查列表
        classCheckList: apiPre + 'class/check/list',
        classCheckAdd: apiPre + 'class/check/add',
        classCheckDetail: apiPre + 'mobile/class/check/detail/',
        //德育活动
        moralActivityList: apiPre + 'moral/activity/list',
        moralActivityDetail: apiPre + 'moral/activity/view/',
        //学生社团
        clubList: apiPre + 'club/achievement/list',
        clubDetail: apiPre + 'club/achievement/view/',

        //毕业生风采
        graduateList: apiPre + 'excellent/graduate/list',
        graduateDetail: apiPre + 'excellent/graduate/detail/',
        //未毕业班级
        noFinishedGrade: apiPre + 'grade/combo/type?type=1',
        //根据年级获取班级
        gradeClass: apiPre + 'grade/classes?gradeNum=',
        //根据年级id获取班级
        gradeClassById: apiPre + 'grade/classes/',
        //根据班级获取学生信息
        classStudent: apiPre + 'student/list',

        //团员我发起的
        myInitMember: apiPre + 'member/apply/mine/list',
        //资助我发起的
        myInitFund: apiPre + 'student/funding/mine/list',
        //班级选择
        classSelector: apiPre + 'mobile/class/check/queryClassByGrade',

    },
    // 我的
    my: {
        // 根据token，获取用户信息存储本地
        myUserInfo: 'framework/boot/info',
        // 用户列表
        myList: apiPre + 'user/list',
        // 用户标签
        tagList: apiPre + 'teacher/archive/querySubjectByUserId',
        // 用户详情
        myInfo: apiPre + 'user/detail/',
        // 用户信息更新
        myUpdate: apiPre + 'user/update',
        // 角色get
        role: 'framework/admin/role/combo',
        register: apiPre+'/user/add',
        scanLogin:{
            scan: apiPre+'/qrcode/login/scan/',
            authorize:apiPre+'/qrcode/login/authorize/',
            cancel: apiPre+'/qrcode/login/cancel/'
        } 
    },
    //我的待办
    todo: {
        // 列表：待处理
        list: 'flow/processInstance/todo/list?hasVars=true',
        // 列表：抄送
        listCopy: 'flow/processInstance/copy/list?hasVars=true',
        // 列表：处理完成
        listComplete: 'flow/processInstance/complete/list?hasVars=true',
        // 模块类型
        moduleType: apiPre + 'flow/group/findAll',
        // 详情
        detail: 'flow/processInstance/detail/',
        // 审批记录
        flowRecord: 'flow/processInstance/flowRecord/',
        //
        flowForm: 'flow/processInstance/getForm',
        //获取部门
        dept: 'party/leave/getdept',
        // 步骤图
        processDiagram: 'flow/processInstance/getProcessDiagram/'

    },
    applyFlow: {
        // 审批列表
        flowList: apiPre + 'mobile/flow/processInstance/getMobileProcessDiagram/',
        // 同意
        complate: 'flow/processInstance/complete',
        // 拒绝
        reject: 'flow/processInstance/reject',
        // 撤销
        revoke: 'flow/processInstance/stopProcess',
    },
    //消息
    message: {
        //全部已读
        readAll: apiPre + 'message/notice/readAll',
        //未读条数
        unreadCount: apiPre + 'message/notice/unreadCount',
        //列表
        list: apiPre + 'message/notice/queryByMonth',
        //单条已读
        readOne: apiPre + 'message/notice/readOne/',
        // 首页展示前两条
        twoList: apiPre + 'message/notice/top?size=2',
        status: '/flow/processInstance/judgeTaskNeedApproval/',
        bind: apiPre+'user/mobile/bind/jpush/',
        bindDevice: apiPre+'user/mobile/bind/device',
        //设备解绑
        unbindDevice: apiPre+'user/mobile/unbind/device'
    },
    // 教学
    edu:{
        // 延时服务列表
        delayList:apiPre+'course/publish/list',
        // 发布延时服务
        publish:apiPre+'course/publish/create',
        // 获取课程名称
        comboList:apiPre+'course/publish/combo',
        // 获取所有年级和班级 GET
        allGradeClass:apiPre+'mobile/class/queryAllClass',
        // 获取班级下的所有学生GET(classId=xx&gradeId=xx)
        allStudentsByClass:apiPre+'mobile/class/queryStudentByClass?',
        // 获取延时服务详情{id}
        publishDetail:apiPre+'course/publish/info/',
        //教学活动
        activity: apiPre+'school/activity/page',
        //教学活动详情
        activityDetail: apiPre+'school/activity/detail/',
        //教学签到类型
        signType: apiPre+'school/activity/sign/type/combo',
        //教学活动签到
        activitySign: apiPre+'school/activity/sign',
        qrSign:apiPre+'school/activity/sign/for/phone'
    },
    teacher:{
        //培训记录
        trainingReport: apiPre+'training/report/list',
        trainingReportDetail:apiPre+'training/report/detail/',
        //教师成果记录详情
        trainingReportDetail: apiPre+'training/report/detail/',
        //教师档案
        teacherInfo:apiPre+'teacher/archive/info?teacherId=',
        //教师工作记录添加
        teacherREsumeAdd:apiPre+'resume/add',
        //积分记录
        markList: apiPre+'integral/manage/page/records',
        //培训记录
        trainingApplyList:apiPre+'training/apply/page',
        //成果上报
        reusltRecords:apiPre+'archivement/escalation/page',
        //教师课程
        course: apiPre+'teacher/archive/class/schedule',
        subjects:apiPre+'teacher/archive/combos',
        courseChange:apiPre+'class/schedule/modify/for/teacher',

    },
    //安全
    duty:{
        // 值班信息
        dutyList:apiPre+'duty/detail/list',
        // 打卡信息
        dutySignInfo:apiPre+'mobile/duty/attend/info',
        // 值班打卡
        dutySign:apiPre+'mobile/duty/attend/sign',
        // 提交值班情况
        dutySubmit:apiPre+'mobile/duty/attend/submit',
        // 日值班记录
        dutyRecord:apiPre+'duty/recording/list',
        // 周、月值班记录
        dutyWeekMonthRecord:apiPre+'duty/recording/statistics/',
        // 安全培训-列表
        trainingList:apiPre+'secure/training/list',
        trainingInfo:apiPre+'secure/training/detail/',
        // 岗位职责
        jobDutyList:apiPre+'job/duty/list',
        jobDutyInfo:apiPre+'job/duty/detail/',
        jobDutyAdd:apiPre+'job/duty/sign'
    },
    // 资产
    asset:{
        // 资产列表[post]
        assetList:apiPre+'property/list',
        // 资产详情[get]+id
        assetInfo:apiPre+'property/detail/',
        // 资产入库[post]
        assetInAdd:apiPre+'property/add',  
        // 资产编辑
        assetUpdate:apiPre+'property/update',
        // 资产盘点
        assetCheck:apiPre+'propertyCheck/check',
        // 新增仓库
        warehouseAdd:apiPre+'warehouse/add',
        // 仓库列表
        warehouseList:apiPre+'warehouse/list',
        // 编辑仓库
        warehouseUpdate:apiPre+'warehouse/update',
        // 删除仓库
        warehouseDelete:apiPre+'warehouse/delete',
        // 获取仓库列表
        warehouseCombo:apiPre+'warehouse/combo',
        // 物品管理
        goodsList:apiPre+'goods/list',
        // 物品入库
        goodsStorge:apiPre+'goods/storge',
        // 物品新增
        goodsAdd:apiPre+'goods/add',
        // 物品编辑
        goodsUpdate:apiPre+'goods/update',
        // 物品详情
        goodsInfo:apiPre+'goods/detail/'
    }
}

