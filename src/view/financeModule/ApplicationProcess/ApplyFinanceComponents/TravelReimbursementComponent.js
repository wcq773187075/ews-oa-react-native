// 表单——差旅报销
import FormSelectItem from '../../../component/formDesigner/components/FormSelectItem';
import React, {forwardRef, useState, useEffect, useImperativeHandle} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { apiPost } from '../../../../request/http';
import Toast from 'react-native-toast-hybrid';
import ConsumptionDetails from '../ConsumptionDetails';


export default FormUse = forwardRef((props, ref) => {
    const [formData, setTheFormData] = useState({
      relateInstanceId:'',//关联出差申请
      relateInstanceName:'',//关联出差申请回显
      titleApplication:'',//申请标题
      companyName:'',//公司名称
      companyId:'',//公司名称
      receiveAccountId:'',//收款信息
      receiveAccountTitle:'',//收款信息名称回显
      remark:'',//描述
      files:'',//附件说明
      consumptionDetailsInfo:[],//消费明细
    });
    const [companyList,setCompanyList] = useState([])
    const route = useRoute();


    // 初始化公司名称
    const getCompanyList = async()=>{
      const res = await apiPost('oa/invoice/list',{
        page:1,
        size:999
      })
      if(res.data.success){
        setCompanyList(res.data.data.result.map(item=>{
          return {
            name:item.unitName,
            value:item.id,
          }
        }))
      }else{
        Toast.error(res.data.msg)
      }
    }

    useEffect(()=>{
      getCompanyList()
    },[])

    useEffect(()=>{
      // 从关联申请页面回来
      if(route.params && route.params.type == 'relateInstance'){
        let selectedRelateInstance = route.params.selectedItems[0]
        let relateInstanceId = selectedRelateInstance.id
        let processVars = selectedRelateInstance.processVars
        let title = processVars.itemTitle
        if(processVars.dateRangeJsonStr){
          let dateRangeJsonStr = JSON.parse(processVars.dateRangeJsonStr)
          let typeDate = {
            '1': '上午',
            '2': '下午',
          };
          title = title + '[' + dateRangeJsonStr.startTime+typeDate[dateRangeJsonStr.startHalf] + '至' + dateRangeJsonStr.endTime+typeDate[dateRangeJsonStr.endHalf] + ']'
        }

        setTheFormData(pre=>{
          return {...pre,relateInstanceId,relateInstanceName:title}
        })

      }
      
      // 从收款信息页面回来
      if(route.params && route.params.type == 'PaymentInformation'){
        let selected = route.params.selectedItems[0]
        setTheFormData(pre=>{
          return {
            ...formData,
            receiveAccountId:selected.id,
            receiveAccountTitle:selected.accountForm+'('+selected.idCard+')',
          }
        })
      }

      // 从费用明细页面回来
      if(route.params && route.params.type == 'ConsumptionDetails'){
        setTheFormData({...formData,consumptionDetailsInfo:[...formData.consumptionDetailsInfo,route.params.data]})
      }

    },[route.params])

    return <View>
       <View>
       <FormSelectItem
                  itemData={{}}
                  data={formData['companyId']}
                  disabled={false}
                  hasMultiple={false}
                  items={
                    companyList
                  }
                  label={'公司名称'}
                  placeholder={'请选择'}
                  rightLabel={''}
                  type={'SelectSingleChoice'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['companyId']: text});
                    // 再把公司名称的中文名存起来，详情的时候就不用查了
                    let company = companyList.find(item=>{
                      return item.value == text
                    })
                    if(company){
                      setTheFormData({...formData, ['companyName']: company.name});

                    }
                  }}
                />
                <FormSelectItem
                  itemData={{fieldDef:{name:'关联申请'}}}
                  data={{
                    relateInstanceId:formData.relateInstanceId,
                    relateInstanceName:formData.relateInstanceName,
                  }}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'关联申请'}
                  placeholder={'请选择'}
                  rightLabel={''}
                  type={'ApprovalForm'}
                  require={true}
                  spliteLine={true}
                  // onChangeText={text => {
                  //   setTheFormData({...formData, ['title']: text});
                  // }}
                />
                <FormSelectItem
                  itemData={{}}
                  data={formData['title']}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'申请标题'}
                  placeholder={'请输入'}
                  rightLabel={''}
                  type={'Text'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['titleApplication']: text});
                  }}
                />
                <FormSelectItem
                  itemData={{}}
                  data={formData['title']}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'报销人'}
                  placeholder={'请选择'}
                  rightLabel={''}
                  type={'SelectPerson'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['title']: text});
                  }}
                />
               <FormSelectItem
                  itemData={{fieldDef:{name:'收款信息'}}}
                  data={{
                    receiveAccountId:formData.receiveAccountId,
                    receiveAccountTitle:formData.receiveAccountTitle,
                  }}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'收款信息'}
                  placeholder={'请选择'}
                  rightLabel={''}
                  type={'PaymentInformation'}
                  require={true}
                  spliteLine={true}
                  // onChangeText={text => {
                  //   setTheFormData({...formData, ['title']: text});
                  // }}
                />
                <FormSelectItem
                  itemData={{}}
                  data={formData['remark']}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'描述'}
                  placeholder={'请输入'}
                  rightLabel={''}
                  type={'TextArea'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['remark']: text});
                  }}
                />
                <View style={{marginVertical:10}}>
                <FormSelectItem
                  itemData={{}}
                  data={formData['files']}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'说明附件'}
                  placeholder={'请输入'}
                  rightLabel={''}
                  type={'Uploader'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['files']: text});
                  }}
                />
                </View>
                
                {/* 费用明细 */}
                <FormSelectItem
                  itemData={{}}
                  data={formData['consumptionDetailsInfo']}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'费用明细'}
                  placeholder={'请输入'}
                  rightLabel={''}
                  type={'CostDetails'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    // setTheFormData({...formData, ['title']: text});
                  }}
                />
                
                </View>
    </View>
})