import React, { useState } from 'react';

import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import SpliteLine from '../../component/SpliteLine';

const data = [
    { label: '语文', content: '合格' },
    { label: '语文', content: '合格' },
    { label: '语文', content: '合格' },
    { label: '语文', content: '合格' },
    { label: '道德法制', content: '合格' }
];

const EvaluateExtents = ({year}) => {

    const [isOpen, setIsOpen] = useState(false);



    const handlePress = () => {

        setIsOpen(!isOpen);

    };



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
                        {
                            data.map((item,index) => {
                                return <View key={index}>
                                    <View style={{ flexDirection: "row", alignItems: 'center', height: 40 }}>
                                        <Text style={[styles.label]}>{item.label}</Text>
                                        <Text style={[styles.content]}>{item.content}</Text>
                                    </View>
                                    <SpliteLine style={styles.line} />
                                </View>
                            })

                        }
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
