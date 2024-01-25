import { ScrollView, StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native'
import React, { useEffect, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Icon } from 'react-native-paper';
function BottomButton(props) {
  return (
    <View style={styleSubmitButton.container}>
      <TouchableOpacity style={styleSubmitButton.button} onPress={() => { props.toSubmit() }}>
        <Text style={styleSubmitButton.buttonText}>确定</Text>
      </TouchableOpacity>
    </View>
  );
}
export default function AddressBook({navigation,route}) {
  const [pageFrom, setPageFrom] = useState('');
  const [dataArray, setDataArray] = useState([{id:'1',title:'关于学校各党支部调整结果会议的通知发布公告活动', time:'2020-10-02'},
  {id:'2',title:'关于学校各党支部调整结果会议的通知发布公告活动的通知消息广而告之所有人参会进行评审呃呃呃呃呃呃呃呃呃呃呃呃呃呃杀杀杀', time:'2020-10-02 09:00:00'},
  {id:'3',title:'关于学校各党支部调整结果会议的通知活动', time:'2020-10-02 09:00:00'},
  {id:'4',title:'关于学校各党支部调整结果会议的通知活动', time:'2020-10-02 09:00:00'},
  {id:'5',title:'关于学校各党支部调整结果会议的通知活动', time:'2020-10-02 09:00:00'}])
  // 进入页面时，初始化页面
  useEffect(() => {
    init();
  }, []);
  // 初始化页面
  const init = async () => {
    console.log(route.params.from)
    // 从哪个页面来的
    if (route.params.from) {
      setPageFrom(route.params.from)
    }
  };

// 跳转联系人详情页面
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
  if(!selectedOrg){
    Alert.alert('请选择活动');
    return false
  }
  navigation.navigate('ApplyAdd', {
    category: 'hdqj',
    title: '党务活动请假申请',
    backPath: 'MyInitiatedPartyOrgApplyTab',
    data:{
      selectedOrg
    }
  });

  // navigation.navigate(pageFrom, { 
  //   to:pageFrom,
  //   from:'RelationOrg',//从哪里来
  //   data:{
  //     orgList:[
  //       selectedOrg
  //     ]
  //   }
  //  });

}
  return (
    <SafeAreaView edges={['bottom']} style={{flex:1}}>
      <ScrollView style={[styles.contentBox]}>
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
                    <Text style={styles.nameBox}>{item.title}</Text>
                    <Text style={styles.timeBox}>活动时间：{item.time}</Text>
                  </View>
                </TouchableOpacity>
              </View>
          }) : ''
        }
      </ScrollView>
      <BottomButton toSubmit={()=>{toSubmit()}}/>
    </SafeAreaView>

  )
}

const styleSubmitButton = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor:'pink',
    backgroundColor: 'white',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 6,
    },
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