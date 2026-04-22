import React from 'react'
import Data from '../Data'
const Hollywood = () => {
    const HollywoodData = Data.filter((item) => item.category === "Hollywood");
    console.log(HollywoodData)
  return (
    <div>
        {HollywoodData.map((hollywooddata)=>(
            <>
            <h1>{hollywooddata.title}</h1>
            <img src={hollywooddata.img_url}/>
            </>
        ))}

    </div>
  )
}
export default Hollywood