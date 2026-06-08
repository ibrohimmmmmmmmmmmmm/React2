import { create } from "zustand";
import { API_URL } from "../config/config";
import axios from "axios";

export const useBear = create((set) => ({
    data: [],
    getUsers: async () => {
    try {
      const { data } = await axios.get(API_URL)
      set({ data: data})
    } catch (error) {
      console.error(error)
    }
  },
  deleteUser: async (id: number) => {
    try {
       await axios.delete(`${API_URL}/${id}`);
       const { getUsers } : any = useBear.getState(); 
       getUsers();
    } catch (error) {
        console.error(error);   
    }
  },
  addUser: async (user: any) => {
    try {
        await axios.post(API_URL, user);
        const { getUsers } : any = useBear.getState(); 
        getUsers();
    } catch (error) {
        console.error(error);
        
    }
  },
  editUSer: async(id: any , updatedUser: any) => {
    try {
        await axios.put(`${API_URL}/${id}`, updatedUser)
         const { getUsers } : any = useBear.getState(); 
        getUsers();
    } catch (error) {
        console.error(error);  
    }
  }
  

}))