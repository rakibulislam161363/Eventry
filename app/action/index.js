"use server"

import { createUser, findUserByCredentials, updateInterested } from "@/db/queres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";


async function registerUser(fromData) {
    const user = Object.fromEntries(fromData);
    const created = await createUser(user);
    redirect("/login")
}
async function performLogin(fromData) {
    try {
        const credential = {};
        credential.email = fromData.get("email");
        credential.password = fromData.get("password");
        
        const found = await findUserByCredentials(credential);

        if (found) {
            // ১. অবজেক্টটিকে প্লেইন অবজেক্টে রূপান্তর এবং _id কে স্ট্রিং করা
            const userPayload = {
                _id: found._id.toString(), // Buffer কে String এ রূপান্তর
                name: found.name,
                email: found.email,
                bio: found.bio,
                // পাসওয়ার্ড বা __v এখানে বাদ দেওয়া হয়েছে নিরাপত্তার জন্য
            };

            return userPayload; 
        }

        return null;
    } catch (error) {
        throw error;
    }
}
async function addInterestedEvent(eventId, authId) {
    try{
        updateInterested(eventId, authId)
    }catch(error){
        throw error;
    }
    revalidatePath("/")
    
}

export  {registerUser, performLogin, addInterestedEvent};