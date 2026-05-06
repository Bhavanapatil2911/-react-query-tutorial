import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import Comments from './Comments'

// 1. A simple function to fetch our data
const fetchPosts = async () => {
  // We're deliberately adding a small delay to see the loading state clearly
  await new Promise(resolve => setTimeout(resolve, 800))
  const { data } = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=5')
  return data
}

export default function Posts() {
  // Local state to track which post's comments we want to see
  const [activePostId, setActivePostId] = useState(null)

  // 2. The useQuery hook replaces useState + useEffect
  const {
    data: posts,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ['posts'], // The unique key for this query's cache
    queryFn: fetchPosts, // The function to run to get the data
  })

  // 3. Handling states is incredibly clean!
  if (isLoading) {
    return <div className="loading">Loading posts... ⏳</div>
  }

  if (isError) {
    return <div className="error">Error: {error.message} 🚨</div>
  }

  // 4. Render the data once it's available
  return (
    <div className="posts-container">
      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <h2 className="post-title">{post.title}</h2>
          <p className="post-body">{post.body}</p>
          
          <button 
            onClick={() => setActivePostId(activePostId === post.id ? null : post.id)}
            style={{
              marginTop: '1rem',
              backgroundColor: 'transparent',
              color: 'var(--accent-hover)',
              border: '1px solid var(--accent-hover)',
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              cursor: 'pointer'
            }}
          >
            {activePostId === post.id ? 'Hide Comments' : 'View Comments'}
          </button>

          {/* If this post is the active one, render its comments! */}
          {activePostId === post.id && <Comments postId={post.id} />}
        </div>
      ))}
    </div>
  )
}

