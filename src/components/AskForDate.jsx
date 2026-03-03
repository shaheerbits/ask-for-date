import { useRef } from "react";

const AskForDate = ({ handleAccept }) => {
    const containerRef = useRef(null);
    const buttonRef = useRef(null);

    const handleMouseEnter = () => {
        const container = containerRef.current;
        const noBtn = buttonRef.current;

        console.log("Entered!!!");

        const { right, bottom } = container.getBoundingClientRect();
        const { left, top } = noBtn.getBoundingClientRect();

        const offset = Math.round(Math.random() * 100) + Math.round(Math.random() * 200);

        if (right - left > 0) noBtn.style.left = `${offset}px`;
        else noBtn.style.left = `-${offset + 100}px`;

        if (bottom - top > 0) noBtn.style.top = `${offset}px`;
        else noBtn.style.top = `-${offset}px`;
    };

  return (
    <div className="ask-for-date" ref={containerRef}>
        <h3 style={{ fontSize: "1.25rem" }}>Would you come on a date with me?</h3>
        <h5 className="jetbrains">Please, don't say no!</h5>
        <div className="image">
          <img src="assets/cat.png" alt="" />
        </div>
        <div className="buttons">
          <button className="yes-btn" onClick={() => handleAccept(true)}>
            Yes, I will!
          </button>

          <button ref={buttonRef} className="no-btn" onMouseEnter={() => handleMouseEnter()}>
            Never
          </button>
        </div>
    </div>
  )
}

export default AskForDate
