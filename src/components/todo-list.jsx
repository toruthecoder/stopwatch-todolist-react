import { useState, useRef } from "react";

// fbc
function ToDoList() {

    // Variables

    // This variable is for input
    const [task, setTask] = useState('');

    // This variable is for task
    const [item, setItem] = useState([]);

    // This variable is for editing task
    const editId = useRef(null)

    // Functions

    // Function for appending input to task & for setting up edit state of task
    function AddItem() {
        if (task.trim() !== '') {
            if (editId.current !== null) {
                setItem(prevItems => prevItems.map(item =>
                    item.id === editId.current ? { ...item, text: task } : item
                ));
                editId.current = null

            } else {
                setItem(prevItems => [...prevItems, {
                    id: Date.now(),
                    text: task,
                    completed: false
                }])
            }
            setTask('');
        }
    }

    // Function for setting up task value with this input state will change
    function AddInput(event) {
        setTask(event.target.value)
    }

    // Function for deleting items
    function DeleteItem(id) {
        setItem(prevItems => prevItems.filter(item => item.id !== id))
        if (id === editId.current) {
            editId.current = null;
            setTask('')
        }
    }

    // Function for editing items
    function EditItem(id, curText) {
        editId.current = id;
        setTask(curText);
    }

    // Function for completing the items
    function CompleteItem(id) {
        setItem(prevItem => prevItem.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item))
    }

    // Function for cancel the task edit
    function CancelEdit() {
        editId.current = null;
        setTask('');
    }


    return (
        <>
            <div className="heading">
                <h2>ToDo-List</h2>
            </div>

            <div className="wrapper">

                <div className="input">
                    {/* input */}
                    <input type="text"
                        value={task}
                        onChange={AddInput}
                        id='ItemValue'
                        placeholder={editId.current ? 'Edit your task' : 'Add New Task'} />

                    {/* add and update button */}
                    <button
                        onClick={AddItem}
                        style={{ backgroundColor: '#68BB59' }}>
                        {editId.current ? 'Update' : 'Add'}
                    </button>

                    {/* cancel button */}
                    {editId.current && (
                        <button
                            onClick={CancelEdit}
                            style={{ marginLeft: '5px', backgroundColor: '#ff4500' }}>
                            Cancel
                        </button>
                    )}
                </div>

                <div className="list">
                    <ul>
                        {/* For rendering list to the dom */}
                        {item.map((item) => (
                            <li
                                key={item.id}
                                style={{
                                    textDecoration: item.completed ? 'line-through' : 'none',
                                    backgroundColor: item.id === editId.current ? '#f0f0f0' : 'transparent'
                                }}
                            >
                                {/* task text */}
                                <span
                                    onClick={() => CompleteItem(item.id)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {item.text}
                                </span>

                                <div className='button-container'>
                                    {/* Edit btn */}
                                    <button
                                        onClick={() => EditItem(item.id, item.text)}
                                        disabled={item.id === editId.current || item.completed}
                                        style={{
                                            backgroundColor: '#68BB59',
                                            opacity: (item.id === editId.current || item.completed) ? 0.5 : 1
                                        }}
                                        className='edit'>

                                        {item.id === editId.current ? 'Editing...' : 'Edit'}

                                    </button>

                                    {/* Delete btn */}
                                    <button
                                        onClick={() => DeleteItem(item.id)}
                                        disabled={item.id === editId.current}
                                        style={{ backgroundColor: '#ff4500' }}
                                        className='delete'>
                                        X
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default ToDoList