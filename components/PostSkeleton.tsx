import React from 'react'
import {View} from 'react-native'
import Animated, {useAnimatedStyle, useSharedValue, withRepeat, withTiming,} from 'react-native-reanimated'

/* =======================
   Skeleton Block
======================= */
const SkeletonBlock = ({height}: { height: number }) => {
    const opacity = useSharedValue(0.3)

    // Animation shimmer
    opacity.value = withRepeat(
        withTiming(1, {duration: 800}),
        -1,
        true
    )

    // Animated style
    const animatedStyle = useAnimatedStyle(() => {
        return {
            opacity: opacity.value,
        }
    })

    return (
        <Animated.View
            style={[
                animatedStyle,              // 👈 ICI
                {height},                  // 👈 styles dynamiques
            ]}
            className="bg-gray-300 rounded mb-3"
        />
    )
}

/* =======================
   Post Skeleton
======================= */
const PostSkeleton = () => {
    return (
        <View className="p-4 border border-gray-200 rounded-lg mb-5">
            {/* Header */}
            <View className="flex-row items-center gap-4 mb-4">
                <SkeletonBlock height={56}/>
                <View className="flex-1">
                    <SkeletonBlock height={16}/>
                    <SkeletonBlock height={12}/>
                </View>
            </View>

            {/* Content */}
            <SkeletonBlock height={20}/>
            <SkeletonBlock height={200}/>
        </View>
    )
}

export default PostSkeleton
