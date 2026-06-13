import React, { useEffect } from 'react'
import { useData } from '../store/store'

export default function AsyncPage() {
    const {data,getData} =useData()
    useEffect(()=> {
        getData()
    })
  return (
    <div>
      {data.map((e)=>(
        <div key={e.id}>
            <h1>{e.name}</h1>
        </div>
      ))}
    </div>
  )
}
