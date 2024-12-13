'use server'

import {users} from "@/db/schema"
import { auth , currentUser } from '@clerk/nextjs/server'
import { db } from '@/db'
import { redirect } from "next/navigation"

export default async function createProject(formData : FormData) {
    const {userId} = await auth()
    
    const project = {
        name : formData.get('name') as string,
        description : formData.get('description') as string,
        url : formData.get('url') as string,
        userId,
    }

    console.log("Creating a new project and its data is : " , JSON.stringify(project))
    console.log("UserId of user is : " , JSON.stringify(userId))

    const [newProject] = await db.insert(users).values(project).returning({inseartedId:users.id})

    redirect(`/project/${newProject.inseartedId}/instructions`)
}