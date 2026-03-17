import { eventModel } from "@/models/events-models";
import UsersModel from "@/models/User";
import { replaceMongoIdInArray, replaceMongoIdInObject } from "@/utils/data-utils";
import mongoose from "mongoose";
// all event thaka sob niya aser jonni ai ta use
async function getAllEvents() {
    const allEvents = await eventModel.find().lean();

    return replaceMongoIdInArray(allEvents);
    
};

// kono array thaka akta event tula aner jonno ai ta use hoicha 
async function getEventById(eventId){
    const event = await eventModel.findById(eventId).lean();
    return replaceMongoIdInObject(event);
}

// user ks register korar jonno ai ta use
async function createUser(user) {
    return await UsersModel.create(user);
    
}

// user ka login koranor jonno use

async function findUserByCredentials(credentials) {
    const user = await UsersModel.findOne(credentials).lean();
    return user;
    
}

// interested id button er jonno mongo use
async function updateInterested(eventId, authId) {
    const event = await eventModel.findById(eventId);

    if(event){
        const foundUsers = event.interested_ids.find(id => id.toString() === authId);

        if(foundUsers){
            event.interested_ids.pull(new mongoose.Types.ObjectId(authId))
        } else{
            event.interested_ids.push(new mongoose.Types.ObjectId(authId))
        }
        event.save()
    }
}

export{getAllEvents, getEventById, createUser, findUserByCredentials, updateInterested}