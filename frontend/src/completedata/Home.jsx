import axios from "axios";
import {
  ArrowDown,
  ArrowUp,
  Notebook,
  Pen,
  Search,
  Star,
  Store,
  X,
} from "lucide-react";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Cog,
  LayoutDashboard,
  Mail,
  MessageSquareLock,
  MessageSquareMore,
  Settings,
} from "lucide-react";

const Home = () => {
  const [value, setValue] = useState(45000);
  const [companydata, setCompany] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(false);
  const [locationmodel, setLocationsModel] = useState(false);
  const [location, setLocation] = useState("");
  const [jobType, setJobtype] = useState("Anytime");
  // const [fulltime, setFulltime] = useState();
  const [profilesend, setProfilesend] = useState(false);
  const [profile, setProfile] = useState("");
  const [profiledata, setProfiledata] = useState([]);
  const [fourcompany, setFourcompany] = useState([]);
  const[getvalue,setGetvalue]=useState('')

  useEffect(() => {
    if (locationmodel) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [locationmodel]);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [selected]);
  useEffect(() => {
    const fetchdata = async () => {
      let takedata = await axios.get("http://localhost:5555/api/companydata");
      setCompany(takedata.data);
    };
    fetchdata();
  }, []);
  const locationoff = () => {
    if (locationmodel == true || profilesend == true) {
      setLocationsModel(false);
      setProfilesend(false);
    }
  };
  const Profileimage = () => {
    setProfilesend(true);
  };
  useEffect(() => {
    if (profilesend) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [profilesend]);
  const handlechange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  const Saveprofiledata = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5555/api/profileimage", profile);
    setProfilesend(false);
    setProfilesend("");
  };

  useEffect(() => {
    datafetch();
  }, []);
  const datafetch = async () => {
    const response = await axios.get("http://localhost:5555/api/profilefind");
    setProfiledata(response.data[2]||{});
  };

  // useEffect is used to data automatic come in the this.state.
  useEffect(() => {
    companydatafetch();
    setGetvalue(jobType)
  }, [jobType]);

  const companydatafetch = async () => {
    const dataget = await axios.get("http://localhost:5555/api/namecompany");
    setFourcompany(dataget.data);
  };
  const hotJobsMock = [
    {
      logo: "https://cdn.worldvectorlogo.com/logos/burger-king-1.svg",
      role: "UX Designer",
      company: "Burger King",
      salary: "96,000",
      location: "Los Angels, US",
    },
    {
      logo: "https://cdn.worldvectorlogo.com/logos/beats-electronics.svg",
      role: "UX Designer",
      company: "Beats",
      salary: "86,000",
      location: "Florida, US",
    },
    {
      logo: "https://cdn.worldvectorlogo.com/logos/spotify-2.svg",
      role: "UX Designer L3",
      company: "Spotify",
      salary: "94,000",
      location: "Florida, US",
    },
  ];

  return (
    <>
      <div className={`w-20 min-h-160  border border-gray-200 bg-[#ffffff] `}>
        <Link to="/">
          <h1 className="h-8 ml-3 mt-7   bg-[#422ec7] rounded-sm  border-2 w-8">
            <LayoutDashboard className="  h-6 w-7   shadow-amber-50 shadow-2xl text-white" />
          </h1>
        </Link>
        <br></br>
        <Link to="/about">
          <Mail className="ml-4  mt-8 " />
        </Link>
        <Link className="" to="/services">
          <h1 className="h-8 ml-3 mt-7   bg-[#422ec7] rounded-sm  border-2 w-8">
            <MessageSquareMore className=" h-6 w-7   shadow-amber-50 shadow-2xl text-white" />
          </h1>
        </Link>
        <br></br>
        <Link to="/">
          <MessageSquareLock className="ml-4 mt-10 h-5 w-5  inline-block " />
        </Link>
        <br></br>
        <div className="border-t-1 border-gray-400 mt-47">
          <Link to="/settings">
            <Settings className="ml-4 mt-15 h-5 w-5  inline-block" />
          </Link>
          <br></br>
          <Link to="/about">
            <Cog className="ml-4 mt-15 h-5 w-5  inline-block" />
          </Link>
        </div>
      </div>

      <div
        onClick={locationoff}
        className={`border border-gray-200  h-220 ml-16 mt-[-640px] flex items-start ${
          selected ? "bg-white" : "bg-white"
        } `}
      >
        <div className="flex">
          <div className="border border-gray-300 w-95">
            <div className="text-[#b3b3b5] pt-6 pl-6">
              Search Jobs From Top Companies
            </div>
            <div className="font-bold  pl-6">Find Matching Jobs</div>
            <div className="flex border border-gray-300 w-65 h-9 rounded-md ml-5 mt-5">
              <Search className="w-5 h-5 mt-2 ml-2 text-[#cacacc]" />
              <input
                value={search}
                className="w-full outline-none pl-2 text-gray-500"
                type="search"
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Add a role or comany or type"
              />
            </div>
            <div className="border-b-4  border-gray-300 h-35 grid grid-cols-3 w-80">
              {companydata.length > 0 ? (
                companydata
                  .filter((item) =>
                    jobType === "Anytime"
                      ? item.location
                          .toLowerCase()
                          .includes(location.toLowerCase()) &&
                        item.salary > value &&
                        item.company
                          .toLowerCase()
                          .includes(search.toLowerCase())
                      : item.type.toLowerCase() == jobType.toLowerCase() &&
                        item.location
                          .toLowerCase()
                          .includes(location.toLowerCase()) &&
                        item.salary > value &&
                        item.company
                          .toLowerCase()
                          .includes(search.toLowerCase())
                  )
                  .map((item, i) => {
                    return (
                      <div
                        onClick={() => setSelected(item)}
                        className=" border border-gray-300 flex-wrap   text-gray-600 bg-[#ebf2fc] rounded-2xl h-7 w-24 text-center m-5 "
                        key={i}
                      >
                        <h1 className=" ">{item.company}</h1>
                      </div>
                    );
                  })
              ) : (
                <div>Company Loading...</div>
              )}
            </div>
            {selected && (
              <div className=" w-80 h-65  rounded-2xl -mt-32 bg-white border-2 border-blue-400 backdrop-blur-sm ml-5 absolute">
                <button onClick={() => setSelected(false)}>
                  <X className="bg-blue-500 rounded-full text-white ml-70 mt-4 flex justify-end hover:bg-red-500" />
                </button>
                <div className="flex">
                  <div className=" flex border-b border-gray-300 w-70 ml-6 h-5">
                    <img
                      className="w-16 h-17 -ml-5  -mt-10"
                      src={selected.image}
                    />
                    <div className="text-3xl font-bold -mt-7  border-b-1 border-gray-300">
                      {" "}
                      {selected.company}
                    </div>
                  </div>
                </div>
                <div className="flex border-b-1 h-10 border-gray-300 w-70 ml-6">
                  <h1 className=" mt-2  text-gray-600 text-[20px]  w-23">
                    Role
                  </h1>
                  <div className="ml-3 mt-2  text-gray-600 text-[20px]   flex-shrink-0">
                    {selected.role}
                  </div>
                </div>
                <div className="flex border-b-1 h-8 border-gray-300 w-7- ml-6">
                  <h1 className=" text-gray-600 text-[20px]  w-23">Type</h1>
                  <div className=" ml-3  text-gray-600 text-[20px]">
                    {selected.type}
                  </div>
                </div>
                <div className="flex border-b-1 h-8 border-gray-300 w-70 ml-6">
                  <h1 className=" text-gray-600 text-[20px] w-23">Salary$</h1>
                  <div className="ml-3 text-gray-600 text-[20px]">
                    {selected.salary}
                  </div>
                </div>
                <div className="flex border-b-1 h-8 border-gray-300 w-70 ml-6">
                  <h1 className=" text-gray-600 text-[20px] w-23 ">Location</h1>
                  <div className="ml-3 text-gray-600 text-[20px]">
                    {selected.location}
                  </div>
                </div>
                <button className="border border-blue-200 h-8 bg-[#3f60d9] rounded-2xl mt-2 ml-6 w-65 hover:bg-[#0015b8] text-[#f4f7da]">
                  Apply
                </button>
              </div>
            )}
            <div className={`text-[#c9c9c9] ml-6 mt-5`}>
              <h1 className="text-gray-500">Salary Range</h1>
              <h2>{`The average listing price is $${value}`}</h2>
            </div>
            <input
              type="range"
              min="40000"
              max="300000"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="
    w-72 ml-5 mt-6 appearance-none 
    bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 
    h-2 rounded-full outline-none cursor-pointer
    transition-all duration-300
    accent-white
    [&::-webkit-slider-thumb]:appearance-none
    [&::-webkit-slider-thumb]:w-5
    [&::-webkit-slider-thumb]:h-5
    [&::-webkit-slider-thumb]:bg-white
    [&::-webkit-slider-thumb]:rounded-full
    [&::-webkit-slider-thumb]:shadow-md
    [&::-webkit-slider-thumb]:transition-all
    [&::-webkit-slider-thumb]:duration-300
    [&::-webkit-slider-thumb]:hover:scale-125
    [&::-webkit-slider-thumb]:hover:bg-blue-200
  "
            />
            <div className=" pl-6 pt-7 border-b-1 border-gray-300 h-20 flex">
              <h1 className="text-gray-400">Experience Level</h1>
              <h1 className="pl-6">Entry Level,Mid Le...</h1>
              <Pen className="h-4 w-4 text-[#6c68ba] mt-1 ml-7  " />
            </div>

            <div className=" pl-6 pt-7 border-b-1 border-gray-300 h-20 flex">
              <h1 className="text-gray-400">Location</h1>
              <h1 className="ml-6 w-49">Job Angels,Son Jose,San F...</h1>
              <Pen
                onClick={() => setLocationsModel(true)}
                className="h-4 w-4 text-[#6c68ba] mt-1 ml-7 "
              />
            </div>
            {locationmodel && (
              <div className="rounded-sm h-15 w-52 ml-24 -mt-18  backdrop-blur-sm bg-gray-100 absolute ">
                <button>
                  <X
                    className="ml-44 h-4 w-4 bg-[#7160e1] hover:bg-red-500 shadow-2xs text-white rounded-full"
                    onClick={() => setLocationsModel(false)}
                  />
                </button>
                <input
                  onClick={(e) => e.stopPropagation()}
                  value={location}
                  className="h-7 w-46 ml-2 outline-none border border-gray-400 rounded-md"
                  type="search"
                  placeholder="Job Search Location"
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            )}
            <h1 className="text-gray-500  pl-6">Job Types</h1>
            <div className=" w-67 flex ml-2 justify-around relative mt-4">
              <button
                value="AnyTime"
                onClick={() => setJobtype("Anytime")}
                className={`border border-gray-200 w-14 rounded-2xl text-center text-gray-600  hover:bg-[#3f28d4] hover:text-white ${
                  getvalue == "Anytime"
                    ? "bg-[#3f28d4] text-white"
                    : "bg-[#e6e7eb]"
                } `}
              >
                Any
              </button>
              <button
                onClick={() => setJobtype("Full-Time")}
                className={`border border-gray-200 w-18 rounded-2xl text-center text-gray-600  hover:bg-[#3f28d4] hover:text-white ${
                  getvalue == "Full-Time"
                    ? "bg-[#3f28d4] text-white"
                    : "bg-[#e6e7eb]"
                }`}
              >
                Full-Time
              </button>
              <button
                onClick={() => setJobtype("Contract")}
                className={`border border-gray-200 w-18 rounded-2xl text-center text-gray-600  hover:bg-[#3f28d4] hover:text-white ${
                  getvalue == "Contract"
                    ? "bg-[#3f28d4] text-white"
                    : "bg-[#e6e7eb]"
                } `}
              >
                Contract
              </button>
            </div>
            {/* Upgrade to Pro Card (New Element to match UI) */}
            <div className="mt-8 p-4 rounded-xl w-80 ml-4  bg-gradient-to-r from-purple-600 to-pink-500 shadow-xl text-white">
              <div className="flex items-center mb-2">
                <Star className="w-5 h-5 mr-2" fill="white" stroke="none" />
                <h3 className="font-semibold text-lg">Upgrade to pro</h3>
              </div>
              <p className="text-xs text-purple-200 mb-3">
                For premium benefits
              </p>
              <button className="w-full py-1.5 rounded-lg bg-white text-purple-600 font-bold hover:bg-gray-100 transition-colors">
                Upgrade
              </button>
            </div>
           
          </div>
          <div className=" h-220 min-w-240 bg-[#f7f7f7]">
            <div className=" flex mt-5">
              <div className=" min-w-80  h-20 ml-10">
                <h1 className="text-gray-500">Welcome to job Train!</h1>
                <h1 className="flex text-2xl font-bold">
                  Discover Jobs
                  <img className="w-8 h-8" src="./fire.png" />
                </h1>
              </div>
              <div className="h-20 min-w-92 ml-57 flex ">
                <div className="flex border border-gray-300 w-60 h-9 rounded-md  mt-2">
                  <Search className="w-5 h-5 mt-2 ml-2 text-[#cacacc] bg-[#f0f0f2]" />
                  <input
                    className="w-full outline-none pl-2 text-gray-500"
                    type="search"
                    placeholder="Search the Job position"
                  />
                </div>
                <h1 className="flex border border-gray-300 h-8 w-10 mt-2 ml-3  rounded-md ">
                  <ArrowUp className="h-5 w-5 text-gray-500 mt-1" />
                  <ArrowDown className="h-5 w-5 text-gray-500 mt-1" />
                </h1>
                <h1 onClick={Profileimage}>
                  <img
                    className="w-10d h-8 mt-2 ml-2 rounded-md"
                    src={
                      profiledata.profile || "https://via.placeholder.com/150"
                    }
                  />
                </h1>
              </div>
            </div>
            {profilesend && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-55   h-30 border border-gray-300 bg-white rounded-2xl ml-165 -mt-4 absolute"
              >
                <h1 className="pt-2 pl-2">Change Profile Image URL</h1>

                <input
                  name="profile"
                  className="outline-none border border-gray-400 h-8 w-45 mt-2 ml-2 rounded-md pl-2"
                  type="text"
                  placeholder="Please send image"
                  onChange={handlechange}
                />
                <button
                  onClick={Saveprofiledata}
                  className="border text-white bg-blue-500 w-20 rounded-md ml-12 mt-2 h-7"
                >
                  Save
                </button>
              </div>
            )}
            <div className="mt-4 w-230 ml-7   h-38 flex flex-row-4 gap-4 justify-around  text-center">
              {fourcompany.length > 0 ? (
                fourcompany.map((item, i) => (
                  <div className=" w-38  rounded-2xl bg-[#ffffff]" key={i}>
                    <h1>
                      <img
                        className="h-22 w-23 m-auto -mt-2"
                        src={item.image}
                      />
                    </h1>
                    <h1 className="font-bold -mt-5">{item.postion}</h1>
                    <h1 className="text-[#b3b2b8]">{item.company}</h1>
                    <h1 className="text-[#5b5966] font-semibold">{`$${item.salary}/y`}</h1>
                  </div>
                ))
              ) : (
                <div>Data is wrong</div>
              )}
            </div>
            <div className="mt-8 ml-12 font-bold text-2xl">Featured Jobs</div>
            <h2 className="flex flex-row-reverse -mt-4 mr-7 text-[#5b5966]">
              See all
            </h2>
            <div className="mt-2 min-w-200 h-44  flex justify-around ml-7">
              <div className="w-70 h-43  rounded-2xl bg-gradient-to-r from-[#4e88e6] via-[#349ded] to-[#1baef7]  ">
                <div className=" mt-4 w-60 flex ml-2">
                  <img
                    className="w-12 ml-2 rounded-md h-9 mt-2 bg-gray-200  "
                    src="./google.png"
                  />
                  <div className=" pl-4 font-sans text-gray-100  font-bold">
                    Software Engineer <br></br>
                    <h3 className=" text-[#bcd9e8]">Facebook</h3>
                  </div>
                </div>
                <div className="min-w-60 mt-4 flex justify-evenly ml-2">
                  <div className="bg-[#4cacf5] text-[#bcd9e8] -ml-4 w-12 h-8 rounded-2xl text-center">
                    IT
                  </div>
                  <div className="bg-[#4cacf5] text-[#bcd9e8]  w-22 h-8 rounded-2xl text-center">
                    Full-Time
                  </div>{" "}
                  <div className="bg-[#4cacf5] text-[#bcd9e8]  w-19 h-8 rounded-2xl text-center">
                    Junior
                  </div>
                </div>
                <div className="min-w-58 ml-5 mt-4 h-8  flex">
                  <div className="text-gray-100  font-bold">$180,00/year</div>
                  <div className=" flex-shrink-0 pl-8 text-gray-100  font-bold ">
                    California, USA
                  </div>
                </div>
              </div>
              <div className="w-70 h-43  rounded-2xl bg-gradient-to-r from-[#b078f0] via-[#7e82f2] to-[#2b7df0] ">
                <div className=" mt-4 w-60 flex ml-2">
                  <img
                    className="w-12 ml-2 rounded-md h-9 mt-2 bg-gray-200  "
                    src="./google.png"
                  />
                  <div className=" pl-4 font-sans text-gray-100  font-bold">
                    Full-Stack Developer<br></br>
                    <h3 className=" text-[#bcd9e8]">Google</h3>
                  </div>
                </div>
                <div className="min-w-60 mt-4 flex justify-evenly ml-2">
                  <div className="bg-[#ab91ed] text-[#bcd9e8] -ml-4 w-12 h-8 rounded-2xl text-center">
                    IT
                  </div>
                  <div className="bg-[#ab91ed] text-[#bcd9e8]  w-22 h-8 rounded-2xl text-center">
                    Full-Time
                  </div>{" "}
                  <div className="bg-[#ab91ed] text-[#bcd9e8]  w-19 h-8 rounded-2xl text-center">
                    Junior
                  </div>
                </div>
                <div className="min-w-58 ml-5 mt-4 h-8  flex">
                  <div className="text-gray-100  font-bold">$180,00/year</div>
                  <div className="pl-24 text-gray-100  font-bold ">Texos</div>
                </div>
              </div>
              <div className="w-70 h-43  rounded-2xl bg-gradient-to-r from-[#ff69a7] to-[#ffa463]">
                <div className=" mt-4 w-60 flex ml-2">
                  <img
                    className="w-12 ml-2 rounded-md h-9 mt-2 bg-gray-200  "
                    src="./google.png"
                  />
                  <div className=" pl-4 font-sans text-gray-100  font-bold">
                    Full-Stack Developer <br></br>
                    <h3 className=" text-[#bcd9e8]">Google</h3>
                  </div>
                </div>
                <div className="min-w-60 mt-4 flex justify-evenly ml-2">
                  <div className="bg-[#fa9c98] text-[#bcd9e8] -ml-4 w-12 h-8 rounded-2xl text-center">
                    IT
                  </div>
                  <div className="bg-[#fa9c98] text-[#bcd9e8]  w-22 h-8 rounded-2xl text-center">
                    Full-Time
                  </div>{" "}
                  <div className="bg-[#fa9c98] text-[#bcd9e8]  w-19 h-8 rounded-2xl text-center">
                    Junior
                  </div>
                </div>
                <div className="min-w-58 ml-5 mt-4 h-8  flex ">
                  <div className="text-gray-100  font-bold">$180,00/year</div>
                  <div className="pl-24 text-gray-100  font-bold ">Taxos</div>
                </div>
              </div>
            </div>
            <h1 className="flex  text-2xl pl-12 pt-6 font-bold ">
              Hot Jobs
              <img
                className="w-6 h-6 ml-2"
                src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f525.svg"
                alt="fire emoji"
              />
            </h1>
            <div className="flex ">
              <div className="space-y-4">
                {hotJobsMock.map((item, i) => (
                  <div
                    key={i}
                    className="flex w-100 ml-10 mt-4 items-center bg-white p-4 rounded-xl shadow-sm hover:shadow-lg transition duration-300 cursor-pointer"
                  >
                    <div className="w-12 h-12 flex items-center justify-center border border-gray-200 rounded-lg p-1 mr-4">
                      <img
                        className="w-full h-full object-contain"
                        src={item.logo}
                        alt={`${item.company} logo`}
                      />
                    </div>
                    <div className="flex-grow">
                      <h1 className="font-bold text-gray-800 text-base">
                        {item.role}
                      </h1>
                      <h3 className="text-gray-500 text-sm">{item.company}</h3>
                    </div>
                    <div className="text-right">
                      <h1 className="font-bold text-gray-800 text-sm">{`$${item.salary}/y`}</h1>
                      <h3 className="text-gray-500 text-xs">{item.location}</h3>
                    </div>
                  </div>
                ))}
              </div>
              {/* Salary Trend */}
              <div className="w-[50%]  ml-7 -mt-8">
                <h1 className="text-2xl font-bold mb-4">Salary Trend</h1>
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  {/* Top controls */}
                  <div className="flex justify-end items-center text-sm text-gray-500 mb-4">
                    <div className="flex space-x-2">
                      <span>Sort:</span>
                      <span className="font-semibold text-gray-800">Year</span>
                      <span className="font-semibold text-gray-800">↓</span>
                    </div>
                  </div>
                  {/* "Now: $84,600" marker */}
                  <div className="relative h-40">
                    <div className="absolute top-1 right-20 bg-[#422ec7] text-white text-xs px-2 py-1 rounded-lg flex items-center shadow-md">
                      <div className="w-2 h-2 rounded-full bg-white mr-1"></div>
                      Now: $84,600
                    </div>
                    {/* Placeholder for the graph image */}
                    <div className="h-full w-full flex items-center justify-center bg-gray-50 rounded-lg border border-dashed border-gray-300 text-gray-500">
                      [Salary Trend Line Graph Placeholder]
                    </div>
                  </div>
                  {/* Bottom buttons */}
                  <div className="flex justify-around space-x-2 mt-4 text-sm text-gray-600">
                    <button className="px-3 py-1 rounded-full bg-[#422ec7] text-white">
                      Monthly
                    </button>
                    <button className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200">
                      Quarterly
                    </button>
                    <button className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200">
                      Biannually
                    </button>
                    <button className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200">
                      Yearly
                    </button>
                    <button className="px-3 py-1 rounded-full bg-gray-100 hover:bg-gray-200">
                      Default
                    </button>
                  </div>
                </div>
                
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
