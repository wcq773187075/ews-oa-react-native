import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Icon } from 'react-native-paper';
import { apiGet, apiPost } from  '../../../request/http';
import Api from '../../../request/api/Api';
import { getLeaveMineList } from '../../../request/api/attendanceManagement';
import { getFormatChinese } from '../../../utils';

function BottomButton(props) {
  return (
    <View style={styleSubmitButton.container}>
      <TouchableOpacity style={styleSubmitButton.button} onPress={() => { props.toSubmit() }}>
        <Text style={styleSubmitButton.buttonText}>确定</Text>
      </TouchableOpacity>
    </View>
  );
}
export default function RelationApplyFor({navigation,route}) {
  const type = route.params.type;
  const [pageFrom, setPageFrom] = useState('');
  const [dataArray, setDataArray] = useState([])
  // 进入页面时，初始化页面
  useEffect(() => {
    init();
    listRequest();
  }, []);
  const listRequest=async()=>{
      const res = await getLeaveMineList({
        example:{isCancel:false},
        page:1,
        size:9999
      })
      if(res.data.success){
        console.log('销假数据',JSON.stringify(res.data.data));
        let datas = [];
        datas = res.data.data.result;
        datas.map((item)=>{
          item.selected = false;
          return item;
        })
        setDataArray(datas);
      } else{
        Alert.alert('提示',res.data.msg)
      }
  }
  // 初始化页面
  const init = async () => {
    // 从哪个页面来的
    if (route.params.from) {
      setPageFrom(route.params.from)
    }
  };

// 跳转申请活动详情页面
const toselect = (user)=>{
  // 改变状态
  setDataArray(prevData =>
    prevData.map(item => {
      // 改变当前选中的状态
      if (item.id === user.id) {
        return {
          ...item,
          selected: !user.selected,
        };
      }else{
        // 其余的状态都置为未选中，因为单选
        return {
          ...item,
          selected: false,
        };
      }
    })
  );
}
// 提交
const toSubmit = ()=>{
  // 校验是否存在选中
  let selectedOrg = dataArray.find(item=>{
    return item.selected == true
  })
  selectedOrg.type = type;
  if(!selectedOrg){
    Alert.alert('请选择关联申请');
    return false
  }
  navigation.navigate(pageFrom, {
    from:'RelationApplyFor',
    data:{
      ...selectedOrg
    },
  });
}
  return (
    <SafeAreaView edges={['bottom']} style={{flex:1}}>
      <ScrollView style={[styles.contentBox,{flex:1}]} >
        {
          dataArray ? dataArray.map((item, index) => {
            
              return <View style={styles.itemBox} key={item.id}>
                <TouchableOpacity style={styles.cellItem} onPress={()=>{toselect(item)}}>

                  {item.selected?(
                    <View style={styles.radioOnActive}>
                      <Icon source="check" size={16} color='white'/>
                    </View>
                  ):(<View style={styles.radioNoActive}></View>)}
                  <View style={{flexDirection:'column'}}>
                    <Text style={styles.nameBox} numberOfLines={1} ellipsizeMode='tail'>{item.itemTitle}</Text>
                    <Text style={styles.timeBox} numberOfLines={1} ellipsizeMode='tail'>请假时间：{getFormatChinese('startTime',item.startTime)+'-'+getFormatChinese('endTime',item.endTime)}</Text>
                  </View>
                </TouchableOpacity>
              </View>
          }) : ''
        }
        <View style={{height:100}}></View>
      </ScrollView>
    <SafeAreaView edges={['bottom']} >

      <BottomButton toSubmit={()=>{toSubmit()}}/>
    </SafeAreaView>

    </SafeAreaView>

  )
}

const styleSubmitButton = StyleSheet.create({
  container: {
    // position: 'absolute',
    // bottom: 0,
    // left: 0,
    // right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor:'pink',
    backgroundColor: 'white',
    // shadowColor: 'black',
    // shadowOffset: {
    //   width: 0,
    //   height: 6,
    // },
    shadowOpacity: 0.7,
    shadowRadius: 10,
    elevation: 10,
  },
  button: {
    backgroundColor: '#007eff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    textAlign:'center'
  },
})

const styles = StyleSheet.create({

  contentBox: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    padding: 8,
  },
  itemBox: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingHorizontal: 8,
    minHeight:80
  },
  radioNoActive:{
    width:24,
    minHeight:24,
    borderWidth:1,
    borderColor:'#BBBBBB',
    borderRadius:12,
    marginRight:10,
  },
  radioOnActive:{
    width:24,
    minHeight:24,
    borderColor:'#BBBBBB',
    borderRadius:12,
    marginRight:10,
    backgroundColor:'#287eee',
    display:'flex',
    justifyContent:'center',
    alignItems:'center',
  },
  cellItem: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    minHeight: 63
  },
  nameBox: {
    marginTop:10,
    marginLeft: 10,
    fontSize: 14,
    color: '#101010',
    marginBottom:10,
    paddingRight:50
  },
  timeBox: {
    marginLeft: 10,
    fontSize: 14,
    color: '#777777',
    marginBottom:10
  },
})