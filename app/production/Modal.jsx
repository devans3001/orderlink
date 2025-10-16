


import React from 'react'
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { useUpdateOrder } from '@/lib/useOrder'
import { ClipLoader } from 'react-spinners'
import { toast } from 'sonner'

function Modal({order}) {

    const {id,quantity:qty,itemName,notes} = order

    const {mutate,isPending} = useUpdateOrder()
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    variant="outline"
                    size="xs"
                    className={"p-2 cursor-pointer"}
                >
                    Start
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{itemName}-{qty}</DialogTitle>
                    <DialogDescription>
                       {notes ? notes : "No Notes"}
                    </DialogDescription>
                </DialogHeader>
             
                <DialogFooter>
                    <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button type="submit" disabled={isPending} onClick={() => mutate(id,{onSuccess:()=>toast.success("Approved")})}>
{isPending ? <ClipLoader size={14}/>: "Produced"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default Modal