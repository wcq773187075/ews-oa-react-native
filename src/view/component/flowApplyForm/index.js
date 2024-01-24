// 用于维护申请流程动态表单的引入，键名需要和PC端输入的对应
import {lazy, useRef, forwardRef, useImperativeHandle} from 'react';

// 引入动态表单start
// 请假申请
const LeaveApplicationComponent = lazy(() =>
  import('../../component/flowApplyForm/LeaveApplication'),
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

  // 将ref绑定到组件的某个属性上
  useImperativeHandle(ref, () => ({
    getRuturnData,
  }));

  switch (props.address) {
    case 'LeaveApplication':
      return <LeaveApplicationComponent ref={ComponentRef} />;
    case 'StudyReport':
      return <StudyReportComponent ref={ComponentRef}/>
    case 'OrgLeave':
      return <OrgApplyComponent ref={ComponentRef}/>
    case 'MemberApply':
      return <MemberApplyComponent ref={ComponentRef}/>
    case 'StudentFundingApply':
      return <FundApplyComponent ref={ComponentRef}/>
    default:
      return null;
  }
});
