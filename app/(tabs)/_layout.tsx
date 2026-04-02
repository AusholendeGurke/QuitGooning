import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabLayout(){
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#9b00af',

                headerStyle: { backgroundColor: '#25292e'},
                headerShadowVisible: false,
                headerTintColor: '#fff',

                tabBarStyle: {backgroundColor: '#25292e'}
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? 'home-sharp' : 'home-outline'}
                            color={color}
                            size={24}      
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="add"
                options={{
                    title: 'Hinzufügen',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? 'add-sharp' : 'add-outline'}
                            color={color}
                            size={24}
                        />
                    )
                }}
            />
            <Tabs.Screen
                name="settings"
                options={{
                    title: 'Settings',
                    headerShown: false,
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? 'settings-sharp' : 'settings-outline'}
                            color={color}
                            size={24}      
                        />
                    )
                }}
            />
        </Tabs>
    )
}