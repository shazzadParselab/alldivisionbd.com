import { ActionFunction, redirect } from "@remix-run/node";
import { Form } from "@remix-run/react";
import prisma from "~/db.server";
import slugify from "slugify";
import { parse } from "cookie";

// export const action: ActionFunction = async ({ request }) => {
//   const all_divisions = [
//     {
//       id: 1,
//       slug: "dhaka",
//       name_en: "Dhaka",
//       name_bn: "ঢাকা",
//       title_en: "Dhaka Division",
//       title_bn: "ঢাকা বিভাগ",
//       subtitle_en: "Dhaka Division",
//       subtitle_bn: "ঢাকা বিভাগ",
//       description_en:
//         "Dhaka is the central division of Bangladesh and home to the nation's capital.",
//       description_bn:
//         "ঢাকা বাংলাদেশের কেন্দ্রস্থলের একটি বিভাগ এবং দেশের রাজধানী এখানেই অবস্থিত।",
//     },
//     {
//       id: 2,
//       slug: "chattogram",
//       name_en: "Chattogram",
//       name_bn: "চট্টগ্রাম",
//       title_en: "Chattogram Division",
//       title_bn: "চট্টগ্রাম বিভাগ",
//       subtitle_en: "Chattogram Division",
//       subtitle_bn: "চট্টগ্রাম বিভাগ",
//       description_en:
//         "Chattogram is a major coastal division in southeastern Bangladesh, known for its port and commercial activities.",
//       description_bn:
//         "চট্টগ্রাম বাংলাদেশের দক্ষিণ-পূর্বাঞ্চলের একটি প্রধান উপকূলীয় বিভাগ, যার বন্দর ও বাণিজ্যিক কার্যক্রম বিখ্যাত।",
//     },
//     {
//       id: 3,
//       slug: "rajshahi",
//       name_en: "Rajshahi",
//       name_bn: "রাজশাহী",
//       title_en: "Rajshahi Division",
//       title_bn: "রাজশাহী বিভাগ",
//       subtitle_en: "Rajshahi Division",
//       subtitle_bn: "রাজশাহী বিভাগ",
//       description_en:
//         "Rajshahi is a division in the northwestern part of Bangladesh, famous for mangoes and silk industries.",
//       description_bn:
//         "রাজশাহী বাংলাদেশের উত্তর-পশ্চিমাঞ্চলের একটি বিভাগ, যা আম ও রেশম শিল্পের জন্য পরিচিত।",
//     },
//     {
//       id: 4,
//       slug: "khulna",
//       name_en: "Khulna",
//       name_bn: "খুলনা",
//       title_en: "Khulna Division",
//       title_bn: "খুলনা বিভাগ",
//       subtitle_en: "Khulna Division",
//       subtitle_bn: "খুলনা বিভাগ",
//       description_en:
//         "Khulna is located in the southwest of Bangladesh and is the gateway to the Sundarbans.",
//       description_bn:
//         "খুলনা বাংলাদেশের দক্ষিণ-পশ্চিমাঞ্চলে অবস্থিত এবং সুন্দরবনের প্রবেশদ্বার হিসেবে পরিচিত।",
//     },
//     {
//       id: 5,
//       slug: "barisal",
//       name_en: "Barisal",
//       name_bn: "বরিশাল",
//       title_en: "Barisal Division",
//       title_bn: "বরিশাল বিভাগ",
//       subtitle_en: "Barisal Division",
//       subtitle_bn: "বরিশাল বিভাগ",
//       description_en:
//         "Barisal is a southern division of Bangladesh, known for its rivers and floating guava markets.",
//       description_bn:
//         "বরিশাল বাংলাদেশের দক্ষিণাঞ্চলের একটি বিভাগ, যা নদী ও ভাসমান পেয়ারা বাজারের জন্য বিখ্যাত।",
//     },
//     {
//       id: 6,
//       slug: "sylhet",
//       name_en: "Sylhet",
//       name_bn: "সিলেট",
//       title_en: "Sylhet Division",
//       title_bn: "সিলেট বিভাগ",
//       subtitle_en: "Sylhet Division",
//       subtitle_bn: "সিলেট বিভাগ",
//       description_en:
//         "Sylhet is a northeastern division of Bangladesh, known for its tea gardens and natural beauty.",
//       description_bn:
//         "সিলেট বাংলাদেশের উত্তর-পূর্বাঞ্চলের একটি বিভাগ, যা চা বাগান ও প্রাকৃতিক সৌন্দর্যের জন্য বিখ্যাত।",
//     },
//     {
//       id: 7,
//       slug: "rangpur",
//       name_en: "Rangpur",
//       name_bn: "রংপুর",
//       title_en: "Rangpur Division",
//       title_bn: "রংপুর বিভাগ",
//       subtitle_en: "Rangpur Division",
//       subtitle_bn: "রংপুর বিভাগ",
//       description_en:
//         "Rangpur is a northern division of Bangladesh, known for agriculture and rural beauty.",
//       description_bn:
//         "রংপুর বাংলাদেশের উত্তরাঞ্চলের একটি বিভাগ, যা কৃষি ও গ্রামীণ সৌন্দর্যের জন্য পরিচিত।",
//     },
//     {
//       id: 8,
//       slug: "mymensingh",
//       name_en: "Mymensingh",
//       name_bn: "ময়মনসিংহ",
//       title_en: "Mymensingh Division",
//       title_bn: "ময়মনসিংহ বিভাগ",
//       subtitle_en: "Mymensingh Division",
//       subtitle_bn: "ময়মনসিংহ বিভাগ",
//       description_en:
//         "Mymensingh is a central-northern division of Bangladesh, well-known for educational institutions and cultural heritage.",
//       description_bn:
//         "ময়মনসিংহ বাংলাদেশের মধ্য-উত্তরাঞ্চলের একটি বিভাগ, যা শিক্ষা প্রতিষ্ঠান ও সাংস্কৃতিক ঐতিহ্যের জন্য বিখ্যাত।",
//     },
//   ];

//   await prisma.division.createMany({
//     data: all_divisions,
//   });
//   const cookieHeader = request.headers.get("Cookie");
//   const cookies = parse(cookieHeader || "");
//   const lang = cookies.lang || "en";
//   return redirect(`/docs/${lang}/${all_divisions[0].slug}`);
// };


export const action: ActionFunction = async ({ request }) => {
  const formDate = await request.formData();
  const division_name = formDate.get("division_name") as string;
  const division_title = formDate.get("division_title") as string;
  const division_details = formDate.get("division_discription") as string;
  const division_slug = slugify(division_name, {
    lower: true,
    strict: true,
    replacement: "-",
    trim: true,
    remove: /[^\w\s-]/g,
  });

  const division_data = {
    slug: division_slug,
    name_en: division_name,
    name_bn: division_name,
    title_en: division_title,
    title_bn: division_title,
    subtitle_en: division_title,
    subtitle_bn: division_title,
    description_en: division_details,
    description_bn: division_details,
  };
  await prisma.division.create({
    data: division_data,
  });
  const cookieHeader = request.headers.get("Cookie");
  const cookies = parse(cookieHeader || "");
  const lang = cookies.lang || "en";
  return redirect(`/docs/${lang}/${division_slug}`);
};

export default function CreateDivision() {
  return (
    <>
      <Form
        method="post"
        className="flex flex-col items-center justify-center h-screen bg-gray-100"
      >
        <h1>this is create division page</h1>
        <button
          type="submit"
          className="h-[50px] w-[250px] px-6 py-2 bg-blue-300 text-black rounded shadow-sm"
        >
          Click to create Division
        </button>
      </Form>
    </>
  );
}
