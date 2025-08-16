import { stringify } from "@firebase/util";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { auth } from "../firebase";

const createUsers = async ({ email, password }) => {
  try {
    const response = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log(JSON.stringify(response));

    return response;
  } catch (e) {
    console.log(e.customData._tokenResponse.error.code);
    return e;
  }
};

const loginUser = async ({ email, password }) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    
    await AsyncStorage.setItem(
      "token",
      JSON.stringify({
        refreshToken: result._tokenResponse.refreshToken,
        idToken: result._tokenResponse.idToken,
      })
    );

    return { data: result, status: "success" };
  } catch (e) {
    return { message: e.message, status: "error" };
  }
};

const logOutuser = async () => {
  try {
   const response = await signOut(auth);
    await AsyncStorage.removeItem("token");

    return { status: "success", message: response };
  } catch (e) {
    return { message: e, status: "error" };
  }

};

export { createUsers, loginUser, logOutuser };
