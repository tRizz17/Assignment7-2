'use client'

import { useState, useEffect } from "react"
import { getAllPosts } from "@/lib/blog"
import { Post } from "@/types/post"
import { deletePost as deletePostHelper } from "@/lib/blog"

// type Post = {
//     id?: number,
//     title: string,
//     content: string
// }

export default function Blogs(props: {refreshPosts: ()=>void, posts: Post[]}) {

    function deletePost(id: number | undefined) {
        if (id) {
           deletePostHelper(id).then(()=>props.refreshPosts())
        }
    }

    return (
        <div>
            {
                props.posts.map((post, i) => (
                    <div key={i}>
                        <h5><a>{post.title}</a></h5>
                        <div>{post.content}</div>
                        <button onClick={()=>deletePost(post.id)}>Delete Post</button>
                        <hr />
                    </div>
                ))
            }
        </div>
    )
}