import {Platform, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import MyDatePicker from '../../../component/formDesigner/components/MyDatePicker';

import SpliteLine from '../../../component/SpliteLine';

import OaPicker from '../../../component/formDesigner/components/OaPicker';
import OaPickerTree from '../../../component/OaPickerTree';

import UploadFileView from '../../../component/formDesigner/components/UploadFileView';
import DateRangeJsonStr from '../../../component/formDesigner/components/DateRangeJsonStr';
import DateRangeJsonStrHours from '../../../component/formDesigner/components/DateRangeJsonStrHours';
import ApprovalFormComponent from '../../../component/formDesigner/components/ApprovalFormComponent';
import PaymentInformationComponent from './PaymentInformatiComponentPageComponents/PaymentInformationComponent';
import Table from '../../../component/formDesigner/components/Table';
import MyFilePicker from '../../../component/MyFilePicker';
import CostDetailsComponent from './CostDetailsComponent';
import CostTypeComponent from './CostTypeComponent';
import CitySelectComponent from './CitySelectComponent';
import AddInvoiceComponent from './AddInvoiceComponent';
import SelectPersonComponet from '../../../component/formDesigner/components/SelectPersonComponet';

const componentName = {
  Uploader: '上传组件',
  Select: '选择框组',
  DatePicker: '日期选择器',
  Text: '单行文本',
  TimePicker: '时间选择器',
  Number: '数字',
  TextArea: '多行文本',
  RangePicker: '日期范围选择组件',
  RangePickerHours: '日期范围选择-小时组件',
};

const FormUseItem = ({
  data,
  items,
  label,
  require,
  type,
  rightLabel,
  spliteLine,
  onChangeText = () => {},
  placeholder,
  disabled,
  hasMultiple,
  itemData,
  maximumDate,
  category='',
  fromType
}) => {
  const FormRef = useRef(null);
  useEffect(() => {
    if (FormRef.current) {
      if (data) {
        // 处理数字类型的输入框双向绑定
        if (['TextArea', 'Text', 'Number'].includes(type)) {
          FormRef.current.setNativeProps({text: String(data)});
        }
      }
    }
  }, [data]);

  // 获取日期选择器的格式
  const getDatePickerFormat = () => {
    let formatType = 'yyyy-MM-dd';
    let mode = 'date';
    let customAttributes;
    if(itemData.fieldDef){
      if (itemData.fieldDef.customAttributes) {
        customAttributes =
          typeof itemData.fieldDef.customAttributes == 'string'
            ? JSON.parse(itemData.fieldDef.customAttributes)
            : itemData.fieldDef.customAttributes;
      }
      if (customAttributes && customAttributes.formatType) {
        formatType = customAttributes.formatType
          .replace('YYYY', 'yyyy')
          .replace('DD', 'dd');
      }
    }
   
    // 如果有小时，则mode为datetime
    if (formatType.includes('HH') || formatType.includes('hh')) {
      mode = 'datetime';
    }

    return {formatType, mode};
  };

  // 费用明细组件
  if (type == 'CostDetails') {
    return (
      <CostDetailsComponent
        label={label}
        config={itemData}
        value={data || []}
        onConfirm={val => {
          onChangeText(val);
        }}></CostDetailsComponent>
    );
  }

  // 费用类型组件
  if (type == 'CostType') {
    return (
      <CostTypeComponent
        disabled={disabled}
        label={label}
        fromType={fromType}
        config={itemData}
        value={data}
        onChange={val => {
          onChangeText(val);
        }}></CostTypeComponent>
    );
  }

   // 城市选择组件
   if (type == 'CitySelect') {
    return (
      <CitySelectComponent
        disabled={disabled}
        label={label}
        config={itemData}
        value={data}
        onChange={val => {
          onChangeText(val);
        }}></CitySelectComponent>
    );
  }

  // 添加发票组件
  if (type == 'AddInvoice') {
    return (
      <AddInvoiceComponent
        require={require}
        label={label}
        disabled={disabled}
        config={itemData}
        value={data || []}
        onConfirm={val => {
          onChangeText(val);
        }}></AddInvoiceComponent>
    );
  }

  //   Table组件
  if (type == 'Table') {
    return (
      <Table
        config={itemData}
        data={data || []}
        onChange={val => {
          onChangeText(val);
        }}></Table>
    );
  }

  //   上传附件
  if (type == 'Uploader') {
    return (
      <UploadFileView
        data={data || []}
        detailTitle={label}
        onSuccess={val => {
          let files = val.map(e => {
            return e.file;
          });
          onChangeText(JSON.stringify(files));
        }}></UploadFileView>
    );
  }

  //   多行文本
  if (type == 'TextArea') {
    return (
      <View style={[{backgroundColor: 'white'}]}>
        <View style={[textAreaStyles.label]}>
          <Text style={textAreaStyles.lableFont}>{label}</Text>
          <Text style={{color: 'red', width: 8}}>{require ? '*' : ''}</Text>
        </View>
        <TextInput
          ref={FormRef}
          style={[textAreaStyles.inputArea,{color:'#101010'}]}
          placeholderTextColor={'#ccc'}
          placeholder={placeholder || '请填写'}
          onChangeText={onChangeText}
          editable={!disabled}
          multiline={true}></TextInput>
        {spliteLine ? <SpliteLine style={styles.line}></SpliteLine> : ''}
      </View>
    );
  }

  if (type == 'RangePicker') {
    return (
      <DateRangeJsonStr
        placeholder={placeholder || '请选择'}
        disabled={disabled}
        value={data}
        formatt={'yyyy-MM-dd'}
        onConfirm={date => {
          onChangeText(date);
        }}
        style={{flex: 1}}
        fontStyle={{fontSize: 16, padding: 15, paddingLeft: 20}}
      />
    );
  }
  if (type == 'RangePickerHours') {
    return (
      <DateRangeJsonStrHours
        placeholder={placeholder || '请选择'}
        disabled={disabled}
        value={data}
        formatt={'yyyy-MM-dd'}
        onConfirm={date => {
          onChangeText(date);
        }}
        style={{flex: 1}}
        fontStyle={{fontSize: 16, padding: 15, paddingLeft: 20}}
      />
    );
  }
  
  if (type == 'PaymentInformation') {
    return (
      <PaymentInformationComponent
        filedName={itemData.fieldDef.name}
        placeholder={placeholder || '请选择'}
        disabled={disabled}
        value={data}
        formatt={'yyyy-MM-dd'}
        onConfirm={date => {
          onChangeText(date);
        }}
        style={{flex: 1}}
        fontStyle={{fontSize: 16, padding: 15, paddingLeft: 20}}
      />
    );
  }
  if (type == 'ApprovalForm') {
    return (
      <ApprovalFormComponent
        filedName={itemData.fieldDef.name}
        placeholder={placeholder || '请选择'}
        disabled={disabled}
        require={require}
        value={data}
        category={category}
        formatt={'yyyy-MM-dd'}
        onConfirm={date => {
          onChangeText(date);
        }}
        style={{flex: 1}}
        fontStyle={{fontSize: 16, padding: 15, paddingLeft: 20}}
      />
    );
  }


  if(type == 'ToolTip'){  

    return (
      <View>
        {data?(<View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 12,
            paddingLeft: 15,
            backgroundColor:'white',
          }}>
          <Text style={{color: '#868686', flex: 1, fontSize: 14}}>
            {data}
          </Text>
        </View>):null}
      </View>
      
    )
    
  }

  return (
    <View>
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row', width: 80}}>
            <Text style={styles.lableFont}>{label}</Text>
            <Text style={{color: 'red', width: 8}}>{require ? '*' : ''}</Text>
          </View>
          {type == 'SelectPerson' && (
            <View style={[styles.picker]}>
              <View style={{flex: 1}}>
                <SelectPersonComponet value={data} onConfirm={onChangeText}/>
              </View>
            </View>
          )}
          {type == 'SelectSingleChoice' && (
            <View style={[styles.picker]}>
              <View style={{flex: 1}}>
                <OaPicker
                  disabled={disabled}
                  value={data}
                  items={items}
                  onChangeText={onChangeText}
                  placeholder={'请选择'}
                  position="left"
                  showIcon={false}
                  showRightIcon={true}
                  style={{
                    paddingLeft: 15,
                    paddingVertical: 5,
                    flex: 1,
                  }}></OaPicker>
              </View>
            </View>
          )}
          {type == 'Select' && (
            <View style={[styles.picker]}>
              <View style={{flex: 1}}>
                <OaPickerTree
                  type="Select"
                  hasMultiple={hasMultiple}
                  disabled={disabled}
                  value={data}
                  items={items}
                  onChangeText={onChangeText}
                  placeholder={'请选择'}
                  position="left"
                  showIcon={false}
                  showRightIcon={true}
                  style={{
                    paddingLeft: 15,
                    paddingVertical: 5,
                    flex: 1,
                  }}></OaPickerTree>
                {/* <OaPicker
                  disabled={disabled}
                  value={data}
                  items={items}
                  onChangeText={onChangeText}
                  placeholder={'请选择'}
                  position="left"
                  showIcon={false}
                  showRightIcon={true}
                  style={{
                    paddingLeft: 15,
                    paddingVertical: 5,
                    flex: 1,
                  }}></OaPicker> */}
              </View>
            </View>
          )}
          {type == 'SelectTree' && (
            <View style={[styles.picker]}>
              <View style={{flex: 1}}>
                <OaPickerTree
                  type="SelectTree"
                  hasMultiple={hasMultiple}
                  disabled={disabled}
                  value={data}
                  items={items}
                  onChangeText={onChangeText}
                  placeholder={'请选择'}
                  position="left"
                  showIcon={false}
                  showRightIcon={true}
                  style={{
                    paddingLeft: 15,
                    paddingVertical: 5,
                    flex: 1,
                  }}></OaPickerTree>
              </View>
            </View>
          )}
          {type == 'DatePicker' && (
            <View style={styles.picker}>
              <MyDatePicker
                maximumDate={maximumDate} // 设置最大日期为今天
                placeholder={placeholder || '请选择'}
                disabled={disabled}
                value={data}
                showRightIcon={true}
                mode={getDatePickerFormat().mode}
                formatt={getDatePickerFormat().formatType}
                onConfirm={date => {
                  onChangeText(date);
                }}
                style={{flex: 1}}
                fontStyle={{fontSize: 16, padding: 15, paddingLeft: 15}}
              />
            </View>
          )}
          {type == 'TimePicker' && (
            <View style={styles.picker}>
              <MyDatePicker
                placeholder={placeholder || '请选择'}
                value={data}
                showRightIcon={true}
                mode={'time'}
                formatt={'HH:mm'}
                onConfirm={date => {
                  onChangeText(date);
                }}
                style={{flex: 1}}
                fontStyle={{fontSize: 16, padding: 15, paddingLeft: 15}}
              />
            </View>
          )}

          {type == 'Number' && (
            <View style={styles.picker}>
              {disabled ? (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 12,
                    paddingLeft: 15,
                  }}>
                  <Text style={{color: '#000', flex: 1, fontSize: 16}}>
                    {(data ||data==0) ? Number(data) : '--'}
                  </Text>
                </View>
              ) : (
                <TextInput
                  editable={!disabled}
                  ref={FormRef}
                  onChangeText={txt => {
                    if (txt || txt == 0) {
                      onChangeText(txt);
                    } else {
                      onChangeText(null);
                    }
                  }}
                  value={(data || data ==0) ? String(data) : ''}
                  style={{
                    padding: Platform.OS == 'ios' ? 15 : 10,
                    paddingLeft: 15,
                    flex: 1,
                    fontSize: 16,
                    color:'#101010'
                  }}
                  placeholder={placeholder || '请填写'}
                  placeholderTextColor={'#ccc'}
                  keyboardType={'numeric'}></TextInput>
              )}

              <Text style={{fontSize: 16, paddingRight: 15, paddingLeft: 15}}>
                {rightLabel}
              </Text>
            </View>
          )}
          {type == 'Text' && (
            <View style={styles.picker}>
              {disabled ? (
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 12,
                    paddingLeft: 15,
                  }}>
                  <Text style={{color: '#000', flex: 1, fontSize: 16}}>
                    {data ? data : '--'}
                  </Text>
                </View>
              ) : (
                <TextInput
                  onChangeText={onChangeText}
                  ref={FormRef}
                  style={[
                    {
                      padding: Platform.OS == 'ios' ? 15 : 10,
                      paddingLeft: 15,
                      flex: 1,
                      fontSize: 16,
                      color:'#101010'
                    },
                  ]}
                  editable={!disabled}
                  placeholder={placeholder || '请填写'}
                  value={data}
                  placeholderTextColor={'#ccc'}></TextInput>
              )}

              <Text
                style={{
                  fontSize: 16,
                  paddingRight: 15,
                  paddingLeft: 15,
                }}>
                {rightLabel}
              </Text>
            </View>
          )}
          {
              type == 'file' && <View style={[styles.picker,{marginLeft:-4}]}>
                  <MyFilePicker placeholder={placeholder||'请选择'} value={data} items={items} onConfirm={(value,setIsPickerVisible)=>{
                          onChangeText(value,setIsPickerVisible)
                  }} style={{flex:1}} fontStyle={{fontSize:16,padding:15,paddingLeft:20}} />
          
                  <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>
              </View>
          }
          {/* {type == 'ToolTip' && (
            <View style={styles.picker}>
              <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 12,
                    paddingLeft: 15,
                  }}>
                  <Text style={{color: '#000', flex: 1, fontSize: 16}}>
                    {data ? data : '--'}
                  </Text>
                </View>
            </View>
          )} */}
        </View>
        {/* 是否展示下划线 */}
        {spliteLine ? <SpliteLine style={styles.line}></SpliteLine> : ''}
      </View>
    </View>
  );
};

export default FormUseItem;
const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minHeight: 30,
  },

  background: {
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  inputIOS: {
    fontSize: 15,
    padding: 15,
  },
  inputAndroid: {
    fontSize: 15,
    padding: 10,
  },
});

const textAreaStyles = StyleSheet.create({
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  empty: {
    height: 10,
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    paddingRight: 10,
    flex: 1,
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  inputArea: {
    marginLeft: 15,
    marginBottom: 15,
    marginRight: 15,
    minHeight: 100,
    padding: 0,
    textAlignVertical: 'top',
    fontSize: 16,
  },
  disabledInput: {
    backgroundColor: 'lightgrey', // 设置背景颜色
    opacity: 0.5, // 设置透明度
  },
});
