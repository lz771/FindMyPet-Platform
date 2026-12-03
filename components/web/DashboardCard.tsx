"use client"

import { useState } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Post } from "@/lib/shared/shared";
import ActivePostCard from "./ActivePostCard";
import { heapSort } from "@/lib/shared/utils";


interface DashboardCardProps {
    posts: Post[];
    username: string;
}

export default function DashboardCard({ posts, username }: DashboardCardProps) {
    const [dashboardContent, setDashboardContent] = useState("my posts");
    heapSort(posts, "createdAt");

    return (
        <div className="grid grid-flow-col grid-rows-6 bg-gray-50 w-full max-w-6xl h-160 mx-auto my-15 tracking-wider rounded-lg">
            <div className="row-span-full w-70 border flex flex-col bg-white gap-1 px-3 py-2 drop-shadow-md rounded-lg">
                <h2 className="text-center py-8 mb-5 bg-primary rounded-lg text-white">Hi, {username}</h2>
                <div className="h-full flex flex-col mt-10">
                    <button className="dashboard-btn" onClick={() => setDashboardContent("my posts")}>
                        My Posts
                    </button>
                </div>
            </div>

            <h1 className="dashboard-title">My Posts</h1>
            <div className="col-span-6 row-span-5 bg-white drop-shadow-md rounded-lg mt-5">
                {dashboardContent === "my posts" && posts.length > 0 &&
                    (<ScrollArea className="h-full w-full rounded-md py-5">
                        <div className="flex flex-col gap-2">
                            {posts.map((post) => (
                                <div key={post.id} className="my-1">
                                    {<ActivePostCard
                                        id={post.id}
                                        pet={post.pet} />}
                                </div>
                            ))}
                        </div>
                    </ScrollArea>)}

                {dashboardContent === "my posts" && posts.length === 0
                    && <h3 className="grid grid-rows-1 place-items-center h-1/2 font-normal">No posts created yet</h3>}
            </div>
        </div>
    )
}