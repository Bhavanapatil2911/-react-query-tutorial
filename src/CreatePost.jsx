import { useState } from 'react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

// 1. A function to send the new post data to the server
const addPost = async (newPost) => {
  const { data } = await axios.post('https://jsonplaceholder.typicode.com/posts', newPost)
  return data
}

export default function CreatePost() {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  
  // Get access to the QueryClient instance
  const queryClient = useQueryClient()

  // 2. The useMutation hook!
  const mutation = useMutation({
    mutationFn: addPost,
    onSuccess: (newPostData) => {
      console.log('Post created successfully!', newPostData)
      setTitle('')
      setBody('')
      
      // OPTION 1: Invalidate Cache (The standard way)
      // This tells React Query: "The 'posts' data is old! Fetch it again from the server."
      // queryClient.invalidateQueries({ queryKey: ['posts'] })

      // OPTION 2: Optimistic/Direct Update (Used here because our fake API doesn't actually save the post)
      // We manually shove the new post into the top of the existing cached list.
      queryClient.setQueryData(['posts'], (oldPosts) => {
        return [newPostData, ...oldPosts]
      })

      alert('Post created and Cache Updated!')
    },
    // What to do if it fails:
    onError: (error) => {
      console.error('Failed to create post', error)
      alert('Failed to create post')
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title || !body) return

    // 3. Trigger the mutation
    mutation.mutate({ title, body, userId: 1 })
  }

  return (
    <div className="create-post-card">
      <h2>Add a New Post</h2>
      <form onSubmit={handleSubmit} className="post-form">
        <input
          type="text"
          placeholder="Post Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Post Content"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
          rows={3}
        />
        <button 
          type="submit" 
          disabled={mutation.isPending}
          className="submit-btn"
        >
          {mutation.isPending ? 'Publishing...' : 'Publish Post'}
        </button>
      </form>
    </div>
  )
}
