import React, { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { useSelector, useDispatch } from "react-redux"
import { addUser, deleteUser, setUser, updateUser } from "./store/slice"

const Apicrud = () => {

  let dispatch = useDispatch()
  let user = useSelector((state) => state.userinfo.user)
  let [loading, setloading] = useState(false)
  let [error, seterror] = useState("")
  let [button, setbutton] = useState(false)

  // let [user,setUser] =useState([])

  let [userinfo, setUserinfo] = useState({
    id: uuidv4(),
    name: "",
    age: "",
    email: "",
    phone: "",

  })

  let handleChange = (e) => {
    let { name, value } = e.target

    setUserinfo((curr) => {
      return {
        ...curr,
        [name]: value

      }

    })
  }


  const fetchdata = () => {
    setloading(true)

    fetch("http://localhost:4000/user")
      .then((res) => {
        if (!res.ok) {
          throw new Error("data is not available")
        }
        else {
          return res.json()
        }

      })

      .then((res) => {
        setloading(false)
        dispatch(setUser(res))
      })
      .catch((err) => {
        setloading(false)
        seterror(err)
      })
  }

  useEffect(() => {
    fetchdata()
  }, [])

  let handleadd = () => {

    fetch("http://localhost:4000/user", {
      method: "POST",
      headers: {
        "Content-type": "Application/json"
      },
      body: JSON.stringify(userinfo)
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Cannot add data")
        }
        else {
          return res.json()
        }
      })
      .then((res) => {
        dispatch(addUser(res))

      })
      .catch((err) => {
        seterror(err)
      })
    handleClear()
  }

  let handleClear = () => {
    setUserinfo({
      name: "",
      age: "",
      email: "",
      phone: ""

    })
  }

  const handledelete = (id) => {

    fetch(`http://localhost:4000/user/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("cannot delete the data")
        } else {
          return res.json()
        }
      })
      .then((res) => {
        dispatch(deleteUser(id))
      })
      .catch((err) => {
        setloading(false)
        seterror(err)
      })

  }

  let editdata = (val) => {
    setUserinfo(val)
    setbutton(true)

  }

  const handleupdatedata = () => {
    setloading(true)
    fetch(`http://localhost:4000/user/${userinfo.id}`, {
      method: "PATCH",
      headers: {
        "content-type": "Application/json"
      },
      body: JSON.stringify(userinfo)
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("cannot update the data")
        }
        else {
          return res.json()
        }

      })
      .then((res) => {
        dispatch(updateUser(res))
      })
      .catch((err) => {
        seterror(err)
      })
    setloading(false)
    setbutton(false)
    handleClear()

  }


  return (
    <div>

      <input type="text" placeholder="enter the name" value={userinfo.name} name="name" onChange={handleChange} />
      <br />
      <input type="number" placeholder="enter the age" value={userinfo.age} name="age" onChange={handleChange} />
      <br />
      <input type="email" placeholder="enter the emailr" value={userinfo.email} name="email" onChange={handleChange} />
      <br />
      <input type="tel" placeholder="enter the number" value={userinfo.phone} name="phone" onChange={handleChange} />
      <br />

      {button === true ? <div><button onClick={handleupdatedata} >Update</button><button onClick={handleClear}>Cancel</button></div> : <div><button onClick={handleadd}>Add</button></div>}




      <h1>API CALL</h1>
      {error && <h1>{error.message}</h1>}
      <div>
        <table>
          <thead>
            <tr>
              <th>NAME</th>
              <th>AGE</th>
              <th>EMAIL</th>
              <th>PHONENUMBER</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {user.map((user) => {
              return <tr key={user.id}>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td><button onClick={() => editdata(user)}>edit</button>
                  <button onClick={() => { handledelete(user.id) }}>delete</button>
                </td>
              </tr>
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Apicrud
