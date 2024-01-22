import React, { useState, useEffect } from 'react'
import {Text,View,StyleSheet,FlatList,Dimensions,ActivityIndicator} from 'react-native';
import {apiGet,apiPost} from '../../../../request/http';
const DATA=['李鹏辉','马冬冬','秦玉龙','任祥虎','李秀芬']

const Item = ({ title }) => {
    return (
        <View style={{ backgroundColor: 'white',flex:1 }}>
          <View style={styles.item}>
            <View style={styles.name}><Text style={{ color: 'white' }}>{title.slice(-1)}</Text></View>
            <View style={{width:Dimensions.get('window').width*0.7}}>
              <Text style={[styles.label]}>{title}</Text>
            </View>
            <View style={{paddingRight:10}}>
              <Text style={{ marginRight: 10, fontSize: 16, color: '#DE7171' }}>已请假</Text>
            </View>
          </View>
        </View>
      )
  }

const LeavePeople=()=>{
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData,setHasMoreData] = useState(true)
    const [resultData, setResultData] = useState([])
    const RequestData={
        'page':1,
        'size':10,
        'sorters':[{
          'property':'endDate',
          'direction': 'DESC'
        }]
      }
      const listRequest=()=>{
        apiPost("oa/party/life/list", RequestData).then((res)=>{
          setResultData(res.data.data.result);
        })  
      }
      useEffect(()=>{
        listRequest();
      }, [])
      const renderItem = ({ item }) => (
        <Item title={item} />
      );
      loadData=()=> {
        setLoading(true);
        listRequest()
        setLoading(false)
      }
      const renderLoadMoreView = () => {
        return (
          <View>
            {/* 加载更多 */}
            <View style={[{ alignItems: 'center' }, { display: hasMoreData&&loadingMore ? 'flex' : 'none' }]} >
              <ActivityIndicator
                style={styles.indicator}
                size={"small"}
                color={"#999"}
                animating={true}
              />
              <Text>加载更多...</Text>
            </View>
            {/* 没有更多了 */}
            <View style={[{ alignItems: 'center' }, { display: hasMoreData ? 'none' : 'flex' }]} >
              <Text>————  我是有底线的  ————</Text>
            </View>
    
          </View>
        )
    
      };
    
      loadMoreData = () => {
        if(hasMoreData){
          setLoadingMore(true)
          //模拟网络请求
          setTimeout(() => {
            setLoadingMore(false)
            setHasMoreData(false)
          }, 5000)
        }
      }
    return(
        <View>
            <Text style={{fontSize:14, marginLeft:10,marginTop:10,marginBottom:10}}>签到/邀请：30/39人</Text>
            <FlatList style={{ marginBottom: 100, height: Dimensions.get('window').height * 0.7 }}
                data={DATA}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                    return <View style={{ backgroundColor: 'white' }}><View style={styles.separator}></View></View>
                }}
                //下拉刷新
                refreshing={loading}
                onRefresh={() => {
                    loadData();
                }}
                //上拉加载
                ListFooterComponent={() => renderLoadMoreView()}
                onEndReached={() => loadMoreData()}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    line: {
        paddingLeft: 10,
        paddingRight: 10
        ,color:'#101010'
      },
      label: {
        paddingLeft: 20,
        fontSize: 16,
        color:'#101010',
        paddingRight: 10
      },
      content: {
        fontSize: 15,
        color: '#666666',
      },
      name: {
        backgroundColor: '#007EFF',
        padding: 10,
        marginLeft: 20,
        borderRadius: 6
      },
      separator:{
        borderBottomWidth:1,
        borderBottomColor:'#EAEAEA',
        marginLeft:20,
        marginRight:20
      },
      item:{
        flexDirection: "row", 
        alignItems: 'center',
        minHeight: 50,
        marginTop:15,
        marginBottom:15
      }
})
export default LeavePeople;