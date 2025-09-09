import { ActionFunction } from "@remix-run/node";
import { LoaderFunction } from "@remix-run/node";
import { Link, redirect, useActionData, useLoaderData, useSubmit } from "@remix-run/react";
import { Check, Edit, X } from "lucide-react";
import { useEffect, useState } from "react";
import slugify from "slugify";
import prisma from "~/db.server";
import { NotFound } from "~/routes/component/component";

export const action:ActionFunction = async ({request})=>{
    const form_data = await request.formData();
    const division_id = form_data.get("division_id") as string;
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

    const if_match = await prisma.division.findFirst({
      where: {
        name_en: name_en,
      }
    }) 

    if(if_match && parseInt(division_id) !== if_match.id){
      return {error:true, errorMessages:"This name is already takken"}
    }
    else{
    await prisma.division.update({
      where:{
        id:parseInt(division_id),
      },
      data: {
        name_en: name_en,
        title_en: title_en,
        description_en:description_en,
        slug: slug,
      }
    })

  return redirect(`/docs/en/${slug}`);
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
  const [nameValue, setNameValue] = useState<string|"">(division_data?division_data.name_en:"");
  const [titleValue, setTitleValue] = useState<string|"">(division_data?division_data.title_en:"");
  const [descriptionValue, setDescriptionValue] = useState<string|"">(division_data?division_data.description_en:"");

  const division_update_data = {
    division_id:division_data?.id,
    name_en:nameValue,
    title_en:titleValue,
    description_en:descriptionValue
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
              Discard
            </button>
                </div>
          </div>
        </div>
      )}

        {/* Header */}
        <section className="flex flex-col items-center text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            Welcome {division_data.name_en} - Division
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
            Here you can view the details of the division.
          </p>
          <hr className="mt-4 h-[2px] w-full max-w-[600px] bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 border-0 rounded-full shadow-md" />
        </section>

        {/* --------------Division Card-------------- */}
        <div className="flex justify-center px-4 mb-16">
          <div className="relative w-full max-w-5xl bg-white p-4 rounded-2xl shadow-indigo-400 shadow-md group">
            {/* Header */}
            <div className="relative w-full max-w-xl h-[90px] -top-10 left-4 bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-xl px-6 py-4 flex justify-between items-center shadow-md">
              <div className="flex items-center gap-3">
                <div className="bg-white text-indigo-600 p-2 rounded-full">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11c0 .341-.034.675-.1 1H7a5 5 0 0110 0h-4.9c-.066-.325-.1-.659-.1-1z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 11v10m-4-4h8" />
                  </svg>
                </div>
                <h2 className="text-2xl font-semibold tracking-wide">{division_data.name_en} - Division</h2>
              </div>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>

            {/* Content */}
            <div className="bg-white rounded-xl px-6 py-2 text-[#111] space-y-6">
              {/* Name */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold">Division Name:</span>
                {editInputName === division_data.name_en ? (
                  <>
                    <input
                      required
                      type="text"
                      value={nameValue}
                      onChange={(e) => setNameValue(e.target.value)}
                      className="px-3 py-1 border rounded-md shadow-sm w-60 text-sm"
                    />
                    <button onClick={handleSubmit}><Check className="w-5 h-5 text-green-600" /></button>
                    <button onClick={() => { setEditInputName(""); setEditButtonHidden(false); }}>
                      <X className="w-5 h-5 text-red-500" />
                    </button>
                  </>
                ) : (
                  <>
                    {division_data.name_en}
                    {!editButtonHidden && (
                      <button onClick={() => { setEditInputName(division_data.name_en); setEditButtonHidden(true); }}>
                        <Edit className="w-4 h-4 text-gray-500" />
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Title */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold">Title:</span>
                {editInputName === division_data.title_en ? (
                  <>
                    <input
                      required
                      type="text"
                      value={titleValue}
                      onChange={(e) => setTitleValue(e.target.value)}
                      className="px-3 py-1 border rounded-md shadow-sm w-60 text-sm"
                    />
                    <button onClick={handleSubmit}><Check className="w-5 h-5 text-green-600" /></button>
                    <button onClick={() => { setEditInputName(""); setEditButtonHidden(false); }}>
                      <X className="w-5 h-5 text-red-500" />
                    </button>
                  </>
                ) : (
                  <>
                    {division_data.title_en}
                    {!editButtonHidden && (
                      <button onClick={() => { setEditInputName(division_data.title_en); setEditButtonHidden(true); }}>
                        <Edit className="w-4 h-4 text-gray-500" />
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Description */}
              <div className="flex gap-2">
                <span className="font-bold">Details:</span>
                {editInputName === division_data.description_en ? (
                  <>
                    <textarea
                      required
                      value={descriptionValue}
                      onChange={(e) => setDescriptionValue(e.target.value)}
                      className="w-full px-3 py-2 border rounded-md text-sm shadow-sm"
                    />
                    <div className="flex gap-2">
                      <button onClick={handleSubmit}><Check className="w-5 h-5 text-green-600" /></button>
                      <button onClick={() => { setEditInputName(""); setEditButtonHidden(false); }}>
                        <X className="w-5 h-5 text-red-500" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex items-start gap-2">
                    {division_data.description_en}
                    {!editButtonHidden && (
                      <button onClick={() => { setEditInputName(division_data.description_en); setEditButtonHidden(true); }}>
                        <Edit className="w-4 h-4 text-gray-500" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Districts */}
              <div className="flex gap-2">
                <span className="font-bold">Districts:</span>
                <div className="flex flex-wrap items-center gap-1">
                  {division_data.districts.map((district: any, idx: number) => (
                    <span key={district.slug} className="inline-flex items-center">
                      <Link
                        to={`/docs/en/${division_data.slug}/distirct=${district.slug}_&_id=${district.id}`}
                        className="underline text-indigo-600 hover:text-indigo-800 decoration-indigo-500 decoration-1"
                      >
                        {district.name_en}
                      </Link>
                      {idx < division_data.districts.length - 1 && <span className="text-gray-500 ml-1">,</span>}
                    </span>
                  ))}
                </div>
              </div>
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
          Welcome ERROR - Division
        </h1>
        <p className="text-lg md:text-xl max-w-2xl text-gray-700">
          Here you can view the details of ERROR division.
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
                  ERROR - Division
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
