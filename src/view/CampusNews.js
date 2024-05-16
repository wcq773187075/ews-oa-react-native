// 公司新闻
import NewsNoticeView from './NewsNoticeView';
import React from 'react'

const CampusNews = ({route,navigation}) => {
  return (
    <NewsNoticeView route={route} navigation={navigation} type={'news'}></NewsNoticeView>
  )
}

export default CampusNews
