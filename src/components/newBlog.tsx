'use client'

import { useState } from "react"
import { createPost as createPostHelper } from "@/lib/blog"


export default function NewBlog(props: {refreshPosts: ()=>void}){
    const [title, setTitle] = useState<string>("")
    const [content, setContent] = useState<string>("")

    function createPost(){
        createPostHelper({title: title, content: content}).then(()=> props.refreshPosts())
    }

    return (
        <div>
            <input type="text"
                placeholder="Title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
            />
            <br />
            <textarea
                placeholder="Content"
                value={content}
                rows={10}
                cols={30}
                onChange={(e)=>{setContent(e.target.value)}}
                
            />
            <br />
            <button onClick={createPost}>Submit Post</button>
        </div>
    )
}