import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator  } from '@react-navigation/stack';
import Home from './screens/Home';
import AppBar from "./components/AppBar";

const Stack = createStackNavigator();

export default function App() {

    return (
        <NavigationContainer theme={{colors: {background: "black"}}}>
            <Stack.Navigator initialRouteName="Home"
            screenOptions={{
            header: (props) => <AppBar {...props} />,
            }}
            >
                <Stack.Screen name="Home" component={Home} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
