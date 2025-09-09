import { useEffect, useState } from "react";
import {
  MagnifyingGlassIcon,
  ChevronDownIcon,
  HomeIcon,
  PlusIcon,

} from "@heroicons/react/24/solid";
import { Form, Link, NavLink, useLoaderData, useLocation, useNavigate } from "@remix-run/react";
import { LoaderFunction } from "@remix-run/node";


export const loader: LoaderFunction = async () => {
  const all_division_data_i_pass = "all_division_data_i_pass" 

  return { all_division_data_i_pass };
};

export function Sidebar(data: any) {
  const { all_division, language } = data;

  const [dropdownOpen, setDropdownOpen] = useState<string | null>(all_division.name_en);

  return (
    <>
      <div className="min-h-screen w-[260px] p-4 shadow-xl shadow-gray-300">
        {/* Search Box */}
        <div className="flex items-center bg-white border border-gray-300 px-3 py-2 rounded">
          <MagnifyingGlassIcon className="h-4 w-4 text-gray-600" />
          <input
            type="text"
            placeholder="Search"
            className="ml-2 w-full bg-transparent text-sm focus:outline-none text-gray-800"
          />
        </div>

        {/* Dropdown */}
        <div className="mt-6 space-y-3">
          {all_division?.map((division: any) => (
            <div key={division.id} className="bg-white rounded shadow-sm">
              <NavLink
                prefetch="intent"
                to={`/docs/${language}/${division.slug}`}
                className={({ isActive, isPending }) => {
                  return `flex items-center justify-between px-4 py-2 rounded-lg transition-colors duration-300 transform 
                    ${
                      isActive
                        ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                        : "text-gray-600 dark:text-gray-200"
                    } 
                    ${
                      isPending
                        ? "opacity-50"
                        : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                    }`;
                }}
                onClick={() =>
                  setDropdownOpen(
                    dropdownOpen === division.slug ? null : division.slug
                  )
                }
              >
                <span className="text-sm font-semibold text-gray-700">
                  {language === "en" ? division.name_en : division.name_bn} -{" "}
                  <span className="inline-block bg-indigo-400 text-white text-xs font-semibold px-1 rounded">
                    {language === "en" ? "Division" : "বিভাগ"}
                  </span>
                </span>
                <ChevronDownIcon
                  className={`h-4 w-4 text-gray-600 transform transition-transform ${
                    dropdownOpen === division.slug ? "rotate-180" : ""
                  }`}
                />
              </NavLink>

              {dropdownOpen === division.slug && (
                <div className="bg-gray-50 px-6 py-2 space-y-2 text-sm text-gray-600 rounded-b border-t border-gray-200">
                  {division.districts.map((district: any) => (
                    <NavLink
                      prefetch="intent"
                      to={`/docs/${language}/${division.slug}/disctrict=${district.slug}_&_id=${district.id}`}
                      key={district.id}
                      className={({ isActive, isPending }) =>
                        `block hover:bg-gray-200 px-2 py-1 rounded cursor-pointer transition 
                            ${
                              isActive
                                ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                                : "text-gray-600 dark:text-gray-200"
                            } 
                            ${
                              isPending
                                ? "opacity-50"
                                : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                            }`
                      }
                      
                    >
                      {language === "en" ? district.name_en : district.name_bn}{" "}
                      -{" "}
                      <span className="inline-block bg-emerald-500 text-white text-[9px] font-semibold px-1 rounded">
                        {language === "en" ? "District" : " জেলা"}
                      </span>
                    </NavLink>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function Navbar(language: any) {
  const navigate = useNavigate();
  const [languages, setLanguage] = useState(language.language || "en");
  const url = useLocation();

  const {all_division, all_distrct, all_sub_district, all_union} = useLoaderData<typeof loader>()

  useEffect(() => {
    const match = document.cookie.match(/(^| )lang=([^;]+)/);
    const langFromCookie = match ? match[2] : "en";
    setLanguage(langFromCookie);
  }, []);

  const handleLanguageChange = (e: any) => {
    const selectedLanguage = e.target.value;
    setLanguage(selectedLanguage);
    document.cookie = `lang=${selectedLanguage}; path=/; max-age=31536000`;

    const currentLang = url.pathname.split("/");

    const path = currentLang.slice(3, currentLang.length).join("/");
    const full_path = `/docs/${selectedLanguage}/${path}`;
    if (currentLang[2] !== selectedLanguage) {
      navigate(full_path);
    } else {
      navigate(url.pathname);
    }
  };



  const [divisionCreate, setDivisionCreate] = useState(false);
  const [districtCreate, setDistrictCreate] = useState(false);
  const [subDistrictCreate, setSubDistrictCreate] = useState(false);
  const [unionCreate, setUnionCreate] = useState(false);
  const [villageCreate, setVillageCreate] = useState(false);

  return (<>
    <nav className="bg-white shadow w-full px-8">
      <div className="md:h-16 h-auto mx-auto container flex items-center justify-between flex-wrap md:flex-nowrap py-4">
        {/* Left: Home */}
        <div className="flex items-center gap-2 text-indigo-600 font-semibold text-lg">
          <HomeIcon className="h-6 w-6" />
          <Link to="/" className="hover:text-indigo-700">
            Home
          </Link>
          <Link to="/news" className="text-green-400 hover:text-green-700">
            News
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {/* Action Buttons */}
          <button
            onClick={()=> setDivisionCreate(true)}          
            className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg flex items-center gap-2 text-sm shadow-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Create Division
          </button>

          <button
            onClick={()=> setDistrictCreate(true)}  
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg flex items-center gap-2 text-sm shadow-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Create District
          </button>

          <button
            onClick={()=> setSubDistrictCreate(true)}  
            className="px-4 py-2 bg-rose-500 hover:bg-rose-600 text-white rounded-lg flex items-center gap-2 text-sm shadow-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Create Sub_district
          </button>
          <button
            onClick={()=> setUnionCreate(true)}  
            className="px-4 py-2 bg-yellow-400 hover:bg-yellow-500 text-black font-bold rounded-lg flex items-center gap-2 text-sm shadow-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Create Union
          </button>
          <button
            onClick={()=> setVillageCreate(true)}  
            className="px-4 py-2 bg-black text-white font-bold rounded-lg flex items-center gap-2 text-sm shadow-sm"
          >
            <PlusIcon className="h-4 w-4" />
            Create Village
          </button>
        </div>

        {/* Language Select */}
        <div className="flex flex-wrap items-center gap-3 mt-4 md:mt-0">
          {/* Language Select */}
          <select
            className="px-3 py-2 border border-gray-300 text-sm rounded-lg bg-white text-gray-700 hover:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={languages}
            onChange={handleLanguageChange}
          >
            <option value="bn" disabled={language === "bn"}>
              বাংলা
            </option>
            <option value="en" disabled={language === "en"}>
              English
            </option>
          </select>
        </div>
      </div>
    </nav>

    {divisionCreate && (
          <Form onSubmit={() => setDivisionCreate(false)} method="post" action="/create-data/create-division">
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
            <div className="w-full max-w-lg p-6 mx-4 bg-white border border-gray-300 rounded-2xl shadow-xl relative">
              <button
                onClick={() => setDivisionCreate(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                aria-label="Close modal"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">Create Division</h2>

              <div className="space-y-4">
                <div>
                  <label htmlFor="division_name" className="block text-sm font-medium text-gray-700">Division Name</label>
                  <input
                    id="division_name"
                    name="division_name"
                    required
                    type="text"
                    placeholder="e.g. Dhaka"
                    className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div>
                  <label htmlFor="division_title" className="block text-sm font-medium text-gray-700">Division Title</label>
                  <input
                    id="division_title"
                    name="division_title"
                    required
                    type="text"
                    placeholder="e.g. Capital Division"
                    className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div>
                  <label htmlFor="division_discription" className="block text-sm font-medium text-gray-700">Description</label>
                  <textarea
                    id="division_discription"
                    name="division_discription"
                    required
                    rows={4}
                    placeholder="Write a short description..."
                    className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type='submit'
                  className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                >
                  Submit
                </button>
                <button
                  onClick={() => setDivisionCreate(false)}
                  className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300"
                >
                  Cancel
                </button>
              </div>
            </div>
        </div>
          </Form>
      )}

    {districtCreate && (
      <>
      <Form onSubmit={() => setDistrictCreate(false)} method="post" action="/create-data/create-district">
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="w-full max-w-lg p-6 mx-4 bg-white border border-gray-300 rounded-2xl shadow-xl relative">
            <button
              onClick={() => setDistrictCreate(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">Create District</h2>

            <div className="space-y-4">
            <label htmlFor="division_id" className="block text-sm font-medium text-gray-700 mb-1">
              Choose a Division
            </label>
            <select
              required
              name="division_id"
              id="division_id"
              className="block w-full px-4 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option disabled value="">-- Select a division --</option>
              {all_division.length > 0 &&
                all_division.map((div: any) => (
                  <option key={div.id} value={div.id}>
                    {div.name_en}
                  </option>
                ))}
            </select>
              <div>
                <label htmlFor="district_name" className="block text-sm font-medium text-gray-700">District Name</label>
                <input
                  id="district_name"
                  name="district_name"
                  required
                  type="text"
                  placeholder="e.g. Dhaka"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="district_title" className="block text-sm font-medium text-gray-700">District Title</label>
                <input
                  name="district_title"
                  id="district_title"
                  required
                  type="text"
                  placeholder="e.g. Capital Division"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="district_description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  id="district_description"
                  name="district_description"
                  required
                  rows={4}
                  placeholder="Write a short description..."
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                Submit
              </button>
              <button
                onClick={() => setDistrictCreate(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
        </Form>
        </>
      )}

    {subDistrictCreate && (
      <>
      <Form onSubmit={()=> setSubDistrictCreate(false)} method="post" action="/create-data/create-subdistrict">

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="w-full max-w-lg p-6 mx-4 bg-white border border-gray-300 rounded-2xl shadow-xl relative">
            <button
              onClick={() => setSubDistrictCreate(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">Create Sub-District</h2>

            <div className="space-y-4">

            <label htmlFor="district_id" className="block text-sm font-medium text-gray-700 mb-1">
              Choose a District
            </label>
            <select
              required
              name="district_id"
              id="district_id"
              className="block w-full px-4 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option disabled value="">-- Select a District --</option>
              {all_distrct.length > 0 &&
                all_distrct.map((div: any) => (
                  <option key={div.id} value={div.id}>
                    {div.name_en}
                  </option>
                ))}
            </select>

              <div>
                <label htmlFor="sub_district_name" className="block text-sm font-medium text-gray-700">Sub-District Name</label>
                <input
                  id="sub_district_name"
                  name="sub_district_name"
                  required
                  type="text"
                  placeholder="e.g. Dhaka"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="sub_district_title" className="block text-sm font-medium text-gray-700">Sub-District Title</label>
                <input
                  id="sub_district_title"
                  name="sub_district_title"
                  required
                  type="text"
                  placeholder="e.g. Capital Division"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="sub_district_description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  id="sub_district_description"
                  name="sub_district_description"
                  required
                  rows={4}
                  placeholder="Write a short description..."
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                Submit
              </button>
              <button
                onClick={() => setSubDistrictCreate(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Form>

        </>
      )}

    {unionCreate && (
      <>
      <Form onSubmit={()=> setUnionCreate(false)} method="post" action="/create-data/create-union">

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="w-full max-w-lg p-6 mx-4 bg-white border border-gray-300 rounded-2xl shadow-xl relative">
            <button
              onClick={() => setUnionCreate(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">Create Union</h2>

            <div className="space-y-4">
            <label htmlFor="sub_district_id" className="block text-sm font-medium text-gray-700 mb-1">
              Choose a Sub-District
            </label>
            <select
              required
              name="sub_district_id"
              id="sub_district_id"
              className="block w-full px-4 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option disabled value="">-- Select a Sub-District --</option>
              {all_sub_district.length > 0 &&
                all_sub_district.map((div: any) => (
                  <option key={div.id} value={div.id}>
                    {div.name_en}
                  </option>
                ))}
            </select>
              <div>
                <label htmlFor="union_name" className="block text-sm font-medium text-gray-700">Union Name</label>
                <input
                  id="union_name"
                  name="union_name"
                  required
                  type="text"
                  placeholder="e.g. Dhaka"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="union_title" className="block text-sm font-medium text-gray-700">Union Title</label>
                <input
                  name="union_title"
                  id="union_title"
                  required
                  type="text"
                  placeholder="e.g. Capital Division"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="union_description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  id="union_description"
                  name="union_description"
                  required
                  rows={4}
                  placeholder="Write a short description..."
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                Submit
              </button>
              <button
                onClick={() => setUnionCreate(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </Form>
        </>
      )}

    {villageCreate && (
      <>
      <Form onSubmit={()=> setVillageCreate(false)} method="post" action="/create-data/create-village">

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="w-full max-w-lg p-6 mx-4 bg-white border border-gray-300 rounded-2xl shadow-xl relative">
            <button
              onClick={() => setVillageCreate(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              aria-label="Close modal"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <h2 className="text-xl font-semibold text-center text-gray-800 mb-6">Create Village</h2>

            <div className="space-y-4">
            <label htmlFor="union_id" className="block text-sm font-medium text-gray-700 mb-1">
              Choose a Union
            </label>
            <select
              required
              name="union_id"
              id="union_id"
              className="block w-full px-4 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option disabled value="">-- Select a Union --</option>
              {all_union.length > 0 &&
                all_union.map((div: any) => (
                  <option key={div.id} value={div.id}>
                    {div.name_en}
                  </option>
                ))}
            </select>
              <div>
                <label htmlFor="village_name" className="block text-sm font-medium text-gray-700">Village Name</label>
                <input
                  id="village_name"
                  name="village_name"
                  required
                  type="text"
                  placeholder="e.g. Dhaka"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="village_title" className="block text-sm font-medium text-gray-700">Village Title</label>
                <input
                  id="village_title"
                  required
                  name="village_title"
                  type="text"
                  placeholder="e.g. Capital Division"
                  className="mt-1 w-full h-10 px-3 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>

              <div>
                <label htmlFor="village_description" className="block text-sm font-medium text-gray-700">Description</label>
                <textarea
                  id="village_description"
                  name="village_description"
                  required
                  rows={4}
                  placeholder="Write a short description..."
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                Submit
              </button>
              <button
                onClick={() => setVillageCreate(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>

        </Form>
      </>
      )}

    </>
  );
}

export function SidebarNew(data: any) {
  const { all_division } = data;
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <>
      {/* ------------------side bar------------------ */}
      <aside className="flex flex-col w-64 h-screen px-5 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700">
        <div className="flex flex-col justify-between flex-1 mt-6">
          <nav className="-mx-3 space-y-6 ">
            <div className="space-y-3 ">
              <NavLink
                prefetch="intent"
                to="/docs/guides"
                className={({ isActive, isPending }) =>
                  `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                  />
                </svg>

                <span className="mx-2 text-sm font-medium">Guides</span>
              </NavLink>

              <NavLink
                prefetch="intent"
                to="/docs/faq"
                className={({ isActive, isPending }) =>
                  `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                  />
                </svg>

                <span className="mx-2 text-sm font-medium">FAQ</span>
              </NavLink>

              <NavLink
                prefetch="intent"
                to="/docs/colorBoxes"
                className={({ isActive, isPending }) =>
                  `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                  />
                </svg>

                <span className="mx-2 text-sm font-medium">Color Box</span>
              </NavLink>

              <NavLink
                prefetch="intent"
                to="/docs/bangladesh"
                className={({ isActive, isPending }) =>
                  `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                }
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                  />
                </svg>

                <span className="mx-2 text-sm font-medium">Bangladesh</span>
              </NavLink>
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}


export function NotFound() {
  return (
    <main className="h-300px w-full rounded-lg flex flex-col justify-center items-center bg-indigo-400">
      <h1 className="text-9xl font-extrabold text-white tracking-widest">404</h1>
      <div className="flex gap-2 bg-[#2cacb6] px-2 text-sm rounded rotate-12 absolute">
       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
      </svg>
      Not Found
      </div>
    </main>
  );
}

