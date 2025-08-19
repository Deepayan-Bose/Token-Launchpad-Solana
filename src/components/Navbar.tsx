import { useWallet } from '@solana/wallet-adapter-react';
import { WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Bitcoin } from 'lucide-react'
import React, { Suspense, useMemo } from 'react'
import { motion } from "motion/react"

const Navbar = () => {
    const wallet = useWallet();
    
   const isConnected = (wallet.publicKey !== null) ? true : false;
    return (
    // Navbar Container
    <motion.div initial={{y: -20}} animate={{ y : 0}} transition={{duration:1}} className='flex px-1 py-3 md:px-[15vw] border-b-2 border-border justify-between'>
        {/* Icon of Token Launchpad */}
        <div className='flex space-x-1 items-center'>
            {/* Bitcoin Logo */}
            <Bitcoin className=' size-[3vh] md:size-[4vh] text-primary'/>
            {/* App Name */}
            <div className=' text-xl md:text-2xl font-extrabold font-[Lato] tracking-wider'>
                TokenPlaza
            </div>
        </div>
        
        {!isConnected ? <WalletMultiButton /> : <WalletDisconnectButton />}
        
        
    </motion.div>
  )
}

export default Navbar