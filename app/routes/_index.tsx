import type { LoaderFunction, MetaFunction } from "@remix-run/node";
import { json, useLocation, useNavigate } from "@remix-run/react";
import { useEffect } from "react";

export const meta: MetaFunction = () => {
  return [
    { title: "New Remix App" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};


export default function Index() {
    const navigate = useNavigate();
  
    const url = useLocation();
  
    useEffect(() => {
      const match = document.cookie.match(/(^| )lang=([^;]+)/);
      const lang = match ? match[2] : "en";
    
      if (lang === "en") {
        navigate("/docs/en/dhaka");
      } else if (lang === "bn") {
        navigate("/docs/bn/dhaka");
      }
      else{
        navigate("/docs/bn/dhaka");
      }
    }, [url]);


  return (
    <>
     <h1>This is your index page</h1>
    </>
  );
}
