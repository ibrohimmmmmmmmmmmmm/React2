import React, { useState } from 'react'
import { useBear } from '../store/store'
 
export default function SyncPage() {
    const { deleteItem,addItem,editItem ,data  } : any = useBear()
    const [addName, setAddName] = useState('')
const [addAge, setAddAge] = useState('')
    const [open,setOpen] = useState(false);
    const [editName, setEditName] = useState('')
const [editAge, setEditAge] = useState('');
const [selectedId, setSelectedId] = useState<number | null>(null)
    const handleAdd = () => {
      addItem({
        id : Date.now(),
        name: addName,
        age: addAge
      })
    }
    const updatedUser = () => {
      editItem(selectedId,{
        name: editName,
        age: editAge
      })
      setOpen(false);
      }
    
    
  return (
    <div>
      <div>
        <button onClick={handleAdd}>
          +Add
        </button>
        <input value={addName} onChange={(e) => setAddName(e.target.value) }  type="text" placeholder='name' />
        <input value={addAge} onChange={(e) => setAddAge(e.target.value) } type="text" placeholder='age' />

       </div>
      <div>
        {data.map((item : any) => (
          <div key={item.id}>
            <h2>{item.name}</h2>
            <p>Age: {item.age}</p>
            <button onClick={() => deleteItem(item.id)}>Delete</button>
            <button onClick={() => {
              setEditName(item.name);
              setEditAge(item.age);
              setSelectedId(item.id)

              setOpen(true)}

              }>
                Edit
              </button>
            
          </div>
        ))}
      </div>
      <dialog open={open}>
            <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} />
            <input type="text" value= {editAge} onChange={(e) => setEditAge(e.target.value)} />
            <button onClick={() => updatedUser()}>Save</button>
            <button onClick={() => setOpen(false)}>Cancel</button>
      </dialog>
    </div>
  )
}
