'use client'

import { useState } from "react";

export default function shortly(){
    const [inputValue, setInputValue] = useState("");
    const [errMsg, setErrMsg] = useState("");
    const [mobileNav, setMobileNav] = useState("")
    
    function handleMobileMenuClick(){
        setMobileNav(prev => !prev);
    }

    function handleClickShorten(e) {
    e.preventDefault(); // verhindert, dass das Formular neu lädt

    if (!inputValue) {
      setErrMsg("Please add a link");
      return;
    }

    // Beispiel einer einfachen URL-Validierung
    const urlPattern = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/;
    if (!urlPattern.test(inputValue)) {
      setErrMsg("Please enter a valid URL");
      return;
    }

    setErrMsg(""); // kein Fehler
    console.log("Shorten this link:", inputValue);
    // hier könntest du dann deine API-Aufruf-Funktion einfügen
  }
    
    return(
        <>
        <section>
        {/* Nav Container */}
        <nav className="relative container mx-auto p-6 ">
        {/* Flex Container for all Items */} 
        <div className="flex items-center justify-between">
        {/* Flex Container for Logo/Menu */}
        <div className="flex item-center space-x-20">
        {/* Logo */}
        <img src="images/shortly/logo.svg" alt="" />
        {/* Left Menu */}
        <div className="hidden space-x-8 font-bold lg:flex">
        <a href="#" className="text-grayishViolet hover:text-veryDarkViolet">
            Features
        </a>
        <a href="#" className="text-grayishViolet hover:text-veryDarkViolet">
            Pricing
        </a>
        <a href="#" className="text-grayishViolet hover:text-veryDarkViolet">
            Resources
        </a>
        </div>
        </div>
        {/* Right Button Menu */}
        <div className="hidden items-center space-x-6 font-bold text-grayishViolet lg:flex">
        <div className="hover:text-veryDarkViolet">
            Login</div>
        <a href="#" className="px-8 py-3 bg-cyan font-bold rounded-full text-white hover:opacity-70">
            Sign up</a>  
        </div>
        
        {/* Hamburger Menu */}
        <button 
        id="menu-btn" 
        className={`block hamburger lg:hidden focus:outline-none ${mobileNav && "open"} `} 
        type="button"
        onClick={handleMobileMenuClick}
        >
            <span className="hamburger-top"></span>
            <span className="hamburger-middle"></span>
            <span className="hamburger-bottom"></span>
        </button>
        </div>
        {/* Mobile Menu */}
        <div className={`absolute ${mobileNav ? "flex" : "hidden"} p-6 rounded-lg bg-darkViolet left-6 right-6 top20 z-100 mt-5`} id="menu">
        <div className="flex flex-col item-center justify-center w-full space-y-6 font-bold text-white rounded-sm">
            <a href="#" className="w-full text-center">Features</a>
            <a href="#" className="w-full text-center">Pricing</a>
            <a href="#" className="w-full text-center">Ressoures</a>
            <a href="#" className="w-full text-center border-t-2 border-gray-400 pt-6">Login</a>
            <a href="#" className=" text-center py-3 w-full bg-cyan rounded-full">Sign up</a>
        </div>
        </div>
        </nav>
        {/* Hero Section */}
        <section id="hero"></section>
        {/* Hero Container */}
        <div className="container flex flex-col-reverse mx-auto p-6 lg:flex-row">
        {/* Content Container */}
        <div className="flex flex-col space-y-10 mb-44 lg:mt-16 lg:w-1/2 xl:mb-52">
        <h1 className="text-5xl font-bold font-sans3 text-center lg:text-6xl lg:max-w-md lg:text-left">
            More than just shorter links
        </h1>
        <p className="text-2xl text-center text-gray-400 font-sans3 lg:max-w-md lg:text-left">
            Build your brand's recognition and get detailed insights on how your links are performing.
        </p>
        <div className="mx-auto lg:mx-0">
        <a href="#" className="py-6 px-10 text-2xl font-bold text-white bg-cyan rounded-full lg:py-4 hover:opacity-70">
            Get Started
        </a>
        </div>

        </div>
        {/* Image  */}
        <div className="mb-24 mx-auto md:w-180 lg:w-1/2 lg:mb-0">
        <img src="images/shortly/illustration-working.svg" alt="" />
        </div>    
        </div>
        </section>

        {/* Shortens Section */}
        <section id="shorten" className="relative bg-gray-100">
        {/* Shortens Container */}
        <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Form */}
        <form  onSubmit={handleClickShorten} id="link-form" className="relative flex flex-col w-full p-10 -mt-20 space-y-4 bg-darkViolet rounded-lg md:flex-row md:space-y-0 md:space-x-3">
        
        <input 
        id="input-link"  
        value={inputValue}  
        onChange={(e) => {
        setInputValue(e.target.value);
            if (errMsg) setErrMsg("");}} // Fehler zurücksetzen beim Tippen 
        type="text" 
        className={`flex-1 p-3 border-2 rounded-lg placeholder-yellow-500 font-sans3 bg-gray-100 ${errMsg ? "border-red-500" : ""} focus:outline-none " `}
        placeholder="Shorten a link here"  />
        
        <button className="px-10 py-3 text-center bg-cyan text-white rounded-lg hover:bg-cyanLight md:py-2">
            Shorten it!
        </button>
        {/* Error Massage */}

        <div className="absolute left-7 bottom-3 text-red text-sm italic">
            {errMsg}
        </div>
        </form>
        {/* Link 1 */}
        <div className="flex flex-col items-center justify-between w-full p-6 bg-white rounded-lg md:flex-row">
            <p className="font-bold text-center text-veryDarkViolet font-sans3 md:text left">
                https://frontendmentor.io
            </p>
            <div className="flex flex-col items-center justify-end flex-1 space-y-2 md:flex-row md:space-y-0 space-x-4">
             <p className="font-bold  text-cyan font-sans3 md:text left">
                https://rel.ink/k4IKyk
            </p>
            <button className="px-8 py-2 bg-cyan text-white rounded-lg hover:opacity-70 focus:outline-none">
            Copy
        </button>

            </div>
        </div>
        {/* Link 2 */}
        <div className="flex flex-col items-center justify-between w-full p-6 bg-white rounded-lg md:flex-row">
            <p className="font-bold text-center text-veryDarkViolet font-sans3 md:text left">
                https://twitter.com/frontendmentor
            </p>
            <div className="flex flex-col items-center justify-end flex-1 space-y-2 md:flex-row md:space-y-0 space-x-4">
             <p className="font-bold  text-cyan font-sans3 md:text left">
                https://rel.ink/gxOXp9
            </p>
            <button className="px-8 py-2 bg-darkViolet text-white rounded-lg hover:opacity-70 focus:outline-none">
            Copy
        </button>

            </div>
        </div>
        {/* Link 3 */}
        <div className="flex flex-col items-center justify-between w-full p-6 bg-white rounded-lg md:flex-row">
            <p className="font-bold text-center text-veryDarkViolet font-sans3 md:text left">
                https://linkedin.com/frontend-mentor
            </p>
            <div className="flex flex-col items-center justify-end flex-1 space-y-2 md:flex-row md:space-y-0 space-x-4">
             <p className="font-bold  text-cyan font-sans3 md:text left">
                https://rel.ink/gob3X9
            </p>
            <button className="px-8 py-2 bg-cyan text-white rounded-lg hover:opacity-70 focus:outline-none">
            Copy
        </button>

            </div>
        </div>
        </div>   
        </section>

        {/* Stats Section */}

        <section id="stats" className="py-24 bg-gray-100">
        <div className="container mx-auto px-3">
        <h2 className="text-4xl mb-6 font-bold text-center">
            Advanced Statistics
        </h2>
        <p className="max-w-xs mx-auto text-center text-gray-400 md:max-w-md">
            Track how your links are performing across the web with our advanced statistics dashboard.
        </p>
        </div>
        </section>

        {/* Feature Box Section */}

        <section id="features" className="pb-32 bg-gray-100">

        <div className="relative container flex flex-col items-start px-6 mx-auto md:flex-row md:space-x-7">
        {/* Horizontal Line */}   
        <div className="hidden absolute top-24 w-10/12 left-16 h-3 bg-cyan md:block"></div>
        {/* Vertical Line */}
        <div className="absolute w-2 left-1/2 h-full -ml-1 bg-cyan md:hidden"></div>
        {/* Box 1 */}
        <div className="relative flex flex-col p-6 space-y-6 bg-white rounded-lg md:w-1/3">
        {/* Image Positioning */}
        <div className="absolute -ml-10 left-1/2 -top-10 md:left-16">
        {/* Image Container For Background & Center */}
        <div className="flex items-center justify-center w-20 h-20 p-4 rounded-full bg-veryDarkViolet">
            <img src="images/shortly/icon-brand-recognition.svg" alt="" />
        </div>
        </div>
        <h5 className="pt-6 text-xl font-bold text-center capitalize md:text-left"> Brand Recognition</h5>
        <p className="text-center text-gray-400 md:text-left">

        Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instil confidence in your content.
        </p>
        </div>
        {/* Box 2 */}
        <div className="relative flex flex-col mt-24 p-6 space-y-6 bg-white rounded-lg md:mt-8 md:w-1/3">
        {/* Image Positioning */}
        <div className="absolute -ml-10 left-1/2 -top-10 md:left-16">
        {/* Image Container For Background & Center */}
        <div className="flex items-center justify-center w-20 h-20 p-4 rounded-full bg-veryDarkViolet">
            <img src="images/shortly/icon-detailed-records.svg" alt="" />
        </div>
        </div>
        <h5 className="pt-6 text-xl font-bold text-center capitalize md:text-left">Detailed records</h5>
        <p className="text-center text-gray-400 md:text-left">

        Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.
        </p>
        </div>

        {/* Box 3 */}
        <div className="relative flex flex-col mt-24 p-6 space-y-6 bg-white rounded-lg md:mt-16 md:w-1/3">
        {/* Image Positioning */}
        <div className="absolute -ml-10 left-1/2 -top-10 md:left-16">
        {/* Image Container For Background & Center */}
        <div className="flex items-center justify-center w-20 h-20 p-4 rounded-full bg-veryDarkViolet">
            <img src="images/shortly/icon-fully-customizable.svg" alt="" />
        </div>
        </div>
        <h5 className="pt-6 text-xl font-bold text-center capitalize md:text-left">Fully customizable</h5>
        <p className="text-center text-gray-400 md:text-left">

        Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.
        </p>
        </div>
        
        </div>
        </section>

        {/* CTA Section */}
        <section id="cta" className="py-24 bg-darkViolet">
        <div className="flex flex-col p-2 space-y-6">
            <h5 className="mx-auto space-y-10 text-4xl font-bold text-center text-white font-sans3">
                Boost your links today
            </h5>
            <button className="px-10 py-5 mx-auto text-2xl font-bold text-white font-sans3 rounded-full bg-cyan hover:bg-cyanLight md:text-base md:py-3 focus:outline-none">
                Get Startet
            </button>
        </div>
        </section>

        <footer className="py-16 bg-veryDarkViolet">
            <div className="container flex flex-col items-center justify-between mx-auto space-y-16 md:flex-row md:space-y-0 md:items-start">
                {/* Logo */}
            <img src="images/shortly/logo.svg" alt="" />    
            {/* Menus Container */}
            <div className="flex flex-col mx-auto space-y-16 md:flex-row md:space-y-0 md:space-x-20">
            {/* Menu 1 */}
            <div className="flex flex-col space-y-4 text-center text-white max-w-25 md:text-left">
                <div className="text-lg font-bold capitalize ">Features</div>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan"> Link shortening</a>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan"> Branded Links</a>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan"> Analytics</a>
            </div>
               {/* Menu 2 */}
            <div className="flex flex-col space-y-4 text-white font-sans text-center max-w-25 md:text-left">
                <div className="text-lg font-bold capitalize ">Resources</div>
                <a href="#" className="text-grayishViolet text-lg hover:text-cyan">Blog</a>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan">Developers</a>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan">Support</a>
            </div>
               {/* Menu 3 */}
            <div className="flex flex-col space-y-4 text-center text-white max-w-25 md:text-left">
                <div className="text-lg font-bold capitalize ">Company</div>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan">About</a>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan">Our Team</a>
                <a href="#" className="text-grayishViolet text-lg  hover:text-cyan">Careers</a>
                <a href="#" className="text-grayishViolet text-lg hover:text-cyan">Contact</a>
            </div>
            
        
            </div>
            {/* Social Icon Container */}
            <div className="flex flex-row space-x-5  justify-end ">
                {/* Social Icon 1 */}
             <img src="images/shortly/icon-facebook.svg" alt="" className="ficon2" />
             <img src="images/shortly/icon-twitter.svg" alt="" className="ficon2" /> 
             <img src="images/shortly/icon-pinterest.svg" alt="" className="ficon2" /> 
             <img src="images/shortly/icon-instagram.svg" alt="" className="ficon2" />    
            </div>
            </div>

        </footer>
        
        </>
    )
}

