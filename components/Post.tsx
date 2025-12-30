import React, {useRef, useState} from 'react'
import {Animated, Image, Text, TouchableOpacity, View,} from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'

/* =======================
   Types
======================= */
interface PostProps {
    userName: string
    userAvatar: string
    time: string
    content: string
    postImage?: string
    initialLikes?: number
    initialComments?: number
}

/* =======================
   Component
======================= */
const Post: React.FC<PostProps> = ({
                                       userName,
                                       userAvatar,
                                       time,
                                       content,
                                       postImage,
                                       initialLikes = 0,
                                       initialComments = 0,
                                   }) => {
    const [liked, setLiked] = useState(false)
    const [likes, setLikes] = useState(initialLikes)
    const [isFollowing, setIsFollowing] = useState(false)

    /* =======================
       Animations
    ======================= */
    const scaleLike = useRef(new Animated.Value(1)).current
    const heartOpacity = useRef(new Animated.Value(0)).current
    const heartScale = useRef(new Animated.Value(0.5)).current

    let lastTap = useRef<number | null>(null).current

    /* =======================
       Like logic
    ======================= */
    const triggerLike = () => {
        if (!liked) {
            setLiked(true)
            setLikes(prev => prev + 1)
        }

        // Small heart animation
        Animated.sequence([
            Animated.timing(scaleLike, {
                toValue: 1.3,
                duration: 120,
                useNativeDriver: true,
            }),
            Animated.spring(scaleLike, {
                toValue: 1,
                friction: 3,
                useNativeDriver: true,
            }),
        ]).start()
    }

    /* =======================
       Double tap image
    ======================= */
    const handleImageTap = () => {
        const now = Date.now()
        const DOUBLE_PRESS_DELAY = 300

        if (lastTap && now - lastTap < DOUBLE_PRESS_DELAY) {
            // Heart pop animation
            Animated.sequence([
                Animated.parallel([
                    Animated.timing(heartOpacity, {
                        toValue: 1,
                        duration: 150,
                        useNativeDriver: true,
                    }),
                    Animated.spring(heartScale, {
                        toValue: 1.2,
                        useNativeDriver: true,
                    }),
                ]),
                Animated.delay(400),
                Animated.parallel([
                    Animated.timing(heartOpacity, {
                        toValue: 0,
                        duration: 200,
                        useNativeDriver: true,
                    }),
                    Animated.timing(heartScale, {
                        toValue: 0.5,
                        duration: 200,
                        useNativeDriver: true,
                    }),
                ]),
            ]).start()

            triggerLike()
        }

        lastTap = now
    }

    return (
        <View className="border border-gray-300 rounded-lg p-4 mb-6">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-4">
                <View className="flex-row items-center gap-4">
                    <Image
                        source={{uri: userAvatar}}
                        className="w-14 h-14 rounded-full"
                    />

                    <View>
                        <Text className="text-lg font-semibold">{userName}</Text>
                        <Text className="text-sm text-dark-400">{time}</Text>
                    </View>
                </View>

                {/* Follow button */}
                <TouchableOpacity
                    onPress={() => setIsFollowing(prev => !prev)}
                    className={`px-3 py-1 rounded-lg border ${
                        isFollowing
                            ? 'border-gray-400 bg-gray-100'
                            : 'border-secondary'
                    }`}
                >
                    <Text className="font-medium">
                        {isFollowing ? 'Suivi' : 'Suivre'}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            <Text className="mb-4">{content}</Text>

            {/* Image with double tap */}
            {postImage && (
                <TouchableOpacity activeOpacity={1}
                                  onPress={handleImageTap}>
                    <View className="relative">
                        <Image
                            source={{uri: postImage}}
                            className="w-full h-80 rounded"
                        />

                        {/* Heart pop */}
                        <Animated.View
                            pointerEvents="none"
                            style={{
                                position: 'absolute',
                                top: '50%',
                                left: '50%',
                                transform: [
                                    {translateX: -40},
                                    {translateY: -40},
                                    {scale: heartScale},
                                ],
                                opacity: heartOpacity,
                            }}
                        >
                            <Ionicons name="heart"
                                      size={80}
                                      color="#EF4444"/>
                        </Animated.View>
                    </View>
                </TouchableOpacity>
            )}

            {/* Actions */}
            <View className="flex-row justify-between items-center mt-4">
                <View className="flex-row gap-6 items-center">
                    {/* Like */}
                    <TouchableOpacity onPress={triggerLike}>
                        <Animated.View
                            style={{transform: [{scale: scaleLike}]}}
                            className="flex-row items-center gap-2"
                        >
                            <Ionicons
                                name={liked ? 'heart' : 'heart-outline'}
                                size={26}
                                color={liked ? '#EF4444' : '#6B7280'}
                            />
                            <Text>{likes}</Text>
                        </Animated.View>
                    </TouchableOpacity>

                    {/* Comments */}
                    <View className="flex-row items-center gap-2">
                        <Ionicons
                            name="chatbubble-outline"
                            size={24}
                            color="#6B7280"
                        />
                        <Text>{initialComments}</Text>
                    </View>
                </View>

                <Ionicons
                    name="arrow-redo-outline"
                    size={25}
                    color="#6B7280"
                />
            </View>
        </View>
    )
}

export default Post
