'use client'
import React, { useContext } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

import { useForm } from 'react-hook-form'
import { SearchContext } from './Searchcontext';
import { Xmark } from './Icons';
import { usePathname } from 'next/navigation';
usePathname


function Searchbox() {
    const {searchValue,  setSearchValue } = useContext(SearchContext);
    const pathname = usePathname();
    const { register, handleSubmit, formState: { errors }, getValues,setValue } = useForm();
    async function handlesearch() {
        setSearchValue( getValues("search"));


    }
    
  return (
    <div className='transition'>{ pathname === "/dashboard/users" ?
        <form onSubmit={handleSubmit(handlesearch)} className=' bg-amber-50 text-black w-full flex  justify-center items-center p-2 rounded-2xl px-4'>
            <input type="text"  className='flex-4/6 h-full outline-0   placeholder:flex  placeholder:text-sm' {...register("search")}
            placeholder='Search by name' onClick={()=>setSearchValue("")}/>{
                searchValue!==""&& <button type="button" className='flex-2/6 h-full ' onClick={()=>{
                setSearchValue("") 
                 setValue("search","")
             } }><Xmark/></button>
            }
           
            <button type="submit" className='flex-2/6 h-full flex justify-center cursor-pointer'>
            <FontAwesomeIcon icon={faMagnifyingGlass} className='text-lg' />
            </button>
        </form>:null
        
        }
        
        
    </div>
  )
}

export default Searchbox