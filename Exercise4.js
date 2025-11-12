// Exercise4
import React from "react";
import { View, Text, StyleSheet } from "react-native";

const styles = StyleSheet.create({
    parent: {
        flexDirection: 'row',
        backgroundColor: "whitesmoke",
        marginTop: 30,
        alignItems: "center",
        flex: 2,
        justifyContent: 'space-evenly',
    },
    child: {
        flexDirection: 'row',
        width: 80,
        height: 80,
        backgroundColor: "lightgray",
        margin: 10,
    },
    child1: {
        flexDirection: 'row',

        width: 80,
        height: 80,
        backgroundColor: "pink",
        justifyContent: "center",
        alignItems: "center",
        margin: 10,
    },

    child2: {
        flexDirection: 'row',

        width: 80,
        height: 80,
        backgroundColor: "yellow",
        justifyContent: "center",
        alignItems: "center",
        margin: 10,
    },
    child3: {
        flexDirection: 'row',

        width: 80,
        height: 80,
        backgroundColor: "red",
        justifyContent: "center",
        alignItems: "center",
        margin: 10,
    },
});

const Exercise4 = () => {
    return (
        <View style={styles.parent}>
            <View style={styles.child1}>
                <Text>Square 1</Text>
            </View>

            <View style={styles.child2}>
                <Text>Square 2</Text>
            </View>

            <View style={styles.child3}>
                <Text>Square 3</Text>
            </View>
        </View>
    );
};

export default Exercise4;
