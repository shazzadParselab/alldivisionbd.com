import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Link, redirect, useActionData, useLoaderData, useSubmit } from "@remix-run/react";
import { useState, useEffect } from "react";
import prisma from "~/db.server";
import { NotFound } from "~/routes/component/component";
import { Check, Edit, X } from "lucide-react";
import slugify from "slugify";


export const action:ActionFunction = async ({request})=>{
  const form_data = await request.formData();
  const district_id = form_data.get("district_id") as string;
  const name_en = form_data.get("name_en") as string;
  const title_en = form_data.get("title_en") as string;
  const description_en = form_data.get("description_en") as string;
  const slug = slugify(name_en, {
    lower: true,
    strict: true,
    replacement: "-",
    trim: true,
    remove: /[^\w\s-]/g,
  });

  const if_match = await prisma.district.findFirst({
    where: {
      name_en: name_en,
    }
  }) 

  if(if_match && parseInt(district_id) !== if_match.id){
    return {error:true, errorMessages:"This name is already takken"}
  }
  else{
  const new_data = await prisma.district.update({
    where:{
      id:parseInt(district_id),
    },
    data: {
      name_en: name_en,
      title_en: title_en,
      description_en:description_en,
      slug: slug,
    },
    include:{
      division:true
    }
  })

return redirect(`/docs/en/${new_data.division.slug}/district=${slug}_&_id=${district_id}`);
  }
}

export const loader: LoaderFunction = async ({ request, params }) => {
  const {division, district} = params;
  const id = district?.split("_").pop()?.split("=").pop();

  const district_data = await prisma.district.findUnique({
    where: {
      id: parseInt(id as any),
      division:{
        slug: division
      }
    },
    include: {
      sub_districts: true,
      division: true,
      city_corporations:true
    },
  });
  // console.log()
  return { district_data };
};

export default function District_BD() {
  const { district_data } = useLoaderData<typeof loader>();
  const data = useActionData<typeof action>();

    const [error, setError] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    useEffect(()=>{
      setError(data?.error);
      setErrorMessage(data?.errorMessages);
    },[data])
  
    const submit = useSubmit();
    const [editButtonHidden, setEditButtonHidden] = useState<boolean>(false);
  
    const [editInputName, setEditInputName] = useState<string|null>();
    const [nameValue, setNameValue] = useState<string|"">(district_data?district_data.name_en:"");
    const [titleValue, setTitleValue] = useState<string|"">(district_data?district_data.title_en:"");
    const [descriptionValue, setDescriptionValue] = useState<string|"">(district_data?district_data.description_en:"");
  
    const district_update_data = {
      district_id:district_data?.id,
      name_en:nameValue,
      title_en:titleValue,
      description_en:descriptionValue
    }
  
    const handleSubmit = ()=>{
      submit(district_update_data, {method:"POST"});
      setEditInputName("");
      setEditButtonHidden(false)
    }

  return (
    <>
    {district_data?<>
      <div className="min-w-[1200px] py-4 px-4">
      {error && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
          <div className="w-full max-w-xs rounded-xl bg-red-50 p-5 shadow-lg border border-red-300">
            <div className="flex items-start gap-3">
              <div className="text-red-600 text-2xl">❗</div>
              <div>
                <h3 className="text-lg font-semibold text-red-700">{errorMessage}</h3>
              </div>
            </div>
            <div className="flex justify-end">
            <button
              onClick={() => {
                setError(false);
                setErrorMessage("");
              }}
              className="mt-3 inline-flex items-center gap-2 rounded-md border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 transition"
            >
              <X/>
              Discard
            </button>
                </div>
          </div>
        </div>
      )}
        {/* Header */}
        <section className="flex flex-col items-center text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            Welcome {district_data.name_en} - District
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          Here you will find detailed information about the district.
          </p>
          <hr className="mt-4 h-[2px] w-full max-w-[600px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 border-0 rounded-full shadow-md" />
        </section>

        {/* --------------District Card-------------- */}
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
                    {district_data.name_en} - District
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
                <span className="text-indigo-700 font-bold">District Name:</span>{" "}
                {editInputName === district_data.name_en ?<>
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
                {district_data.name_en} - District.<button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=>{setEditInputName(district_data.name_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>

              <p>
                  <span className="text-indigo-700 font-bold">Division Name:</span>{" "}
                  <Link to={`/docs/en/${district_data.division.slug}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                    {district_data.division.name_en} - Division.
                  </Link>
              </p>

              <p className="flex gap-3">
                <span className="text-indigo-700 font-bold">Title : </span>{" "}
                {editInputName === district_data.title_en?<>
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
                {district_data.title_en}<button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=>{setEditInputName(district_data.title_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>

              <p className="flex gap-3">
                <span className="text-indigo-700 font-bold">Details : </span>{" "}
                {editInputName === district_data.description_en? <>
                <textarea required onChange={(val:any)=>setDescriptionValue(val.target.value)} value={descriptionValue} className="w-96 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button className="relative hover:-top-1" onClick={()=>handleSubmit()}>
                  <Check className="w-10"/>
                </button>
                <button className="relative hover:-top-1" onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                  <X className="w-10"/>
                </button>
              </>:<>
                {district_data.description_en}<button className="relative hover:-top-1" hidden={editButtonHidden} onClick={()=> {setEditInputName(district_data.description_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
                </>}
              </p>

              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">Sub_Districts : </span>
                {district_data.sub_districts.map((sub_district: any, idx: number) => (
                  <span key={sub_district.id} className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                    <Link to={`/docs/en/${district_data.division.slug}/${district_data.slug}/sub_district=${sub_district.slug}_&_id=${sub_district.id}`} prefetch="intent">
                      {sub_district.name_en}
                    </Link>{idx < district_data.sub_districts.length - 1 && ","}
                  </span>
                ))}
              </p>
              
              {district_data.city_corporations.length > 0 ?<>
              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">City Corporation : </span>
                {district_data.city_corporations.map((city_corporation: any, idx: number) => (
                  <span key={city_corporation.id} className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                    <Link to={`/docs/en/${district_data.division.slug}/${district_data.slug}/citycorporation/city_corporation=${city_corporation.slug}_&_id=${city_corporation.id}`} prefetch="intent">
                      {city_corporation.name_en}
                    </Link>{idx < district_data.city_corporations.length - 1 && ","}
                  </span>
                ))}
              </p>
              </>:<></>}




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
            Welcome ERROR - District
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          Here you will find detailed information about ERROR district.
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
                    ERROR - District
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

