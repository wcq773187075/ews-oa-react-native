import React, {useRef, useState, useEffect} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import Modal from 'react-native-modal';
import FormUse from './FormUse';
import FormUseItem from './FormSelectItem';

const Table = ({config, onChange = () => {}}) => {
  const [tableData, setTableData] = useState({fieldDef:{}});
  const [tableRow, setTableRow] = useState([{uid:generateRandomId(8)}]);
  useEffect(()=>{
    // 如果有一个必填项没填，则不给父组件传递数据
    let isPass = validateTable()
    if(isPass){
        onChange(JSON.stringify(tableRow))
    }else{
        onChange(null)
    }

  },[tableRow,tableData])

  // 把config.children 处理成tableColumn
  // const handleTableColumn = ()=>{
  //     let TableComponentData = JSON.parse(JSON.stringify(config))
  //     if(TableComponentData && TableComponentData.children && TableComponentData.children.length){
  //         setTableColumn(TableComponentData.children)
  //     }
  // }

  useEffect(() => {
    setTableData(config);
  }, [config]);

//   校验必填项是否填写
const validateTable = ()=>{
    const keys = []
    if(tableData.children && tableData.children.length){
        tableData.children.forEach(item=>{
            if(JSON.parse(item.fieldDef.attributes).required == true){
                keys.push(item.fieldDef.name)
            }
      })
    }
 
  console.log(keys);
  let isPass = true
  if(keys &&keys.length){
    tableRow.forEach(formItem=>{
        keys.forEach(key=>{
            if(!formItem[key]){
                isPass = false
                return
            }
        })
    })
  }

  return isPass
}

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
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const charactersLength = characters.length;
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
  }

//   增加一行
const handleAdd = ()=>{
    setTableRow([...tableRow,{uid:generateRandomId(8)}])
}

//   删除某一行
const handleRemove = (record)=>{
    let result = tableRow.filter(item=>{
        return item.uid != record.uid
    })
    setTableRow(result)
}

// 每一行的某一项数据改变
const handleRowItemChange = (value,key,index)=>{
    const preData = JSON.parse(JSON.stringify(tableRow))
    preData[index][key] = value
    setTableRow([...preData])

}

  return (
    <View>
      <View>
        {tableRow.map((item,index) => {
          return (
            <View key={item.uid}>
                {/* 标题 */}
                <View style={{display:'flex',flexDirection:'row',justifyContent:'space-between',paddingHorizontal:16,paddingVertical:6}}>
                    <View><Text>{tableData.fieldDef.title + (index + 1)}</Text></View>
                    <View><TouchableOpacity onPress={()=>{handleRemove(item)}}><Text style={{color:'#007cf6'}}>删除</Text></TouchableOpacity></View>
                </View>
                
                {/* 每一行 */}
              {tableData.children &&
                tableData.children.length &&
                tableData.children.map((itemC, indexC) => {
                  return (
                    <FormUseItem
                      itemData={itemC}
                      key={indexC + 'children'}
                      disabled={getIsDisabled(itemC.fieldDef)}
                      data={tableRow[index][itemC.fieldDef.name]}
                      hasMultiple={
                        JSON.parse(itemC.fieldDef.attributes).hasMultiple
                      }
                      items={
                        itemC.fieldDef.customAttributes
                          ? JSON.parse(
                              JSON.stringify(itemC.fieldDef.customAttributes),
                            ).options
                            ? JSON.parse(
                                JSON.stringify(itemC.fieldDef.customAttributes),
                              ).options
                            : JSON.parse(itemC.fieldDef.customAttributes)
                                .options
                          : {}
                      }
                      label={itemC.fieldDef.title}
                      placeholder={itemC.fieldDef.placeholder}
                      rightLabel={
                        JSON.parse(itemC.fieldDef.attributes).afterText
                      }
                      type={itemC.fieldDef.fieldType.type}
                      require={JSON.parse(itemC.fieldDef.attributes).required}
                      spliteLine={true}
                      onChangeText={text => {
                        handleRowItemChange(text,itemC.fieldDef.name,index)
                        //   // 先同步更新一次
                        //   formData[itemC.fieldDef.name] = text
                        //   // 再动态更新一次
                        //   setTheFormData({
                        //     ...formData,
                        //     [itemC.fieldDef.name]: text,
                        //   });
                        //   handleFormFieldChange(text,itemC)
                      }}
                    />
                  );
                })}
            </View>
          );
        })}
      </View>
      <View style={{backgroundColor:'white',display:'flex',flexDirection:'row',justifyContent:'center',marginBottom:10,paddingVertical:10}}><TouchableOpacity onPress={()=>{handleAdd()}}><Text style={{color:'#007cf6',fontSize:16}}>新增一项</Text></TouchableOpacity></View>
    </View>
  );
};

export default Table;
