import axios from 'axios'
import React, { useEffect, useState } from 'react'

const User = () => {
    const [user, setUser] = useState([])

    const getUser = async () => {
        const response = await axios.get('https://api.mocktailapi.com/api/users')
        console.log(response.data.data.data
        )
        const data = response.data.data
        setUser(data);
    }

    useEffect(() => {
        getUser();
    }, [])
    return (
        <div className='h-screen w-full'>
            {
                user.map((datas, id) => (
                    <div key={id}>
                        <p className='text-3xl' >{datas.account_type}</p>
                        <p>{datas.email}</p>
                        {datas.fisrt_name}

                    </div>
                ))
            }
        </div>
    )
}

export default User