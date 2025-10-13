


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

function Modal({order,onStatusUpdate}) {

    const {id,quantity:qty,itemName,notes} = order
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
                    <Button type="submit" onClick={() => onStatusUpdate(order?.id, 'done')}>Produced</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export default Modal