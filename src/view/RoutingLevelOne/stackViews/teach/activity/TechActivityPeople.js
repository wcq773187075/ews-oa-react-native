import { Text, View, StyleSheet, FlatList, Dimensions, ActivityIndicator, RefreshControl } from 'react-native';
import Surname from '../../../../component/Surname';
import Toast from 'react-native-toast-hybrid';
import { useToast } from 'react-native-toast-hybrid';
import { apiGet } from '../../../../../request/http';
import Api from '../../../../../request/api/Api';
import { useCallback, useEffect, useState } from 'react';



const Item = ({ title }) => {
  let color = '';
  if (title.signResult == '1') {
    color = '#20B805'
  } else {
    color = '#DE7171'
  }
  return (
    <View style={{ backgroundColor: 'white', flex: 1 }}>
      <View style={styles.item}>
        <View style={styles.name}><Surname name={title.personName} type={'last'} avatarUrl={title.avatar}></Surname></View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
          <Text style={[styles.label]}>{title.personName}</Text>
          <Text style={{ paddingRight: 10, fontSize: 16, color: color }}>{title.signResult === '2' ? '未报名' : '已报名'}</Text>
        </View>
      </View>
    </View>
  )
}





const TechActivityPeople = (props) => {

  const [activityId, setActivityId] = useState(props.route.params.id)
  const toast = useToast();
  const [signInfo, setSignInfo] = useState('')
  const [resultData, setResultData] = useState([])
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    requestInfo()
    wait(2000).then(() => {
      setRefreshing(false)
    });
  }, []);

  const wait = (timeout) => {
    return new Promise(resolve => {
      setTimeout(resolve, timeout);
    });
  }


  const requestInfo = async () => {
    toast.loading('数据加载中');
    const url = Api.edu.activityDetail;
    apiGet(Api.edu.signType).then(result => {
      if (result.data.success) {
        apiGet(url + activityId).then((res) => {
          if (res.data.success) {
            const obj = res.data.data;
            // 页面上显示的数据
            console.log(obj.persons);
            let { signInfo, resultData } = initShowData(obj.persons)
            setSignInfo(signInfo)
            setResultData(resultData)
            toast.hide();
          } else {
            toast.hide();
            Toast.error(res.data.msg);
          }
        })
      } else {
        toast.hide();
        Toast.error(result.data.msg);
      }
    })
  }
  useEffect(() => {
    requestInfo()
  }, [activityId])


  const initShowData = (data) => {
    let signs = data.filter(user => '1' === user.signResult)
    let nos = data.filter(user => '2' === user.signResult)
    const resultData = signs.concat(nos)
    const signInfo = signs.length + "/" + data.length + "人"

    return { resultData, signInfo }
  }

  const renderItem = ({ item }) => (
    <Item title={item} />
  );




  return (
    <View>
      <Text style={{ fontSize: 14, marginLeft: 10, marginTop: 10, marginBottom: 10 }}>报名/邀请：{signInfo}</Text>
      <FlatList style={{ marginBottom: 50 }}
        data={resultData}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => {
          return <View style={{ backgroundColor: 'white' }}><View style={styles.separator}></View></View>
        }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#000']}
          />
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  line: {
    paddingLeft: 10,
    paddingRight: 10
    , color: '#101010'
  },
  label: {
    paddingLeft: 20,
    fontSize: 16,
    color: '#101010',
    paddingRight: 10
  },
  content: {
    fontSize: 15,
    color: '#666666',
  },
  name: {
    backgroundColor: '#007EFF',
    marginLeft: 20,
    borderRadius: 6
  },
  separator: {
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
    marginLeft: 20,
    marginRight: 20
  },
  item: {
    flexDirection: "row",
    alignItems: 'center',
    height: 40,
    marginTop: 15,
    marginBottom: 15
  }
})
export default TechActivityPeople;
