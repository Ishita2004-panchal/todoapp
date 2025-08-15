import React from 'react'
import image from '../assests/todo.png'
import { useNavigate } from 'react-router-dom'

function Cover() {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/todo')
    }
    return (
        <div className='start'>
            <h1>Tickled Task</h1>
            <div className='d-flex align-items-center justify-content-center'>
                <img src={image} />
            </div>
            <div className='d-flex align-items-center justify-content-center'>
                <button onClick={handleClick}>Start</button>
            </div>
        </div>
    )
}

export default Cover