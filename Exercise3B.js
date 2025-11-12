// Exercise3B
import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";

const Exercise3B = () => {
    return (
        <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
            <View style={styles.parent}>
                <View style={[styles.childBox, { backgroundColor: 'powderblue', flex: 1 }]}>
                    <Text style={styles.childText}>Child One</Text>
                </View>

                <View style={[styles.childBox, { backgroundColor: 'skyblue', flex: 1 }]}>
                    <Text style={styles.childText}>Child Two</Text>
                </View>

                <View style={[styles.childBox, { backgroundColor: 'steelblue', flex: 2 }]}>
                    <Text style={styles.childText}>Child Three</Text>
                </View>
            </View>
        </ScrollView>
);
};

const styles = StyleSheet.create({
    parent: {
        flex: 1,
        flexDirection: 'column',
        backgroundColor: '#F5FCFF',
        borderColor: '#0099AA',
        borderWidth: 5,
    },
    childBox: {
        borderWidth: 2,
        borderColor: 'black',
        justifyContent: 'center',
        alignItems: 'center',
    },
    childText: {
        fontSize: 24,
        color: 'black',
    },
});

export default Exercise3B;
