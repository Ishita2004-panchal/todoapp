import React from 'react'
import { useNavigate } from 'react-router-dom';
import image from '../assests/todo.png';
import { useLocation } from 'react-router-dom';

function Finish() {
    const location = useLocation();
    const navigate = useNavigate();

    const handlehome = () => {
        navigate('/');
    }
    const { percentage } = location.state || { percentage: 0 };
    return (
        <div className='finish-container'>
            <div>
                <h1>Keep Going!</h1>
                <div className='d-flex align-items-center justify-content-center'>
                    <img src={image} />
                </div>
                <div>
                    <h4>Your final progress: {percentage}%</h4>
                </div>
                <div className='d-flex align-items-center justify-content-center'>
                    <button onClick={handlehome}>Back Home</button>
                </div>
            </div>
        </div>
    )
}

export default Finish