import ReactDOM from 'react-dom/client'
import { BrowserRouter as Router , Routes, Route } from 'react-router-dom'
import Nav from './components/navbar'
import HomePage from './components/stopwatch'
import Projects from './components/todo-list'
import './App.css'

function App() {

  return (
    <Router basename='./'>
      <Routes>
        <Route path='/' element={<Nav/>}>
            <Route index element={<HomePage/>} />
            <Route path='projects' element={<Projects/>} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
