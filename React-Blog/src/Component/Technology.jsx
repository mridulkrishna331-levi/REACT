import React from 'react'
import Data from '../Data'
const Technology = () => {
    const TechnologyData = Data.filter((item) => item.category === "Technology");
    console.log(TechnologyData)
  return (
    <div>
        {TechnologyData.map((technologydata)=>(
            <>
            <h1>{technologydata.title}</h1>
            <img src={technologydata.img_url}/>
            </>
        ))}

    </div>
  )
}

export default Technology