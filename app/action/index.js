"use server"

import {getEventById, createUser, findUserByCredentials, updateGoing, updateInterested } from "@/db/queres";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Resend } from "resend";
import EmailTemplete from "@/components/payments/emailTemplete";

async function registerUser(fromData) {
    const user = Object.fromEntries(fromData);
    const created = await createUser(user);
    redirect("/login")
}
// app/action.js
async function performLogin(formData) {
    try {
        const credential = {};
        credential.email = formData.get("email");
        credential.password = formData.get("password");
        const found = await findUserByCredentials(credential);
        return found;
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
async function addEventGoing(eventId, user) {
    try{
        await updateGoing(eventId, user?.id)
        await sendEmail(eventId, user)
    }catch(error){
        throw error;
    }
    revalidatePath("/")
    redirect("/")
    
}

async function sendEmail(eventId, user) {
    try{
        const event = await getEventById(eventId);
    const resend = new Resend(process.env.RESEND_API_KEY);
    const massage = `Dear ${user?.name}, you have been successfully registed for the event, ${event?.name}. Please carry this email and your official id to the venue. We are excited to have you here.`;
    const send =  await resend.emails.send({
        from:"onboarding@resend.dev",
        to: user?.email,
        subject:"successfully registed for this event",
        react: EmailTemplete({massage})
    })
    } catch(error){
        throw error;
    }
}

export  {registerUser, performLogin, addInterestedEvent, addEventGoing, sendEmail};