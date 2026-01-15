import React from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
type Props={
    trigger : React.ReactNode
    children : React.ReactNode
    title : string 
    description : string 
    type ?: 'Integration'
    logo?:string 

}
const Modal = ({trigger,children,title,description,type}:Props) => {
   switch (type){
    case 'Integration':
        return(
            <Dialog>
                <DialogTrigger asChild>{trigger}</DialogTrigger>
                <DialogContent>
                    <div className="flex justify-center gap-3">
                        <div className="w-40 h-12 relative">
                            <Image
                            src={'/images/logodash.svg'}
                            alt='AuraSales'
                            fill
                            />
                        </div>
                        <div className="text-gray-400">
                            <ArrowLeft size={20}/>
                            <ArrowRight size={20}/>
                        </div>
                        <div className="w-12 h-12 relative">
                            <Image
                            src={'https://i.pinimg.com/1200x/9b/aa/57/9baa570450cd8ad79ff954ac81b582da.jpg'}
                            fill
                            alt='AuraSales'
                            />
                        </div>
                    </div>
                    <DialogHeader className='flex items-center'>
                        <DialogTitle className='text-xl'>{title}</DialogTitle>
                        <DialogDescription className='text-center'>
                            {description}
                        </DialogDescription>
                    </DialogHeader>
                    {children}
                </DialogContent>
            </Dialog>
        )
        default:
            return(
                <Dialog>
                    <DialogTrigger asChild >{trigger}</DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle className='text-xl'>{title}</DialogTitle>
                            <DialogDescription>{description}</DialogDescription>
                        </DialogHeader>
                        {children}
                    </DialogContent>
                </Dialog>
            )
   }
}

export default Modal
