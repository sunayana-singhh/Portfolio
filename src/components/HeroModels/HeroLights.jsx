import React from 'react'

const HeroLights = () => {
  return (
    <>
      <spotLight 
        position={[2, 3, 6]}
        angle={0.3}
        penumbra={0.5}
        intensity={50}
        color="#4cc9f0"
      />
    </>
  )
}

export default HeroLights