
import { createAsyncThunk } from '@reduxjs/toolkit'
import { createUser, getUserByClerkId } from './auth.api'

export const fetchAuthUserThunk = createAsyncThunk(
  'auth/fetchAuthUser',
  async (clerkUserId: string) => {
    const data = await getUserByClerkId(clerkUserId)
    return data[0] || null  // [{}]
  }
)

export const createUserThunk = createAsyncThunk(
  'auth/createUser',
  async (data: { clerkUserId: string, email: string, fullName: string }) => {
    // console.log('createUserThunk triggered');
    
    const newUser = await createUser(data)  // {}

    // if(newUser){
    //   console.log('User data stored');
    //   console.log(newUser.email, newUser.role);
    //   console.log('Keys of newUser',Object.keys(newUser));
    // }

    return newUser
  }
)

// createAsyncThunk(key: string, fn: async () => {}, options:any) //key should be unique
