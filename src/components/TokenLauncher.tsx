import { TokenLauncherFormProps, type TokenLauncherFormPropsType } from '@/types/TokenLauncherFormProps';
import { zodResolver } from '@hookform/resolvers/zod';
import { useWallet } from '@solana/wallet-adapter-react';
import React from 'react'
import {useForm, type SubmitHandler} from "react-hook-form";
import { motion } from "motion/react"
const TokenLauncher = () => {
    // A form which takes input symbol, initial supply and name from user 
    const wallet = useWallet();
    const {
        register,
        formState : {
            errors
        },
        handleSubmit
    } = useForm({
        resolver : zodResolver(TokenLauncherFormProps)
    });

    async function handleFormSubmit (event : SubmitHandler<TokenLauncherFormPropsType> ){
        alert("Inside handle form submit function");

        console.log(event);
        // # TODO : Handle form submit logic using spl-token lib
    }
  return (
    <motion.div initial={{opacity : 0}} animate={{opacity:1}} transition={{duration:2}} className='px-1 py-2 flex justify-center m-2'>
        <form className='border-2 rounded border-border space-y-1 w-full ' onSubmit={handleSubmit(handleFormSubmit)}>
            <div className='ml-4 mt-3'>
                <h1 className='text-lg font-semibold'> Launch new Token </h1>
                <span className='text-sm text-foreground/70'> Deploy a new token on Solana blockchain </span>
            </div>
            
            {/* Token Name */}
            <div className='flex flex-col mx-4 space-y-1 mt-3'>
                <label htmlFor='Token Name' className='text-sm font-bold text-foreground/70' >
                    Token Name
                </label>
                <input {...register("tokenName")} className="shadow-xs  border-2 border-border rounded p-2 focus:outline-none" autoComplete='off'/>
                {errors.tokenName && <span className="text-destructive"> {errors.tokenName.message} </span>}
            </div>
            {/* Token Symbol */}
            <div className='flex flex-col mx-4 space-y-1'>
                <label htmlFor='Token Symbol' className='text-sm font-bold text-foreground/70' >
                    Token Symbol
                </label>
                <input {...register("tokenSymbol")} className=" shadow-xs border-2 border-border rounded p-2 focus:outline-none" autoComplete='off'/>
                {errors.tokenSymbol && <span className="text-destructive"> {errors.tokenSymbol.message} </span>}
            </div>
            {/* Image URL */}
            <div className='flex flex-col mx-4 space-y-1 '>
                <label htmlFor='Image URL' className='text-foreground/70 font-bold ' >
                    Image URL
                </label>
                <input {...register("imageURL", {
                    setValueAs : (value) => (value === '' ? undefined : value)
                })} className="shadow-xs border-2 border-border rounded p-2 focus:outline-none" autoComplete='off'/>
                {errors.imageURL && <span className="text-destructive"> {errors.imageURL.message} </span>}
            </div>
            {/* Decimals */}
            <div className='flex flex-col mx-4 space-y-1 '>
                <label htmlFor='Decimals' className=' text-sm font-bold text-foreground/70' >
                    Decimals
                </label>
                <input type="number" {...register("decimals")} className="shadow-xs border-2 border-border rounded p-2 focus:outline-none" autoComplete='off'/>
                {errors.decimals && <span className="text-destructive"> {errors.decimals.message} </span>}
            </div>
            {/* Inital Supply */}
            <div className='flex flex-col mx-4 space-y-1 mb-5'>
                <label htmlFor='InitialSupply' className='text-sm font-bold text-foreground/70' >
                    Initial Supply
                </label>
                <input type="number" {...register("initialSupply")} className="shadow-xs border-2 border-border rounded p-2 focus:outline-none" autoComplete='off'/>
                {errors.initialSupply && <span className="text-destructive"> {errors.initialSupply.message} </span>}
            </div>
            {/* Launch Token Button */}
            <div className='flex justify-center w-full mb-6 px-3'>
                <button type="submit" className='w-full bg-primary p-2 text-center rounded text-background shadow-md hover:cursor-pointer'>
                    Launch Token
                </button>
            </div>
        </form>
    </motion.div>
  )
}

export default TokenLauncher