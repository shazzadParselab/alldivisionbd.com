import { ActionFunction, redirect } from "@remix-run/node";
import { Form } from "@remix-run/react";
import slugify from "slugify";
import prisma from "~/db.server";
import { parse } from "cookie";


export const action: ActionFunction = async ({ request }) => {
  const formDate = await request.formData();
  const sub_district_name = formDate.get("sub_district_name") as string;
  const sub_district_title = formDate.get("sub_district_title") as string;
  const sub_district_details = formDate.get(
    "sub_district_description"
  ) as string;
  const district_id = formDate.get("district_id") as any;
  const sub_district_slug = slugify(sub_district_name, {
    lower: true,
    strict: true,
    replacement: "-",
    trim: true,
    remove: /[^\w\s-]/g,
  });

  const sub_district_data = {
    district_id: parseInt(district_id),
    slug: sub_district_slug,
    name_en: sub_district_name,
    name_bn: sub_district_name,
    title_en: sub_district_title,
    title_bn: sub_district_title,
    subtitle_en: sub_district_title,
    subtitle_bn: sub_district_title,
    description_en: sub_district_details,
    description_bn: sub_district_details,
  };

  await prisma.subDistrict.create({
    data: sub_district_data,
  });

  const district = await prisma.district.findUnique({
    where: {
      id: parseInt(district_id),
    },
    include: {
      division: true,
    },
  });

  const cookieHeader = request.headers.get("Cookie");
  const cookies = parse(cookieHeader || "");
  const lang = cookies.lang || "en";
  return redirect(
    `/docs/${lang}/${district?.division.slug}/${district?.slug}/${sub_district_slug}`
  );
};



export default function CreateSubDivision() {
  return (
    <>
      <Form
        method="post"
        className="flex flex-col items-center justify-center h-screen bg-gray-100"
      >
        <h1>this is create Sub district page</h1>
        <button
          type="submit"
          className="h-[50px] w-[250px] px-6 py-2 bg-blue-300 text-black rounded shadow-sm"
        >
          Click to create Sub district
        </button>
      </Form>
    </>
  );
}
