import ProfilePic from './assets/image.png'

const Card = () => {
  return (
    <div className="card">
      <img 
        className="card-image"
        src={ProfilePic}
        alt="profile picture"
        width={220}
        height={220}
      />

      <h2 className="class-title">
        Samuel
      </h2>

      <p className="card-text">
        I am learning javascript
      </p>
    </div>
  )
}

export default Card