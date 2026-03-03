const Photocard = ({ imageUrl, caption, rotate = "-5deg", hasStickers = false }) => {
  return (
    <article className="photocard" style={{ rotate }}>
        {
          hasStickers ?
          <>
            <img className="sticker-top-left" src="assets/heart.png" alt="" />
            <img className="sticker-bottom-right" src="assets/rose.png" alt="" />
          </>
          : null
        }

        <div>
            <img src={imageUrl} alt={caption} />
        </div>

        <div className="caption">
            {caption}
        </div>
    </article>
  )
}

export default Photocard;
