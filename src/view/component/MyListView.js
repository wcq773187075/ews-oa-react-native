import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiGet, apiPost } from '../../request/http';
import { useToast } from 'react-native-toast-hybrid';
import BottomLine from './BottomLine';
import { debounce } from '../../utils';

const MyListView = ({requsetUrl,renderItem,param,setParam,style,separatorStyle,apiType='post',onListChange=()=>{}}) => {  
    const [data, setData] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false)
    // var loadingMore =false;
    const [hasMoreData, setHasMoreData] = useState(false)
    const [loading, setLoading] = useState(false);
    const toast = useToast()
      useEffect(() => {
        setParam({...param,page:1})
        param.page=1        
        console.log('111111111执行了fetchData')
        console.log('load search',param)
        // setLoadingMore(false)
       
        fetchData(true)
       
      }, [param.example,param.query]);
 
    const loadMoreData = async() => {
      console.log("hasMoreData"+hasMoreData+" loadingMore:"+loadingMore)
        if (hasMoreData&&loadingMore) {
          // setLoadingMore(true)
         setParam({...param,page:param.page+1})
         param.page=param.page+1
        console.log("loadMoreData",param)
          await fetchData(false);
          console.log('22222222221执行了fetchData')
          // setLoadingMore(false)
        //   setHasMoreData(false)
        }
      }

      const refreshData =async () => {
        console.log('执行了refreshData')
        setLoading(true);
        setParam({...param,page:1})
        param.page=1;
        console.log("=====refreshData====", param);
        await fetchData(true);
        setLoading(false)
        // setHasMoreData(false)
      }
   
    const fetchData =async (isFirst) => {
      // loadingMore=false;
      setLoadingMore(false);
      console.log('执行了fetchData')
        if (isFirst){
          param.page=1
          toast.loading('努力加载中'); 
          setData([]);
        }
        console.log('param',param)
       let res;
       if(apiType=='post')res=await apiPost(requsetUrl,param);
       if(apiType=='get')res=await apiGet(requsetUrl,param);
          toast.hide();
          console.log(res.data.data)
          if (res.data.success) {
            const total =res.data.data.total;
            let finalData=[];
            if (!isFirst) {
              finalData = data.concat(res.data.data.result)
            //   console.log(finalData)
            } else {
            finalData=res.data.data.result;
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
          } else {
            Alert.alert('提示',"信息获取异常")
          }
          // setLoadingMore(true)
         console.log("xxxxxx",loadingMore)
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
      useEffect(()=>{onListChange(data)},[data])

  return (
    <FlatList
    style={style}
    data={data}
    // extraData={param.query}
    renderItem={renderItem}
    keyExtractor={(item,index)=>JSON.stringify(item)+'-'+index}
    ItemSeparatorComponent={() => {
        return <View style={separatorStyle}></View>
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

export default MyListView

const styles = StyleSheet.create({})
