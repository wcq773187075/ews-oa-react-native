import { BASE_URL } from "../http";

const apiPre = 'oa/';
export default Api = {
    // 设置
    setting:{
        ticket: '/framework/admin/user/ticket',//修改密码票据
        updatePwd: '/framework/admin/user/resetPwd',
    },
    // 公司新闻
    campusNews: {
        list: apiPre + 'news/mobile/list',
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
        // 汇报详情删除
        reportDelete: apiPre + 'work/report/delete/',
        // 汇报详情编辑
        reportUpdate: apiPre + 'work/report/update/',
        // 最近接收汇报人员获取
        historyReceiver:apiPre+'work/report/historyReceiver/',
         // 个人统计
         personalCensus:apiPre+'work/report/personalCensus',
         // 团队统计
         teamCensus:apiPre+'work/report/teamCensus'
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
        avatarUpdate: apiPre + 'user/avatar/update',
        // 角色get
        role: 'framework/admin/role/combo',
        register: apiPre+'/user/add',
        chatInfo: apiPre+'/mobile/chat/info',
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
        flowRecords: 'flow/processInstance/flowRecords/',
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
        // 转办
        swtichTask: 'flow/processInstance/assignTask',
        // 加签
        delegateTask: 'flow/processInstance/delegateTask',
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
        list: apiPre + 'mobile/notice/data',
        //列表
        typeList: apiPre + 'message/notice/list',
        unreadType:apiPre+'mobile/notice/unread?type=',
        //单条已读
        readOne: apiPre + 'message/notice/readOne/',
        // 首页展示前两条
        twoList: apiPre + 'message/notice/top?size=2',
        status: 'flow/processInstance/judgeTaskNeedApproval/',
        bind: apiPre+'user/mobile/bind/jpush/',
        checkDevice: apiPre+'mobile/device/check',
        //设备解绑
        unbindDevice: apiPre+'user/mobile/unbind/device'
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
    hour:{
        myInitList:apiPre+'workhour/job/unit/list',
        dict: apiPre+'workhour/job/unit/status/combo',
        pass:apiPre+'workhour/job/unit/audit?id=',
        reject:apiPre+'workhour/job/unit/reject',
        batch:apiPre+'workhour/job/unit/batch/audit',
        project:apiPre+'work/hour/person/year/count',
        self:apiPre+'workhour/job/unit/dept/count/month/person',
        info:apiPre+'workhour/job/unit/info',
        stat:`https://${BASE_URL}/`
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
    },
    //企业活动
    edu:{
        //企业活动
        activity: apiPre+'enterprise/activity/page',
        //企业活动详情
        activityDetail: apiPre+'enterprise/activity/detail/',
        //企业签到类型
        signType: apiPre+'enterprise/activity/sign/type/combo',
        //企业活动签到
        activitySign: apiPre+'enterprise/activity/sign',
        qrSign:apiPre+'enterprise/activity/sign/for/phone'
    },
    chat:{
        //列表
        list: apiPre+'chat/view/mine/top/list',
        viewGet : apiPre+'chat/view/get',
        history: apiPre+'chat/message/user/history/',
        historyGroup: apiPre+'chat/message/group/history/',
        dbHistory: apiPre+'chat/message/user/history/db/',
        dbHistoryGroup: apiPre+'chat/message/group/history/db/',
        send: apiPre+'chat/message/user/send',
        config: apiPre+'chat/message/config',
        addGroup: apiPre+'chat/group/add',
        invite: apiPre+'chat/group/invite',
        users:apiPre+'chat/group/user/list',
        groupSend:apiPre+'chat/message/user/group/send',
        groupChangeName: apiPre+'chat/group/update',
        messageDel:apiPre+'chat/message/delete/',
        viewDel:apiPre+'chat/view/delete/',
        backMsg:apiPre+'chat/message/back/',
        leaveGroup:apiPre+'chat/group/leave/',
        groupMoveUser:apiPre+'chat/group/move/',
        toTop:apiPre+'chat/view/on/top/',
        cancelTop: apiPre+'chat/view/off/top/', 
        ignore:apiPre+'chat/view/ignore/',
        receive: apiPre+'chat/view/receive/', 
        clear:apiPre+'chat/message/clear/',
        groupClear:apiPre+'chat/message/group/clear/',
        unread:apiPre+'chat/message/mine/unread/count',
        groupMsgRead:apiPre+'chat/message/group/read/info/',
        groupList:apiPre+'chat/group/list'
    },
    finance:{
        invoiceCheck:'finance/invoice/check'
    }

}

