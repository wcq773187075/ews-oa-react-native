import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost, apiPostChat } from '../../request/http';
import { useToast } from 'react-native-toast-hybrid';
import BottomLine from './BottomLine';
import { debounce } from '../../utils';

const ChatListView = ({requsetUrl,renderItem,param,setParam,style,separatorStyle,apiType='post',onListChange=()=>{},listdata=[],reverse=false}) => {
    const [data, setData] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false)
    // var loadingMore =false;
    const [hasMoreData, setHasMoreData] = useState(false)
    const [loading, setLoading] = useState(false);
    const toast = useToast()

    useEffect(()=>{

      console.log('--------------->',JSON.stringify(listdata))
      if(listdata&&listdata.length>0){

       setData([...listdata]);
      }

    },[listdata])
    useEffect(()=>{
      console.log('-----------+++++---->',JSON.stringify(data))
      if(data.length>0){
        // onListChange(data)
      }
     
    },[data])

      useEffect(() => {
        setParam({...param,page:1})
        param.page=1
        // setLoadingMore(false)

        fetchData(true)

      }, [param.example,param.query]);

    

    const loadMoreData = async() => {
        if (hasMoreData&&loadingMore) {
          // setLoadingMore(true)'
          console.log("==========load more=========>")
         setParam({...param,page:param.page+1})
         param.page=param.page+1
          await fetchData(false);
          // setLoadingMore(false)
        //   setHasMoreData(false)
        }
      }

      const refreshData =async () => {
        setLoading(true);
        setParam({...param,page:1})
        param.page=1;
        await fetchData(true);
        setLoading(false)
        // setHasMoreData(false)
      }

    const fetchData =async (isFirst) => {
      // loadingMore=false;
      setLoadingMore(false);
        if (isFirst){
          param.page=1
          // toast.loading('努力加载中');
          setData([]);
        }
       let res;
       if(apiType=='post')res=await apiPostChat(requsetUrl,param);
       if(apiType=='get')res=await apiGetChat(requsetUrl,param);
          toast.hide();
          console.log(requsetUrl,res.data)
          if (res.data.success) {
            const total =res.data.data.total;
            let finalData=[];
            if (!isFirst) {
              finalData = data.concat(res.data.data.result)
            //   console.log(finalData)
            } else {
            finalData=res.data.data.result;
            }
            if(reverse){
              finalData.reverse();

            }
            // console.log("length:",finalData.length+"---"+total+"---"+data.length)
            // console.log("length===:",res.data.data.result.length+"---"+param.size+"---"+(res.data.data.result.length<param.size))
            // console.log(total)
            if(total>0){
              res.data.data.result.length<param.size?setHasMoreData(false):setHasMoreData(true)
              setData(finalData);
            }else{
              setHasMoreData(false)
              setData([]);
            }
            setLoadingMore(true);

              console.log(finalData);
          } else {
            Alert.alert('提示',"信息获取异常")
          }
          // setLoadingMore(true)
      }

    const renderLoadMoreView = () => {
        return <View>
          {/* 加载更多 */}
          <View style={[{ alignItems: 'center' }, { display: hasMoreData && loadingMore ? 'flex' : 'none' }]} >
            <ActivityIndicator
              style={styles.indicator}
              size={"small"}
              color={"#999"}
              animating={true}
            />
            <Text>加载更多...</Text>
          </View>
          {/* 没有更多了 */}
          <BottomLine hasMoreData={hasMoreData} dataLength={data.length} />

        </View>
      };

  return (
    <FlatList
    style={style}
    data={data}
    // extraData={param.query}
    renderItem={renderItem}
    keyExtractor={(item,index)=>JSON.stringify(item)+'-'+index}
    ItemSeparatorComponent={() => {
        return <View style={{backgroundColor:'white'}}><View style={separatorStyle}></View></View>
      }}
    //下拉刷新
    refreshing={loading}
    onRefresh={() => {debounce(refreshData(),5000);}}
    onPress={(item) => onItemPress(item)} // 设置 onPress 属性
    //上拉加载
    ListFooterComponent={() => renderLoadMoreView()}
    onEndReached={() => {loadMoreData()}}
    // onEndReachedThreshold={0.9}
  />
  )
}

export default ChatListView

const styles = StyleSheet.create({})
