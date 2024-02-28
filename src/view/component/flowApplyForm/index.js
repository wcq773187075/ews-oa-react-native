// 用于维护申请流程动态表单的引入，键名需要和PC端输入的对应
import {lazy, useRef, forwardRef, useImperativeHandle, useState} from 'react';

// 引入动态表单start
// 请假申请
const LeaveApplicationComponent = lazy(() =>
  import('../../component/flowApplyForm/LeaveApplication'),
);
// 销假申请
const LeaveCancellationApplicationComponent = lazy(() =>
  import('../../component/flowApplyForm/LeaveCancellationApplication'),
);
// 出差申请
const BusinessTripApplicationComponent = lazy(() =>
  import('../../component/flowApplyForm/BusinessTripApplication'),
);
// 补卡申请
const CardReplacementApplicationComponent = lazy(() =>
  import('../../component/flowApplyForm/CardReplacementApplication'),
);
// 加班申请
const OvertimeApplicationComponent = lazy(() =>
  import('../../component/flowApplyForm/OvertimeApplication'),
);
// 外出申请
const GoingOutApplicationComponent = lazy(() =>
  import('../../component/flowApplyForm/GoingOutApplication'),
);




const StudyReportComponent = lazy(() =>
  import('../../component/flowApplyForm/StudyReport'),
);
const OrgApplyComponent = lazy(() =>
  import('../../component/flowApplyForm/PartyOrgApply'),
);
const MemberApplyComponent = lazy(() =>
  import('../../component/flowApplyForm/MemberApply'),
);
const FundApplyComponent = lazy(() =>
  import('../../component/flowApplyForm/FundApply'),
);
const SchoolStatusApplyComponent = lazy(() =>
  import('../../component/flowApplyForm/SchoolStatusApply'),
);
const LaunchBreakApplyComponent = lazy(() =>
  import('../../component/flowApplyForm/LaunchBreakApply'),
);
// 引入动态表单end

// 动态组件
export default DynamicComponentLoader = forwardRef((props, ref) => {
  const ComponentRef = useRef(null);
  // 获取动态组件的表单数据
  const getRuturnData = async () => {
    if(ComponentRef.current){
      const data = await ComponentRef.current.returnData();
      return data
    }else{
      return false
    }
    
  };

  const toInitData =  (formData, pageType='add') => {
    if(ComponentRef.current &&ComponentRef.current.initData){
      ComponentRef.current.initData(formData, pageType);
      return true
    }else{
      return false
    }
    
  };

  // 将ref绑定到组件的某个属性上
  useImperativeHandle(ref, () => ({
    getRuturnData,
    toInitData,
  }));


  switch (props.address) {
    case 'LeaveApplication'://请假申请
      return <LeaveApplicationComponent route={props.route} ref={ComponentRef}/>;
      case 'LeaveCancellationApplication'://销假申请
      return <LeaveCancellationApplicationComponent route={props.route} ref={ComponentRef} />;
      case 'BusinessTripApplication'://出差申请
      return <BusinessTripApplicationComponent route={props.route} ref={ComponentRef} />;
      case 'CardReplacementApplication'://补卡申请
      return <CardReplacementApplicationComponent route={props.route} ref={ComponentRef} />;
      case 'OvertimeApplication'://加班申请
      return <OvertimeApplicationComponent route={props.route} ref={ComponentRef} />;
      case 'GoingOutApplication'://外出申请
      return <GoingOutApplicationComponent route={props.route} ref={ComponentRef} />;
    case 'StudyReport':
      return <StudyReportComponent route={props.route} ref={ComponentRef}/>
    case 'OrgLeave':
      return <OrgApplyComponent route={props.route} ref={ComponentRef}/>
    case 'MemberApply':
      return <MemberApplyComponent route={props.route} ref={ComponentRef}/>
    case 'StudentFundingApply':
      return <FundApplyComponent route={props.route} ref={ComponentRef}/>
    case 'SchoolStatusApply':
      return <SchoolStatusApplyComponent route={props.route} ref={ComponentRef}/>
    case 'LaunchBreakApply':
      return <LaunchBreakApplyComponent route={props.route} ref={ComponentRef}/>
    default:
      return null;
  }
});
