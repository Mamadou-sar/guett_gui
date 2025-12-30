import Ionicons from '@expo/vector-icons/Ionicons';
import {Tabs} from 'expo-router';

const TabLayout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#F97A00',
                tabBarStyle: {backgroundColor: '#16610E'},
                tabBarInactiveTintColor: 'white',
            }}
        >
            <Tabs.Screen
                name='index'
                options={{
                    headerShown: false,
                    title: 'Home',
                    tabBarIcon: ({color}) => (
                        <Ionicons name='home-outline'
                                  size={25}
                                  color={color}/>
                    ),
                }}
            />
            <Tabs.Screen
                name='reels'
                options={{
                    headerShown: false,
                    title: 'Reels',
                    tabBarIcon: ({color}) => (
                        <Ionicons name='film-outline'
                                  size={25}
                                  color={color}/>
                    ),
                }}
            />
            <Tabs.Screen
                name='amis'
                options={{
                    headerShown: false,
                    title: 'Amis',
                    tabBarIcon: ({color}) => (
                        <Ionicons name='people-outline'
                                  size={25}
                                  color={color}/>
                    ),
                }}
            />
            <Tabs.Screen
                name='marketplace'
                options={{
                    headerShown: false,
                    title: 'Marketplace',
                    tabBarIcon: ({color}) => (
                        <Ionicons name='cart-outline'
                                  size={25}
                                  color={color}/>
                    ),
                }}
            />
            <Tabs.Screen
                name='notifications'
                options={{
                    headerShown: false,
                    title: 'Notifications',
                    tabBarIcon: ({color}) => (
                        <Ionicons name='notifications-outline'
                                  size={25}
                                  color={color}/>
                    ),
                }}
            />
            <Tabs.Screen
                name='settings'
                options={{
                    headerShown: false,
                    title: 'Settings',
                    tabBarIcon: ({color}) => (
                        <Ionicons name='cog-outline'
                                  size={25}
                                  color={color}/>
                    ),
                }}
            />
        </Tabs>
    );
};
export default TabLayout;
