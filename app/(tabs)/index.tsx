import React, {useEffect, useState} from 'react'
import {ActivityIndicator, FlatList, RefreshControl, View,} from 'react-native'
import Post from '@/components/Post'
import PostSkeleton from '@/components/PostSkeleton'
import {allPosts, POSTS_PER_PAGE} from '@/lib/datas'
import {PostProps} from '@/types/types'
import Header from "@/components/Header";
import {SafeAreaView} from "react-native-safe-area-context";

const Feed: React.FC = () => {
    const [posts, setPosts] = useState<PostProps[]>([])
    const [page, setPage] = useState(1)
    const [refreshing, setRefreshing] = useState(false)
    const [loadingMore, setLoadingMore] = useState(false)
    const [initialLoading, setInitialLoading] = useState(true)

    /* =======================
       Fetch posts
    ======================= */
    const loadPosts = (pageNumber: number, refresh = false) => {
        const start = (pageNumber - 1) * POSTS_PER_PAGE
        const end = start + POSTS_PER_PAGE
        const newPosts = allPosts.slice(start, end)

        setTimeout(() => {
            setPosts(prev =>
                refresh ? newPosts : [...prev, ...newPosts]
            )
            setInitialLoading(false)
            setRefreshing(false)
            setLoadingMore(false)
        }, 800) // fake API delay
    }

    useEffect(() => {
        loadPosts(1)
    }, [])

    /* =======================
       Pull to refresh
    ======================= */
    const onRefresh = () => {
        setRefreshing(true)
        setPage(1)
        loadPosts(1, true)
    }

    /* =======================
       Infinite scroll
    ======================= */
    const loadMore = () => {
        if (loadingMore) return
        if (posts.length >= allPosts.length) return

        setLoadingMore(true)
        const nextPage = page + 1
        setPage(nextPage)
        loadPosts(nextPage)
    }

    /* =======================
       Render
    ======================= */
    if (initialLoading) {
        return (
            <View className="px-4 pt-6">
                {[1, 2, 3].map(i => (
                    <PostSkeleton key={i}/>
                ))}
            </View>
        )
    }

    return (
        <SafeAreaView>
            <FlatList
                data={posts}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({item}) => <Post {...item} />}
                contentContainerStyle={{padding: 16}}
                refreshControl={
                    <RefreshControl refreshing={refreshing}
                                    onRefresh={onRefresh}/>
                }
                onEndReached={loadMore}
                onEndReachedThreshold={0.4}
                ListHeaderComponent={<Header/>}
                ListFooterComponent={
                    loadingMore ? <ActivityIndicator className="my-4"/> : null
                }
                showsVerticalScrollIndicator={false}
            />
        </SafeAreaView>
    )
}

export default Feed
