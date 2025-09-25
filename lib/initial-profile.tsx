

// import { currentUser } from "@clerk/nextjs/server"
// import { redirect } from "next/navigation"
// import { db } from "@/lib/db"




// export const initialProfile = async () => {
//   const user = await currentUser();
  

//   if (!user) {
//       return redirect("/sign-in");
//   }
//   // if (!user) {
//   //   return null;
//   // }

//   let profile = await db.profile.findUnique({
//     where: { userId: user.id },
//   });

  

//   if (!profile) {
//     profile = await db.profile.create({
//       data: {
//         userId: user.id,
//         name: `${user.firstName || ""} ${user.lastName || ""}`.trim() || "Anonymous",
//         imageUrl: user.imageUrl,
//         email: user.emailAddresses[0].emailAddress || "",
//       },
//     })
//   }

//   return profile;
// }


import { RedirectToSignIn } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import { db } from "./db";

export const initialProfile = async () => {
  const user = await currentUser();

  if (!user) {
    return <RedirectToSignIn />;
  }
  
  const profile = await db.profile.findUnique({
    where: {
      userId: user.id,
    },
  });

  if (profile) {
    return profile;
  }

  const newProfile = await db.profile.create({
    data: {
      userId: user.id,
      name: `${user.firstName} ${user.lastName}`,
      imageUrl: user.imageUrl,
      email: user.emailAddresses[0].emailAddress,
    },
  });

  return newProfile;
};