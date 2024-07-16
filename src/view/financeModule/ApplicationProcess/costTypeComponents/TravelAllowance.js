// 请假申请
import Toast from 'react-native-toast-hybrid';

import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  TextInput,
  Alert,
  TouchableOpacity,
} from 'react-native';
import {getDictValueList, getDictLabel} from '../../../../request/api/dict';
import {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';

import FormSelectItem from '../../../component/formDesigner/components/FormSelectItem';
import DetailItem from '../../../component/formDesigner/components/DetailItem';
import {getDifferenceDay, getFormatTime} from '../../../../utils';
import {getFormatChinese} from '../../../../utils';
import {format} from 'date-fns';
import { useRoute } from '@react-navigation/native';

export default LeaveApplication = forwardRef((props, ref) => {
  const [pageType, setPageType] = useState('add'); // add edit detail 也可自定义
  const [formValue, setFormValue] = useState({
    startDate: undefined, //开始日期
    endDate: undefined, //结束日期
  });



  // 回显info/编辑edit
  const [infoData, setInfoData] = useState({
    fileList: [],
    duration: '', //请假时长
    startTime: undefined, //开始时间
    endTime: undefined, //结束时间
    leaveType: undefined, //请假类型
    reason: '', //请假事由
  });

  /**
   * 表单校验
   */
  const validateForm = async () => {
    let pass = true;
    // 请假类型
    if (!formValue.leaveType) {
      Toast.error('请选择请假类型');

      return false;
    }
    // 开始时间
    if (!formValue.startTime) {
      Toast.error('请选择开始时间');

      return false;
    }
    // 结束时间
    if (!formValue.endTime) {
      Toast.error('请选择结束时间');

      return false;
    }
    // 请假时长
    if (!formValue.duration) {
      Toast.error('请填写请假时长');

      return false;
    }

    return pass;
  };
  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    let params = {...formValue};
    params.startTime = getFormatTime('startTime', params.startTime);
    params.endTime = getFormatTime('endTime', params.endTime);
    console.log('提交给后端的数据', params);
    return params;
  };

  /**
   * 该方法是必须暴露出来，外部组件可以调取该方法获取表单数据
   * @param validate 是否校验表单，默认是true
   */
  const returnData = async (validate = true) => {
    // 如果不校验，直接返回form数据
    if (!validate) {
      return handleFormData();
    }
    const pass = await validateForm();

    if (!pass) {
      return false;
    }
    return handleFormData();
  };

  /**
   * 该方法是必须暴露出来
   * @param formData 流程中的processVars中的数据
   * @param pageType 页面状态
   */
  const initData = (formData, pageType = 'add') => {
    console.log('动态组件接到数据', formData);
    console.log('动态组件接到数据', pageType);
    setPageType(pageType);
    setInfoData(formData);
  };

  const [DictOptions, setDictOptions] = useState({
    leaveTypeOptions: [],
    urgencyDegreeDict: [],
  });

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const initDict = async () => {
    const dictValueList = await getDictValueList([
      'leaveType',
      'urgencyDegree',
    ]);
    dictValueList['leaveType'].forEach(item => {
      item.label = item.name;
    });
    setDictOptions({
      ...DictOptions,
      leaveTypeOptions: dictValueList['leaveType'],
      urgencyDegreeDict: dictValueList['urgencyDegree'],
    });
  };

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const init = async () => {
    initDict();
  };

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 页面初始化
    console.log('页面初始化');
    init();
  }, []);

  const route = useRoute()
  useEffect(() => {
    // 如果从选择城市页面回来,则处理城市数据
    if(route.params && route.params.type == 'CitySelectPage'){
    console.log('拿回来的城市数据',JSON.stringify(route.params));
    setFormValue({...formValue, ['costCity']: route.params.data});


    }

  }, [route.params]);


  // 暴露的方法
  // 将ref绑定到组件的某个属性上
  useImperativeHandle(ref, () => ({
    returnData,
    initData,
  }));
  if (pageType == 'detail') {
    return (
      <ScrollView
        style={{
          paddingVertical: 10,
          paddingHorizontal: 15,
          backgroundColor: 'white',
        }}>
        <DetailItem title="事项编号" detail={infoData.itemNo}></DetailItem>
        <DetailItem
          title="提交时间"
          detail={
            infoData.createTime
              ? format(infoData.createTime, 'yyyy-MM-dd HH:mm')
              : infoData.createTime
          }></DetailItem>
        <DetailItem
          title="紧急程度"
          detail={getDictLabel(
            infoData.urgencyDegree,
            DictOptions.urgencyDegreeDict,
            'name',
          )}></DetailItem>
        <DetailItem
          title="请假类型"
          detail={getDictLabel(
            infoData.leaveType,
            DictOptions.leaveTypeOptions,
            'name',
          )}></DetailItem>
        <DetailItem
          title="开始时间"
          detail={getFormatChinese(
            'startTime',
            infoData.startTime,
          )}></DetailItem>
        <DetailItem
          title="结束时间"
          detail={getFormatChinese('endTime', infoData.endTime)}></DetailItem>
        <DetailItem
          title="请假时长"
          detail={infoData.duration + '天'}></DetailItem>
        <DetailItem title="请假事由" detail={infoData.reason}></DetailItem>
      </ScrollView>
    );
  }
  if (pageType == 'add') {
    return (
      <ScrollView style={(flex = 1)}>
        <View>
          {/* 消费城市 */}
          <FormSelectItem
            itemData={{}}
            data={formValue['costCity']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'消费城市'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'CitySelect'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, ['costCity']: text});
            }}
          />
          {/* 开始日期 */}
          <FormSelectItem
            itemData={{}}
            data={formValue['startDate']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'开始日期'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'DatePicker'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
                setFormValue({...formValue, ['startDate']: text});
            }}
          />
          {/* 结束日期 */}
          <FormSelectItem
            itemData={{}}
            data={formValue['endDate']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'结束日期'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'DatePicker'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
                setFormValue({...formValue, ['endDate']: text});
            }}
          />

          {/* <View style={formItemStyles.empty} /> */}
        </View>

   

    
      </ScrollView>
    );
  }
});

