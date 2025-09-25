// import { InitialModal } from "@/components/modals/initial-modal";
//  import { db } from "@/lib/db";
// import { initialProfile } from "@/lib/initial-profile";
//  import { redirect } from "next/navigation";
//  import { Profile,Server} from "@prisma/client";
// // import React from "react";

// const SetupPage =async()=>{
// // //   const profile = await initialProfile();
//     const profile: Profile | any = await initialProfile();
    
//     const server: Server | any =  db.server.findFirst({
//     where: {
//       members: {
//         some: {
//           profileId: profile.id,
//         },
//       },
//     },
//   });


// // //       if (!profile) {
// // //     return <InitialModal />;
// // //   }
 
// // // const server = await db.server.findFirst({
// // //         where: {
// // //             members: {
// // //                 some: {
// // //                     profileId:profile.id
// // //                 },
// // //             },
// // //         }
// // //     });


//     if(server)
//     {
//         return redirect(`/servers/${server.id}`);

//     }


// return <InitialModal />;

// // return<div>Create a server</div>

//   }

//  export default SetupPage;

// // import { UserButton } from "@clerk/nextjs";

// // const SetupPage = () => {
// //   return (
// //     <>
// //       //<UserButton/>
// //     </>
// //   );
// // };

// // export default SetupPage;

import React from "react";
import { initialProfile } from "@/lib/initial-profile";
import { Profile,Server} from "@prisma/client";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";
import { InitialModal } from "@/components/modals/initial-modal";

const SetupPage = async()=>{

   const profile: Profile | any = await initialProfile();

    const server: Server | any =  await db.server.findFirst({
    where: {
      members: {
        some: {
          profileId: profile.id,
        },
      },
   },
    });

    
    if(server)
    {
        return redirect(`/servers/${server.id}`);

    }

  
    //  return<div>Create a server</div>
    return <InitialModal />
}
export default SetupPage;




