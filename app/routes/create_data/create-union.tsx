import { ActionFunction, redirect } from "@remix-run/node";
import { Form } from "@remix-run/react";
import slugify from "slugify";
import prisma from "~/db.server";
import { parse } from "cookie";
import Sub_District_BD from "../docs/bn/$division.$district.$subdistrict";

export const action: ActionFunction = async ({ request }) => {
  
  const all_union_data = [
    
    { id: 4522, sub_district_id: 10, slug: "hairamara-union", name_en: "Hairamara Union", name_bn: "হাইরমারা ইউনিয়ন" },
    { id: 4523, sub_district_id: 10, slug: "mahespur-union", name_en: "Mahespur Union", name_bn: "মহেষপুর ইউনিয়ন" },
    { id: 4524, sub_district_id: 10, slug: "mirzanagar-union", name_en: "Mirzanagar Union", name_bn: "মির্জানগর ইউনিয়ন" },
    { id: 4525, sub_district_id: 10, slug: "mirzarchar-union", name_en: "Mirzarchar Union", name_bn: "মির্জারচর ইউনিয়ন" },
    { id: 4526, sub_district_id: 10, slug: "nilokkha-union", name_en: "Nilokkha Union", name_bn: "নিলক্ষ্যা ইউনিয়ন" },
    { id: 4527, sub_district_id: 10, slug: "palashtali-union", name_en: "Palashtali Union", name_bn: "পলাশতলী ইউনিয়ন" },
    { id: 4528, sub_district_id: 10, slug: "paratali-union", name_en: "Paratali Union", name_bn: "পাড়াতলী ইউনিয়ন" },
    { id: 4529, sub_district_id: 10, slug: "srinnagar-union", name_en: "Shrinagar Union", name_bn: "শ্রীনগর ইউনিয়ন" },
    { id: 4530, sub_district_id: 10, slug: "raipur-union", name_en: "Raipura Union", name_bn: "রায়পুরা ইউনিয়ন" },
    { id: 4531, sub_district_id: 10, slug: "mushapur-union", name_en: "Mushapur Union", name_bn: "মুছাপুর ইউনিয়ন" },
    { id: 4532, sub_district_id: 10, slug: "uttar-bakhrangor-union", name_en: "Uttar Bakhrangor Union", name_bn: "উত্তর বাখরনগর ইউনিয়ন" },
    { id: 4533, sub_district_id: 10, slug: "morjal-union", name_en: "Morjal Union", name_bn: "মরজাল ইউনিয়ন" }
  ]
  
  await prisma.union.createMany({
    data: all_union_data
  })

  const cookieHeader = request.headers.get("Cookie");
  const cookies = parse(cookieHeader || "");
  const lang = cookies.lang || "en";
  return redirect(`/create-data/create-union`);
};



// export const action:ActionFunction = async ({request}) => {

//    const formDate = await request.formData();
//       const union_name = formDate.get("union_name") as string;
//       const union_title = formDate.get("union_title") as string;
//       const union_details = formDate.get("union_description") as string;
//       const sub_district_id = formDate.get("sub_district_id") as any;
//       const union_slug = slugify(union_name, { lower: true, strict: true, replacement: "-", trim: true, remove: /[^\w\s-]/g, })

//         const union_data =
//           {
//             sub_district_id: parseInt(sub_district_id),
//             slug: union_slug,
//             name_en: union_name,
//             name_bn: union_name,
//             title_en: union_title,
//             title_bn: union_title,
//             subtitle_en: union_title,
//             subtitle_bn: union_title,
//             description_en: union_details,
//             description_bn: union_details
//           }

//         await prisma.union.createMany({
//           data:union_data
//         })

//         const subDistrict = await prisma.subDistrict.findUnique({
//           where:{
//             id: parseInt(sub_district_id)
//           },
//           include:{
//             district:{
//               include:{
//                 division: true
//               }
//             }
//           }
//         })

//         const cookieHeader = request.headers.get("Cookie");
//         const cookies = parse(cookieHeader || "");
//         const lang = cookies.lang || "en";
//         return redirect(`/docs/${lang}/${subDistrict?.district.division.slug}/${subDistrict?.district.slug}/${subDistrict?.slug}/${union_slug}`)

// }

export default function CreateUnion() {
  return (
    <>
      <Form
        method="post"
        className="flex flex-col items-center justify-center h-screen bg-gray-100"
      >
        <h1>this is create Union page</h1>
        <button
          type="submit"
          className="h-[50px] w-[250px] px-6 py-2 bg-blue-300 text-black rounded shadow-sm"
        >
          Click to create Union
        </button>
      </Form>
    </>
  );
}





