import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
} from 'react-native';
import Modal from 'react-native-modal';
import FormUseItem from './FormSelectItem';
import {apiPost} from '../../../../request/http';
import Toast from 'react-native-toast-hybrid';
import SpliteLine from '../../SpliteLine';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';

const {width, height} = Dimensions.get('window');
const Table = ({config, onChange = () => {}, data}) => {
  const [tableData, setTableData] = useState({fieldDef: {}});
  const [tableRow, setTableRow] = useState([]);
  useEffect(() => {
    // 如果没有数据，则置空
    if (tableRow.length < 1) {
      onChange(null);
    }
    // 如果有一个必填项没填，则不给父组件传递数据
    let isPass = validateTable();
    if (isPass) {
      if (tableRow.length) {
        onChange(JSON.stringify(tableRow));
      } else {
        onChange(null);
      }
    }
    // else {
    //   onChange(null);
    // }
  }, [tableRow, tableData]);

  // 数据回显
  useEffect(() => {
    // 再次发起时的回显
    if (typeof data == 'string' && data) {
      setTableRow(JSON.parse(data));
    }
  }, [data]);

  const [attributes, setAttributes] = useState({
    required: false,
    hasSelect: false,
    selectBtnName: '选择',
    dataUrl: '',
    tableShowFields: [],
    // {
    //   "label": "所在仓库",
    //   "value": "teacherName",
    //   "key": "teacherName",
    //   "option": {
    //     "label": "所在仓库",
    //     "value": "teacherName"
    //   },
    //   "originLabel": "所在仓库"
    // }
  });
  const renderItemPicker = ({item, index}) => (
    <TouchableOpacity
      onPress={() => {
        setPickerShow(false);
        handleAdd(JSON.parse(item.id));
      }}>
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'left',
          paddingLeft: 10,
          borderBottomWidth:
            pickerOptions.length > 0 && index == pickerOptions.length - 1
              ? 0
              : 1,
          marginHorizontal: 20,
          borderBottomColor: '#EAEAEA',
        }}>
        <Text style={{fontSize: 16, paddingVertical: 15, color: '#101010'}}>
          {item.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
  const [pickerShow, setPickerShow] = useState(false);
  const [pickerOptions, setPickerOptions] = useState([]);
  const handleSelect = () => {
    setPickerShow(true);
  };

  // 如果有选择按钮，则请求接口选择
  const handleHasSelect = () => {
    const theAttributes =
      typeof config.fieldDef.attributes == 'string'
        ? JSON.parse(config.fieldDef.attributes)
        : config.fieldDef.attributes;
    setAttributes(theAttributes);

    if (theAttributes.hasSelect == true && theAttributes.dataUrl) {
      // 请求接口的全部数据
      handleFetchOption(
        theAttributes.dataUrl.substring(1),
        theAttributes.tableShowFields,
      );
    }

    // 如果必填，则至少有一项且不能删除
    if(theAttributes.required == true){
      setTableRow([{uid: generateRandomId(8)}])
    }
  };

  // 请求可选择的接口书就
  const handleFetchOption = (url, tableShowFields) => {
    const params = {
      page: 1,
      size: 999,
    };
    apiPost(url, params).then(res => {
      if (res.data.success) {
        let result = res.data.data.result;
        // ["teacherName"]
        let keys = [];
        if (tableShowFields && tableShowFields.length) {
          tableShowFields.forEach(item => {
            keys.push(item.key);
          });
        }

        // 如果是Select类型的字段，则请求回来的数据加上回显
        // [{key:'status',options:[name:'使用',value:'used']}]
        let selectOptionsAndKey = [];
        if (config && config.children && config.children.length) {
          config.children.forEach(item => {
            if (item.fieldDef.fieldType.type == 'Select') {
              selectOptionsAndKey.push({
                key: item.fieldDef.name,
                options: item.fieldDef.options || [],
              });
            }
          });
        }

        // [{title:,id:}]
        let options = [];
        result.forEach(item => {
          let title = '';
          keys.forEach(key => {
            let isSelectType = selectOptionsAndKey.find(field => {
              return field.key == key;
            });
            if (isSelectType) {
              // 如果是选择组件，则获取回显值，用于展示
              let fieldShow = '';
              isSelectType.options.forEach(dictField => {
                if (dictField.value == item[key]) {
                  fieldShow = dictField.name;
                }
              });
              title = title + ' | ' + (String(fieldShow) || '--');
            } else {
              title = title + ' | ' + (String(item[key]) || '--');
            }
          });
          item.uid = generateRandomId(8);
          options.push({
            title: title.substring(3),
            id: JSON.stringify(item),
          });
        });
        setPickerOptions(options);
        // options赋值
      } else {
        Toast.error(res.data.msg);
      }
    });
  };

  useEffect(() => {
    setTableData(config);
    handleHasSelect();
  }, [config]);

  //   校验必填项是否填写
  const validateTable = () => {
    // 先把必填的字段拿出来，方便校验
    const keys = [];
    if (tableData.children && tableData.children.length) {
      tableData.children.forEach(item => {
        if (JSON.parse(item.fieldDef.attributes).required == true) {
          keys.push(item.fieldDef.name);
        }
      });
    }

    let isPass = true;
    if (keys && keys.length) {
      tableRow.forEach(formItem => {
        keys.forEach(key => {
          if (!formItem[key]) {
            isPass = false;
            return;
          }
        });
      });
    }

    // 如果是必填，且没有一个，则置为false
    if (attributes.required == true && tableRow.length == 0) {
      isPass = false;
    }

    return isPass;
  };

  // 获取是否禁用表单
  const getIsDisabled = fieldDef => {
    let disabled = false;

    // 优先级 第一个if高
    if (JSON.parse(fieldDef.attributes).disabled == true) {
      disabled = true;
    } else if (fieldDef.canEdit == false) {
      disabled = true;
    }
    return disabled;
  };

  //   生成id
  function generateRandomId(length) {
    let result = '';
    const characters =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }

  //   增加一行
  const handleAdd = rowItem => {
    if (rowItem) {
      // 去重
      let isRepeat = tableRow.find(item => {
        return item.id == rowItem.id;
      });
      if (isRepeat) {
        Toast.info('不可以重复添加');
      } else {
        setTableRow([...tableRow, {...rowItem}]);
      }
    } else {
      setTableRow([...tableRow, {uid: generateRandomId(8)}]);
    }
  };

  //   删除某一行
  const handleRemove = record => {
    let result = tableRow.filter(item => {
      return item.uid != record.uid;
    });
    setTableRow(result);
  };

  // 每一行的某一项数据改变
  const handleRowItemChange = (value, key, index) => {
    const preData = JSON.parse(JSON.stringify(tableRow));
    preData[index][key] = value;
    setTableRow([...preData]);
  };

  // 获取选择组件的可选值
  const getSelectOptions = item => {
    let options = [];

    if (item.fieldDef.options) {
      options = item.fieldDef.options;
    }
    return options;
  };

  // 获取渲染的表单项类型
  const getItemType = fieldDef => {
    let type = fieldDef.fieldType.type;
    if (type == 'Select') {
      let customAttributes =
        typeof fieldDef.customAttributes == 'string'
          ? JSON.parse(fieldDef.customAttributes)
          : fieldDef.customAttributes;
      let attributes =
        typeof fieldDef.attributes == 'string'
          ? JSON.parse(fieldDef.attributes)
          : fieldDef.attributes;

      if (
        customAttributes &&
        customAttributes.dynamicConfig &&
        customAttributes.dynamicConfig.hasTree == true
      ) {
        // 树选择
        type = 'SelectTree';
      } else if (attributes && attributes.hasMultiple == true) {
        // 多选
        type = 'Select';
      } else {
        // 单选
        type = 'SelectSingleChoice';
      }
    }

    return type;
  };

  const navigation = useNavigation();
  const route = useRoute();

  // 根据扫码获取的ID，获取到当前列表对应的数据
  const getTableRowByID = id => {
    let result = null;
    pickerOptions.forEach(item => {
      if (JSON.parse(item.id).id == id) {
        result = item.id;
      }
    });
    return result;
  };

  // 获取数据的回显值(主要处理ToolTip静态数据,常规方法没展示出来)
const getFormValue = (value,item)=>{
  if(value){
    return value
  }
  if(getItemType(item.fieldDef) == 'ToolTip'){
    const attributes = JSON.parse(item.fieldDef.attributes)
    return item.fieldDef.title + attributes.toolTipcontent
  }

  return value
}

  useEffect(() => {
    // 扫描二维码
    if (
      route.params &&
      route.params.data &&
      route.params.data.value &&
      route.params.from == 'QrCode'
    ) {
      const result = getTableRowByID(route.params.data.value);
      if (result) {
        handleAdd(JSON.parse(result));
      } else {
        Toast.info('没有相关信息！');
      }
    }
  }, [route.params]);

  return (
    <View style={{flexDirection: 'column', flex: 1}}>
      {/* <TouchableOpacity
        onPress={() => {
          console.log(JSON.stringify(tableData));
        }}>
        <Text>打印</Text>
      </TouchableOpacity> */}
      <View>
        {tableRow.map((item, index) => {
          return (
            <View key={item.uid}>
              {/* 标题 */}
              <View
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  paddingHorizontal: 16,
                  paddingVertical: 6,
                }}>
                <View>
                  <Text>{tableData.fieldDef.title + (index + 1)}</Text>
                </View>
                <View>
                  {/* {(attributes.required&&tableRow.length ==1)?null:<TouchableOpacity
                    onPress={() => {
                      handleRemove(item);
                    }}>
                    <Text style={{color: '#007cf6'}}>删除</Text>
                  </TouchableOpacity>} */}

                  <TouchableOpacity
                    onPress={() => {
                      handleRemove(item);
                    }}>
                    <Text style={{color: '#007cf6'}}>删除</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* 每一行 */}
              {tableData.children &&
                tableData.children.length > 0 &&
                tableData.children.map((itemC, indexC) => {
                  return (
                    <FormUseItem
                      itemData={itemC}
                      key={indexC + 'children'}
                      disabled={getIsDisabled(itemC.fieldDef)}
                      data={getFormValue(tableRow[index][itemC.fieldDef.name],itemC)}
                      hasMultiple={
                        JSON.parse(itemC.fieldDef.attributes).hasMultiple
                      }
                      items={getSelectOptions(itemC)}
                      label={itemC.fieldDef.title}
                      placeholder={itemC.fieldDef.placeholder}
                      rightLabel={
                        JSON.parse(itemC.fieldDef.attributes).afterText
                      }
                      type={getItemType(itemC.fieldDef)}
                      require={JSON.parse(itemC.fieldDef.attributes).required}
                      spliteLine={true}
                      onChangeText={text => {
                        handleRowItemChange(text, itemC.fieldDef.name, index);
                      }}
                    />
                  );
                })}
            </View>
          );
        })}
      </View>

      {attributes.hasSelect == true ? (
        <View>
          <View
            style={{
              backgroundColor: 'white',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              paddingVertical: 10,
            }}>
            <TouchableOpacity
              onPress={() => {
                handleSelect();
              }}>
              <Text style={{color: '#007cf6', fontSize: 16}}>
                {attributes.selectBtnName}
              </Text>
            </TouchableOpacity>
          </View>
          <View
            style={{
              backgroundColor: 'white',
            }}>
            <SpliteLine
              style={{paddingLeft: 16, paddingRight: 16}}></SpliteLine>
          </View>
          <View
            style={{
              backgroundColor: 'white',
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              marginBottom: 10,
              paddingVertical: 10,
            }}>
            <TouchableOpacity
              onPress={() => {
                navigation.navigate('ScanScreen', {from: 'ApplyAdd'});
              }}>
              <Text style={{color: '#007cf6', fontSize: 16}}>扫码获取</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        <View
          style={{
            backgroundColor: 'white',
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'center',
            marginBottom: 10,
            paddingVertical: 10,
          }}>
          <TouchableOpacity
            onPress={() => {
              handleAdd();
            }}>
            <Text style={{color: '#007cf6', fontSize: 16}}>
              新增{tableData.fieldDef.title}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* <TouchableOpacity
            onPress={() => {
              console.log('tableData',JSON.stringify(tableData));
              console.log('tableRow',JSON.stringify(tableRow));
            }}>
            <Text style={{color: '#007cf6', fontSize: 16}}>打印</Text>
          </TouchableOpacity> */}

      {/* 选择弹窗 */}
      <Modal animationType="none" transparent={true} visible={pickerShow}>
        <View
          style={{width: width, height, position: 'relative', marginLeft: -18}}>
          <View
            style={{
              position: 'absolute',
              width,
              height,
              backgroundColor: 'rgba(0,0,0,.5)',
            }}
          />
          <View style={[pickerStyles.centeredView]}>
            <View style={pickerStyles.modalView}>
              <View
                style={{borderBottomWidth: 1, borderBottomColor: '#EAEAEA'}}>
                <TouchableOpacity
                  style={{
                    paddingTop: 20,
                    paddingLeft: 30,
                    borderTopLeftRadius: 15,
                    borderTopRightRadius: 15,
                  }}
                  onPress={() => {
                    setPickerShow(false);
                  }}>
                  <Text style={{fontSize: 18, marginBottom: 10, color: '#ccc'}}>
                    取消选择
                  </Text>
                </TouchableOpacity>
              </View>
              <FlatList
                data={pickerOptions}
                keyExtractor={item => item.id}
                renderItem={renderItemPicker}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Table;

const pickerStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    width: width * 0.8,
    minHeight: height * 0.15,
    maxHeight: height * 0.8,
    margin: 1,
    backgroundColor: 'white',
    borderRadius: 15,
    paddingTop: 0,
    paddingBottom: 20,
    //   alignItems: 'flex-start',
    //   shadowColor: "#000",
    //   shadowOffset: {
    //     width: 0,
    //     height: 2
    //   },
    //   shadowOpacity: 0.25,
    //   shadowRadius: 3.84,
    //   elevation: 5
  },
});
