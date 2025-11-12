// Exercise3A
import React from "react";
import {View, Text } from 'react-native';
import {StyleSheet} from 'react-native';
const styles=StyleSheet.create({
    parent:{
        flexDirection:'row',
        backgroundColor:'#F5fcff',
        borderColor:'#0099AA',
        borderWidth: 5
    },
    child:{
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24
    }
    , child1:{
        backgroundColor:'#B0E0E6'
    },
    child2:{
        backgroundColor:'#87CEEB'
    },
    child3:{backgroundColor:'#4682B4'}
})
const Exercise3A = () => {
    return (
        <View style={styles.parent} >
            <Text style={[styles.child,styles.child1]}>Child One</Text>
            <Text style={[styles.child,styles.child2]}>Child Two</Text>
            <Text style={[styles.child,styles.child3]}>Child Three</Text>
        </View>
    );
};

export default Exercise3A;

