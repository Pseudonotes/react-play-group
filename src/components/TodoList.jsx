import React, { useEffect, useState } from 'react'


async function loadTodos() {
    try{
        console.log('started')
        const text =  await fetch('https://jsonplaceholder.typicode.com/todos')
        const jsonList = await text.json()
        return jsonList;
    } catch (err) {
        alert(`Failed: ${err}`);
        return [];  // Return an empty list in case of error
  }
    // .then(text => text.json())
}


function TodoListItem(
    {
        title,
        completed
    }
) {
  return (
    <div className='p-4 m-2 border-2 rounded-sm cursor-pointer hover:border-0 hover:shadow-sm hover:shadow-amber-300'>
       <section className='flex'>
            <input className='p-4 m-2 hover:p-6' type='checkbox' defaultChecked={completed} />
            <h3 className='text-2xl hover:text-3xl'>{title}</h3>
        </section>
    </div>
  )
}

function TodoListFilterButton(
    {
        buttonText,
        selected,
        onClick
    }
) {
  return (
    <button onClick={onClick} className='p-4 bg-amber-300 m-3 text-2xl rounded-full'>
        <span className='px-12 py-3 font-semibold'>{buttonText}</span>
    </button>
  )
}



export default function TodoList() {
  const [todos, setTodos] = useState([])

//  loads api data once on load
  useEffect(()=>{
    loadTodos()
    .then(tL => setTodos(tL))
    .catch(err => {alert(`Failed : ${err}`)})
  },[]);

  return (
    <div>
        <h1 className='p-8 text-2xl font-bold underline underline-offset-3'>TodoList</h1>
        <section className='flex flex-auto bg-amber-700 max-w-full'>
            <TodoListFilterButton  buttonText={"Completed"} />
            <TodoListFilterButton buttonText={"Pendin"} />
        </section>
        {todos.map(todo => <TodoListItem key={todo['id']} title={todo['title']} completed={todo['completed'] || false} />)}
    </div>
  )
}
