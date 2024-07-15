// 表单——差旅报销
import FormSelectItem from '../../component/formDesigner/components/FormSelectItem';
import React, {forwardRef, useState, useEffect, useImperativeHandle} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import { useRoute } from '@react-navigation/native';


export default FormUse = forwardRef((props, ref) => {
    const [formData, setTheFormData] = useState({
      relateInstanceId:'',
      relateInstanceName:'',
      titleApplication:'',//申请标题
    });
    const route = useRoute();


    useEffect(()=>{
      if(route.params && route.params.type == 'relateInstance'){
        console.log('拿回来的数据',JSON.stringify(route.params));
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
    },[route.params])

    return <View>
       <View>
       <FormSelectItem
                  itemData={{}}
                  data={formData['title']}
                  disabled={false}
                  hasMultiple={false}
                  items={
          
                    []
                  }
                  label={'公司名称'}
                  placeholder={'请选择'}
                  rightLabel={''}
                  type={'SelectSingleChoice'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['title']: text});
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
                  type={'SelectSingleChoice'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['title']: text});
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
                  label={'收款信息'}
                  placeholder={'请选择'}
                  rightLabel={''}
                  type={'SelectSingleChoice'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['title']: text});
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
                  label={'描述'}
                  placeholder={'请输入'}
                  rightLabel={''}
                  type={'TextArea'}
                  require={true}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, ['title']: text});
                  }}
                />
                <View style={{marginVertical:10}}>
                <FormSelectItem
                  itemData={{}}
                  data={formData['title']}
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
                    setTheFormData({...formData, ['title']: text});
                  }}
                />
                </View>
                
                {/* 费用明细 */}
                <FormSelectItem
                  itemData={{}}
                  data={formData['title']}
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
                    setTheFormData({...formData, ['title']: text});
                  }}
                />
                
                </View>
    </View>
})