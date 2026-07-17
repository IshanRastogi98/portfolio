import { doc, getDoc, collection, query, where, getDocs, orderBy } from "firebase/firestore"
import { db, serializeFirestoreDoc } from "./firestore";
import axios from "axios";


export async function getAboutSpecificData() {
    const profileRef = doc(db, "portfolio", "profile")
    const journeyQuery = query(
        collection(db, "portfolio", "profile", "timeline"),
        where("is_part_of_journey", "==", true),
        orderBy("timeline.order", "desc")
    );
    try {
        const [profileSnap, journeySnap] = await Promise.all([
            getDoc(profileRef),
            getDocs(journeyQuery),
        ]);

        if (!profileSnap.exists()) {
            throw new Error("Profile document does not exist");
        }

        const profileData = profileSnap.data();
        const journey = journeySnap.docs.map(doc => doc.data());


        const aboutData = {
            about_generated_md: profileData.about_generated_md,
            intro_line: profileData.intro_line,
            display_picture: profileData.display_picture,
            insta_url: profileData.insta_url,
            linked_in: profileData.linked_in,
            git_hub: profileData.git_hub,
            additional_links: profileData.additional_links || [],
            journey: journey,
        };

        return serializeFirestoreDoc(aboutData);
    } catch (error) {
        if (process.env.NODE_ENV === "development")
            console.error("Error fetching about page data:", error);
        // It's good practice to throw a more generic error to the client
        throw new Error("Could not fetch about page data.");
    }
}

export async function getProfile() {
    const profileRef = doc(db, "portfolio", "profile")
    try {
        const [profileSnap] = await Promise.all([
            getDoc(profileRef),
        ]);

        if (!profileSnap.exists()) {
            throw new Error("Profile document does not exist");
        }

        const profileData = profileSnap.data();
        return serializeFirestoreDoc(profileData);

    } catch (error) {
        if (process.env.NODE_ENV === "development")
            console.error("Error fetching profile data:", error);
        // It's good practice to throw a more generic error to the client
        throw new Error("Could not fetch profile data.");
    }
}



export async function getHomeSpecificData() {
    const profileRef = doc(db, "portfolio", "profile");
    // Assuming 'timeline' is a subcollection under 'portfolio/profile'
    // and we want to order the experiences. Let's order by 'timeline.order' descending.

    const experienceQuery = query(
        collection(db, "portfolio", "profile", "timeline"),
        where("is_part_of_experience", "==", true),
        orderBy("timeline.order", "desc")
    );
    const featuredProjectsQuery = query(
        collection(db, "portfolio", "profile", "projects"),
        where("featured", "==", true),
        // orderBy("projects.featured_order", "asc")
    );

    try {
        const [profileSnap, experienceSnap, featuredProjectsSnap] = await Promise.all([
            getDoc(profileRef),
            getDocs(experienceQuery),
            getDocs(featuredProjectsQuery)
        ]);

        if (!profileSnap.exists()) {
            throw new Error("Profile document does not exist");
        }
        // console.log(featuredProjectsSnap.docs.map(doc => doc.data()));
        const profileData = profileSnap.data();
        const experience = experienceSnap.docs.map(doc => doc.data());
        const featuredProjects = featuredProjectsSnap.docs.map(doc => doc.data());


        const homeData = {
            intro_line: profileData.intro_line,
            display_picture: profileData.display_picture,
            insta_url: profileData.insta_url,
            linked_in: profileData.linked_in,
            git_hub: profileData.git_hub,
            additional_links: profileData.additional_links || [],
            experience: experience,
            featured_projects: featuredProjects,
        };

        return serializeFirestoreDoc(homeData);
    } catch (error) {
        if (process.env.NODE_ENV === "development")
            console.error("Error fetching home specific data:", error);
        // It's good practice to throw a more generic error to the client
        throw new Error("Could not fetch home page data.");
    }
}
