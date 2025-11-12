import { Post } from "@/types/post"

export async function getAllPosts() {
    const r = await fetch("/api/blog")
    const data = await r.json()
    return data
}

export async function getPostById(id: number) {
    const r = await fetch(`/api/blog?id=${id}`)
    const data = await r.json()
    return data
}

export async function createPost(post: Post): Promise<Post> {
    const r = await fetch(`/api/blog`, {
        method: "POST",
        body: JSON.stringify(post)
    })
    const data = await r.json()
    return data
}


export async function deletePost(id: number): Promise<0 | 1> {
    const r = await fetch("/api/blog", {
        method: "DELETE",
        body: JSON.stringify({ id: id })
    })

    const data = await r.json()
    return data
}


