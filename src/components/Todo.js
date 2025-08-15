import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

function Todo() {
    const currentDate = new Date();
    const navigate = useNavigate();

    const date = currentDate.getDate();
    const month = currentDate.toLocaleDateString('default', { month: "long" });
    const day = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const currentday = day[currentDate.getDay()];


    const [todos, setTodos] = useState([]);
    const [inputValues, setInputValues] = useState('');
    const [displayProgress, setDisplayProgress] = useState(0);
    const addTodo = () => {
        if (inputValues.trim() !== '') {
            const newTodo = {
                id: Date.now(),
                text: inputValues.trim(),
                completed: false,
            };
            setTodos([...todos, newTodo]);
            setInputValues('');
        }
    }

    useEffect(() => {
        const storedValue = localStorage.getItem("MyinputValue");
        if (storedValue) {
            setInputValues(storedValue);
        }
    }, []);

    // progress bar
    const completedCount = todos.filter(todo => todo.completed).length;
    const totalCount = todos.length;
    const targetProgress = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;


    useEffect(() => {
        setDisplayProgress(0);
    }, [targetProgress]);
    useEffect(() => {
        setDisplayProgress(0);
        const raf = requestAnimationFrame(() => {
            let start = 0;
            let end = targetProgress;
            let step = end / 20;

            let timer = setInterval(() => {
                start += step;
                if (start >= end) {
                    start = end;
                    clearInterval(timer);
                }
                setDisplayProgress(start);
            }, 20);
        });
        return () => {
            cancelAnimationFrame(raf);
        };

    }, [targetProgress]);

    // toogle task completion
    const handleTodoClick = (id) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        ));
    };

    const handleFinish = () => {
        navigate('/finish', { state: { percentage: Math.round(targetProgress) } });
    }

    return (
        <div className='maindiv'>
            {/* <div className='box'>
                <div className='d-flex align-items-center justify-content-between px-3 m-2'>
                    <h2 className='text-center'>To-do List</h2>
                    <button type="button" className=" fs-1" data-bs-toggle="modal" data-bs-target="#staticBackdrop">+</button>
                    <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title" id="exampleModalLabel">Modal title</h5>
                                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <div className="modal-dialog modal-dialog-centered">
                                    ...
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                                    <button type="button" className="btn btn-primary">Save changes</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='d-flex align-items-center justify-content-center py-4'>
                    <div className='box1 d-flex align-items-center justify-content-between'>
                        <h4>Make the Logo</h4>
                        <div className='circle'></div>
                    </div>
                </div>
            </div> */}
            <div>
                <div className='d-flex align-items-center justify-content-center gap-5'>
                    <div className='date'>
                        <h3>{currentday}</h3>
                        <div className='d-flex align-items-center justify-content-center'>
                            <h2>{date}</h2>
                        </div>
                        <h3>{month}</h3>
                    </div>
                    <div className='d-block leftside'>
                        <div className='progressionbar'>
                            <h3>Progression</h3>
                            <div className='d-flex align-items-center justify-content-center '>
                                {/* <div className='bar'></div> */}
                                <div
                                    className="bar"
                                    style={{
                                        background: "#efefefff",
                                        borderRadius: "8px",
                                        height: "20px",
                                        width: "200px",
                                        overflow: "hidden",
                                    }}
                                >
                                    <div
                                        style={{
                                            background: "#086a97ff",
                                            height: "100%",
                                            width: `${displayProgress}%`,
                                            transition: "width 0.4s ease",
                                        }}
                                    ></div>
                                </div>

                            </div>
                        </div>
                        <div className='search'>
                            <input type='text' value={inputValues} onChange={(e) => setInputValues(e.target.value)} placeholder='Add a new Task' />
                            <button onClick={addTodo}>+</button>
                        </div>
                    </div>
                </div>
                <div className='d-flex align-items-center justify-content-center mt-3'>
                    <div className='todo'>
                        {todos.map((todo) => (
                            <>
                                <div className='d-flex justify-content-between'>
                                    <li key={todo.id} onClick={() => handleTodoClick(todo.id)}
                                        style={{
                                            cursor: "pointer",
                                            textDecoration: todo.completed ? "line-through" : "none",
                                        }}
                                    >{todo.text}</li>
                                    <input type='checkbox' className='checkbox' checked={todo.completed}
                                        onChange={() => handleTodoClick(todo.id)} />
                                </div>
                            </>
                        ))}
                    </div>
                </div>
                <div className='finish d-flex align-items-center justify-content-center mt-4'>
                    <button onClick={handleFinish}>Finish</button>
                </div>

            </div>
        </div>
    )
}

export default Todo