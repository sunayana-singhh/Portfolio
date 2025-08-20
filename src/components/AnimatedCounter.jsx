import React from 'react'
import { counterItems } from '../constants/index.js'
import CountUp from 'react-countup'

const AnimatedCounter = () => {
  return (
    <div id="counter" className="padding-x-lg xl:mt-0 mt-32">
      <div className="mx-auto grid-4-cols">
        {counterItems.map((item, index) => (
          <div key={index} className="text-center">
            <h3 className="text-5xl font-bold text-white mb-2">
              <CountUp suffix={item.suffix} end={item.value} />
            </h3>
            <p className="text-white-50 text-lg">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default AnimatedCounter