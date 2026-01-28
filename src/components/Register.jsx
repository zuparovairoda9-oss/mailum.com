import React from 'react'
import { useForm } from 'react-hook-form'
import fetchAxios from '../../axios/fetchAxios'


const Register = () => {

    const { register, handleSubmit, formState : {errors}} = useForm()

    const submit = async (data) => {

        console.log(data)
        const res = await fetchAxios.post('/mails', data)
        console.log(res)

    }

    const onSubmit = data => {
        console.log(data)
        reset()
    }
    
    return(
            <>
        <form onSubmit={handleSubmit(submit)}>
            <p className='font-semibold'>Name</p>
            <input {...register("Name", {required: true})} className='border border-gray-400 rounded px-[86px] py-2 mt-2' type="text" placeholder='e.g Sepide Moqadasi' />
            <p className='font-semibold mt-6'>Email address</p>
            <input {...register("Email", {required: true})} className='border border-gray-400 rounded px-[86px] py-2 mt-2' type="text" placeholder='e.g sepide.moqadasi@gmail.com' />
            <p className='font-semibold mt-6'>Your Message</p>
            <input {...register("Message", {required: true})} className='border border-gray-400 rounded px-[86px] py-2 pb-14 mt-2' type="text" placeholder='Let us know how we can help' />
            <div>
                <button type='submit' className='bg-green-700 text-white border rounded px-[100px] py-2 mr-24 mt-8'>Submit your message</button>
            </div>
        </form>
    </>
    )
  
}
export default Register