import {PostProps} from '@/types/types'

export const POSTS_PER_PAGE = 3

export const allPosts: PostProps[] = [
    {
        userName: 'Mass Sarr',
        userAvatar: 'https://randomuser.me/api/portraits/men/11.jpg',
        time: '1 h',
        content: 'Lorem ipsum dolor sit amet.',
        postImage: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee',
        initialLikes: 120,
        initialComments: 34,
    },
    {
        userName: 'Awa Ndiaye',
        userAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        time: '2 h',
        content: 'Belle journée ☀️',
        postImage: 'https://images.unsplash.com/photo-1501973801540-537f08ccae7b',
        initialLikes: 85,
        initialComments: 18,
    },
    {
        userName: 'Fatou Kane',
        userAvatar: 'https://randomuser.me/api/portraits/women/65.jpg',
        time: 'Hier',
        content: 'La discipline avant tout 💪',
        initialLikes: 64,
        initialComments: 12,
    },
    // Duplique pour simuler plusieurs pages
    ...Array(6).fill(null).map((_, i) => ({
        userName: `User ${i + 1}`,
        userAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        time: '3 j',
        content: 'Post généré pour la pagination',
        initialLikes: 10 * i,
        initialComments: i,
    })),
]
