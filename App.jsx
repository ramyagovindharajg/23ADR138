
import { useEffect, useState } from "react"

function App() {

  const [users, setUsers] = useState([])

  useEffect(() => {

    fetch("http://localhost:5000/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))

  }, [])

  return (

    <div style={{ padding: "20px" }}>

      <h1>Notification</h1>

      {users.map((user) => (

        <div key={user.id}>

          <h2>{user.type}</h2>
          <h2>{user.message}</h2>
          <h2>{user.timestap}</h2>
        </div>

      ))}

    </div>

  )
}

export default App