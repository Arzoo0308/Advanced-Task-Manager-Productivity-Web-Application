import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../Services/api"
import { Link } from "react-router-dom"

function Login() {
  

  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")

  const navigate = useNavigate()

  const handleSubmit = async (e)=>{

    e.preventDefault()

    try{

      const res = await API.post("/auth/login",{
        email,
        password
      })

      localStorage.setItem("token",res.data.token)

      navigate("/dashboard")

    }catch(error){

      alert("Invalid credentials")

    }

  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-80"
      >

        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-2 rounded mb-4"
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 rounded mb-4"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        {/* <button className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
          Login
        </button> */}

        <button
  className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition"
>
  Login
</button>

<p className="text-center mt-4 text-sm text-gray-600">
  Don't have an account?{" "}
  <Link
    to="/register"
    className="text-blue-500 hover:underline"
  >
    Register
  </Link>
</p>

      </form>

    </div>

  )

}

export default Login