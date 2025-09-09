import { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import prisma from "~/db.server";
import { NotFound } from "~/routes/component/component";

export const loader: LoaderFunction = async ({ params }) => {
  const {division, district} = params;
  const id = district?.split("_").pop()?.split("=").pop();

  const district_data = await prisma.district.findUnique({
    where: {
      id: parseInt(id as any),
      division:{
        slug: division
      },
    },
    include: {
      sub_districts: true,
      division: true,
      city_corporations:true
    },
  });
  return { district_data };
};

export default function District_BD() {
  const { district_data } = useLoaderData<typeof loader>();
  return (
    <>
    {district_data?<>
   
      <div className="min-w-[1200px] py-4 px-4">
        {/* Header */}
        <section className="flex flex-col items-center text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            স্বাগতম {district_data.name_bn} - জেলা
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
            এখানে আপনি জেলার বিস্তারিত দেখতে পাবেন।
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
                    {district_data.name_bn} - জেলা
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
                <span className="text-indigo-700 font-bold">জেলা নামঃ</span>{" "}
                {district_data.name_bn} - জেলা।
              </p>
              <p>
                <span className="text-indigo-700 font-bold">বিভাগে নামঃ</span>{" "}
               <Link to={`/docs/bn/${district_data.division.slug}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {district_data.division.name_bn} - বিভাগে।
               </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">শিরোনামঃ</span>{" "}
                {district_data.title_bn}।
              </p>
              <p>
                <span className="text-indigo-700 font-bold">বর্ণনাঃ</span>{" "}
                {district_data.description_bn}।
              </p>
              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">উপজেলা সমূহঃ</span>
                {district_data.sub_districts.map((sub_district: any, idx: number) => (
                  <span key={sub_district.slug} className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                    <Link to={`/docs/bn/${district_data.division.slug}/${district_data.slug}/sub_district=${sub_district.slug}_&_id=${sub_district.id}`} prefetch="intent">
                      {sub_district.name_bn}
                    </Link>{idx < district_data.sub_districts.length - 1 && ","}
                  </span>
                ))}
              </p>


              {district_data.city_corporations.length > 0 ?<>
              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">সিটি কর্পোরেশন সমূহঃ</span>
                {district_data.city_corporations.map((city_corporation: any, idx: number) => (
                  <span key={city_corporation.id} className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                    <Link to={`/docs/bn/${district_data.division.slug}/${district_data.slug}/citycorporation/city_corporation=${city_corporation.slug}_&_id=${city_corporation.id}`} prefetch="intent">
                      {city_corporation.name_bn}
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
            স্বাগতম ERROR - জেলা
          </h1>
          <p className="text-lg md:text-xl max-w-2xl text-gray-700">
            এখানে আপনি জেলার বিস্তারিত দেখতে পাবেন।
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
                    ERROR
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

        <div className="pb-80"></div>
      </div>



      </>}
    </>
  );
}
