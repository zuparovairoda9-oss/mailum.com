import React from 'react'
import { FaFacebook, FaGithub, FaXTwitter } from "react-icons/fa6"

const Question = () => {
    return (
        <div className='flex flex-col ml-24 mt-16'>
            <h2 className='text-3xl font-bold'>You Need More Help?</h2>
            <div className='text-gray-600 mt-3'>
                <p>One of our experts will reach out to you based on</p>
                <p>the category of your question.</p>
            </div>
            <p className='text-gray-600 mt-12'>Follow us</p>
            <div className='flex gap-4 mt-3'>
                <FaXTwitter />
                <FaFacebook />
                <FaGithub />
            </div>
        </div>
    )
}

export default Question