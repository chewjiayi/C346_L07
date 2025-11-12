// Exercise 1
import React from 'react';
import {View, Text} from 'react-native';
import {StyleSheet} from 'react-native';
const styles=StyleSheet.create({
    container:{
        flex: 1,
        justifyContent: 'center',
        backgroundColor:'#fff',
        marginTop:10

    },
    greenBox:{
        backgroundColor:'green',
        width:100,
        height:100,
        marginTop:30,
        borderColor:'black',
        borderWidth:1
},
    boxText:{
        textAlign:'center',
        color:'white'
    },
    title:{
        fontWeight:'bold',
    }
})

const Exercise2 = () => {
    return (
        <View >
            <View>
              <Text style={[styles.greenBox,styles.title,styles.boxText]}>Who We Are</Text>
            </View>
        <View>
             <Text style ={[styles.greenBox,styles.boxText]}>Our People</Text>
        </View>
        <View>
            <Text style ={[styles.greenBox,styles.boxText]}>Our Campus</Text>
        </View>

        </View>
    );
};

export default Exercise2;

