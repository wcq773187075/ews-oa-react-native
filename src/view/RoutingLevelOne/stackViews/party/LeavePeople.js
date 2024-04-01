import {Text,View,StyleSheet,FlatList,Dimensions} from 'react-native';
import Surname from '../../../component/Surname';

const Item = ({ title }) => {
    return (
      <View style={{ backgroundColor: 'white',flex:1 }}>
      <View style={styles.item}>
        <View style={styles.name}><Surname name={title.title} type={'last'} avatar={title.avatar}></Surname></View>
        <View style={{flexDirection:'row', justifyContent:'space-between', flex:1}}>
          <Text style={[styles.label]}>{title.title}</Text>
          <Text style={{ paddingRight:10, fontSize: 16, color: '#DE7171' }}>已请假</Text>
        </View>
      </View>
    </View>
      )
  }

  const LeavePeople =(props)=>{
    const DATA = props.route.params.users
    const signInfo = props.route.params.leaveInfo
    const renderItem = ({ item }) => (
      <Item title={item} />
    );
      
    return(
        <View>
            <Text style={{fontSize:14, marginLeft:10,marginTop:10,marginBottom:10}}>签到/邀请：{signInfo}</Text>
            <FlatList style={{ marginBottom: 100, height: Dimensions.get('window').height * 0.7 }}
                data={DATA}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                    return <View style={{ backgroundColor: 'white' }}><View style={styles.separator}></View></View>
                }}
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
        height: 40,
        marginTop:15,
        marginBottom:15
      }
})
export default LeavePeople;