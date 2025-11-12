'use client'

import { useState, useEffect } from "react"
import { getAllPosts, getPostById } from "@/lib/blog"
import { Post } from "@/types/post"
import Link from "next/link"

export default function Home() {
    const [posts, setPosts] = useState<Post[]>([])

    useEffect(() => {
        getAllPosts().then(data => setPosts(data))
    }, [])

    function deletePost(id: number | undefined) {
        if (id) {
            fetch("api/blog",
                {
                    method: "DELETE",
                    body: JSON.stringify({ id: id })
                }
            )
        }
    }

    return (
        <div>
            {
                posts.map((post, i) => (
                    <div key={i}>
                        <h5><Link href={`/blog/${post.id}`}>{post.title}</Link></h5>
                        <button onClick={()=>deletePost(post.id)}>Delete Post</button>
                        <hr />
                    </div>
                ))
            }
        </div>
    )
}