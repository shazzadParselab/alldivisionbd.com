import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Link, redirect, useLoaderData, useSubmit } from "@remix-run/react";
import { Check, X, Edit } from "lucide-react";
import { useState } from "react";
import slugify from "slugify";
import prisma from "~/db.server";
import { NotFound } from "~/routes/component/component";

export const action:ActionFunction = async ({request})=>{
  const form_data = await request.formData();
  const union_id = form_data.get("union_id") as string;
  const name_bn = form_data.get("name_bn") as string;
  const title_bn = form_data.get("title_bn") as string;
  const description_bn = form_data.get("description_bn") as string;
  const slug = slugify(name_bn, {
    lower: true,
    strict: true,
    replacement: "-",
    trim: true,
    remove: /[^\w\s-]/g,
  });
  const new_data = await prisma.union.update({
    where:{
      id:parseInt(union_id),
    },
    data: {
      name_bn: name_bn,
      title_bn: title_bn,
      description_bn:description_bn,
      slug: slug,
    },
    include:{
      sub_district:{
        include:{
          district:{
            include:{
              division:true
            }
          }
        }
      }
    }
  })
return redirect(`/docs/bn/${new_data.sub_district.district.division.slug}/${new_data.sub_district.district.slug}/${new_data.sub_district.slug}/union=${slug}_&_id=${union_id}`);
}

export const loader:LoaderFunction = async ({ params }) => {
  const {division, district ,subDistrict ,union} = params;
  const id = union?.split("_").pop()?.split("=").pop();
  const union_data = await prisma.union.findUnique({
    where: {
      id: parseInt(id as any),
      sub_district:{
        slug: subDistrict,
        district:{
          slug:district,
          division:{
            slug:division
          }
        }
      },
    },
    include: {
      sub_district: {
        include: {
          district: {
            include:{
                division:true
            }
          }
        },
      },
      village:true
}});
  return { union_data };
}


export default function Union_BD() {
const { union_data } = useLoaderData<typeof loader>();

  const submit = useSubmit();
    const [editButtonHidden, setEditButtonHidden] = useState<boolean>(false);
  
    const [editInputName, setEditInputName] = useState<string|null>();
    const [nameValue, setNameValue] = useState<string|"">(union_data?union_data.name_bn:"");
    const [titleValue, setTitleValue] = useState<string|"">(union_data?union_data.title_bn:"");
    const [descriptionValue, setDescriptionValue] = useState<string|"">(union_data?union_data.description_bn:"");
  
    const sub_district_update_data = {
      union_id:union_data?.id,
      name_bn:nameValue,
      title_bn:titleValue,
      description_bn:descriptionValue
    }
  
    const handleSubmit = ()=>{
      submit(sub_district_update_data, {method:"POST"});
      setEditInputName("");
      setEditButtonHidden(false)
    }

  return (
    <>
    {union_data?<>
      <div className="min-w-[1200px] py-4 px-4">
        {/* Header */}
        <section className="flex flex-col items-center text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            স্বাগতম {union_data.name_bn} - ইউনিয়ন পরিষদ
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
            এখানে আপনি ইউনিয়ন পরিষদের বিস্তারিত তথ্য পেতে পারেন।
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
                    {union_data.name_bn} - ইউনিয়ন পরিষদ।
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
                <span className="text-indigo-700 font-bold">ইউনিয়ন পরিষদের নামঃ {" "}</span>{" "}
                {editInputName === union_data.name_en ?<>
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
                {union_data.name_bn} - ইউনিয়ন পরিষদ।  <button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=>{setEditInputName(union_data.name_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>


              <p>
                <span className="text-indigo-700 font-bold">বিভাগের নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${union_data.sub_district.district.division.slug}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {union_data.sub_district.district.division.name_bn} - বিভাগে।
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">জেলার নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${union_data.sub_district.district.division.slug}/district=${union_data.sub_district.district.slug}_&_id=${union_data.sub_district.district.id}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {union_data.sub_district.district.name_bn} - জেলা।
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">উপজেলার নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${union_data.sub_district.district.division.slug}/${union_data.sub_district.district.slug}/sub_district=${union_data.sub_district.slug}_&_id=${union_data.sub_district.id}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {union_data.sub_district.name_bn} - উপজেলা।
                </Link>
              </p>


              <p className="flex gap-3">
                <span className="text-indigo-700 font-bold">শিরোনামঃ {" "}</span>{" "}
                {editInputName === union_data.title_en?<>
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
                {union_data.title_bn}। <button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=>{setEditInputName(union_data.title_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>


              <p className="flex gap-3">
                <span className="text-indigo-700 font-bold">বর্ণনাঃ {" "}</span>{" "}
                {editInputName === union_data.description_en? <>
                <textarea required onChange={(val:any)=>setDescriptionValue(val.target.value)} value={descriptionValue} className="w-96 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button className="relative hover:-top-1" onClick={()=>handleSubmit()}>
                  <Check className="w-10"/>
                </button>
                <button className="relative hover:-top-1" onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                  <X className="w-10"/>
                </button>
              </>:<>
                {union_data.description_bn}। <button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=> {setEditInputName(union_data.description_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>


              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">গ্রাম সমূহঃ {" "}</span> {" "}
                {union_data.village.map(
                  (vil: any, idx: number) => (
                    <span
                      key={vil.slug}
                      className="text-indigo-600 underline decoration-[1.5px] underline-offset-4"
                    >
                      <Link
                        to={`/docs/bn/${union_data.sub_district.district.division.slug}/${union_data.sub_district.district.slug}/${union_data.sub_district.slug}/${union_data.slug}/vill=${vil.slug}_&_id=${vil.id}`}
                        prefetch="intent"
                      >
                        {vil.name_bn}
                      </Link>
                      {idx < union_data.village.length - 1 && ","}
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
                                ERROR - Sub District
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