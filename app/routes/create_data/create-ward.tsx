import { ActionFunction, redirect } from "@remix-run/node";
import { Form } from "@remix-run/react";
import slugify from "slugify";
import prisma from "~/db.server";
import { parse } from "cookie";

// export const action: ActionFunction = async ({ request }) => {
  
//   const all_ward_data = [
//     { id: 187, slug: "ward-1", city_corporation_id: 4, name_en: "Ward 1", name_bn: "ওয়ার্ড ১", title_en: "Ward No 1", title_bn: "ওয়ার্ড নং ১", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 188, slug: "ward-2", city_corporation_id: 4, name_en: "Ward 2", name_bn: "ওয়ার্ড ২", title_en: "Ward No 2", title_bn: "ওয়ার্ড নং ২", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 189, slug: "ward-3", city_corporation_id: 4, name_en: "Ward 3", name_bn: "ওয়ার্ড ৩", title_en: "Ward No 3", title_bn: "ওয়ার্ড নং ৩", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 190, slug: "ward-4", city_corporation_id: 4, name_en: "Ward 4", name_bn: "ওয়ার্ড ৪", title_en: "Ward No 4", title_bn: "ওয়ার্ড নং ৪", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 191, slug: "ward-5", city_corporation_id: 4, name_en: "Ward 5", name_bn: "ওয়ার্ড ৫", title_en: "Ward No 5", title_bn: "ওয়ার্ড নং ৫", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 192, slug: "ward-6", city_corporation_id: 4, name_en: "Ward 6", name_bn: "ওয়ার্ড ৬", title_en: "Ward No 6", title_bn: "ওয়ার্ড নং ৬", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 193, slug: "ward-7", city_corporation_id: 4, name_en: "Ward 7", name_bn: "ওয়ার্ড ৭", title_en: "Ward No 7", title_bn: "ওয়ার্ড নং ৭", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 194, slug: "ward-8", city_corporation_id: 4, name_en: "Ward 8", name_bn: "ওয়ার্ড ৮", title_en: "Ward No 8", title_bn: "ওয়ার্ড নং ৮", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 195, slug: "ward-9", city_corporation_id: 4, name_en: "Ward 9", name_bn: "ওয়ার্ড ৯", title_en: "Ward No 9", title_bn: "ওয়ার্ড নং ৯", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
    
//     { id: 196, slug: "ward-10", city_corporation_id: 4, name_en: "Ward 10", name_bn: "ওয়ার্ড ১০", title_en: "Ward No 10", title_bn: "ওয়ার্ড নং ১০", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 197, slug: "ward-11", city_corporation_id: 4, name_en: "Ward 11", name_bn: "ওয়ার্ড ১১", title_en: "Ward No 11", title_bn: "ওয়ার্ড নং ১১", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 198, slug: "ward-12", city_corporation_id: 4, name_en: "Ward 12", name_bn: "ওয়ার্ড ১২", title_en: "Ward No 12", title_bn: "ওয়ার্ড নং ১২", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 199, slug: "ward-13", city_corporation_id: 4, name_en: "Ward 13", name_bn: "ওয়ার্ড ১৩", title_en: "Ward No 13", title_bn: "ওয়ার্ড নং ১৩", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 200, slug: "ward-14", city_corporation_id: 4, name_en: "Ward 14", name_bn: "ওয়ার্ড ১৪", title_en: "Ward No 14", title_bn: "ওয়ার্ড নং ১৪", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 201, slug: "ward-15", city_corporation_id: 4, name_en: "Ward 15", name_bn: "ওয়ার্ড ১৫", title_en: "Ward No 15", title_bn: "ওয়ার্ড নং ১৫", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 202, slug: "ward-16", city_corporation_id: 4, name_en: "Ward 16", name_bn: "ওয়ার্ড ১৬", title_en: "Ward No 16", title_bn: "ওয়ার্ড নং ১৬", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 203, slug: "ward-17", city_corporation_id: 4, name_en: "Ward 17", name_bn: "ওয়ার্ড ১৭", title_en: "Ward No 17", title_bn: "ওয়ার্ড নং ১৭", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 204, slug: "ward-18", city_corporation_id: 4, name_en: "Ward 18", name_bn: "ওয়ার্ড ১৮", title_en: "Ward No 18", title_bn: "ওয়ার্ড নং ১৮", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 205, slug: "ward-19", city_corporation_id: 4, name_en: "Ward 19", name_bn: "ওয়ার্ড ১৯", title_en: "Ward No 19", title_bn: "ওয়ার্ড নং ১৯", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 206, slug: "ward-20", city_corporation_id: 4, name_en: "Ward 20", name_bn: "ওয়ার্ড ২০", title_en: "Ward No 20", title_bn: "ওয়ার্ড নং ২০", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 207, slug: "ward-21", city_corporation_id: 4, name_en: "Ward 21", name_bn: "ওয়ার্ড ২১", title_en: "Ward No 21", title_bn: "ওয়ার্ড নং ২১", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 208, slug: "ward-22", city_corporation_id: 4, name_en: "Ward 22", name_bn: "ওয়ার্ড ২২", title_en: "Ward No 22", title_bn: "ওয়ার্ড নং ২২", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 209, slug: "ward-23", city_corporation_id: 4, name_en: "Ward 23", name_bn: "ওয়ার্ড ২৩", title_en: "Ward No 23", title_bn: "ওয়ার্ড নং ২৩", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 210, slug: "ward-24", city_corporation_id: 4, name_en: "Ward 24", name_bn: "ওয়ার্ড ২৪", title_en: "Ward No 24", title_bn: "ওয়ার্ড নং ২৪", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 211, slug: "ward-25", city_corporation_id: 4, name_en: "Ward 25", name_bn: "ওয়ার্ড ২৫", title_en: "Ward No 25", title_bn: "ওয়ার্ড নং ২৫", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 212, slug: "ward-26", city_corporation_id: 4, name_en: "Ward 26", name_bn: "ওয়ার্ড ২৬", title_en: "Ward No 26", title_bn: "ওয়ার্ড নং ২৬", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" },
//     { id: 213, slug: "ward-27", city_corporation_id: 4, name_en: "Ward 27", name_bn: "ওয়ার্ড ২৭", title_en: "Ward No 27", title_bn: "ওয়ার্ড নং ২৭", subtitle_en: "An urban ward under NCC", subtitle_bn: "এনসিসির অন্তর্গত একটি শহুরে ওয়ার্ড", description_en: "This ward is part of Narayanganj City Corporation's administrative region.", description_bn: "এই ওয়ার্ডটি নারায়ণগঞ্জ সিটি কর্পোরেশনের প্রশাসনিক এলাকার অন্তর্ভুক্ত।" }
  
//   ]
  
//   await prisma.ward.createMany({
//     data: all_ward_data
//   })

//   const cookieHeader = request.headers.get("Cookie");
//   const cookies = parse(cookieHeader || "");
//   const lang = cookies.lang || "en";
//   return redirect(`/create-data/create-ward`);
// };



export const action:ActionFunction = async ({request}) => {
        return null

}

export default function CreateWard() {
  return (
    <>
      <Form
        method="post"
        className="flex flex-col items-center justify-center h-screen bg-gray-100"
      >
        <h1>this is create Ward page</h1>
        <button
          type="submit"
          className="h-[50px] w-[250px] px-6 py-2 bg-blue-300 text-black rounded shadow-sm"
        >
          Click to create Ward
        </button>
      </Form>
    </>
  );
}







