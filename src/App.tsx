import { useRef, useState } from "react"
import "./App.css"

const App = () => {

  const [timer, setTimer] = useState<number>(0)
  const [currTimer, setCurrTimer] = useState(0)

  const audio = useRef<HTMLAudioElement>(null)
  const input = useRef<HTMLInputElement>(null)

  const handleClick = () => {
    
    const id = setInterval(() => setTimer(prev => {
      const value = prev + 1
      
      if (input.current && input.current.value == value.toString()){
        clearInterval(id)
        audio.current && audio.current.play()
      }
      return value
      
    }), 1000)
  }

  return (
    <div>
      <h1>Stop Watch</h1>
      <audio ref={audio} src="/rington.mpeg" controls autoPlay>Play sound</audio>
      <div className="container">
        <label htmlFor="timer">Enter timer in seconds</label>
        <input id="timer" type="number" ref={input} />
        <button onClick={handleClick}>Start</button>
      </div>
      <h3>{timer}</h3>
    </div>
  )
}

export default App