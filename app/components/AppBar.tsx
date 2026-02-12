import React, {useState} from 'react';
import {Appbar} from 'react-native-paper';
import { StackHeaderProps } from '@react-navigation/stack';
import {StyleSheet} from "react-native";

export default function AppBar({ navigation, back, route }: StackHeaderProps) {

    return (
        <Appbar.Header style={{backgroundColor: "black"}}>
            <Appbar.Content titleStyle={{color: "white", textAlign: "center"}} title={""} />
        </Appbar.Header>
    );
}

const style = StyleSheet.create({
    bar: {
        backgroundColor: "black",
        color: "white",
    },
});
