import { ActionFunction, LoaderFunction } from "@remix-run/node";
import { Link, redirect, useActionData, useFetcher, useFetchers, useLoaderData, useSubmit } from "@remix-run/react";
import prisma from "~/db.server";
import { NotFound } from "~/routes/component/component";
import { Edit, Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import slugify from "slugify";


export const action: ActionFunction = async ({request}) => {
  const form_data = await request.formData();
  const division_id = form_data.get("division_id") as string;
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

  const if_match = await prisma.division.findFirst({
    where: {
      name_bn: name_bn,
    }
  })

  if(if_match && parseInt(division_id) !== if_match.id){
    return {error:true, errorMessages:"এই নামটি ইতিমধ্যে নেওয়া হয়েছে।"}
  }
  else{
    await prisma.division.update({
      where:{
        id:parseInt(division_id),
      },
      data: {
        name_bn: name_bn,
        title_bn: title_bn,
        description_bn:description_bn
      }
    })
    return redirect(`/docs/bn/${slug}`);
  }
}

export const loader: LoaderFunction = async ({ params }) => {
  const {division} = params;

  const division_data = await prisma.division.findUnique({
    where: {
      slug: division,
    },
    include: {
      districts: true,
    },
  });

  return { division_data };
};

export default function Division_BD() {
  const { division_data } = useLoaderData<typeof loader>();
  const submit = useSubmit();

    const data = useActionData<typeof action>();
    const [error, setError] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string>("");
    useEffect(()=>{
      setError(data?.error);
      setErrorMessage(data?.errorMessages);
    },[data])

  const [editInputName, setEditInputName] = useState<string|null>();
  const [editButtonHidden, setEditButtonHidden] = useState<boolean>(false);
  const [nameValue, setNameValue] = useState<string|"">(division_data?division_data.name_bn:"");
  const [titleValue, setTitleValue] = useState<string|"">(division_data?division_data.title_bn:"");
  const [descriptionValue, setDescriptionValue] = useState<string|"">(division_data?division_data.description_bn:"");

  const division_update_data = {
    division_id:division_data?.id,
    name_bn:nameValue,
    title_bn:titleValue,
    description_bn:descriptionValue
  }

  const handleSubmit = ()=>{
    submit(division_update_data, {method:"POST"});
    setEditInputName("");
    setEditButtonHidden(false)
  }

  return (
    <>
    {division_data?<>
    <div className="min-h-screen min-w-[1200px] py-4 px-4">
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
              বাতিল করুন
            </button>
                </div>
          </div>
        </div>
      )}

      {/* Header */}
      <section className="flex flex-col items-center text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
          স্বাগতম {division_data.name_bn} - বিভাগে
        </h1>
        <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          এখানে আপনি বিভাগের বিস্তারিত দেখতে পাবেন।
        </p>
        <hr className="mt-4 h-[2px] w-full max-w-[600px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 border-0 rounded-full shadow-md" />
      </section>

      {/* --------------Division Card-------------- */}
      <div className="flex justify-center mb-16">
        <div className="relative w-[900px] h-80 bg-white p-4 flex flex-col shadow-md rounded-2xl group shadow-indigo-400">
          {/* Header Box */}
          <div className="relative w-[460px] h-[90px] -top-[20%] left-4 rounded-[15px] bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-6 flex flex-col justify-between shadow-md">
            <div className="flex items-center justify-between">
              {/* Logo + Title */}
              <div className="flex items-center space-x-3">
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
                <h2 className="text-2xl font-semibold tracking-wide">
                  {division_data.name_bn} - বিভাগে
                </h2>
              </div>

              {/* Arrow Icon */}
              <div className="flex items-center">
                <svg
                  className="w-6 h-6 text-whit"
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
          </div>

          {/* Hidden Content */}
          <div className="relative -top-[65px] px-5 py-6 mt-4 bg-white rounded-xl text-[#111] space-y-4">
            {/* Title */}
            <h3 className=""></h3>

            <p className="flex gap-3">
              <strong className="font-bold text-indigo-700">
                {" "}
                বিভাগে নামঃ {" "}
              </strong>{" "}
              {editInputName === division_data.name_en ?<>
              <div className="flex">
                <div className="flex flex-col space-y-1">
                  <input required onChange={(val:any)=>setNameValue(val.target.value)} type='text' value={nameValue} className="w-28 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                  {error && (
                    <p className="text-sm text-red-500">{error}</p>
                  )}
                </div>
                <button onClick={()=>handleSubmit()}>
                  <Check className="w-10"/>
                </button>
                <button onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                  <X className="w-10"/>
                </button>
              </div>
              </>:<>
              {division_data.name_bn} - বিভাগে। <button hidden={editButtonHidden} onClick={()=>{setEditInputName(division_data.name_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
              </>}
            </p>


            <p className="flex gap-3">
              <strong className="font-bold text-indigo-700">
                {" "}
                শিরোনাম নামঃ {" "}
              </strong>{" "}
              {editInputName === division_data.title_en?<>
                <input required onChange={(val:any)=>setTitleValue(val.target.value)} type='text' value={titleValue} className="w-60 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button  onClick={()=>handleSubmit()}>
                  <Check className="w-10"/>
                </button>
                <button onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                  <X className="w-10"/>
                </button>
              </>:<>
              {division_data.title_bn} ।{" "} <button hidden={editButtonHidden} onClick={()=>{setEditInputName(division_data.title_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
              </>}
            </p>


            <p className="flex gap-3">
              <strong className="font-bold text-indigo-700">
                {" "}
                বর্ণনাঃ {" "}
              </strong>{" "}
              {editInputName === division_data.description_en? <>
                <input required onChange={(val:any)=>setDescriptionValue(val.target.value)} type='text' value={descriptionValue} className="w-96 border border-gray-300 px-3 py-1 rounded-md text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button  onClick={()=>handleSubmit()}>
                  <Check className="w-10"/>
                </button>
                <button onClick={()=>{setEditInputName(""); setEditButtonHidden(false)}}>
                  <X className="w-10"/>
                </button>
              </>:<>
              {division_data.description_bn} ।{" "} <button hidden={editButtonHidden} onClick={()=> {setEditInputName(division_data.description_en); setEditButtonHidden(true)}}><Edit className="w-4" /></button>
              </>}
            </p>


            <p>
              <strong className="font-bold text-indigo-700">
                জেলাসমূহ নামঃ {" "}
              </strong>

              {division_data.districts.map((district: any, idx: number) => (
                <span key={district.slug} className="inline-block mr-2">
                  <Link
                    prefetch="intent"
                    to={`/docs/bn/${division_data.slug}/distirct=${district.slug}_&_id=${district.id}`}
                    className="underline text-indigo-600 decoration-indigo-500 decoration-1 relative inline-block"
                  >
                    {district.name_bn}
                    <span className="block h-[2px] bg-blue-400 scale-x-0 hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </Link>
                  {idx < division_data.districts.length - 1 && (
                    <span className="text-gray-500">,</span>
                  )}
                </span>
              ))}
              <span className="text-gray-500">।</span>
            </p>
          </div>
        </div>
      </div>

      <div className="pb-80"></div>
    </div>
    </>:<>
    <div className="min-h-screen min-w-[1200px] py-4 px-4">
      {/* Header */}
      <section className="flex flex-col items-center text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
          স্বাগতম ERROR - বিভাগে
        </h1>
        <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          এখানে আপনি বিভাগের বিস্তারিত দেখতে পাবেন।
        </p>
        <hr className="mt-4 h-[2px] w-full max-w-[600px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 border-0 rounded-full shadow-md" />
      </section>

      {/* --------------Division Card-------------- */}
      <div className="flex justify-center mb-16">
        <div className="relative w-[900px] h-72 bg-white p-4 flex flex-col shadow-md rounded-2xl group shadow-indigo-400">
          {/* Header Box */}
          <div className="relative w-[360px] h-[90px] -top-[20%] left-4 rounded-[15px] bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-6 flex flex-col justify-between shadow-md">
            <div className="flex items-center justify-between">
              {/* Logo + Title */}
              <div className="flex items-center space-x-3">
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
                <h2 className="text-2xl font-semibold tracking-wide">
                  ERROR - বিভাগে
                </h2>
              </div>

              {/* Arrow Icon */}
              <div className="flex items-center">
                <svg
                  className="w-6 h-6 text-whit"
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
          </div>

          <NotFound/>
        </div>
      </div>

      <div className="pb-80"></div>
    </div>
    </>}
    </>
  );
}
