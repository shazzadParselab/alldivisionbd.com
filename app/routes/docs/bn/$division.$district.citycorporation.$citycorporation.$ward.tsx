import { LoaderFunction } from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import prisma from "~/db.server";


export const loader:LoaderFunction = async ({ params }) => {
  const {division, district ,citycorporation ,ward} = params;
  const id = ward?.split("_").pop()?.split("=").pop();

  const ward_data = await prisma.ward.findUnique({
    where: {
      id: parseInt(id as any),
      city_corporation:{
        slug: citycorporation,
        district:{
          slug:district,
          division:{
            slug:division
          }
        }
      },
    },
    include: {
      city_corporation: {
        include: {
          district: {
            include:{
                division:true
            }
          }
        },
      },
      mohollas:true
}});

  return { ward_data };
}


export default function Wards_BD() {
  const { ward_data } = useLoaderData<typeof loader>();
  return (
    <>
      <div className="min-w-[1200px] py-4 px-4">
        {/* Header */}
        <section className="flex flex-col items-center text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-indigo-700 mb-4 drop-shadow-md">
            স্বাগতম {ward_data.name_bn} - ইউনিয়ন পরিষদ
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
                    {ward_data.name_bn} - ইউনিয়ন পরিষদ।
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
                <span className="text-indigo-700 font-bold">ইউনিয়ন পরিষদের নামঃ {" "}</span>{" "}
                {ward_data.name_bn} - ইউনিয়ন পরিষদ।
              </p>
              <p>
                <span className="text-indigo-700 font-bold">বিভাগের নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${ward_data.city_corporation.district.division.slug}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {ward_data.city_corporation.district.division.name_bn} - বিভাগে।
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">জেলার নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${ward_data.city_corporation.district.division.slug}/${ward_data.city_corporation.district.slug}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {ward_data.city_corporation.district.name_bn} - জেলা।
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">উপজেলার নামঃ {" "}</span>{" "}
                <Link to={`/docs/bn/${ward_data.city_corporation.district.division.slug}/${ward_data.city_corporation.district.slug}/citycorporation/city_corporation=${ward_data.city_corporation.slug}_&_id=${ward_data.city_corporation.id}`} prefetch="intent" className="text-indigo-600 underline decoration-[1.5px] underline-offset-4">
                  {ward_data.city_corporation.name_bn} - উপজেলা।
                </Link>
              </p>
              <p>
                <span className="text-indigo-700 font-bold">শিরোনামঃ {" "}</span>{" "}
                {ward_data.title_bn}।
              </p>
              <p>
                <span className="text-indigo-700 font-bold">বর্ণনাঃ {" "}</span>{" "}
                {ward_data.description_bn}।
              </p>
              <p className="flex flex-wrap gap-2">
                <span className="text-indigo-700 font-bold">পাড়া সমূহঃ {" "}</span> {" "}
                {ward_data.mohollas.map(
                  (vil: any, idx: number) => (
                    <span
                      key={vil.slug}
                      className="text-indigo-600 underline decoration-[1.5px] underline-offset-4"
                    >
                      <Link
                        to={`/docs/bn/${ward_data.city_corporation.district.division.slug}/${ward_data.city_corporation.district.slug}/citycorporation/${ward_data.city_corporation.slug}/${ward_data.slug}/mohollas=${vil.slug}_&_id=${vil.id}`}
                        prefetch="intent"
                      >
                        {vil.name_bn}
                      </Link>
                      {idx < ward_data.mohollas.length - 1 && ","}
                    </span>
                  )
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="pb-80"></div>
      </div>
    </>
  );
}