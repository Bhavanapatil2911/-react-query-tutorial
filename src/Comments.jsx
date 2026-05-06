import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

// 1. A function that takes a variable (postId)
const fetchComments = async (postId) => {
  // Artificial delay for UI purposes
  await new Promise(resolve => setTimeout(resolve, 600))
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
  return data
}

export default function Comments({ postId }) {
  // 2. Query with parameters and DEPENDENCIES
  const { 
    data: comments, 
    isLoading, 
    isError 
  } = useQuery({
    // Our query key is now an array with a variable! 
    // This creates a separate cache for EACH post's comments.
    queryKey: ['comments', postId], 
    
    // We pass the postId to our fetch function
    queryFn: () => fetchComments(postId),

    // DEPENDENT QUERY: This query will NOT run if postId is null/undefined.
    enabled: !!postId, 
  })

  if (!postId) return null
  
  if (isLoading) {
    return <div className="loading" style={{ fontSize: '1rem', marginTop: '1rem' }}>Loading comments... ⏳</div>
  }

  if (isError) {
    return <div className="error" style={{ marginTop: '1rem' }}>Failed to load comments.</div>
  }

  return (
    <div className="comments-section" style={{ marginTop: '1rem', padding: '1rem', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '8px' }}>
      <h3 style={{ fontSize: '1.1rem', marginTop: 0, color: '#94a3b8' }}>Comments</h3>
      {comments.length === 0 && <p>No comments yet.</p>}
      <ul style={{ paddingLeft: '1.5rem', margin: 0, textAlign: 'left' }}>
        {comments.map((comment) => (
          <li key={comment.id} style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>
            <strong style={{ color: '#e2e8f0' }}>{comment.email}:</strong> {comment.body}
          </li>
        ))}
      </ul>
    </div>
  )
}
