import { useRef } from "react"

function App() {

  const videoRef = useRef(null)

  const playVideo = () => {
    videoRef.current.play()
  }

  const pauseVideo = () => {
    videoRef.current.pause()
  }

  const restartVideo = () => {
    videoRef.current.currentTime = 0
    videoRef.current.play()
  }

  return (
    <div style={{textAlign:"center",marginTop:"40px"}}>

      <h1>Video Player</h1>

     <video ref={videoRef} width="900" height="450">
  <source src="/video.mp4" type="video/mp4" />
</video>

      <div style={{marginTop:"20px"}}>
        <button onClick={playVideo}>Play</button>
        <button onClick={pauseVideo}>Pause</button>
        <button onClick={restartVideo}>Restart</button>
      </div>

    </div>
  )
}

export default App