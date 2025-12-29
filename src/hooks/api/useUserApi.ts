
import {  useQuery } from '@tanstack/react-query'
import { getUserApiFn , getUserInfoApiFn } from '@/api/users/users-api'

export const useGetUsers = ()=>{
    return useQuery({queryKey:['getCurrency'] , queryFn:()=>getUserApiFn()})
}
export const useGetUserInfo = (id:string)=>{
    return useQuery({queryKey:['getCurrency' , id] , queryFn:()=>getUserInfoApiFn(id)})
}