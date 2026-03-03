import { useState } from "react"
import AskForDate from "./components/AskForDate"
import Photocard from "./components/Photocard"

const App = () => {
  const [isAcceptedTheDate, setIsAcceptedTheDate] = useState(false);

  return (
    <main className="page">
      {isAcceptedTheDate ?
        <>
          <h2 className="jetbrains">I knew you will say yes!</h2>
          <h4 className="jetbrains">You made my day, and now it's my turn to make yours.</h4>

          <div style={{ marginBlock: 20 }} className="image-container">
            <img width={300} src="assets/rose.png" alt="Rose" />
          </div>

          <p>
            Venue: The Great Sagar Restaurant <br />
            Date: 22 March 2026 Time: 18:30 PM
          </p>
        </>
        : <>
          <div>
            <h1>Hey, Beautiful!</h1>
            <h3 className="jetbrains">How can someone not love you;</h3>
          </div>

          <Photocard imageUrl="assets/image01.jpg" caption="Pranali" hasStickers />

          <p>
            You have this way of making the world look a little more vibrant just by walking into the room.
          </p>

          <div className="overlap">
            <Photocard imageUrl="assets/image02.jpg" caption="Glow" rotate="-15deg" />
            <Photocard imageUrl="assets/image03.jpg" caption="Glow" rotate="15deg" />
          </div>

          <p>
            I’ve seen a lot of beautiful things, but none of them have that light you carry.
          </p>
          <p>
            Your smile is my favorite visual, but your laugh is my favorite sound.
          </p>

          <Photocard imageUrl="assets/image04.jpg" caption="Elegance" rotate="-8deg" />

          <p>
            You’re effortlessly beautiful. I don't think you even realize how much you stand out.
          </p>

          <Photocard imageUrl="assets/image05.jpg" caption="Love" rotate="8deg" />

          <p>
            I’d tell you how great you look, but I’m pretty sure you hear that from your mirror every morning.
          </p>

          <Photocard imageUrl="assets/image06.jpg" caption="Charm" />

          <AskForDate handleAccept={setIsAcceptedTheDate} />
        </>}
    </main>
  )
}

export default App