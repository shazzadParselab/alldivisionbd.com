import { ActionFunction, redirect } from "@remix-run/node";
import slugify from "slugify";
import prisma from "~/db.server";
import { parse } from "cookie";
import { Form } from "@remix-run/react";

export const action: ActionFunction = async ({ request }) => {

  const all_districts = [
    {
      id:1,
      slug: "dhaka",
      division_id: 1,
      name_en: "Dhaka",
      name_bn: "ঢাকা",
      title_en: "Dhaka District",
      title_bn: "ঢাকা জেলা",
      subtitle_en: "Dhaka District",
      subtitle_bn: "ঢাকা জেলা",
      description_en: "Dhaka is the capital and the most populous district in Bangladesh.",
      description_bn: "ঢাকা বাংলাদেশের রাজধানী ও সবচেয়ে জনবহুল জেলা।",
    },
    {
      id:2,
      slug: "narsingdi",
      division_id: 1,
      name_en: "Narsingdi",
      name_bn: "নরসিংদী",
      title_en: "Narsingdi District",
      title_bn: "নরসিংদী জেলা",
      subtitle_en: "Narsingdi District",
      subtitle_bn: "নরসিংদী জেলা",
      description_en: "Narsingdi is a district in Dhaka Division known for textile industries and agriculture.",
      description_bn: "নরসিংদী ঢাকা বিভাগের একটি জেলা, যা বস্ত্রশিল্প ও কৃষির জন্য পরিচিত।",
    },
    {
      id:3,
      slug: "gazipur",
      division_id: 1,
      name_en: "Gazipur",
      name_bn: "গাজীপুর",
      title_en: "Gazipur District",
      title_bn: "গাজীপুর জেলা",
      subtitle_en: "Gazipur District",
      subtitle_bn: "গাজীপুর জেলা",
      description_en: "Gazipur is home to major industrial zones and educational institutions near Dhaka.",
      description_bn: "গাজীপুর ঢাকার কাছাকাছি একটি জেলা, যেখানে বড় বড় শিল্প এলাকা ও শিক্ষা প্রতিষ্ঠান রয়েছে।",
    },
    {
      id:4,
      slug: "shariatpur",
      division_id: 1,
      name_en: "Shariatpur",
      name_bn: "শরীয়তপুর",
      title_en: "Shariatpur District",
      title_bn: "শরীয়তপুর জেলা",
      subtitle_en: "Shariatpur District",
      subtitle_bn: "শরীয়তপুর জেলা",
      description_en: "Shariatpur is a riverine district with a rich history and agricultural significance.",
      description_bn: "শরীয়তপুর একটি নদীবহুল জেলা, যার ইতিহাস ও কৃষি গুরুত্ব রয়েছে।",
    },
    {
      id:5,
      slug: "narayanganj",
      division_id: 1,
      name_en: "Narayanganj",
      name_bn: "নারায়ণগঞ্জ",
      title_en: "Narayanganj District",
      title_bn: "নারায়ণগঞ্জ জেলা",
      subtitle_en: "Narayanganj District",
      subtitle_bn: "নারায়ণগঞ্জ জেলা",
      description_en: "Narayanganj is an industrial hub known for its jute mills and garment factories.",
      description_bn: "নারায়ণগঞ্জ একটি শিল্প শহর, যা পাটকল ও তৈরি পোশাক কারখানার জন্য বিখ্যাত।",
    },
    {
      id:6,
      slug: "tangail",
      division_id: 1,
      name_en: "Tangail",
      name_bn: "টাঙ্গাইল",
      title_en: "Tangail District",
      title_bn: "টাঙ্গাইল জেলা",
      subtitle_en: "Tangail District",
      subtitle_bn: "টাঙ্গাইল জেলা",
      description_en: "Tangail is famous for handloom sarees and rich cultural heritage.",
      description_bn: "টাঙ্গাইল তাঁতের শাড়ি ও সমৃদ্ধ সাংস্কৃতিক ঐতিহ্যের জন্য বিখ্যাত।",
    },
    {
      id:7,
      slug: "kishoreganj",
      division_id: 1,
      name_en: "Kishoreganj",
      name_bn: "কিশোরগঞ্জ",
      title_en: "Kishoreganj District",
      title_bn: "কিশোরগঞ্জ জেলা",
      subtitle_en: "Kishoreganj District",
      subtitle_bn: "কিশোরগঞ্জ জেলা",
      description_en: "Kishoreganj is a historical district in the Dhaka Division with scenic landscapes.",
      description_bn: "কিশোরগঞ্জ ঢাকা বিভাগের একটি ঐতিহাসিক জেলা, যার প্রাকৃতিক দৃশ্য মনোমুগ্ধকর।",
    },
    {
      id:8,
      slug: "manikganj",
      division_id: 1,
      name_en: "Manikganj",
      name_bn: "মানিকগঞ্জ",
      title_en: "Manikganj District",
      title_bn: "মানিকগঞ্জ জেলা",
      subtitle_en: "Manikganj District",
      subtitle_bn: "মানিকগঞ্জ জেলা",
      description_en: "Manikganj is known for its calm countryside and river-based lifestyle.",
      description_bn: "মানিকগঞ্জ এর গ্রাম্য পরিবেশ ও নদীভিত্তিক জীবনযাত্রার জন্য পরিচিত।",
    },
    {
      id:9,
      slug: "munshiganj",
      division_id: 1,
      name_en: "Munshiganj",
      name_bn: "মুন্সিগঞ্জ",
      title_en: "Munshiganj District",
      title_bn: "মুন্সিগঞ্জ জেলা",
      subtitle_en: "Munshiganj District",
      subtitle_bn: "মুন্সিগঞ্জ জেলা",
      description_en: "Munshiganj is known for historical significance and river systems.",
      description_bn: "মুন্সিগঞ্জ তার ঐতিহাসিক গুরুত্ব ও নদীপ্রবাহের জন্য পরিচিত।",
    },
    {
      id:10,
      slug: "rajbari",
      division_id: 1,
      name_en: "Rajbari",
      name_bn: "রাজবাড়ী",
      title_en: "Rajbari District",
      title_bn: "রাজবাড়ী জেলা",
      subtitle_en: "Rajbari District",
      subtitle_bn: "রাজবাড়ী জেলা",
      description_en: "Rajbari is a peaceful district with strong cultural traditions.",
      description_bn: "রাজবাড়ী একটি শান্তিপূর্ণ জেলা যার সাংস্কৃতিক ঐতিহ্য শক্তিশালী।",
    },
    {
      id:11,
      slug: "madaripur",
      division_id: 1,
      name_en: "Madaripur",
      name_bn: "মাদারীপুর",
      title_en: "Madaripur District",
      title_bn: "মাদারীপুর জেলা",
      subtitle_en: "Madaripur District",
      subtitle_bn: "মাদারীপুর জেলা",
      description_en: "Madaripur is known for its contribution to education and social work.",
      description_bn: "মাদারীপুর শিক্ষা ও সমাজসেবায় অবদানের জন্য পরিচিত।",
    },
    {
      id:12,
      slug: "gopalganj",
      division_id: 1,
      name_en: "Gopalganj",
      name_bn: "গোপালগঞ্জ",
      title_en: "Gopalganj District",
      title_bn: "গোপালগঞ্জ জেলা",
      subtitle_en: "Gopalganj District",
      subtitle_bn: "গোপালগঞ্জ জেলা",
      description_en: "Gopalganj is the birthplace of many national leaders including Sheikh Mujibur Rahman.",
      description_bn: "গোপালগঞ্জ অনেক জাতীয় নেতার জন্মস্থান, যার মধ্যে শেখ মুজিবুর রহমান অন্যতম।",
    },
    {
      id:13,
      slug: "faridpur",
      division_id: 1,
      name_en: "Faridpur",
      name_bn: "ফরিদপুর",
      title_en: "Faridpur District",
      title_bn: "ফরিদপুর জেলা",
      subtitle_en: "Faridpur District",
      subtitle_bn: "ফরিদপুর জেলা",
      description_en: "Faridpur is a culturally enriched district known for its river-based economy.",
      description_bn: "ফরিদপুর একটি সাংস্কৃতিকভাবে সমৃদ্ধ জেলা, যার অর্থনীতি নদীকেন্দ্রিক।",
    },
    {
      id: 14,
      slug: "comilla",
      division_id: 2,
      name_en: "Comilla",
      name_bn: "কুমিল্লা",
      title_en: "Comilla District",
      title_bn: "কুমিল্লা জেলা",
      subtitle_en: "Comilla District",
      subtitle_bn: "কুমিল্লা জেলা",
      description_en: "Comilla is a historic district in Chattogram Division known for archaeology and education.",
      description_bn: "কুমিল্লা চট্টগ্রাম বিভাগের একটি ঐতিহাসিক জেলা, যা পুরাকীর্তি ও শিক্ষার জন্য বিখ্যাত।"
    },
    {
      id: 15,
      slug: "feni",
      division_id: 2,
      name_en: "Feni",
      name_bn: "ফেনী",
      title_en: "Feni District",
      title_bn: "ফেনী জেলা",
      subtitle_en: "Feni District",
      subtitle_bn: "ফেনী জেলা",
      description_en: "Feni is a small but important district located in the southeast of Bangladesh.",
      description_bn: "ফেনী বাংলাদেশের দক্ষিণ-পূর্বে অবস্থিত একটি ছোট কিন্তু গুরুত্বপূর্ণ জেলা।"
    },
    {
      id: 16,
      slug: "brahmanbaria",
      division_id: 2,
      name_en: "Brahmanbaria",
      name_bn: "ব্রাহ্মণবাড়িয়া",
      title_en: "Brahmanbaria District",
      title_bn: "ব্রাহ্মণবাড়িয়া জেলা",
      subtitle_en: "Brahmanbaria District",
      subtitle_bn: "ব্রাহ্মণবাড়িয়া জেলা",
      description_en: "Brahmanbaria is known for music, culture, and historical significance.",
      description_bn: "ব্রাহ্মণবাড়িয়া তার সঙ্গীত, সংস্কৃতি ও ঐতিহাসিক গুরুত্বের জন্য পরিচিত।"
    },
    {
      id: 17,
      slug: "rangamati",
      division_id: 2,
      name_en: "Rangamati",
      name_bn: "রাঙ্গামাটি",
      title_en: "Rangamati District",
      title_bn: "রাঙ্গামাটি জেলা",
      subtitle_en: "Rangamati District",
      subtitle_bn: "রাঙ্গামাটি জেলা",
      description_en: "Rangamati is a hill district famous for its natural beauty and tribal culture.",
      description_bn: "রাঙ্গামাটি একটি পাহাড়ি জেলা যা প্রাকৃতিক সৌন্দর্য ও উপজাতীয় সংস্কৃতির জন্য বিখ্যাত।"
    },
    {
      id: 18,
      slug: "noakhali",
      division_id: 2,
      name_en: "Noakhali",
      name_bn: "নোয়াখালী",
      title_en: "Noakhali District",
      title_bn: "নোয়াখালী জেলা",
      subtitle_en: "Noakhali District",
      subtitle_bn: "নোয়াখালী জেলা",
      description_en: "Noakhali is located by the Bay of Bengal and known for coastal culture.",
      description_bn: "নোয়াখালী বঙ্গোপসাগরের উপকূলে অবস্থিত এবং উপকূলীয় সংস্কৃতির জন্য পরিচিত।"
    },
    {
      id: 19,
      slug: "chandpur",
      division_id: 2,
      name_en: "Chandpur",
      name_bn: "চাঁদপুর",
      title_en: "Chandpur District",
      title_bn: "চাঁদপুর জেলা",
      subtitle_en: "Chandpur District",
      subtitle_bn: "চাঁদপুর জেলা",
      description_en: "Chandpur is known as the land of hilsa fish and river confluence.",
      description_bn: "চাঁদপুর ইলিশ মাছ ও নদীর মিলনের স্থান হিসেবে পরিচিত।"
    },
    {
      id: 20,
      slug: "lakshmipur",
      division_id: 2,
      name_en: "Lakshmipur",
      name_bn: "লক্ষ্মীপুর",
      title_en: "Lakshmipur District",
      title_bn: "লক্ষ্মীপুর জেলা",
      subtitle_en: "Lakshmipur District",
      subtitle_bn: "লক্ষ্মীপুর জেলা",
      description_en: "Lakshmipur is a coastal district known for agriculture and fisheries.",
      description_bn: "লক্ষ্মীপুর একটি উপকূলীয় জেলা, যা কৃষি ও মৎস্যচাষের জন্য পরিচিত।"
    },
    {
      id: 21,
      slug: "chattogram",
      division_id: 2,
      name_en: "Chattogram",
      name_bn: "চট্টগ্রাম",
      title_en: "Chattogram District",
      title_bn: "চট্টগ্রাম জেলা",
      subtitle_en: "Chattogram District",
      subtitle_bn: "চট্টগ্রাম জেলা",
      description_en: "Chattogram is the main port city and commercial hub of Bangladesh.",
      description_bn: "চট্টগ্রাম বাংলাদেশের প্রধান সমুদ্রবন্দর ও বাণিজ্যিক কেন্দ্র।"
    },
    {
      id: 22,
      slug: "coxsbazar",
      division_id: 2,
      name_en: "Cox's Bazar",
      name_bn: "কক্সবাজার",
      title_en: "Cox's Bazar District",
      title_bn: "কক্সবাজার জেলা",
      subtitle_en: "Cox's Bazar District",
      subtitle_bn: "কক্সবাজার জেলা",
      description_en: "Cox's Bazar has the world's longest natural sea beach and is a major tourist spot.",
      description_bn: "কক্সবাজার পৃথিবীর দীর্ঘতম প্রাকৃতিক সমুদ্র সৈকতের জন্য বিখ্যাত এবং একটি প্রধান পর্যটন কেন্দ্র।"
    },
    {
      id: 23,
      slug: "khagrachari",
      division_id: 2,
      name_en: "Khagrachari",
      name_bn: "খাগড়াছড়ি",
      title_en: "Khagrachari District",
      title_bn: "খাগড়াছড়ি জেলা",
      subtitle_en: "Khagrachari District",
      subtitle_bn: "খাগড়াছড়ি জেলা",
      description_en: "Khagrachari is a hilly district in southeastern Bangladesh rich in tribal culture.",
      description_bn: "খাগড়াছড়ি বাংলাদেশের দক্ষিণ-পূর্বাঞ্চলের একটি পাহাড়ি জেলা, যা উপজাতীয় সংস্কৃতিতে সমৃদ্ধ।"
    },
    {
      id: 24,
      slug: "bandarban",
      division_id: 2,
      name_en: "Bandarban",
      name_bn: "বান্দরবান",
      title_en: "Bandarban District",
      title_bn: "বান্দরবান জেলা",
      subtitle_en: "Bandarban District",
      subtitle_bn: "বান্দরবান জেলা",
      description_en: "Bandarban is a scenic hill district popular for trekking and indigenous communities.",
      description_bn: "বান্দরবান একটি মনোরম পাহাড়ি জেলা, যা ট্রেকিং ও আদিবাসী সম্প্রদায়ের জন্য পরিচিত।"
    },
    {
      id: 25,
      slug: "sirajganj",
      division_id: 3,
      name_en: "Sirajganj",
      name_bn: "সিরাজগঞ্জ",
      title_en: "Sirajganj District",
      title_bn: "সিরাজগঞ্জ জেলা",
      subtitle_en: "Sirajganj District",
      subtitle_bn: "সিরাজগঞ্জ জেলা",
      description_en: "Sirajganj is located on the banks of the Jamuna River and known for weaving industry.",
      description_bn: "সিরাজগঞ্জ যমুনা নদীর তীরে অবস্থিত এবং তাঁতশিল্পের জন্য পরিচিত।"
    },
    {
      id: 26,
      slug: "pabna",
      division_id: 3,
      name_en: "Pabna",
      name_bn: "পাবনা",
      title_en: "Pabna District",
      title_bn: "পাবনা জেলা",
      subtitle_en: "Pabna District",
      subtitle_bn: "পাবনা জেলা",
      description_en: "Pabna is known for its cultural heritage and pharmaceutical industries.",
      description_bn: "পাবনা তার সাংস্কৃতিক ঐতিহ্য ও ফার্মাসিউটিক্যাল শিল্পের জন্য পরিচিত।"
    },
    {
      id: 27,
      slug: "bogura",
      division_id: 3,
      name_en: "Bogura",
      name_bn: "বগুড়া",
      title_en: "Bogura District",
      title_bn: "বগুড়া জেলা",
      subtitle_en: "Bogura District",
      subtitle_bn: "বগুড়া জেলা",
      description_en: "Bogura is an industrial city and gateway to the northwestern region.",
      description_bn: "বগুড়া একটি শিল্পনগরী এবং উত্তর-পশ্চিমাঞ্চলের প্রবেশদ্বার।"
    },
    {
      id: 28,
      slug: "rajshahi",
      division_id: 3,
      name_en: "Rajshahi",
      name_bn: "রাজশাহী",
      title_en: "Rajshahi District",
      title_bn: "রাজশাহী জেলা",
      subtitle_en: "Rajshahi District",
      subtitle_bn: "রাজশাহী জেলা",
      description_en: "Rajshahi is known as the Silk City and an educational hub of Bangladesh.",
      description_bn: "রাজশাহী সিল্ক সিটি নামে পরিচিত এবং বাংলাদেশের একটি শিক্ষাকেন্দ্র।"
    },
    {
      id: 29,
      slug: "natore",
      division_id: 3,
      name_en: "Natore",
      name_bn: "নাটোর",
      title_en: "Natore District",
      title_bn: "নাটোর জেলা",
      subtitle_en: "Natore District",
      subtitle_bn: "নাটোর জেলা",
      description_en: "Natore is rich in history and culture, formerly part of Rajshahi district.",
      description_bn: "নাটোর ইতিহাস ও সংস্কৃতিতে সমৃদ্ধ, যা আগে রাজশাহী জেলার অংশ ছিল।"
    },
    {
      id: 30,
      slug: "joypurhat",
      division_id: 3,
      name_en: "Joypurhat",
      name_bn: "জয়পুরহাট",
      title_en: "Joypurhat District",
      title_bn: "জয়পুরহাট জেলা",
      subtitle_en: "Joypurhat District",
      subtitle_bn: "জয়পুরহাট জেলা",
      description_en: "Joypurhat is a small district known for its agriculture and ceramic industry.",
      description_bn: "জয়পুরহাট একটি ছোট জেলা, যা কৃষি ও সিরামিক শিল্পের জন্য পরিচিত।"
    },
    {
      id: 31,
      slug: "chapainawabganj",
      division_id: 3,
      name_en: "Chapai Nawabganj",
      name_bn: "চাঁপাইনবাবগঞ্জ",
      title_en: "Chapai Nawabganj District",
      title_bn: "চাঁপাইনবাবগঞ্জ জেলা",
      subtitle_en: "Chapai Nawabganj District",
      subtitle_bn: "চাঁপাইনবাবগঞ্জ জেলা",
      description_en: "Chapai Nawabganj is famous for mangoes and located near the Indian border.",
      description_bn: "চাঁপাইনবাবগঞ্জ আমের জন্য বিখ্যাত এবং ভারতের সীমান্তবর্তী একটি জেলা।"
    },
    {
      id: 32,
      slug: "naogaon",
      division_id: 3,
      name_en: "Naogaon",
      name_bn: "নওগাঁ",
      title_en: "Naogaon District",
      title_bn: "নওগাঁ জেলা",
      subtitle_en: "Naogaon District",
      subtitle_bn: "নওগাঁ জেলা",
      description_en: "Naogaon is an agricultural district known for rice production.",
      description_bn: "নওগাঁ একটি কৃষিপ্রধান জেলা, যা ধান উৎপাদনের জন্য পরিচিত।"
    },
    {
      id: 33,
      slug: "jashore",
      division_id: 4,
      name_en: "Jashore",
      name_bn: "যশোর",
      title_en: "Jashore District",
      title_bn: "যশোর জেলা",
      subtitle_en: "Jashore District",
      subtitle_bn: "যশোর জেলা",
      description_en: "Jashore is one of the oldest districts and known for education and culture.",
      description_bn: "যশোর বাংলাদেশের প্রাচীনতম জেলা গুলোর একটি এবং শিক্ষা ও সংস্কৃতির জন্য পরিচিত।"
    },
    {
      id: 34,
      slug: "satkhira",
      division_id: 4,
      name_en: "Satkhira",
      name_bn: "সাতক্ষীরা",
      title_en: "Satkhira District",
      title_bn: "সাতক্ষীরা জেলা",
      subtitle_en: "Satkhira District",
      subtitle_bn: "সাতক্ষীরা জেলা",
      description_en: "Satkhira is located near the Sundarbans and known for shrimp cultivation.",
      description_bn: "সাতক্ষীরা সুন্দরবনের কাছাকাছি অবস্থিত এবং চিংড়ি চাষের জন্য পরিচিত।"
    },
    {
      id: 35,
      slug: "meherpur",
      division_id: 4,
      name_en: "Meherpur",
      name_bn: "মেহেরপুর",
      title_en: "Meherpur District",
      title_bn: "মেহেরপুর জেলা",
      subtitle_en: "Meherpur District",
      subtitle_bn: "মেহেরপুর জেলা",
      description_en: "Meherpur is historically significant as the place where Bangladesh's first government took oath.",
      description_bn: "মেহেরপুর ঐতিহাসিকভাবে গুরুত্বপূর্ণ, কারণ এখানেই বাংলাদেশের প্রথম সরকার শপথ নেয়।"
    },
    {
      id: 36,
      slug: "narail",
      division_id: 4,
      name_en: "Narail",
      name_bn: "নড়াইল",
      title_en: "Narail District",
      title_bn: "নড়াইল জেলা",
      subtitle_en: "Narail District",
      subtitle_bn: "নড়াইল জেলা",
      description_en: "Narail is known for its artistic heritage and famous personalities like SM Sultan.",
      description_bn: "নড়াইল তার শিল্প ঐতিহ্য এবং এস এম সুলতান-এর মতো বিখ্যাত ব্যক্তিত্বের জন্য পরিচিত।"
    },
    {
      id: 37,
      slug: "chuadanga",
      division_id: 4,
      name_en: "Chuadanga",
      name_bn: "চুয়াডাঙ্গা",
      title_en: "Chuadanga District",
      title_bn: "চুয়াডাঙ্গা জেলা",
      subtitle_en: "Chuadanga District",
      subtitle_bn: "চুয়াডাঙ্গা জেলা",
      description_en: "Chuadanga is the first district where railway service started in Bangladesh.",
      description_bn: "চুয়াডাঙ্গা বাংলাদেশের প্রথম রেলসেবা চালু হওয়ার জেলা।"
    },
    {
      id: 38,
      slug: "kushtia",
      division_id: 4,
      name_en: "Kushtia",
      name_bn: "কুষ্টিয়া",
      title_en: "Kushtia District",
      title_bn: "কুষ্টিয়া জেলা",
      subtitle_en: "Kushtia District",
      subtitle_bn: "কুষ্টিয়া জেলা",
      description_en: "Kushtia is famous for Lalon Shah, Rabindra Kuthibari and rich folk culture.",
      description_bn: "কুষ্টিয়া লালন শাহ, রবীন্দ্র কুঠিবাড়ি ও সমৃদ্ধ লোকসংস্কৃতির জন্য পরিচিত।"
    },
    {
      id: 39,
      slug: "magura",
      division_id: 4,
      name_en: "Magura",
      name_bn: "মাগুরা",
      title_en: "Magura District",
      title_bn: "মাগুরা জেলা",
      subtitle_en: "Magura District",
      subtitle_bn: "মাগুরা জেলা",
      description_en: "Magura is a small district with a strong sports culture and historical sites.",
      description_bn: "মাগুরা একটি ছোট জেলা, যেখানে ক্রীড়া সংস্কৃতি এবং ঐতিহাসিক স্থান রয়েছে।"
    },
    {
      id: 40,
      slug: "khulna",
      division_id: 4,
      name_en: "Khulna",
      name_bn: "খুলনা",
      title_en: "Khulna District",
      title_bn: "খুলনা জেলা",
      subtitle_en: "Khulna District",
      subtitle_bn: "খুলনা জেলা",
      description_en: "Khulna is a major city and industrial hub near the Sundarbans.",
      description_bn: "খুলনা একটি প্রধান শহর এবং সুন্দরবনের কাছে একটি শিল্পাঞ্চল।"
    },
    {
      id: 41,
      slug: "bagerhat",
      division_id: 4,
      name_en: "Bagerhat",
      name_bn: "বাগেরহাট",
      title_en: "Bagerhat District",
      title_bn: "বাগেরহাট জেলা",
      subtitle_en: "Bagerhat District",
      subtitle_bn: "বাগেরহাট জেলা",
      description_en: "Bagerhat is home to historic mosques including the Sixty Dome Mosque, a UNESCO site.",
      description_bn: "বাগেরহাটে ঐতিহাসিক ষাট গম্বুজ মসজিদসহ অনেক মসজিদ রয়েছে, যা UNESCO সাইট।"
    },
    {
      id: 42,
      slug: "jhenaidah",
      division_id: 4,
      name_en: "Jhenaidah",
      name_bn: "ঝিনাইদহ",
      title_en: "Jhenaidah District",
      title_bn: "ঝিনাইদহ জেলা",
      subtitle_en: "Jhenaidah District",
      subtitle_bn: "ঝিনাইদহ জেলা",
      description_en: "Jhenaidah is known for its agriculture and rural culture.",
      description_bn: "ঝিনাইদহ কৃষি এবং গ্রামীণ সংস্কৃতির জন্য পরিচিত।"
    },
    {
      id: 43,
      slug: "jhalokathi",
      division_id: 5,
      name_en: "Jhalokathi",
      name_bn: "ঝালকাঠি",
      title_en: "Jhalokathi District",
      title_bn: "ঝালকাঠি জেলা",
      subtitle_en: "Jhalokathi District",
      subtitle_bn: "ঝালকাঠি জেলা",
      description_en: "Jhalokathi is known for its rivers and traditional boat-building industry.",
      description_bn: "ঝালকাঠি তার নদী ও ঐতিহ্যবাহী নৌকা নির্মাণ শিল্পের জন্য পরিচিত।"
    },
    {
      id: 44,
      slug: "patuakhali",
      division_id: 5,
      name_en: "Patuakhali",
      name_bn: "পটুয়াখালী",
      title_en: "Patuakhali District",
      title_bn: "পটুয়াখালী জেলা",
      subtitle_en: "Patuakhali District",
      subtitle_bn: "পটুয়াখালী জেলা",
      description_en: "Patuakhali is called the gateway to Kuakata Sea Beach.",
      description_bn: "পটুয়াখালী কুয়াকাটা সমুদ্রসৈকতের প্রবেশদ্বার হিসেবে পরিচিত।"
    },
    {
      id: 45,
      slug: "pirojpur",
      division_id: 5,
      name_en: "Pirojpur",
      name_bn: "পিরোজপুর",
      title_en: "Pirojpur District",
      title_bn: "পিরোজপুর জেলা",
      subtitle_en: "Pirojpur District",
      subtitle_bn: "পিরোজপুর জেলা",
      description_en: "Pirojpur is known for its lush greenery and river networks.",
      description_bn: "পিরোজপুর তার সবুজ প্রকৃতি ও নদীবেষ্টিত অঞ্চলের জন্য পরিচিত।"
    },
    {
      id: 46,
      slug: "barisal",
      division_id: 5,
      name_en: "Barisal",
      name_bn: "বরিশাল",
      title_en: "Barisal District",
      title_bn: "বরিশাল জেলা",
      subtitle_en: "Barisal District",
      subtitle_bn: "বরিশাল জেলা",
      description_en: "Barisal is a major river port city often called the Venice of the East.",
      description_bn: "বরিশাল একটি প্রধান নদীবন্দর শহর, যা প্রাচ্যের ভেনিস নামে পরিচিত।"
    },
    {
      id: 47,
      slug: "bhola",
      division_id: 5,
      name_en: "Bhola",
      name_bn: "ভোলা",
      title_en: "Bhola District",
      title_bn: "ভোলা জেলা",
      subtitle_en: "Bhola District",
      subtitle_bn: "ভোলা জেলা",
      description_en: "Bhola is the largest island district in Bangladesh.",
      description_bn: "ভোলা বাংলাদেশে সবচেয়ে বড় দ্বীপ জেলা।"
    },
    {
      id: 48,
      slug: "barguna",
      division_id: 5,
      name_en: "Barguna",
      name_bn: "বরগুনা",
      title_en: "Barguna District",
      title_bn: "বরগুনা জেলা",
      subtitle_en: "Barguna District",
      subtitle_bn: "বরগুনা জেলা",
      description_en: "Barguna is located on the coast and vulnerable to cyclones.",
      description_bn: "বরগুনা উপকূলবর্তী একটি জেলা এবং ঘূর্ণিঝড় প্রবণ এলাকা।"
    },
    {
      id: 49,
      slug: "sylhet",
      division_id: 6,
      name_en: "Sylhet",
      name_bn: "সিলেট",
      title_en: "Sylhet District",
      title_bn: "সিলেট জেলা",
      subtitle_en: "Sylhet District",
      subtitle_bn: "সিলেট জেলা",
      description_en: "Sylhet is famous for its tea gardens, natural beauty, and spiritual heritage.",
      description_bn: "সিলেট তার চা বাগান, প্রাকৃতিক সৌন্দর্য ও আধ্যাত্মিক ঐতিহ্যের জন্য বিখ্যাত।"
    },
    {
      id: 50,
      slug: "moulvibazar",
      division_id: 6,
      name_en: "Moulvibazar",
      name_bn: "মৌলভীবাজার",
      title_en: "Moulvibazar District",
      title_bn: "মৌলভীবাজার জেলা",
      subtitle_en: "Moulvibazar District",
      subtitle_bn: "মৌলভীবাজার জেলা",
      description_en: "Moulvibazar is known for tea estates and tribal culture.",
      description_bn: "মৌলভীবাজার চা-বাগান ও আদিবাসী সংস্কৃতির জন্য পরিচিত।"
    },
    {
      id: 51,
      slug: "habiganj",
      division_id: 6,
      name_en: "Habiganj",
      name_bn: "হবিগঞ্জ",
      title_en: "Habiganj District",
      title_bn: "হবিগঞ্জ জেলা",
      subtitle_en: "Habiganj District",
      subtitle_bn: "হবিগঞ্জ জেলা",
      description_en: "Habiganj is a region of hills, forests, and tea gardens.",
      description_bn: "হবিগঞ্জ একটি পাহাড়, বন ও চা বাগানে ঘেরা এলাকা।"
    },
    {
      id: 52,
      slug: "sunamganj",
      division_id: 6,
      name_en: "Sunamganj",
      name_bn: "সুনামগঞ্জ",
      title_en: "Sunamganj District",
      title_bn: "সুনামগঞ্জ জেলা",
      subtitle_en: "Sunamganj District",
      subtitle_bn: "সুনামগঞ্জ জেলা",
      description_en: "Sunamganj is famous for wetlands (haors) and folk music legends.",
      description_bn: "সুনামগঞ্জ হাওর ও লোকসঙ্গীতের কিংবদন্তিদের জন্য পরিচিত।"
    },
    {
      id: 53,
      slug: "panchagarh",
      division_id: 7,
      name_en: "Panchagarh",
      name_bn: "পঞ্চগড়",
      title_en: "Panchagarh District",
      title_bn: "পঞ্চগড় জেলা",
      subtitle_en: "Panchagarh District",
      subtitle_bn: "পঞ্চগড় জেলা",
      description_en: "Panchagarh is known for its tea estates and hilly terrains.",
      description_bn: "পঞ্চগড় চা-বাগান ও পাহাড়ী ভূমির জন্য পরিচিত।"
    },
    {
      id: 54,
      slug: "dinajpur",
      division_id: 7,
      name_en: "Dinajpur",
      name_bn: "দিনাজপুর",
      title_en: "Dinajpur District",
      title_bn: "দিনাজপুর জেলা",
      subtitle_en: "Dinajpur District",
      subtitle_bn: "দিনাজপুর জেলা",
      description_en: "Dinajpur is a historically rich district, known for its temples and agriculture.",
      description_bn: "দিনাজপুর একটি ঐতিহাসিকভাবে সমৃদ্ধ জেলা, যার মন্দির ও কৃষি জনপ্রিয়।"
    },
    {
      id: 55,
      slug: "lalmonirhat",
      division_id: 7,
      name_en: "Lalmonirhat",
      name_bn: "লালমনিরহাট",
      title_en: "Lalmonirhat District",
      title_bn: "লালমনিরহাট জেলা",
      subtitle_en: "Lalmonirhat District",
      subtitle_bn: "লালমনিরহাট জেলা",
      description_en: "Lalmonirhat is an agricultural hub, famous for its rice and jute production.",
      description_bn: "লালমনিরহাট একটি কৃষি কেন্দ্র, যা চাল ও পাট উৎপাদনের জন্য বিখ্যাত।"
    },
    {
      id: 56,
      slug: "nilphamari",
      division_id: 7,
      name_en: "Nilphamari",
      name_bn: "নীলফামারী",
      title_en: "Nilphamari District",
      title_bn: "নীলফামারী জেলা",
      subtitle_en: "Nilphamari District",
      subtitle_bn: "নীলফামারী জেলা",
      description_en: "Nilphamari is a peaceful district with vast agricultural lands and scenic beauty.",
      description_bn: "নীলফামারী একটি শান্ত জেলা, যেখানে বিস্তৃত কৃষি জমি ও প্রাকৃতিক সৌন্দর্য রয়েছে।"
    },
    {
      id: 57,
      slug: "gaibandha",
      division_id: 7,
      name_en: "Gaibandha",
      name_bn: "গাইবান্ধা",
      title_en: "Gaibandha District",
      title_bn: "গাইবান্ধা জেলা",
      subtitle_en: "Gaibandha District",
      subtitle_bn: "গাইবান্ধা জেলা",
      description_en: "Gaibandha is known for its agriculture, especially rice, and the Barind region.",
      description_bn: "গাইবান্ধা তার কৃষি, বিশেষত চাল উৎপাদন এবং বরেন্দ্র অঞ্চল জন্য পরিচিত।"
    },
    {
      id: 58,
      slug: "thakurgaon",
      division_id: 7,
      name_en: "Thakurgaon",
      name_bn: "ঠাকুরগাঁও",
      title_en: "Thakurgaon District",
      title_bn: "ঠাকুরগাঁও জেলা",
      subtitle_en: "Thakurgaon District",
      subtitle_bn: "ঠাকুরগাঁও জেলা",
      description_en: "Thakurgaon is a land of ancient temples and rural culture.",
      description_bn: "ঠাকুরগাঁও প্রাচীন মন্দির ও গ্রামীণ সংস্কৃতির জন্য পরিচিত।"
    },
    {
      id: 59,
      slug: "rangpur",
      division_id: 7,
      name_en: "Rangpur",
      name_bn: "রংপুর",
      title_en: "Rangpur District",
      title_bn: "রংপুর জেলা",
      subtitle_en: "Rangpur District",
      subtitle_bn: "রংপুর জেলা",
      description_en: "Rangpur is a vibrant district with rich agriculture and diverse culture.",
      description_bn: "রংপুর একটি প্রাণবন্ত জেলা, যা সমৃদ্ধ কৃষি ও বৈচিত্র্যময় সংস্কৃতির জন্য পরিচিত।"
    },
    {
      id: 60,
      slug: "kurigram",
      division_id: 7,
      name_en: "Kurigram",
      name_bn: "কুড়িগ্রাম",
      title_en: "Kurigram District",
      title_bn: "কুড়িগ্রাম জেলা",
      subtitle_en: "Kurigram District",
      subtitle_bn: "কুড়িগ্রাম জেলা",
      description_en: "Kurigram is a beautiful district located near the Brahmaputra River.",
      description_bn: "কুড়িগ্রাম একটি সুন্দর জেলা, যা ব্রহ্মপুত্র নদীর পাশে অবস্থিত।"
    },
    {
      id: 61,
      slug: "sherpur",
      division_id: 8,
      name_en: "Sherpur",
      name_bn: "শেরপুর",
      title_en: "Sherpur District",
      title_bn: "শেরপুর জেলা",
      subtitle_en: "Sherpur District",
      subtitle_bn: "শেরপুর জেলা",
      description_en: "Sherpur is known for its picturesque landscapes and natural beauty.",
      description_bn: "শেরপুর তার দৃশ্যমান প্রাকৃতিক সৌন্দর্য ও প্রাকৃতিক দৃশ্যের জন্য পরিচিত।"
    },
    {
      id: 62,
      slug: "mymensingh",
      division_id: 8,
      name_en: "Mymensingh",
      name_bn: "ময়মনসিংহ",
      title_en: "Mymensingh District",
      title_bn: "ময়মনসিংহ জেলা",
      subtitle_en: "Mymensingh District",
      subtitle_bn: "ময়মনসিংহ জেলা",
      description_en: "Mymensingh is known for its agricultural activities and the famous Mymensingh Medical College.",
      description_bn: "ময়মনসিংহ কৃষি কার্যক্রম ও বিখ্যাত ময়মনসিংহ মেডিকেল কলেজের জন্য পরিচিত।"
    },
    {
      id: 63,
      slug: "jamalpur",
      division_id: 8,
      name_en: "Jamalpur",
      name_bn: "জামালপুর",
      title_en: "Jamalpur District",
      title_bn: "জামালপুর জেলা",
      subtitle_en: "Jamalpur District",
      subtitle_bn: "জামালপুর জেলা",
      description_en: "Jamalpur is an important district for its agriculture and river-based economy.",
      description_bn: "জামালপুর তার কৃষি ও নদী-ভিত্তিক অর্থনীতির জন্য একটি গুরুত্বপূর্ণ জেলা।"
    },
    {
      id: 64,
      slug: "netrokona",
      division_id: 8,
      name_en: "Netrokona",
      name_bn: "নেত্রকোণা",
      title_en: "Netrokona District",
      title_bn: "নেত্রকোণা জেলা",
      subtitle_en: "Netrokona District",
      subtitle_bn: "নেত্রকোণা জেলা",
      description_en: "Netrokona is known for its rich culture and the Garo hills.",
      description_bn: "নেত্রকোণা তার সমৃদ্ধ সংস্কৃতি ও গারো পাহাড়ের জন্য পরিচিত।"
    }
  ];
  
  await prisma.district.createMany({
    data: all_districts
  })
  

  const cookieHeader = request.headers.get("Cookie");
  const cookies = parse(cookieHeader || "");
  const lang = cookies.lang || "en";

  return redirect(`/docs/${lang}/${all_districts[0].slug}`);
};



// export const action:ActionFunction = async ({request}) => {
//   const formDate = await request.formData();
//   const district_name = formDate.get("district_name") as string;
//   const district_title = formDate.get("district_title") as string;
//   const district_details = formDate.get("district_description") as string;
//   const division_id = formDate.get("division_id") as any;
//   const district_slug = slugify(district_name, { lower: true, strict: true, replacement: "-", trim: true, remove: /[^\w\s-]/g, })

//     const district_data =
//       {
//         division_id: parseInt(division_id),
//         slug: district_slug,
//         name_en: district_name,
//         name_bn: district_name,
//         title_en: district_title,
//         title_bn: district_title,
//         subtitle_en: district_title,
//         subtitle_bn: district_title,
//         description_en: district_details,
//         description_bn: district_details
//       }
//       await prisma.district.create({
//         data:district_data
//       })
//       const division = await prisma.division.findUnique({
//         where:{
//           id:parseInt(division_id)
//         }
//       })

//       const cookieHeader = request.headers.get("Cookie");
//       const cookies = parse(cookieHeader || "");
//       const lang = cookies.lang || "en";

//   return redirect(`/docs/${lang}/${division?.slug}/${district_slug}`);
// }




export default function District() {
  return (
    <>
      <Form
        method="post"
        className="flex flex-col items-center justify-center h-screen bg-gray-100"
      >
        <h1>this is create District page</h1>
        <button
          type="submit"
          className="h-[50px] w-[250px] px-6 py-2 bg-blue-300 text-black rounded shadow-sm"
        >
          Click to create District
        </button>
      </Form>
    </>
  );
}
