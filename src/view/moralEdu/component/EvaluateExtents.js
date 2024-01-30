import React, { useEffect, useState } from 'react';

import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import SpliteLine from '../../component/SpliteLine';
import { da } from 'date-fns/locale';
const EvaluateExtents = ({year,data}) => {

    const [isOpen, setIsOpen] = useState(false);



    const handlePress = () => {

        setIsOpen(!isOpen);

    };
    useEffect(() => {
        console.log("data:",data);
    },[])

    const EvaluateExtentsItem = ({label,content}) => {
        return (
            <View>
            <View style={{ flexDirection: "row", alignItems: 'center', height: 40 }}>
                <Text style={[styles.label]}>{label}</Text>
                <Text style={[styles.content]}>{content}</Text>
            </View>
            <SpliteLine style={styles.line} />
        </View>
        )
      }
    return (

        <View style={{ flex: 1 }}>

            <TouchableOpacity onPress={handlePress}>

                <View style={{ backgroundColor: 'white' }}>
                    <View style={{ flexDirection: "row", alignItems: 'center', height: 55 }}>
                        <Text style={[styles.xueqi]}>{year}</Text>
                        <View style={[styles.right]}>
                            <Text style={[styles.btn]}>{isOpen ? '收起' : '展开'}</Text>

                        </View>
                    </View>
                </View>

            </TouchableOpacity>
            <SpliteLine style={styles.line} />

            {isOpen && (

                <View style={{ padding: 15, backgroundColor: 'white', marginTop: 0 }}>
                    <View style={[styles.border]}>
                        {/* {
                            data.map((item,index) => {
                                return <View key={index}>
                                    <View style={{ flexDirection: "row", alignItems: 'center', height: 40 }}>
                                        <Text style={[styles.label]}>{item.label}</Text>
                                        <Text style={[styles.content]}>{item.content}</Text>
                                    </View>
                                    <SpliteLine style={styles.line} />
                                </View>
                            })

                        } */}
                        <EvaluateExtentsItem label='道德品质' content={data.moralTrait} />
                        <EvaluateExtentsItem label='公民素养' content={data.civicLiteracy} />
                        <EvaluateExtentsItem label='学习能力' content={data.learningAbility} />
                        <EvaluateExtentsItem label='交流与合作' content={data.interact} />
                        <EvaluateExtentsItem label='运动与健康' content={data.exercise} />
                        <EvaluateExtentsItem label='综合得分' content={data.points} />
                    </View>


                </View>

            )}

        </View>

    );

};
export default EvaluateExtents;
const styles = StyleSheet.create({
    border: {
        borderColor: '#eeeeee',
        borderWidth: 1,
        backgroundColor: '#f9f9f9'
    },

    label: {
        paddingLeft: 20,
        fontSize: 16,
        flex: 1,
        color:"#666"
    },
    content: {
        fontSize: 16,
        paddingRight: 20,
        color:"#666"

    },
    xueqi: {
        fontSize: 18,
        paddingLeft: 20,
        flex: 1,
        color:'#101010'
    },
    right: {

        paddingRight: 20,

    },
    btn: {
        color: '#007EFF',
        fontSize: 16,
    },
    line:{
        paddingRight:20,
        paddingLeft:20
    }
});
