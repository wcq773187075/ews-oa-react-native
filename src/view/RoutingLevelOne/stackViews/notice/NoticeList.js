import NewsNoticeView from "../../../NewsNoticeView";


// 通知公告
const NoticeList = ({ route, navigation }) => {
    return (
        <NewsNoticeView route={route} navigation={navigation} type={'notice'}></NewsNoticeView>
      )
}
export default NoticeList;
