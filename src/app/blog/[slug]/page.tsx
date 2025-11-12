'use client'
import { use } from 'react'
import { getPostById } from "@/lib/blog"
import { Post } from '@/types/post'
import { useEffect, useState } from 'react'
 
export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: number }>
}) {
  const { slug } = use(params)

  const [post, setPost] = useState<Post | undefined>(undefined)

  useEffect(() => {
    getPostById(slug).then(data => setPost(data))

  }, [])
 
  return (
    <div>
      <div>{
            post ? 
            <div>
                {post.title}
                <br />
                {post.content}
            </div>
            : 
            <>Loading Post</>
        }</div>
    </div>
  )
}