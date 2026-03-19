import { eventModel } from "@/models/events-models";
import UsersModel from "@/models/User";
import {
  replaceMongoIdInArray,
  replaceMongoIdInObject,
} from "@/utils/data-utils";
import mongoose from "mongoose";
// all event thaka sob niya aser jonni ai ta use
async function getAllEvents(query) {
  let allEvents = [];
  if (query) {
    const regex = new RegExp(query, "i");
    allEvents = await eventModel.find({ name: { $regex: regex } }).lean();
  } else{
    allEvents = await eventModel.find().lean();
  }

  return replaceMongoIdInArray(allEvents);
}

// kono array thaka akta event tula aner jonno ai ta use hoicha
async function getEventById(eventId) {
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
  return replaceMongoIdInObject(user);
}

// interested id button er jonno mongo use
async function updateInterested(eventId, authId) {
  const event = await eventModel.findById(eventId);

  if (event) {
    const foundUsers = event.interested_ids.find(
      (id) => id.toString() === authId,
    );

    if (foundUsers) {
      event.interested_ids.pull(new mongoose.Types.ObjectId(authId));
    } else {
      event.interested_ids.push(new mongoose.Types.ObjectId(authId));
    }
    event.save();
  }
}

async function updateGoing(eventId, authId) {
  // ১. ডাটাবেস থেকে ইভেন্টটি খুঁজুন
  const event = await eventModel.findById(eventId);

  // ২. চেক করুন ইভেন্টটি পাওয়া গেছে কি না
  if (!event) {
    console.error(`Event not found for ID: ${eventId}`);
    throw new Error("ইভেন্টটি খুঁজে পাওয়া যায়নি।");
  }

  // ৩. চেক করুন going_ids অ্যারেটি আছে কি না (না থাকলে খালি অ্যারে সেট করুন)
  if (!event.going_ids) {
    event.going_ids = [];
  }

  // ৪. আইডি পুশ করুন (নতুন মঙ্গুজ অবজেক্ট হিসেবে)
  event.going_ids.push(new mongoose.Types.ObjectId(authId));

  // ৫. সেভ করুন (await দিতে ভুলবেন না)
  await event.save();
}

export {
  getAllEvents,
  getEventById,
  createUser,
  findUserByCredentials,
  updateInterested,
  updateGoing,
};
