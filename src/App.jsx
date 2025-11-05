import React, { useState } from 'react'

const App = () => {
  const [title,setTitle] = useState('')
  const [detail,setDetails] = useState('')
  const [task,setTask] = useState([])


  const submitHandler= (e)=>{
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({title,detail})
    setTask(copyTask)
    console.log(copyTask);
        
    
    setTitle('')
    setDetails('')
  }

  const DeleteTask= (idx)=>{
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)

    console.log(idx);
    
  }
  return (
    <div className='bg-black text-white lg:h-screen h-full lg:flex'>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 gap-4 flex-col p-10 items-start'>
        <h1 className='text-4xl font-bold'>Add notes</h1>
        <input 
        type="text" 
        placeholder='Enter the notes'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        className='px-5 w-full font-medium py-2 border-2 outline-none rounded'
        />
        <textarea 
        type="text"
        placeholder="Writes Detail"
        value={detail}
        onChange={(e)=>{
          setDetails(e.target.value)
        }}
        className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none rounded'
        
        />
        <button className='bg-white font-medium active:scale-95 text-black text-2xl rounded px-5 py-2 w-full outline-none'>Add</button>
      </form>
      <div className='lg:w1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Your Notes</h1>
        <div className='flex gap-4 items-start justify-start overflow-auto flex-wrap mt-5  h-full'>
          {task.map(function(elem,idx){

            return <div key={idx} className='flex flex-col justify-between   h-52 w-40 rounded-2xl py-8 px-5 bg-[url("https://imgs.search.brave.com/joGUeDNWfWbLwSpywuxAZhgVTwca5IjcRQWmziljYiU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzcv/MTUyLzY3MS9zbWFs/bC9zdGlja3ktbm90/ZS1wYXBlci1iYWNr/Z3JvdW5kLWZyZWUt/cG5nLnBuZw")] bg-cover '>
              <div>
                <h3 className='text-xl font-bold text-black leading-tight'>{elem.title}</h3>
                <p className='text-lg mt-2 font-medium text-gray-700 leading-tight'>{elem.detail}</p>
              </div>
              <button onClick={()=>{
                DeleteTask(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 rounded text-xs font-bold  '>Delete</button>
            </div>;
          })}
          
          
        </div>
      
      </div>
      
    </div>
  )
}

export default App