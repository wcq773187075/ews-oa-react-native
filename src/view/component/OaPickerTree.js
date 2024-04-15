import React, { useEffect, useState,useRef } from 'react'
import { View, Modal, FlatList, StyleSheet, Text, TextInput, Dimensions, TouchableOpacity,ScrollView } from 'react-native';
import Toast from 'react-native-toast-hybrid';
const { width, height } = Dimensions.get('window')
import {
    TreeView,
  } from 'react-native-tree-multi-select';  
const OaPickerTree = ({ placeholder, items, onChangeText = () => {},position='center',value='',showIcon=true,style={},showRightIcon=false,isFlex=true,disabled,hasMultiple,type}) => {
    const [pickerShow, setPickerShow] = useState(false)
    const [pickerContent, setPickerContent] = useState(placeholder)
    const [pickerColor, setPickerColor] = useState('#101010')

     // 递归查找节点
  const findNodeById = (id, nodes) => {
    for (const node of nodes) {
        // 这里只找根节点
      if (JSON.parse(node.id).id === id) {
        return node;
      }

      if (node.children && node.children.length > 0) {
        const foundNode = findNodeById(id, node.children);
        if (foundNode) {
          return foundNode;
        }
      }
    }

    return null;
  };

    // 当数据变化是，设置回显值
    const setShowValue = ()=>{
        if(value){
            setPickerColor('#101010');
            if(disabled == true){
              setPickerColor("#101010")
            }
            if(items&&items.length>0){
              // 当单选的时候，获取
              if(type == 'Select'){
  
                  if(hasMultiple == true){
                      if(JSON.parse(value).length){
                          let result =[]
                          JSON.parse(value).forEach(item=>{
                              let data = findNodeById(item,treeData)
                              if(data){
                                  result.push(data.name)
                              }
                          })
                  console.log('treeData',treeData)
                  console.log('result',result)
  
                          setPickerContent(result.join(','));
  
                      }
  
                  }else{
                      let data = findNodeById(value,treeData);
                      if(data){
                          setPickerContent(data.name);
                      }
                  }
                  
                  
              }else if(type == 'SelectTree'){
                  let data
  
                  data= findNodeById(value,treeData);
                  if(data){
                      setPickerContent(data.name);
                  }
              }
              
            }
          }else{
              setPickerContent(placeholder);
              setPickerColor("#ccc")
          }
    }

    useEffect(()=>{
        setShowValue()
    },[value,items]);

    const treeViewRef = useRef(null);

    let checkedIdss = []
    const handleSelectionChange = (checkedIds) => {
        checkedIdss = checkedIds
    };

    const handleCancel = ()=>{
        setPickerShow(false)
    }
    const handleSubmit = ()=>{
        // 先删除掉父节点
        let checkedIds= []
       checkedIdss.forEach(item=>{
            if(JSON.parse(item).id.startsWith('parentNode') == false){
                checkedIds.push(JSON.parse(item).id) 
            }
        })

        // 单选时，选中的节点
        if(hasMultiple != true &&checkedIds.length && checkedIds.length == 1){
            onChangeText(checkedIds[0])
            setPickerShow(false)
        }else if(hasMultiple != true){
            Toast.error('请单选')
        }
        
         if(hasMultiple == true &&checkedIds.length){
            onChangeText(JSON.stringify(checkedIds))
            setPickerShow(false)

         }else if(hasMultiple == true){
            Toast.error('请单选至少选择一个')
        }
        

    }


    const [treeData,setTreeData] = useState([])
    useEffect(()=>{
        setShowValue()
    },[treeData])

    // 给父节点的id添加前缀
    function addPrefixToParentNode(treeData) {
        // 遍历树结构
        treeData.forEach(node => {
          // 如果节点有 children 并且 children 里有数据
          if (node.children && node.children.length > 0) {
            // 给这个节点的 id 字段加上前缀字符串 'parentNode'
            node.id = 'parentNode' + node.id;
            // 递归处理子节点
            addPrefixToParentNode(node.children);
          }
        });
      }

      // 把id设置为整个节点的item项
    function setId(treeData) {
        // 遍历树结构
        treeData.forEach(node => {
            node.id = JSON.stringify(node);
          // 如果节点有 children 并且 children 里有数据
          if (node.children && node.children.length > 0) {
            // 递归处理子节点
            setId(node.children);
          }
        });
      }

    useEffect(()=>{
        if(items && items.length){
            
            let treeData = JSON.parse(JSON.stringify(items))
            if(type == 'Select'){
                treeData.forEach(item=>{
                    item.id = item.value
                })
                setId(treeData)
            }else if(type == 'SelectTree'){
                // 先标记父节点id，前边加上字符串parentNode
             // 当提交的时候，根据这个前缀过滤掉父节点
                addPrefixToParentNode(treeData)
                // 再把id设置为整个节点的item项
                setId(treeData)
            }
            setTreeData(treeData)
        }else{
            setTreeData([])
        }
        

    },[items])

    const triggerSearch = (text)=>{
        treeViewRef.current.setSearchText(text, ["name"]);
      }

  
    return (
        <View style={{flexDirection: 'column',flex:isFlex?1:0}}>
            {/* <TouchableOpacity onPress={()=>{
                console.log('pickerContent',pickerContent);
            }}><Text>打印</Text></TouchableOpacity> */}
            <TouchableOpacity style={{ paddingVertical: 10,flexDirection:showRightIcon?'row':'column',alignItems:'center' }} onPress={() => {
                if(disabled == true){
                }else{
                    setPickerShow(!pickerShow)
                }
            }}>
                <View style={[style,{ flexDirection: 'row', justifyContent: position, alignItems: position }]}>
                    <Text style={{ color: pickerColor, fontSize: 16, textAlign: 'right' }} >{(disabled && pickerContent == placeholder)?'已禁用':pickerContent}</Text>
                   {showIcon&&<Text style={{ fontFamily: "iconfont", color: '#999', fontSize: 17 }}>&#xe669;</Text>}
                </View>
                {showRightIcon&& <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>}
            </TouchableOpacity>
            <Modal
                animationType="none"
                transparent={true}
                visible={pickerShow}
                backdropPressToClose={false}
                >
                <View >
                    <View style={{ width, height, position: 'relative' }}>

                        <View style={{ position: 'absolute', width, height, backgroundColor: 'rgba(0,0,0,.5)' }} />
                        <View style={[pickerStyles.centeredView]}>
                            <View style={pickerStyles.modalView}>
                                <View style={{ borderBottomWidth: 1, borderBottomColor: '#EAEAEA'}}>
                                    <TouchableOpacity style={{paddingTop:20,paddingLeft:30,borderTopLeftRadius:15,borderTopRightRadius:15 }} onPress={() => {
                                       
                                        setPickerContent(placeholder)
                                        setPickerShow(false)
                                        setPickerColor('#ccc')
                                        onChangeText(null)
                                    }}>
                                        <Text style={{ fontSize: 18, marginBottom: 10, color: '#ccc' }}>{placeholder}</Text>
                                    </TouchableOpacity>
                                </View>
                                <View>
                                    <TextInput
                                    placeholder='搜索'
                                    style={{ height: 40, borderColor: 'gray', borderWidth: 1,marginHorizontal:10,marginTop:5,borderRadius:5 }}
                                    onChangeText={text => {
                                        triggerSearch(text)
                                    }}
                                     />
                                </View>
                                <ScrollView style={{height:300}}>
                                
                                    <TreeView
                                    data={treeData}
                                    ref={treeViewRef}
                                    selectNodeCheckboxOnly={true} // 只允许选择节点复选 
                                    disableParentSelect={true}
                                    onCheck={handleSelectionChange}
                                    // onExpand={handleExpanded}
                                    />
                                </ScrollView>
                                <View style={pickerStyles.bottomButtonView}>
                                <TouchableOpacity style={pickerStyles.bottomButton} onPress={() => {
                                    handleSubmit()
                                }}><Text style={{textAlign:'center',textAlignVertical:'center',color:'white'}}>确定</Text></TouchableOpacity>
                                <TouchableOpacity style={pickerStyles.bottomButton} onPress={() => {
                                    handleCancel()
                                }}><Text style={{textAlign:'center',textAlignVertical:'center',color:'white'}}>取消</Text></TouchableOpacity>
                                </View>
                               
                            </View>

                        </View>
                    </View>
                </View>
            </Modal>
        </View>)
}
const pickerStyles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    modalView: {
        width: width * 0.8,
        minHeight: height * 0.15,
        maxHeight: height * 0.8,
        margin: 1,
        backgroundColor: "white",
        borderRadius: 15,
        paddingTop: 0,
        paddingBottom: 5,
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
    bottomButtonView:{
        display:'flex',
        flexDirection:'row',
        justifyContent:'space-between',
        marginHorizontal:30,
        borderTopWidth:1,
        borderTopColor:'#EAEAEA',
        paddingVertical:10,
    },
    bottomButton:{
        width:80,
        backgroundColor:'#007cfd',
        borderRadius:5,
        height:30,
        display:'flex',
        justifyContent:'center',
        alignItems:'center',

    }
})
export default OaPickerTree
