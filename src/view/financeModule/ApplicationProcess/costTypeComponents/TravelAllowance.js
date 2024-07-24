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
import {getFormatChinese} from '../../../../utils';
import {format} from 'date-fns';
import {useRoute} from '@react-navigation/native';
import UploadFileView from '../../../component/formDesigner/components/UploadFileView';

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

  const getFileUrl = filesStr => {
    console.log(JSON.stringify(formValue));
    let files = [];
    try {
      files = Array.from(JSON.parse(filesStr));
    } catch (error) {
      console.log(error);
      files = [];
    }
    console.log('filesStr', filesStr);
    return files;
  };

  const getCityName = consumptionTypeInfo => {
    let title = '';
    if(consumptionTypeInfo){
      title = consumptionTypeInfo.parentPathName.join('/');
      title = title + '/' + consumptionTypeInfo.title;
    }
    return title;
  };

  /**
   * 表单校验
   */
  const validateForm = async () => {
    let pass = true;
    // 消费城市
    if (!formValue.costCity) {
      Toast.error('请选择消费城市');

      return false;
    }
    // 开始日期
    if (!formValue.startDate) {
      Toast.error('请选择开始日期');

      return false;
    }
    // 结束日期
    if (!formValue.endDate) {
      Toast.error('请选择结束日期');

      return false;
    }
    // 金额
    if (!formValue.amount) {
      Toast.error('请填写金额');

      return false;
    }

    // 发票
    if (
      !formValue.invoiceInformation ||
      formValue.invoiceInformation.length == 0
    ) {
      Toast.error('请选择发票');

      return false;
    }

    return pass;
  };
  /**
   * 组织一下详情展示数据，把中文和值转换为键值对形式，如果有字典值类似的要回显中文
   */
  const handleDetailData = () => {
    let cityTitle = formValue['costCity'].parentPathName.join('/');
    cityTitle = cityTitle + '/' + formValue['costCity'].title;

    let result = [
      {
        label: '金额',
        value: formValue['amount'],
        show: false, //另类展示，和别的展示不一样
      },
      {
        label: '消费城市',
        value: cityTitle,
      },
      {
        label: '日期',
        value: formValue['startDate'] + '~' + formValue['endDate'],
      },
      {
        label: '消费事由',
        value: formValue['reason'] || '',
      },
    ];

    return result;
  };

  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    let params = {
      formData: {
        ...formValue,
      },
      detailData: [...handleDetailData()],
    };

    return params;
  };

  /**
   * 回显编辑数据
   */
  const initEditData = editData => {
    setFormValue(editData);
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
    setPageType(pageType);
    if (pageType == 'add') {
      setInfoData(formData);
    } else if (pageType == 'edit' || pageType == 'detail') {
      initEditData(formData);
    }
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
    // init();
  }, []);

  const route = useRoute();
  useEffect(() => {
    // 如果从选择城市页面回来,则处理城市数据
    if (route.params && route.params.type == 'CitySelectPage') {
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
      <View>
        <View style={{backgroundColor: 'white', paddingHorizontal: 15}}>
          <DetailItem
            title="消费城市"
            detail={getCityName(formValue.costCity)}></DetailItem>
          <DetailItem
            title="开始日期"
            detail={formValue.startDate}></DetailItem>
          <DetailItem title="结束日期" detail={formValue.endDate}></DetailItem>
          <DetailItem title="金额" detail={formValue.amount}></DetailItem>
          <DetailItem title="消费事由" detail={formValue.reason}></DetailItem>
          <UploadFileView
            type="detail"
            detailTitle={'发票'}
            data={getFileUrl(formValue.files)}></UploadFileView>
          <UploadFileView
            type="detail"
            detailTitle={'说明附件'}
            data={getFileUrl(formValue.files)}></UploadFileView>
        </View>
      </View>
    );
  }

  if (pageType.includes(['add', 'edit']) != -1) {
    return (
      <ScrollView style={(flex = 1)}>
        {/* <TouchableOpacity onPress={()=>{
          console.log(JSON.stringify(formValue));
        }}>
          <Text>测试表单数据</Text>
        </TouchableOpacity> */}
        <View>
          {/* 消费城市 */}
          <FormSelectItem
            itemData={{}}
            data={formValue['costCity']}
            disabled={pageType == 'detail' ? true : false}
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
            disabled={pageType == 'detail' ? true : false}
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
            disabled={pageType == 'detail' ? true : false}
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
          <FormSelectItem
            itemData={{}}
            data={formValue['amount']}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'金额'}
            rightLabel={'元'}
            placeholder={'请输入'}
            type={'Number'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, ['amount']: text});
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formValue['invoiceInformation']}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'发票'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'AddInvoice'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, ['invoiceInformation']: text});
            }}
          />
          {/* 间隔 */}
          <View style={{height: 10}}></View>
          <FormSelectItem
            itemData={{}}
            data={formValue['reason']}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'消费事由'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, ['reason']: text});
            }}
          />
          <View style={{marginVertical: 10}}>
            {pageType == 'detail' ? (
              <View style={{backgroundColor: 'white', marginHorizontal: 10}}>
                <UploadFileView
                  type="detail"
                  detailTitle={'说明附件'}
                  data={getFileUrl(formValue.files)}></UploadFileView>
              </View>
            ) : (
              <FormSelectItem
                itemData={{}}
                data={formValue['files']}
                disabled={pageType == 'detail' ? 'detail' : false}
                hasMultiple={false}
                items={[]}
                label={'说明附件'}
                placeholder={'请输入'}
                rightLabel={''}
                type={'Uploader'}
                require={false}
                spliteLine={true}
                onChangeText={text => {
                  setFormValue({...formValue, ['files']: text});
                }}
              />
            )}
          </View>

          <FormSelectItem
            itemData={{}}
            data={formValue['sensitiveInstructions']}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'敏感说明'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              setFormValue({...formValue, ['sensitiveInstructions']: text});
            }}
          />

          {/* <View style={formItemStyles.empty} /> */}
        </View>
      </ScrollView>
    );
  }
});
