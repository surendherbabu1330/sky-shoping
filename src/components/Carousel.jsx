import React, { useEffect, useState } from 'react'

const banners = [
  'https://dummyimage.com/1200x400/2874f0/fff&text=Big+Sale',
  'https://dummyimage.com/1200x400/000/fff&text=Upto+50%25+off',
  'https://dummyimage.com/1200x400/222/fff&text=Daily+Deals'
]

export default function Carousel(){
  const [idx, setIdx] = useState(0)
  useEffect(()=>{
    const id = setInterval(()=> setIdx(i=> (i+1)%banners.length), 3000)
    return ()=> clearInterval(id)
  },[])

  return (
    <div className="carousel">
      <img src={banners[idx]} alt="banner"/>
    </div>
  )
}
