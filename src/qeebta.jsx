import imge1 from "./images/download.jpg"
import imge2 from "./images/download (1).jpg"

function Qeebta(){
    return <div>
     <div className="sm:flex block gap-5 sm:px-5 mb-4 sm:ml-0 sm:justify-between justify-center items-center">
        <div className="relative bg-gray-600 sm:w-[23%] w-[80%] ml-4 mb-3 items-center py-5 rounded-lg">
            <button className="text-white px-2 ml-2 rounded-full py-0 bg-green-600 mt-1">NEW</button>
              <i class="fa-regular fa-heart font-semibold text-3xl text-red-500 left-[230px] mt-5 absolute"></i>
            <img className="w-[70%] mt-5 ml-3 flex justify-center items-center" src={imge1}/>
          <button className="bg-white px-2 rounded-full py-0 text-red-400 mt-1  ml-[30%]">  <i class="fa-regular fa-cart-shopping  font-semibold text-3xl text-black rounded-full mr-2 mt-1 left-[220px]"></i>Add To cart</button>
            </div>
             <div className="relative bg-gray-600 sm:w-[23%] w-[80%] ml-4 mb-3 items-center py-5 rounded-lg">
            <button className="text-white px-2 ml-2 rounded-full py-0 bg-red-400 mt-1">-10%</button>
              <i class="fa-regular fa-heart  font-semibold text-3xl text-gray-500 border-2 border-zinc-500 rounded-full mr-2 mt-1 left-[220px] absolute"></i>
            <img className="w-[70%] mt-5 ml-3" src={imge2}/>
          <button className="bg-white px-2 rounded-full py-0 text-red-400 mt-1  ml-[30%]"> <i class="fa-regular fa-cart-shopping  font-semibold text-3xl text-black rounded-full mr-2 mt-1 left-[220px]"></i>Add To cart</button>
            </div>
             <div className="relative bg-gray-600 sm:w-[23%] w-[80%] ml-4 mb-3 items-center py-5 rounded-lg">
            <button className= "text-white px-2 ml-2 rounded-full py-0 bg-orange-400 mt-1">Hot</button>
                          <i class="fa-regular fa-heart  font-semibold text-3xl text-gray-500 border-2 border-zinc-500 rounded-full mr-2 mt-1 left-[220px] absolute"></i>
            <img className="w-[70%] mt-5 ml-3" src={imge1}/>
          <button className="bg-white px-2 rounded-full py-0 text-red-400 mt-1  ml-[30%]">  <i class="fa-regular fa-cart-shopping  font-semibold text-3xl text-black rounded-full mr-2 mt-1 left-[220px]"></i>Add To cart</button>
            </div>
             <div className="relative bg-gray-600 sm:w-[23%] w-[80%] ml-4 mb-3 items-center py-5 rounded-lg">
            <button className="text-white px-2 ml-2 rounded-full py-0 bg-blue-500 mt-1">2 years waranty</button>
              <i class="fa-regular fa-heart  font-semibold text-3xl text-gray-500 border-2 border-zinc-500 rounded-full mr-2 mt-1 left-[220px] absolute"></i>
            <img className="w-[70%] mt-5 ml-3 flex justify-center items-center" src={imge2}/>
          <button className="bg-white px-2 rounded-full py-0 text-red-400 mt-1 ml-[30%]"> <i class="fa-regular fa-cart-shopping  font-semibold text-3xl text-black rounded-full mr-2 mt-1 left-[220px]"></i>0ut of the stock</button>
            </div>  
    </div>
    <div className="sm:flex justify-between sm:px-10 ml-4 py-8">
      <div className="pb-4">
        <h1 className="font-semibold text-3xl">Lorem ipsum dolor</h1>
        <h1 className="font-semibold text-2xl">500.00 <del className="text-gray-500">5000.00</del></h1>
      </div>
        <div className="pb-4">
        <h1 className="font-semibold text-3xl">Lorem ipsum dolor.</h1>
        <h1 className="font-semibold text-2xl">500.00 <del className="text-gray-500">5000.00</del></h1>
      </div>
        <div className="pb-4">
        <h1 className="font-semibold text-3xl">Lorem ipsum dolor </h1>
        <h1 className="font-semibold text-2xl">500.00 <del className="text-gray-500">5000.00</del></h1>
      </div>
         <div className="pb-4">
        <h1 className="font-semibold text-3xl">Lorem ipsum dolor</h1>
        <h1 className="font-semibold text-2xl">500.00 <del className="text-gray-500">5000.00</del></h1>
      </div>
    </div>
    <div className="sm:flex flex-wrap justify-center gap-20 ml-3">
      <div className="flex gap-2 pb-4">
         <i class="fa-regular fa-cart-shopping  font-semibold text-3xl text-black mt-4 rounded-full"></i>
        <div>
          <p className="font-semibold text-3xl">join Lorem ipsum dolor sit.</p>
          <p>join Lorem sit.</p>
        </div>
      </div>
      <div className="flex pb-8">
        <input type="text"placeholder="inter Your Email" className="px-5 border-2 py-2 bg-gray-100 border-gray-500"/>
        <p className="bg-red-500 text-center justify-center items-center flex text-white sm:font-semibold px-10">subscribe</p>
      </div>
    </div>
     <div className="sm:flex justify-around bg-slate-600 py-6 text-white pl-3">
       <div>
         <h1 className="font-semibold text-3xl pb-4">About us</h1>
  <p>
    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis. <br />
     Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis. <br />
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corporis.
   </p>
   <div className="gap-10 mt-6">
       <i class="fa-brands fa-facebook text-white rounded-full mr-2"></i>
      <i class="fa-brands fa-instagram  text-white rounded-full mr-2"></i>
        <i class="fa-brands fa-twitter text-white rounded-full mr-2"></i>
      <i class="fa-brands fa-tiktok  text-white rounded-full mr-2"></i>
      </div> 
      </div>
       <div>
         <h1 className="font-semibold text-3xl pb-4">store</h1>
      <ul  className=" font-semibold text-1xl">
        <li>Home</li>
        <li>Contact</li>
        <li>About Us</li>
        <li>sevices</li>
      </ul>
      </div>
       <div>
         <h1 className="font-semibold text-3xl pb-4">Services</h1>
      <ul  className=" font-semibold text-1xl">
        <li>Home</li>
        <li>Contact</li>
        <li>About Us</li>
        <li>sevices</li>
      </ul>
      </div>
       <div>
         <h1 className="font-semibold text-3xl pb-4">Account</h1>
      <ul  className=" font-semibold text-1xl">
        <li>Home</li>
        <li>Contact</li>
        <li>About Us</li>
        <li>sevices</li>
      </ul>
      </div>
       <div className="">
         <h1 className="font-semibold text-3xl pb-4">Information</h1>
         <ul  className=" font-semibold text-1xl">
        <li>Home</li>
        <li>Contact</li>
        <li>About Us</li>
        <li>sevices</li>
      </ul>
      </div>
    </div>
     <div className="bg-slate-600">
     <hr className="text-2xl font-semibold w-[90%] sm:flex-row justify-center items-center text-center sm:ml-10 hidden sm:block" />
     <p className="text-2xl font-medium py-4 flex justify-center items-center text-white"> &copy; All Rights Reserved</p> 
     </div>
    </div>
}

export default Qeebta