import React, { useState } from 'react'

const Form = () => {
    const [category, setCategory] = useState("")

  return (
    <form className='border border-gray-400 rounded px-10 py-2 h-11 mr-24 mt-16'>
      <label className='font-semibold'>Category of your question</label>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value=""></option>
        <option className='bg-green-700 hover:bg-green-700 text-white' value="general">General</option>
        <option className='bg-green-700 hover:bg-green-700 text-white' value="technical">Technical</option>
      </select>
    </form>
  )
}

export default Form