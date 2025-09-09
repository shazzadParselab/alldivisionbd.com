import { ActionFunction, redirect } from "@remix-run/node";
import { Form } from "@remix-run/react";
import slugify from "slugify";
import prisma from "~/db.server";
import { parse } from "cookie";



export const action: ActionFunction = async ({ request }) => {
  
  const all_city_corporation_data = [
    {
      id: 1,
      slug: "dhaka-north-city-corporation",
      district_id: 1,
      name_en: "Dhaka North City Corporation",
      name_bn: "ঢাকা উত্তর সিটি কর্পোরেশন",
      title_en: "Dhaka North City Corporation",
      title_bn: "ঢাকা উত্তর সিটি কর্পোরেশন",
      subtitle_en: "Administering the northern part of Dhaka city",
      subtitle_bn: "ঢাকার উত্তর অংশের প্রশাসনিক কর্তৃপক্ষ",
      description_en: "Dhaka North City Corporation (DNCC) manages the northern zone of Dhaka, including areas like Gulshan, Mirpur, Uttara, Badda, and more. It has 54 wards under 10 zones.",
      description_bn: "ঢাকা উত্তর সিটি কর্পোরেশন (DNCC) ঢাকার উত্তরাঞ্চলের প্রশাসনিক দায়িত্ব পালন করে, যার আওতায় গুলশান, মিরপুর, উত্তরা, বাড্ডা সহ বিভিন্ন এলাকা পড়ে। এতে মোট ১০টি জোনে বিভক্ত ৫৪টি ওয়ার্ড রয়েছে।"
    },
    {
      id: 2,
      slug: "dhaka-south-city-corporation",
      district_id: 1,
      name_en: "Dhaka South City Corporation",
      name_bn: "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
      title_en: "Dhaka South City Corporation",
      title_bn: "ঢাকা দক্ষিণ সিটি কর্পোরেশন",
      subtitle_en: "Responsible for southern zones of Dhaka",
      subtitle_bn: "ঢাকার দক্ষিণ অংশের প্রশাসনিক কর্তৃপক্ষ",
      description_en: "Dhaka South City Corporation (DSCC) governs the southern region of Dhaka city, covering areas like Motijheel, Dhanmondi, Jatrabari, and Old Dhaka. It consists of 75 wards.",
      description_bn: "ঢাকা দক্ষিণ সিটি কর্পোরেশন (DSCC) ঢাকার দক্ষিণাংশের প্রশাসনিক কার্যক্রম পরিচালনা করে, যার আওতায় মতিঝিল, ধানমন্ডি, যাত্রাবাড়ী ও পুরান ঢাকা সহ বহু এলাকা রয়েছে। এতে মোট ৭৫টি ওয়ার্ড রয়েছে।"
    },
    {
      id: 3,
      slug: "gazipur-city-corporation",
      district_id: 3,
      name_en: "Gazipur City Corporation",
      name_bn: "গাজীপুর সিটি কর্পোরেশন",
      title_en: "Gazipur City Corporation",
      title_bn: "গাজীপুর সিটি কর্পোরেশন",
      subtitle_en: "Responsible for urban governance in Gazipur",
      subtitle_bn: "গাজীপুর নগরের প্রশাসনিক কর্তৃপক্ষ",
      description_en: "Gazipur City Corporation (GCC) is responsible for the municipal services of Gazipur, covering major urban areas including Tongi, Konabari, and Joydebpur. It has 57 wards.",
      description_bn: "গাজীপুর সিটি কর্পোরেশন (GCC) গাজীপুর শহরের সেবা ও প্রশাসনিক কার্যক্রম পরিচালনা করে। এর আওতায় টঙ্গী, কোনাবাড়ী ও জয়দেবপুর সহ গুরুত্বপূর্ণ শহরাঞ্চল রয়েছে। এতে মোট ৫৭টি ওয়ার্ড রয়েছে।"
    },
    {
      id: 4,
      slug: "narayanganj-city-corporation",
      district_id: 5,
      name_en: "Narayanganj City Corporation",
      name_bn: "নারায়ণগঞ্জ সিটি কর্পোরেশন",
      title_en: "Narayanganj City Corporation",
      title_bn: "নারায়ণগঞ্জ সিটি কর্পোরেশন",
      subtitle_en: "City governance for Narayanganj metropolitan area",
      subtitle_bn: "নারায়ণগঞ্জ মহানগরের প্রশাসনিক কর্তৃপক্ষ",
      description_en: "Narayanganj City Corporation (NCC) manages urban services in Narayanganj, covering areas like Chasara, Deobhog, and Fatullah. The corporation consists of 27 wards.",
      description_bn: "নারায়ণগঞ্জ সিটি কর্পোরেশন (NCC) নারায়ণগঞ্জ শহরের বিভিন্ন ওয়ার্ডের সেবা ও প্রশাসনিক কার্যক্রম পরিচালনা করে। এতে চাষাড়া, দেওভোগ, ফতুল্লা সহ বিভিন্ন এলাকা অন্তর্ভুক্ত আছে এবং মোট ২৭টি ওয়ার্ড রয়েছে।"
    }
  ]
  
  await prisma.cityCorporation.createMany({
    data: all_city_corporation_data
  })

  const cookieHeader = request.headers.get("Cookie");
  const cookies = parse(cookieHeader || "");
  const lang = cookies.lang || "en";
  return redirect(`/create-data/create-city-corporation`);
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

export default function CreateCityCorporation() {
  return (
    <>
      <Form
        method="post"
        className="flex flex-col items-center justify-center h-screen bg-gray-100"
      >
        <h1>this is create City Corporation page</h1>
        <button
          type="submit"
          className="h-[50px] w-[250px] px-6 py-2 bg-blue-300 text-black rounded shadow-sm"
        >
          Click to City Corporation
        </button>
      </Form>
    </>
  );
}



