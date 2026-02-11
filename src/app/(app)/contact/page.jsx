import React from "react";
import ContactClient from "./ContactClient";
import { getProfile } from "@/lib/firestore/profile";
import { seoConfig } from "@/configs/metadata";

export const metadata = seoConfig.routes["/contact"];

export const revalidate = 604800;

const ContactPage = async () => {
  const profile = await getProfile();
  return <ContactClient profile={profile} />;
};

export default ContactPage;
