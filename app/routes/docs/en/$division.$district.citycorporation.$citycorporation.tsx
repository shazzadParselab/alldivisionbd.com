import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Link, redirect, useActionData, useLoaderData, useSubmit } from "@remix-run/react";
import { Check, X, Edit } from "lucide-react";
import { useState, useEffect } from "react";
import slugify from "slugify";
import prisma from "~/db.server";
import { NotFound } from "~/routes/component/component";

// export const action:ActionFunction = async ({request})=>{
//   const form_data = await request.formData();
//   const sub_district_id = form_data.get("sub_district_id") as string;
//   const name_en = form_data.get("name_en") as string;
//   const title_en = form_data.get("title_en") as string;
//   const description_en = form_data.get("description_en") as string;
//   const slug = slugify(name_en, {
//     lower: true,
//     strict: true,
//     replacement: "-",
//     trim: true,
//     remove: /[^\w\s-]/g,
//   });
//   const new_data = await prisma.subDistrict.update({
//     where:{
//       id:parseInt(sub_district_id),
//     },
//     data: {
//       name_en: name_en,
//       title_en: title_en,
//       description_en:description_en,
//       slug: slug,
//     },
//     include:{
//       district:{
//         include:{
//           division:true
//         }
//       }
//     }
//   })

// return redirect(`/docs/en/${new_data.district.division.slug}/${new_data.district.slug}/sub_district=${slug}_&_id=${sub_district_id}`);
// }


export const loader:LoaderFunction = async ({ params }) => {
  const {division,district, citycorporation} = params;
  const id = citycorporation?.split("_").pop()?.split("=").pop();

  const city_corporation_data = await prisma.cityCorporation.findUnique({
    where: {
      id: parseInt(id as any),
      district:{
        slug: district,
        division:{
          slug:division
        }
      },
    },
    include: {
      district: {
        include: {
          division: true,
        },
      },
      wards:true
    }
  });
  return { city_corporation_data };
}


export default function City_Corporation_BD() {
  const { city_corporation_data } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const [editButtonHidden, setEditButtonHidden] = useState<boolean>(false);

  const [editInputName, setEditInputName] = useState<string|null>();
  const [nameValue, setNameValue] = useState<string|"">(city_corporation_data?city_corporation_data.name_en:"");
  const [titleValue, setTitleValue] = useState<string|"">(city_corporation_data?city_corporation_data.title_en:"");
  const [descriptionValue, setDescriptionValue] = useState<string|"">(city_corporation_data?city_corporation_data.description_en:"");

  const sub_district_update_data = {
    sub_district_id:city_corporation_data?.id,
    name_en:nameValue,
    title_en:titleValue,
    description_en:descriptionValue
  }

  const handleSubmit = ()=>{
    submit(sub_district_update_data, {method:"POST"});
    setEditInputName("");
    setEditButtonHidden(false)
  }

  return (
    <>
  {city_corporation_data?<>
      <div className="min-w-[1200px] py-4 px-4">
        {/* Header */}
        <section className="flex flex-col items-center text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            Welcome {city_corporation_data.name_en}
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          Here you can find detailed information about the City Corporation.
          </p>
          <hr className="mt-4 h-[2px] w-full max-w-[600px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 border-0 rounded-full shadow-md" />
        </section>

        {/* --------------Division Card-------------- */}
        <div className="flex justify-center mb-16 px-4">
          <div className="w-full max-w-4xl bg-white p-6 flex flex-col shadow-lg rounded-2xl group shadow-indigo-400">
            {/* Header */}
            <div className="w-full bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-5 rounded-xl shadow-md mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white text-indigo-600 p-2 rounded-full">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 11c0 .341-.034.675-.1 1H7a5 5 0 0110 0h-4.9c-.066-.325-.1-.659-.1-1z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 11v10m-4-4h8"
                      />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-semibold">
                    {city_corporation_data.name_en}
                  </h2>
                </div>

                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4 text-[#111] text-[16px] leading-relaxed">

              <p className="flex gap-3">
                <span className="text-indigo-700 font-bold">Name :</span>{" "}
                {editInputName === city_corporation_data.name_en ?<>
                  <div className="flex">
                    <div className="flex flex-col space-y-1">
                      <input required onChange={(val:any)=>setNameValue(val.target.value)} type='text' value={nameValue} className="w-28 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>
                    <button className="relative hover:-top-1" onClick={()=>handleSubmit()}>
                      <Check className="w-10"/>
                    </button>
                    <button className="relative hover:-top-1" onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                      <X className="w-10"/>
                    </button>
                  </div>
                  </>:<>
                {city_corporation_data.name_en}. <button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=>{setEditInputName(city_corporation_data.name_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>


              <p>
                <span className="text-indigo-700 font-bold">Division Name : </span>{" "}
                <Link to={`/docs/en/${city_corporation_data.district.division.slug}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {city_corporation_data.district.division.name_en} - Division
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">District Name : </span>{" "}
                <Link to={`/docs/en/${city_corporation_data.district.division.slug}/district=${city_corporation_data.district.slug}_&_id=${city_corporation_data.district.id}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {city_corporation_data.district.name_en} - District
                </Link>
              </p>

              <p className="flex gap-3">
                <span className="text-indigo-700 font-bold">Title : </span>{" "}
                {editInputName === city_corporation_data.title_en?<>
                <div className="flex">
                  <div className="flex flex-col space-y-1">
                    <input required onChange={(val:any)=>setTitleValue(val.target.value)} type='text' value={titleValue} className="w-60 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <button className="relative hover:-top-1" onClick={()=>handleSubmit()}>
                    <Check className="w-10"/>
                  </button>
                  <button className="relative hover:-top-1" onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                    <X className="w-10"/>
                  </button>
                </div>
                </>:<>
                {city_corporation_data.title_en}.<button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=>{setEditInputName(city_corporation_data.title_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>

              <p className="flex gap-3">
                <span className="text-indigo-700 font-bold">Details : </span>{" "}
                {editInputName === city_corporation_data.description_en? <>
                <textarea required onChange={(val:any)=>setDescriptionValue(val.target.value)} value={descriptionValue} className="w-96 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button className="relative hover:-top-1" onClick={()=>handleSubmit()}>
                  <Check className="w-10"/>
                </button>
                <button className="relative hover:-top-1" onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                  <X className="w-10"/>
                </button>
              </>:<>
                {city_corporation_data.description_en}.<button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=> {setEditInputName(city_corporation_data.description_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>
              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">Wards : </span>
                {city_corporation_data.wards.map(
                  (uni: any, idx: number) => (
                    <span
                      key={uni.slug}
                      className="text-indigo-600 underline decoration-[1.5px] underline-offset-4"
                    >
                      <Link
                        to={`/docs/en/${city_corporation_data.district.division.slug}/${city_corporation_data.district.slug}/citycorporation/${city_corporation_data.slug}/ward=${uni.slug}_&_id=${uni.id}`}
                        prefetch="intent"
                      >
                        {uni.name_en}
                      </Link>
                      {idx < city_corporation_data.wards.length - 1 && ","}
                    </span>
                  )
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="pb-80"></div>
      </div>
      </>:<>
      <div className="min-w-[1200px] py-4 px-4">
        {/* Header */}
        <section className="flex flex-col items-center text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            Welcome ERROR - Sub District
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          Here you will find detailed information about ERROR Sub district.
          </p>
          <hr className="mt-4 h-[2px] w-full max-w-[600px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 border-0 rounded-full shadow-md" />
        </section>

        {/* --------------Division Card-------------- */}
        <div className="flex justify-center mb-16 px-4">
          <div className="w-full max-w-4xl bg-white p-6 flex flex-col shadow-lg rounded-2xl group shadow-indigo-400">
            {/* Header */}
            <div className="w-full bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-5 rounded-xl shadow-md mb-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-white text-indigo-600 p-2 rounded-full">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 11c0 .341-.034.675-.1 1H7a5 5 0 0110 0h-4.9c-.066-.325-.1-.659-.1-1z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 11v10m-4-4h8"
                      />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-semibold">
                    ERROR - City corporation
                  </h2>
                </div>

                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
              <NotFound/>
            </div>
          </div>
        </div>
      </>}
    </>
  );
}