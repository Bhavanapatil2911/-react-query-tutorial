import Posts from './Posts'
import CreatePost from './CreatePost'
import './App.css'

function App() {
  return (
    <div className="App">
      <h1>React Query Blog</h1>
      <p style={{ marginBottom: '2rem', color: '#94a3b8' }}>
        Learning React Query step-by-step
      </p>
      
      <CreatePost />
      <hr className="divider" />
      <Posts />
    </div>
  )
}

export default App

