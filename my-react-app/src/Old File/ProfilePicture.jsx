const ProfilePicture = () => {
  const imageUrl = './src/assets/image.png'

  const handleClick = (e) => e.target.style.display = "none"
  
  return (
    <img 
      src={imageUrl}
      width={220}
      height={220}
      onClick={(e) => handleClick(e)}
    />
  )
}

export default ProfilePicture