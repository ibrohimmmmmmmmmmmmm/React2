import React, { useEffect, useState } from 'react'
import { useBear } from '../store/store';
export default function AsyncPage() {
    const {data, getUsers, deleteUser,addUser, editUSer}: any = useBear();
    const [open, setOpen] = useState(false);
    const [name, setName] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [editOpen,setEditOpen] = useState(false);
    const [editName, setEditName] = useState("");
    const [editUserId, setEditUserId] = useState<number | null>(null);
    useEffect(() => {
        getUsers();
    }, []);
   const newUser = () => {
        const user = {
            id: Date.now(),
            name,
            status: false,
            image: image
        }
        addUser(user);
        setOpen(false);
        setName("");
   }

   const updatedUser = () => {
        const user = {
            name : editName
        };

        editUSer(editUserId,user);
        setEditOpen(false)
   }
  return (
    <>
      <h1 className=' text-3xl font-bold mb-10 flex items-center justify-center'>Async Page</h1>
        <button className='bg-green-600 px-4 py-1 rounded-lg flex items-center m-auto text-white'
        onClick={() => setOpen(true) }
        > + Add</button>

        {/* add  */}
        <dialog open={open} className='w-[400px] shadow-lg rounded-lg p-5 m-auto mt-5'>
            <input type="file" className='shadow p-2 rounded-[4px]'
                onChange={(e) => setImage(e.target.files?.[0] || null)}
             /> <br /> <br />
            <input value={name} type="text" placeholder='Enter your name' className='shadow p-2 rounded-[4px]'
            onChange={(e) => setName(e.target.value)}
            /> <br /> <br />
            <button className='bg-blue-700 text-white px-4 py-1 rounded-md mr-3 hover:bg-blue-800'
            onClick={() => newUser()}
            >Save</button>
            <button className='bg-gray-500 text-white px-4 py-1 rounded-md hover:bg-gray-600' onClick={() => setOpen(false)}>Cancel</button>
        </dialog>

        {/* edit  */}
        <dialog open = {editOpen} className='w-[400px] shadow-lg rounded-lg p-5 m-auto mt-5'>
            <input type="text" className = " border rounded-[4px] mr-5"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            />
            <button className='bg-green-600 text-white px-4 py-1 rounded-md mr-3 hover:bg-green-700'
            onClick={() => {
            updatedUser()
            }}
            >Save</button>
             <button className='bg-gray-500 text-white px-4 py-1 rounded-md hover:bg-gray-600' onClick={() => setEditOpen(false)}>Cancel</button>

        </dialog>

        <div className='flex items-center gap-5 justify-between flex-wrap'>
            {data.map(({id, name, status, image}: any) => (
                <div className='flex item-center'>
                <div key={id} className='w-[350px]  h-[100px] shadow rounded-lg  flex gap-3 items-center'>
                    <img
                    src={image}
                    alt=""
                    className="w-[80px] h-[80px] rounded-full p-3"/>
                    <div>
                        <h2 className='text-lg font-bold'>{name}</h2>
                        <p className='text-gray-600'> {status?"Active":"Inactive"}</p>
                        <button className='bg-red-500 text-white px-4 py-1 rounded-md mr-3 hover:bg-red-600'
                        onClick={() => deleteUser(id)}
                        >Delete</button>
                        <button className='bg-blue-700 text-white px-4 py-1 rounded-md hover:bg-blue-800'
                        onClick={() => {setEditOpen(true)
                            setEditName(name);
                            setEditUserId(id);
                        }}
                        >Edit</button>
                    </div>
                    
                        
                
                </div>
                </div>
            ))}
        </div>
    </>
  )
}
