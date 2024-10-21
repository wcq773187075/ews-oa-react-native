import {Platform, StyleSheet, Text, TextInput, View} from 'react-native';
import React, {useEffect, useState, useRef} from 'react';
import MyDatePicker from './MyDatePicker';
import SpliteLine from '../../SpliteLine';
import OaPicker from './OaPicker';
import OaPickerTree from '../../OaPickerTree';
import UploadFileView from './UploadFileView';
import DateRangeJsonStr from './DateRangeJsonStr';
import DateRangeJsonStrHours from './DateRangeJsonStrHours';
import ApprovalFormComponent from './ApprovalFormComponent';
import PaymentInformationComponent from './PaymentInformationComponent';
import Table from './Table';
import MyFilePicker from '../../MyFilePicker';
import CostDetailsComponent from '../../../financeModule/ApplicationProcess/components/CostDetailsComponent';
import CostTypeComponent from '../../../financeModule/ApplicationProcess/components/CostTypeComponent';
import CitySelectComponent from '../../../financeModule/ApplicationProcess/components/CitySelectComponent';
import AddInvoiceComponent from '../../../financeModule/ApplicationProcess/components/AddInvoiceComponent';
import SelectPersonComponet from './SelectPersonComponet';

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
  maximumDate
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
        placeholder={placeholder ||'请选择'}
        detailTitle={label}
        require={require}
        disabled={disabled}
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
        config={itemData}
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
                  placeholder={placeholder ||'请选择'}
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
                  placeholder={placeholder ||'请选择'}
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
                  placeholder={placeholder ||'请选择'}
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
                    {String(data) ? Number(data) : '已禁用'}
                  </Text>
                </View>
              ) : (
                <TextInput
                  editable={!disabled}
                  ref={FormRef}
                  onChangeText={txt => {
                    if (txt || txt == 0) {
                      onChangeText(Number(txt));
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
                  }}
                  placeholder={placeholder || '请填写'}
                  placeholderTextColor={'#ccc'}
                  keyboardType={'numeric'}></TextInput>
              )}

              <Text style={{fontSize: 16, paddingRight: 15, paddingLeft: 15,color:'#101010'}}>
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
                  color:'#101010'
                }}>
                {rightLabel}
              </Text>
            </View>
          )}
          {
              type == 'file' && <View style={[styles.picker,{marginLeft:-4}]}>
                  <MyFilePicker placeholder={placeholder||'请选择'} disabled={disabled} value={data} items={items} onConfirm={(value,setIsPickerVisible)=>{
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
