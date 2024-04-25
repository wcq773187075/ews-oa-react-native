import {Text,View,StyleSheet,FlatList,Dimensions,ActivityIndicator} from 'react-native';
import Surname from '../../../component/Surname';

const Item = ({ title }) => {
    return (
      <View style={{ backgroundColor: 'white',flex:1 }}>
      <View style={styles.item}>
        <View style={styles.name}><Surname name={title.title} type={'last'} avatarUrl={title.avatar}></Surname></View>

        <View style={{flexDirection:'row', justifyContent:'space-between', flex:1}}>
          <Text style={[styles.label]}>{title.title}</Text>
          <Text style={{ paddingRight:10, fontSize: 16, color: title.status==='sign'?'#20B805':'#DE7171' }}>{title.status==='sign'?'已签到':(title.status==='leave'?'已请假':'')}</Text>
        </View>
      </View>
    </View>
      )

  }
  const SignInPeople =(props)=>{
    const DATA = props.route.params.users
    let leaves = DATA.filter(user => 'leave'===user.status)
    let signs = DATA.filter(user => 'sign'===user.status)
    let nos = DATA.filter(user => 'no'===user.status)
    const resultData = signs.concat(leaves,nos)
    const signInfo = props.route.params.signInfo
    const renderItem = ({ item }) => (
      <Item title={item} />
    );

    return(
        <View>
            <Text style={{fontSize:14, marginLeft:10,marginTop:10,marginBottom:10}}>签到/邀请：{signInfo}</Text>
            <FlatList style={{ marginBottom: 50 }}
                data={resultData}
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
        padding: 0,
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
export default SignInPeople;
