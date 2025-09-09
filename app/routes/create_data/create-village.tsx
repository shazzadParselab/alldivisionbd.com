import { ActionFunction, redirect } from "@remix-run/node";
import { Form } from "@remix-run/react";
import slugify from "slugify";
import prisma from "~/db.server";
import { parse } from "cookie";



export const action: ActionFunction = async ({ request }) => {
  
  const all_Village_data = [

{ id: 13207, union_id: 688, slug: "bablatala", name_en: "Bablatala", name_bn: "বাবলাতলা" },


  ]
  
  await prisma.village.createMany({
    data: all_Village_data
  })

  const cookieHeader = request.headers.get("Cookie");
  const cookies = parse(cookieHeader || "");
  const lang = cookies.lang || "en";
  return redirect(`/create-data/create-village`);
};




// export const action: ActionFunction = async ({request}) => {
//   const formDate = await request.formData();
//   const village_name = formDate.get("village_name") as string;
//   const village_title = formDate.get("village_title") as string;
//   const village_details = formDate.get("village_description") as string;
//   const union_id = formDate.get("union_id") as any;
//   const village_slug = slugify(village_name, {
//     lower: true,
//     strict: true,
//     replacement: "-",
//     trim: true,
//     remove: /[^\w\s-]/g,
//   });

//   const all_villages = {
//     union_id: parseInt(union_id),
//     slug: village_slug,
//     name_en: village_name,
//     name_bn: village_name,
//     title_en: village_title,
//     title_bn: village_title,
//     subtitle_en: village_title,
//     subtitle_bn: village_title,
//     description_en: village_details,
//     description_bn: village_details,
//   };
//   await prisma.village.create({
//     data: all_villages
//   })

//   const union = await prisma.union.findUnique({
//     where:{
//       id:parseInt(union_id)
//     },
//     include:{
//       sub_district:{
//         include:{
//           district:{
//             include:{
//               division:true
//             }
//           }
//         }
//       }
//     }
//   }) 

//   const cookieHeader = request.headers.get("Cookie");
//   const cookies = parse(cookieHeader || "");
//   const lang = cookies.lang || "en";

//   return redirect(`/docs/${lang}/${union?.sub_district.district.division.slug}/${union?.sub_district.district.slug}/${union?.sub_district.slug}/${union?.slug}/${village_slug}`);
// };

export default function CreateVillage() {
  return (
    <>
      <Form
        method="post"
        className="flex flex-col items-center justify-center h-screen bg-gray-100"
      >
        <h1>this is create Village page</h1>
        <button
          type="submit"
          className="h-[50px] w-[250px] px-6 py-2 bg-blue-300 text-black rounded shadow-sm"
        >
          Click to create Village
        </button>
      </Form>
    </>
  );
}


