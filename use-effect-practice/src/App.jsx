import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    // define function
    const fetchData = async () => {
      const response = await fetch("https://jsonplaceholder.typicode.com/users")
      const fetchedData = await response.json()
      console.log(fetchedData)
      console.log(response)

      setLoading(false)
      setData(fetchedData)
    }

    // run our function to fetch data
    fetchData()
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }

  return (
    <div className = "app">
      {data.map((user) => {
        return (
          <p>{user.name}</p>
        )
      })}
    </div>
  )
}

export default App
