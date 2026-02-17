import React, {useState} from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'

const App = () => {
  const navigation = useNavigate();
  const location = useLocation();
  const [inputName, setInputName] = useState("");
  const [route, setRoute] = useState("Your route name")
  const click = () => {
    if(inputName) {
      navigation(inputName)
      setRoute(inputName)
    }
  }
  return (
    <div>
      <input onChange={e => setInputName(e.target.value.trim())} value={inputName} placeholder='write router name' type="text" />
      <button onClick={click}>click to change route</button>
      <p>{route}</p>
      <div>
        <p>pathname: {location.pathname} </p>
        <p>hash: {location.hash}</p>
        <p>search: {location.search}</p>
        <p>state: {location.state}</p>
        <p>key: {location.key} </p>
      </div>
    </div>
  )
}

export default App