import React from 'react'

const ListTask = ({task, index, removeTask}) => { /*props is received*/ 
  return (
    <>
    <div className='list-tasks'>
      {task.title}
      <button onClick={()=>{removeTask(index)}} className='delete-btn'>Delete</button>
    </div>
   </>
  )
}

export default ListTask
