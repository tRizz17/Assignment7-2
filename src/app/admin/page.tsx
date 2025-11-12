'use client'

import NewBlog from "@/components/newBlog";
import { useState, useEffect } from "react";
import Blogs from "@/components/blogs";
import { getAllPosts } from "@/lib/blog";
import { Post } from "@/types/post";

export default function Home() {

    const [posts, setPosts] = useState<Post[]>([])

    useEffect(()=>{
        refreshPosts()
    },[])

    function refreshPosts() {
        getAllPosts().then(data=>setPosts(data))
    }

    return (
        <main>
            <NewBlog refreshPosts={refreshPosts}/>
            <Blogs refreshPosts={refreshPosts} posts={posts}/>
        </main>
    );
}