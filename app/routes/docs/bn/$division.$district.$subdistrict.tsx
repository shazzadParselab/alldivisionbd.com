import { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import prisma from "~/db.server";
import { NotFound } from "~/routes/component/component";


export const loader:LoaderFunction = async ({ params }) => {
  const {division,district, subdistrict} = params;
  const id = subdistrict?.split("_").pop()?.split("=").pop();

  const sub_district_data = await prisma.subDistrict.findUnique({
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
      union:true
    }
  });
  return { sub_district_data };
}


export default function Sub_District_BD() {
  const { sub_district_data } = useLoaderData<typeof loader>();
  return (
    <>
     {sub_district_data?<>

      <div className="min-w-[1200px] py-4 px-4">
        {/* Header */}
        <section className="flex flex-col items-center text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            স্বাগতম {sub_district_data.name_bn} - উপজেলা
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
            এখানে আপনি উপজেলা বিস্তারিত তথ্য পেতে পারেন।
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
                    {sub_district_data.name_bn} - উপজেলা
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
              <p>
                <span className="text-indigo-700 font-bold">উপজেলা নামঃ {" "}</span>{" "}
                {sub_district_data.name_bn} - উপজেলা।
              </p>
              <p>
                <span className="text-indigo-700 font-bold">বিভাগে নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${sub_district_data.district.division.slug}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {sub_district_data.district.division.name_bn} - বিভাগে।
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">জেলা নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${sub_district_data.district.division.slug}/district=${sub_district_data.district.slug}_&_id=${sub_district_data.district.id}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {sub_district_data.district.name_bn} - জেলা।
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">শিরোনামঃ {" "}</span>{" "}
                {sub_district_data.title_bn}।
              </p>
              <p>
                <span className="text-indigo-700 font-bold">বর্ণনাঃ {" "}</span>{" "}
                {sub_district_data.description_bn}।
              </p>

              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">ইউনিয়ন সমূহঃ {" "}</span> {" "}
                {sub_district_data.union.map(
                  (uni: any, idx: number) => (
                    <span
                      key={uni.slug}
                      className="text-indigo-600 underline decoration-[1.5px] underline-offset-4"
                    >
                      <Link
                        to={`/docs/bn/${sub_district_data.district.division.slug}/${sub_district_data.district.slug}/${sub_district_data.slug}/union=${uni.slug}_&_id=${uni.id}`}
                        prefetch="intent"
                      >
                        {uni.name_bn}
                      </Link>
                      {idx < sub_district_data.union.length - 1 && ","}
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