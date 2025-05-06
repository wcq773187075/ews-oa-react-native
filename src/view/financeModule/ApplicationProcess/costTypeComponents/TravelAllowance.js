// 补助-差旅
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

import FormSelectItem from '../components/FormSelectItem';
import DetailItem from '../../../component/formDesigner/components/DetailItem';
import {getAmountComputeRules} from '../../../../request/api/financeModule/componentApi';
import {differenceInDays, parseISO, isAfter} from 'date-fns';
import {useRoute} from '@react-navigation/native';
import UploadFileView from '../../../component/formDesigner/components/UploadFileView';
import { getFileUrl } from '../../Util/conmmonUtils';

export default LeaveApplication = forwardRef((props, ref) => {
  const [pageType, setPageType] = useState(''); // add edit detail 也可自定义
  const [formValue, setFormValue] = useState({
    invoiceInformation: [],
  });

  // 自动计算金额的逻辑start(注意金额表单项的禁用需要用isDisableAmount控制)

  // 当选择的城市变化时，自动计算金额
  const [amountTip, setAmountTip] = useState('');

  // 计算hotelAmount( info:"酒店金额标准(¥/天)")和subsidyAmount( info:"补贴金额标准(¥/天)")这两种方式 当前表单是否通过
  const computeTopTwoWayIspass = () => {
    let pass = false;
    // 1、首先计算出天数
    const start = parseISO(formValue.startDate);
    const end = parseISO(formValue.endDate);
    // 使用 differenceInDays 计算相差天数
    const daysDifference = differenceInDays(end, start) + 1;
    // 2、根据是否按城市等级划分，取出操作数相关数据(有的没有规则，直接不校验)
    if(!computeAmountRule ||!computeAmountRule.divideCityLevel){
      return true
    }
    let operandInfo =
      computeAmountRule.divideCityLevel == true
        ? computeAmountRule.userGroupList[0].userGroupCityLevels[0]
        : computeAmountRule.userGroupList[0];
    //  3、获取每天的住宿标准
    let standardOneDayAmount = operandInfo.operand1;
    //  4、判断当前的输入金额是否超过标准，如果超过标准，则提示
    if (
      Number(standardOneDayAmount) * daysDifference <
      Number(formValue.amount)
    ) {
      setAmountTip('每天不得超过' + Number(standardOneDayAmount) + '！');
      pass = false;
    } else {
      setAmountTip('');
      pass = true;
    }
    return pass;
  };
  useEffect(() => {
    // 先判断一下开始时间不能大于结束时间
    if (formValue.startDate && formValue.endDate) {
      const start = parseISO(formValue.startDate);
      const end = parseISO(formValue.endDate);
      if (isAfter(start, end)) {
        Toast.error('开始时间不能大于结束时间');
        setFormValue(pre => {
          return {...pre, amount: 0};
        });
        return;
      }
    }

    if (formValue.startDate && formValue.endDate && computeAmountRule) {
      // 如果是hotelAmount( info:"酒店金额标准(¥/天)")和subsidyAmount( info:"补贴金额标准(¥/天)")这两种方式，则金额可以自己输入
      if (
        computeAmountRule.subsidyCalculateWay == 'hotelAmount' ||
        computeAmountRule.subsidyCalculateWay == 'subsidyAmount'
      ) {
        // 但是如果输入的金额超过标准（每天多少钱），要在金额底部提示
        computeTopTwoWayIspass();
      }
    }
  }, [formValue.amount, formValue.startDate, formValue.endDate]);

  // 当选择的城市变化时，自动计算金额
  useEffect(() => {
    if (
      formValue.costCity &&
      formValue.costCity.id &&
      props.consumptionTypeInfo &&
      props.consumptionTypeInfo.costCode
    ) {
      fetchAmountCompute();
    }
  }, [formValue.costCity]);

  // 补贴金额是否禁用
  const isDisableAmount = () => {
    let disabled = true;
    if (computeAmountRule&&computeAmountRule.subsidyCalculateWay) {
      if (
        computeAmountRule.subsidyCalculateWay == 'hotelAmount' ||
        computeAmountRule.subsidyCalculateWay == 'subsidyAmount'
      ) {
        disabled = false;
      }
    }

    // 如果不需要自动计算，则不需要禁用
    if(iscomputeAmount == false){
      disabled = false
    }

    return disabled;
  };

  // 当天数变化是，看看是否要自动计算金额（）
  useEffect(() => {
    // 先判断一下开始时间不能大于结束时间
    if (formValue.startDate && formValue.endDate) {
      const start = parseISO(formValue.startDate);
      const end = parseISO(formValue.endDate);
      if (isAfter(start, end)) {
        Toast.error('开始时间不能大于结束时间');
        setFormValue(pre => {
          return {...pre, amount: 0};
        });
        return;
      }
    }

    // 如果开始日期、结束日期和计算规则都有
    // 只有subsidyAmountCal（补贴金额计算）和subsidyAmountGradCal（补贴金额梯度计算）需要自动计算
    if (formValue.startDate && formValue.endDate && computeAmountRule) {
      if (
        computeAmountRule.subsidyCalculateWay == 'subsidyAmountCal' ||
        computeAmountRule.subsidyCalculateWay == 'subsidyAmountGradCal'
      ) {
        // 1、首先计算出天数
        const start = parseISO(formValue.startDate);
        const end = parseISO(formValue.endDate);
        // 使用 differenceInDays 计算相差天数
        const daysDifference = differenceInDays(end, start) + 1;
        // 2、根据是否按城市等级划分，取出操作数相关数据
        let operandInfo =
          computeAmountRule.divideCityLevel == true
            ? computeAmountRule.userGroupList[0].userGroupCityLevels[0]
            : computeAmountRule.userGroupList[0];
        // 补贴金额计算(自动)
        if (computeAmountRule.subsidyCalculateWay == 'subsidyAmountCal') {
          let amount = daysDifference * operandInfo.operand1;
          setFormValue(pre => {
            return {
              ...pre,
              amount,
            };
          });
        } else if (
          computeAmountRule.subsidyCalculateWay == 'subsidyAmountGradCal'
        ) {
          let amount =
            operandInfo.operand1 * operandInfo.operand2 +
            operandInfo.operand3 * (daysDifference - operandInfo.operand2);
          setFormValue(pre => {
            return {
              ...pre,
              amount,
            };
          });
        }
      }
    }
  }, [formValue.startDate, formValue.endDate, computeAmountRule]);

  // 根据城市和费用类型及发起人id，计算费用金额
  const [computeAmountRule, setComputeAmountRule] = useState({});
  // 有的城市不需要自动计算，默认需要
  const [iscomputeAmount, setIscomputeAmount] = useState(true);

  const fetchAmountCompute = async () => {
    let costCode = props.consumptionTypeInfo.costCode;
    let cityId = formValue.costCity.id;

    const res = await getAmountComputeRules(costCode, cityId);
    if (res.data.success) {
      if(res.data.data[0]){
        setComputeAmountRule(res.data.data[0]);
        setIscomputeAmount(true)

      }else{
        setIscomputeAmount(false)

      }
      console.log('城市规则',JSON.stringify(res.data.data[0]));
      
    } else {
      setIscomputeAmount(false)

      // 有的城市和类型没有自动计算的配置，不用报错
      // Toast.error(res.data.msg);
    }
  };

  // 自动计算金额的逻辑end


  // 回显info/编辑edit
  const [infoData, setInfoData] = useState({
    fileList: [],
    duration: '', //请假时长
    startTime: undefined, //开始时间
    endTime: undefined, //结束时间
    leaveType: undefined, //请假类型
    reason: '', //请假事由
  });

  // const getFileUrl = filesStr => {
  //   let files = [];
  //   try {
  //     files = Array.from(JSON.parse(filesStr));
  //   } catch (error) {
  //     files = [];
  //   }
  //   return files;
  // };

  const getCityName = consumptionTypeInfo => {
    let title = '';
    if (consumptionTypeInfo) {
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
    // 开始时间不能大于结束时间
    const start = parseISO(formValue.startDate);
    const end = parseISO(formValue.endDate);
    if (isAfter(start, end)) {
      Toast.error('开始时间不能大于结束时间');
      return false;
    }

    // 金额
    if (!formValue.amount) {
      Toast.error('请填写金额');

      return false;
    }

    // 发票
    // if (
    //   !formValue.invoiceInformation ||
    //   formValue.invoiceInformation.length == 0
    // ) {
    //   Toast.error('请选择发票');

    //   return false;
    // }

    // 如果提交的金额超过标准，并且超过标准不能提交时
    let isCompliantStandard = computeTopTwoWayIspass();
    if (
      isCompliantStandard == false &&
      computeAmountRule.allowSubmit == false
    ) {
      Toast.error('金额超过标准');
      return false;
    }

    return pass;
  };
  /**
   * 组织一下详情展示数据，把中文和值转换为键值对形式，如果有字典值类似的要回显中文
   */
  const handleDetailData = () => {
    let cityTitle = ''
    if(formValue['costCity'] ){
      cityTitle = formValue['costCity'].title
      if(formValue['costCity'].parentPathName){
        cityTitle = formValue['costCity'].parentPathName.join('/')
        cityTitle = cityTitle +'/'+formValue['costCity'].title
      }
      // 处理城市名称
    }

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
    setFormValue(pre => {
      return {...editData};
    });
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
            detailTitleStyle={{ color: '#666',fontSize:14}}
            data={getFileUrl(formValue.files)}></UploadFileView>
          <UploadFileView
            type="detail"
            detailTitle={'说明附件'}
            detailTitleStyle={{ color: '#666',fontSize:14}}
            data={getFileUrl(formValue.files)}></UploadFileView>
        </View>
      </View>
    );
  }

  if (pageType == 'add' || pageType == 'edit') {
    return (
      <ScrollView style={(flex = 1)}>
        {/* <TouchableOpacity
          onPress={() => {
            console.log(isDisableAmount());
          }}>
          <Text>测试表单数据</Text>
        </TouchableOpacity> */}
        <View>
        <FormSelectItem
            itemData={[{name:'已有发票',value:'invoice'},{name:'待开发票',value:'willInvoice'},{name:'无需发票',value:'noInvoice'}]}
            data={formValue.invoiceWay}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[{name:'已有发票',value:'invoice'},{name:'待开发票',value:'willInvoice'},{name:'无需发票',value:'noInvoice'}]}
            label={'发票类型'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'SelectSingleChoice'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, invoiceWay: text };
              });
            }}
          />
         { formValue.invoiceWay=='invoice'&&<FormSelectItem
            itemData={{}}
            data={formValue.invoices}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'发票'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'AddInvoice'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              console.log("rrrrrrrrrrrrr",text)
              let amount = text.reduce((pre, now) => {
                return Number(pre) + Number(now?.totalAmount ?? 0);
            }, 0)
             amount = Number(amount.toFixed(2));
              setFormValue(pre => {
                return { ...pre, invoices: text,amount:amount};
              });
            }}
          />
          }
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
              setFormValue(pre => {
                return {...pre, costCity: text};
              });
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
              setFormValue(pre => {
                return {...pre, startDate: text};
              });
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
              setFormValue(pre => {
                return {...pre, endDate: text};
              });
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formValue['amount']}
            disabled={isDisableAmount()}
            hasMultiple={false}
            items={[]}
            label={'金额'}
            rightLabel={'元'}
            placeholder={'请输入'}
            type={'Number'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return {...pre, amount: text};
              });
            }}
          />
          {amountTip ? (
            <Text
              style={{
                backgroundColor: '#ffece8',
                paddingHorizontal: 16,
                fontSize: 16,
                paddingVertical: 4,
              }}>
              {amountTip}
            </Text>
          ) : null}
          <FormSelectItem
            itemData={{}}
            data={formValue.invoiceInformation}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'发票'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'AddInvoice'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return {...pre, invoiceInformation: text};
              });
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
              setFormValue(pre => {
                return {...pre, reason: text};
              });
            }}
          />
         <View style={{ height: 10 }}></View>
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
              setFormValue(pre => {
                return { ...pre, sensitiveInstructions: text };
              });
            }}
          />
          <View style={{ height: 10 }}></View>

          <FormSelectItem
              itemData={{}}
              data={formValue['files']}
              disabled={false}
              hasMultiple={false}
              items={[]}
              label={'说明附件'}
              placeholder={'请输入'}
              rightLabel={''}
              type={'Uploader'}
              require={true}
              spliteLine={true}
              onChangeText={text => {
                setFormValue({...formValue, ['files']: text});
              }}
            />
        </View>
      </ScrollView>
    );
  }
});
