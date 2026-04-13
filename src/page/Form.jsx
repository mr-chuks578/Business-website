import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import lo from '../asset/NO1.jpg'
const Form = () => {
    const [form, setForm] = useState({
        email: '',
        password: ''
    })
    const naviage = useNavigate()

    const formHandle = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }
    const SubmitData = (e) => {
        e.preventDefault()
        if (!form.email || !form.password) {
            toast.error('Pease feil in the form');
        } else {
            toast.success('Form submited successfully')
            naviage('/')

        }


    }
    console.log(form)
    return (
        <div className=' h-screen bg-gray-100'>
            <ToastContainer />
            <div className='flex justify-center items-center inset-0 h-screen'>
                <div className='grid md:grid-cols-2 gap-x-4'>
                    <div>
                        <img src={lo} alt=""  />
                    </div>
                    <div className='bg-green-400 p-10 rounded-md w-[400px]'>

                        <form action="" onSubmit={SubmitData}>
                            <div>
                                <input type="text" onChange={formHandle} value={form.email} className='w-full p-2 rounded-md border border-none' name='email' placeholder='Enter Email' />
                            </div>
                            <div className='my-4'>
                                <input type="text" onChange={formHandle} value={form.password} className='w-full p-2 rounded-md border border-none' name='password' placeholder='Enter Password ' />
                            </div>
                            <button className='bg-red-700 p-2 rounded-md text-white'>
                                Register
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Form