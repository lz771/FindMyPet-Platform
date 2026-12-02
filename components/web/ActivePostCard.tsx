import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { deletePost } from "@/app/actions/post.action";
import { PencilIcon, TrashIcon, EllipsisIcon } from "lucide-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "../ui/alert-dialog";
import { useState } from "react";
import { useRouter } from "next/navigation"
import { PostWithPet } from "@/lib/shared/shared";

interface ActivePostCardProps extends PostWithPet {
    id: number;
}

export default function ActivePostCard({ id, pet }: ActivePostCardProps) {
    const [alertDialogOpen, setAlertDialogOpen] = useState(false);
    const router = useRouter();

    const deletePostAction = async (postID: number) => {
        try {
            await deletePost(postID);
            setAlertDialogOpen(false);
            router.refresh();
        } catch (error) {
            console.log("Failed to delete post:", error);
        }
    }

    return (
        <div className="w-full max-w-lg mx-auto flex flex-row bg-white rounded-md shadow-lg text-nowrap">
            <div className="relative h-60 w-1/2 shrink-0 rounded-l-md rounded-tr-none bg-gray-200">
                <Image
                    src={pet?.image?.imgUrl ?? "https://res.cloudinary.com/l0ozosb1/image/upload/v1789613502/no_image.avif"}
                    width={500}
                    height={500}
                    style={{ objectFit: "contain" }}
                    alt={pet?.image?.imgAltText ?? "This is a lost-pet image"}
                    className="w-full h-60 object-cover rounded-l-md rounded-tr-none"
                />
                <p className="absolute right-0 bottom-0 text-gray-400 font-bold bg-amber-50 rounded-l-xs px-1">ID: {pet?.id}</p>
            </div>

            <div className="w-full p-4 items-center border-l-2">
                <div className="grid grid-cols-2 items-center space-x-5">
                    <h3>{pet?.name}</h3>

                    <DropdownMenu>
                        <DropdownMenuTrigger render={<Button variant="outline" className="ml-auto -translate-y-1 rounded-md"><EllipsisIcon /></Button>} />
                        <DropdownMenuContent>
                            <DropdownMenuItem>
                                <PencilIcon />
                                <Link href={`/dashboard/edit-post/${id}`}>Edit</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem variant="destructive" onClick={() => setAlertDialogOpen(true)}>
                                <TrashIcon />
                                Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className=" text-gray-600 space-y-3 pt-3 border-t">
                    <p>{pet?.status} {pet?.sex} {pet?.species}</p>
                    <p>📍 {pet?.location.city}, {pet?.location.state} {pet?.location.zipcode}</p>
                    <p>🗓 {pet?.dateLastSeen.toLocaleDateString("en-US", { timeZone: "UTC" })}</p>
                </div>

                <div className="grid grid-cols-1 pt-5 border-t">
                    <Link className="card-link-btn" href={`/post-details/${id}`}>View More</Link>
                </div>
            </div>

            <AlertDialog open={alertDialogOpen} onOpenChange={setAlertDialogOpen}>
                <AlertDialogContent size="sm">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="text-lg font-semibold">Delete this post?</AlertDialogTitle>
                        <AlertDialogDescription className="text-base">This will permanently delete the post and cannot be undone.</AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="text-base rounded-sm">Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => deletePostAction(id)} variant="destructive" className="text-base rounded-sm">
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}