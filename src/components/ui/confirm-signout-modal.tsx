'use client'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useState } from 'react'
import { useClerk } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import MenuItem from '../sidebar/menu-items'
import { LogOut } from 'lucide-react'

export default function ConfirmSignOutModal() {
  const [open, setOpen] = useState(false)
  const { signOut } = useClerk()
  const router = useRouter()

  const handleSignOut = async () => {
    await signOut()
    router.push('/') 
  }

  return (
    <>
      {/* Button that opens the modal */}
      <button
        onClick={() => setOpen(true)}
        className="w-full text-left"
      >
        <MenuItem
          size="max"
          label="Se déconnecter"
          icon={<LogOut className="w-5 h-5" />}
          onSignOut={() => setOpen(true)} // on passe juste l'ouverture du modal
        />
      </button>

      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm logout</AlertDialogTitle>
            <AlertDialogDescription>
          Are you sure you want to log out? You will need to log back in to access your account.            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleSignOut}
              className="bg-red-600 hover:bg-red-700"
            >
             Log out
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}