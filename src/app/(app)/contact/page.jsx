import React from "react";
import ContactClient from "./ContactClient";
import { getProfile } from "@/lib/firestore/profile";

const ContactPage = async () => {
  const profile = await getProfile();
  return <ContactClient profile={profile} />;
};

export default ContactPage;
