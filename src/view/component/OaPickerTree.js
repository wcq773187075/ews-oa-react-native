import React, { useEffect, useState,useRef } from 'react'
import { View, Modal, FlatList, StyleSheet, Text, TextInput, Dimensions, TouchableOpacity,ScrollView } from 'react-native';
import Toast from 'react-native-toast-hybrid';
const { width, height } = Dimensions.get('window')
import {
    TreeView,
  } from 'react-native-tree-multi-select';

  const myData = [
    {
      name:'张三',
      id:55,
      children:[
        {
            name:'李四',
            id:15
        },
        {
            name:'李四',
            id:151
        },
        {
            name:'李四',
            id:152
        },
        {
            name:'李四',
            id:153
        },
        {
            name:'李四',
            id:154
        },
        {
            name:'李四',
            id:155
        },
        {
            name:'李四',
            id:156
        },
        {
            name:'李四',
            id:157
        },
    ]
    }
  ]


  const handleExpanded = (expandedIds) => {
    console.log(expandedIds);
    // NOTE: Do something with updated expandedIds here
  };
const OaPickerTree = ({ placeholder, items, onChangeText = () => {},position='center',value='',showIcon=true,style={},showRightIcon=false,isFlex=true,disabled}) => {
    const [pickerShow, setPickerShow] = useState(false)
    const [pickerContent, setPickerContent] = useState(placeholder)
    const [pickerColor, setPickerColor] = useState('#ccc')

     // 递归查找节点
  const findNodeById = (id, nodes) => {
    for (const node of nodes) {
      if (node.id === id) {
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

    useEffect(()=>{
        if(value){
          setPickerColor('#101010');
          if(items&&items.length>0){
            let data= findNodeById(value,treeData);
            if(data){
                setPickerContent(data.name);
            }
          }
        }else{
            setPickerContent(placeholder);
            setPickerColor("#ccc")
        }
    },[value]);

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
        
        let checkedIds = checkedIdss.filter(item=>{
            return item.startsWith('parentNode') == false
        })
        if(checkedIds.length && checkedIds.length == 1){
            onChangeText(checkedIds[0])
            setPickerShow(false)
        }else{
            Toast.error('请单选'+JSON.stringify(checkedIds))
        }

    }


    const [treeData,setTreeData] = useState([])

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

    useEffect(()=>{
        if(items && items.length){
            // 先标记父节点id，前边加上字符串parentNode
            // 当提交的时候，根据这个前缀过滤掉父节点
            let treeData = JSON.parse(JSON.stringify(items))
            addPrefixToParentNode(treeData)
            setTreeData(treeData)
        }
        

    },[items])

    const [selectedOption, setSelectedOption] = useState(null); 
// 处理选项的选择事件
const handleSelectOption = (option) => {
    console.log('optipo',option);
    // 如果选择的是当前已选中的选项，则取消选择
    if (selectedOption === option) {
      setSelectedOption(null);
    } else {
      // 否则，选择新选项
      setSelectedOption(option);
    }
  };
  
    return (
        <View style={{flexDirection: 'column',flex:isFlex?1:0}}>
            <TouchableOpacity style={{ paddingVertical: 10,flexDirection:showRightIcon?'row':'column',alignItems:'center' }} onPress={() => {
                if(disabled == true){
                }else{
                    setPickerShow(!pickerShow)
                }
            }}>
                <View style={[style,{ flexDirection: 'row', justifyContent: position, alignItems: position }]}>
                    <Text style={{ color: pickerColor, fontSize: 16, textAlign: 'right' }} >{disabled?'已禁用':pickerContent}</Text>
                   {showIcon&&<Text style={{ fontFamily: "iconfont", color: '#999', fontSize: 17 }}>&#xe669;</Text>}
                </View>
                {showRightIcon&& <Text style={{ fontFamily: "iconfont", color: "#999999", fontSize: 20, paddingRight: 10 }} >{'\ue6ea'}</Text>}
            </TouchableOpacity>
            <Modal
                animationType="none"
                transparent={true}
                visible={pickerShow}
                >
                <TouchableOpacity onPress={() => {
                    setPickerShow(false)
                }}>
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
                                <ScrollView style={{height:200}}>
                                
                                <TreeView
                                data={treeData}
                                ref={treeViewRef}
                                parentSelectDisable={true}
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
                </TouchableOpacity>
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
        marginHorizontal:20,
        borderTopWidth:1,
        borderTopColor:'#EAEAEA',
        paddingTop:4,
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