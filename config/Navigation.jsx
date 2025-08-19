import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Icon from 'react-native-vector-icons/FontAwesome';

import Chat from '../component/Screen/Chatpage';
import Appointment from '../component/appointment';
import IonicIcon from 'react-native-vector-icons/Ionicons'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import signuppage from '../component/Screen/signup';
import loginpage from '../component/Screen/login'
import Profile from '../component/Screen/profilepage';
import Productpage from '../component/productpage'
import Help from '../component/help'
const Stack = createNativeStackNavigator({});
// const MyTabs = createMaterialTopTabNavigator() 
const BottomNavBar = createBottomTabNavigator()


function MainNavigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerTitleAlign: 'center',
                    headerStyle: {
                        backgroundColor: "white"
                    },
                    headerTitleStyle: {
                        fontWeight: '',

                    },
                    headerTintColor: 'red',


                }} >
               

                <Stack.Screen name="Signup" component={signuppage} options={{ headerShown: false }} />
                <Stack.Screen name="Login" component={loginpage} options={{ headerShown: false }} />
                <Stack.Screen name='Mainpage' component={BottomTabBar} options={{ headerShown: false }} />

            </Stack.Navigator>
        </NavigationContainer>
    )

}


function BottomTabBar() {
    return (
        <BottomNavBar.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,



                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    color = "blue"

                    if (route.name === "home") {

                        iconName = focused ? "home" : "home-outline"
                    }
                    else if (route.name === "product") {
                        iconName = focused ? "grid" : "grid-outline"
                    }
                    else if (route.name === "Appointment") {
                      iconName = focused ? "file-text" : "id-card"; // FontAwesome names

      return <Icon name={iconName} size={24} color={color} />;

                    }

                    else {
                        (route.name === "Profile")
                        iconName = focused ? "human-handsdown" : "human-male-board"
                      return <MaterialCommunityIcons name={iconName} size={size} color={color} />

                    }
                    if (iconName == "settings") {
                        return <SimpleLineIcons name={iconName} size={size} color={color} />
                        

                    }
                    else {
                        return <IonicIcon name={iconName} size={size} color={color} />

                    }

                },
                tabBarActiveTintColor: "black",
                tabBarInactiveTintColor: "black",
                tabBarStyle: {
                    backgroundColor: "white"


                }

            })}
        >
            <BottomNavBar.Screen name='home' component={Chat}   />
            <BottomNavBar.Screen name='product' component={Productpage} />
            <BottomNavBar.Screen name='Appointment' component={Appointment} />
             <BottomNavBar.Screen name='help' component={Help} />
            {/* <BottomNavBar.Screen name='Profile' component={Profile} /> */}


        </BottomNavBar.Navigator>
    )
}

export default MainNavigation
