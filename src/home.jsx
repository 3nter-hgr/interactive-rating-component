import React from 'react'
import star from '../src/assets/staricon.png';
import Number from './compontents/numbers';
export default function Home() {
  return (
    <>
    <div className='flex justify-center items-center h-screen '>
        

        <Number numbers={[1,2,3,4,5]}/>

            
            
        
    </div>
    </>
  )
}
