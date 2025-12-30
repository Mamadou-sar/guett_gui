import {Animated, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useRef} from 'react';
import Ionicons from "@expo/vector-icons/Ionicons";

const Header = () => {
    const logoScale = useRef(new Animated.Value(0)).current;
    const logoRotate = useRef(new Animated.Value(0)).current;
    const iconsOpacity = useRef(new Animated.Value(0)).current;
    const iconsTranslate = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        // Animation d'entrée du logo
        Animated.sequence([
            Animated.spring(logoScale, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.spring(logoRotate, {
                toValue: 1,
                tension: 40,
                friction: 5,
                useNativeDriver: true,
            })
        ]).start();

        // Animation d'entrée des icônes
        Animated.parallel([
            Animated.timing(iconsOpacity, {
                toValue: 1,
                duration: 600,
                delay: 300,
                useNativeDriver: true,
            }),
            Animated.spring(iconsTranslate, {
                toValue: 0,
                tension: 50,
                friction: 7,
                delay: 300,
                useNativeDriver: true,
            })
        ]).start();
    }, []);

    const handleLogoPress = () => {
        Animated.sequence([
            Animated.spring(logoScale, {
                toValue: 0.9,
                tension: 100,
                friction: 3,
                useNativeDriver: true,
            }),
            Animated.spring(logoScale, {
                toValue: 1,
                tension: 100,
                friction: 3,
                useNativeDriver: true,
            })
        ]).start();
    };

    const rotate = logoRotate.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg']
    });

    return (
        <View className='flex-row justify-between items-center w-full my-5 px-2'>
            {/* Icône gauche */}
            <Animated.View
                style={{
                    opacity: iconsOpacity,
                    transform: [{translateX: Animated.multiply(iconsTranslate, -1)}]
                }}
            >
                <TouchableOpacity
                    activeOpacity={0.7}
                    className='p-2'
                >
                    <Ionicons
                        name='add-circle-outline'
                        size={28}
                        color="#F97A00"
                    />
                </TouchableOpacity>
            </Animated.View>

            {/* Logo central */}
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleLogoPress}
            >
                <Animated.View
                    style={{
                        transform: [
                            {scale: logoScale},
                            {rotate: rotate}
                        ]
                    }}
                    className='items-center justify-center'
                >
                    <View className='bg-primary/10 rounded-full px-6 py-3'>
                        <Text className='text-2xl text-primary font-bold tracking-wider'>
                            GUETT GUI
                        </Text>
                    </View>
                </Animated.View>
            </TouchableOpacity>

            {/* Icônes droite */}
            <Animated.View
                className='flex-row gap-3'
                style={{
                    opacity: iconsOpacity,
                    transform: [{translateX: iconsTranslate}]
                }}
            >
                <TouchableOpacity
                    activeOpacity={0.7}
                    className='p-2'
                >
                    <Ionicons
                        name='search-outline'
                        size={28}
                        color="#F97A00"
                    />
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.7}
                    className='p-2'
                >
                    <Ionicons
                        name='chatbubble-ellipses-outline'
                        size={28}
                        color="#F97A00"
                    />
                </TouchableOpacity>
            </Animated.View>
        </View>
    );
};

export default Header;