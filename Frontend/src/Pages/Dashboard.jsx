import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../Services/api"
import { Trash2, CheckCircle } from "lucide-react"

function Dashboard() {

  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState("")
  const navigate = useNavigate()

  // fetch tasks
  const fetchTasks = async () => {
    try {

      const res = await API.get("/tasks")
      setTasks(res.data)

    } catch (error) {

      console.log(error)

    }
  }

  useEffect(() => {

    const token = localStorage.getItem("token")

    if (!token) {
      navigate("/")
    }

    fetchTasks()

  }, [])

  // add task
  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      await API.post("/tasks", { title })

      setTitle("")
      fetchTasks()

    } catch (error) {

      console.log(error)

    }

  }

  // delete task
  const deleteTask = async (id) => {

    try {

      await API.delete(`/tasks/${id}`)
      fetchTasks()

    } catch (error) {

      console.log(error)

    }


  }
  // toggle task completion
const toggleTask = async (task) => {

  try {

    await API.put(`/tasks/${task._id}`, {
      completed: !task.completed
    })

    fetchTasks()

  } catch (error) {

    console.log(error)

  }

}

  // logout
  const logout = () => {

    localStorage.removeItem("token")
    navigate("/")

  }

  return (

  <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">

    <div className="w-full max-w-xl backdrop-blur-lg bg-white/90 p-8 rounded-2xl shadow-2xl">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold text-gray-800">
          My Tasks
        </h1>

        <button
          onClick={logout}
          className="text-red-500 font-medium hover:text-red-700"
        >
          Logout
        </button>

      </div>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-6">

        <input
          type="text"
          placeholder="Enter new task..."
          className="flex-1 border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
          value={title}
          onChange={(e)=>setTitle(e.target.value)}
        />

        <button
          className="bg-indigo-600 text-white px-5 rounded-lg hover:bg-indigo-700 transition"
        >
          Add
        </button>

      </form>

      {tasks.map((task)=>(
  <div
    key={task._id}
    className="flex justify-between items-center bg-gray-100 p-3 rounded-lg mb-3 hover:bg-gray-200 transition"
  >

    <div className="flex items-center gap-3">

      <input
        type="checkbox"
        checked={task.completed}
        onChange={()=>toggleTask(task)}
        className="w-5 h-5 accent-indigo-500"
      />

      <span
        className={
          task.completed
          ? "line-through text-gray-400"
          : "text-gray-800 font-medium"
        }
      >
        {task.title}
      </span>

    </div>

    <button
      onClick={()=>deleteTask(task._id)}
      className="text-red-500 hover:text-red-700"
    >
      <Trash2 size={20} />
    </button>

  </div>
))}

    </div>

  </div>

)

}

export default Dashboard