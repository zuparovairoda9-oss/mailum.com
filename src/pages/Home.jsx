import React from 'react'
import Header from '../components/Header'
import Question from '../components/Question'
import Form from '../components/Form'
import Register from '../components/Register'

const Home = () => {
  return (
    <>
      <Header />
      <div className='flex justify-between'>
        <Question />
        <div className='flex flex-col gap-6'>
          <Form />
          <Register />
        </div>
      </div>
    </>
  )
}

export default Home