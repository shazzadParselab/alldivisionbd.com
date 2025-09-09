import { Outlet, useLoaderData, useLocation } from "@remix-run/react";
import { Sidebar, Navbar, SidebarNew } from "../component/component";
import prisma from "~/db.server";
import { useEffect, useState } from "react";

export const loader = async () => {
  const all_division = await prisma.division.findMany({
  include: {
    districts: {
        include: {
          sub_districts:{
            include: {
                union: {
                  include: {
                    village: true
                  }
                }
              }
            }
          }
        },
      }
    });
    const all_distrct = await prisma.district.findMany()
    const all_sub_district = await prisma.subDistrict.findMany()
    const all_union = await prisma.union.findMany()
  return {all_division, all_distrct, all_sub_district, all_union};
}




export default function DocsPage () {
  const { all_division } = useLoaderData<typeof loader>();

  const [language, setLanguage] = useState("en");
  const url = useLocation();



  useEffect(() => {
    const langFromUrl = url.pathname.split("/")[2];
    if(langFromUrl === "en" || langFromUrl === "bn") {
      setLanguage(langFromUrl);
    }else{
      const match = document.cookie.match(/(^| )lang=([^;]+)/);
      const langFromCookie = match ? match[2] : "en";
      setLanguage(langFromCookie);
    }
  }, [url.pathname, language]);


    return (<>
      {/** ------------------navbar---------------- */}
      <Navbar language={language}/>
      {/** ----------------side bar--------------------- */}
      <div className="flex">
        <Sidebar all_division={all_division} language={language}/>
        <img src="" alt={<p>asfadasda</p> as any} />
        <Outlet/>  
      </div>
    </>
    );
};
