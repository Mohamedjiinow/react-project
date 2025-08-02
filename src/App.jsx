import tvs from "./images/tv.webp"
import Qeebta from "./qeebta"
import imge1 from "./images/download.jpg"
import { useState } from "react"
function App(){
        const price =600.72
      const[count, setCount]= useState(1)
     const increment =()=>{
      setCount(count +1 )
     }
        const decrement=()=>{
    count>1? setCount(count -1 ):null
  }

    return <div>
        <div className="bg-black text-white flex justify-between sm:px-10">
        <p>welcome to jinow&get best product</p>
        <div className="flex">
           <p className="border-0 border-r-white">ENG</p>
           <p className="px-4">|</p>
           <p>USD</p>
        </div>
        </div>
     <div className="flex justify-between py-4 w-full sm:px-10 px-5">
    <h1 className="font-semibold text-4xl">jinow</h1>
    <div className="sm:flex hidden">
    <input type="text"  placeholder="search product" className=" px-4 border-2 border-gray-300 py-4"/>
    <input type="text"  placeholder="all categories" className="px-4 border-2 border-gray-300 py-4 relative w-44"/>
    <i class="fa-solid fa-magnifying-glass bg-black px-6 block text-white py-[20px] mt-[0.9px]font-extrabold absolute ml-[340px]"></i>
    </div>
    <div className="flex gap-4 ">
        <button className="font-semibold text-3xl hidden sm:block">login</button>
        <button className="font-semibold text-3xl hidden sm:block">Sign Up</button>

        <i  class="fa-regular fa-heart  font-semibold text-3xl mt-[16px]"></i>
        <i  class="fa-regular fa-user  sm:hidden font-semibold text-3xl mt-[16px]"></i>
        <i class="fa-solid fa-bars font-semibold sm:hidden block text-3xl  mt-[16px] relative"></i>
        <i class="fa-solid fa-cart-shopping font-semibold text-3xl  mt-[16px] relative"></i>
        <span className="absolute right-4 bg-red-500 rounded-full px-3 py-1 top-[35px] text-white ">6</span>
    </div>
    </div>
<div className="sm:flex hidden justify-between bg-black px-10 text-white py-2 text-center">
   <div className="flex gap-4 bg-red-500 text-center">
    <i class="fa-solid fa-bars mt-2 block"></i>
    <p className="mt-1">All categories</p>
    <i class="fa-solid fa-chevron-down mt-2"></i>
    </div>
    <div className="sm:flex gap-4 ">
        <div className="flex mt-2">
    <ul> <li>Home</li> </ul> 
    <i class="fa-solid fa-chevron-down mt-1"></i>  
    </div>
     <div className="flex mt-2">
    <ul> <li>Home</li> </ul> 
    <i class="fa-solid fa-chevron-down mt-1"></i>  
    </div>
       <div className="flex mt-2">
    <ul> <li>Home</li> </ul> 
    <i class="fa-solid fa-chevron-down mt-1"></i>  
    </div>
       <div className="flex mt-2">
    <ul> <li>Home</li> </ul> 
    <i class="fa-solid fa-chevron-down mt-1"></i>  
    </div>
     </div>
   <div className="flex gap-4">
    <div><i class="fa-solid fa-headset font-bold text-4xl mt-1 text-red-600"></i></div>
    <div>
        <p>Contact us 24/7</p>
        <p>+252616913269</p>
    </div>
   </div>
</div>
<div className="bg-gray-300 text-center py-4">
    <h1 className="text-3xl font-semibold">Tv Collection</h1>
    <h1>Home/Product/Tv Collection</h1>
</div>

{/* dhallooyinka */}
<div className="flex-wrap sm:flex justify-between relative">
     <div className="absolute right-6 top-[-40px] bg-slate-700 px-3 py-2 text-center">
    <i class="fa-solid fa-cart-shopping font-semibold text-3xl  mt-[16px] relative text-white"></i>
    <h1 className="bg-white text-red-500 px-2 rounded-lg py-0">800.72</h1>
    <span className="absolute bg-red-500 rounded-full px-3 py-1 left-[36px] top-[-4px] text-white ">6</span>
   </div>
<div className="sm:flex-col sm:justify-center justify-center items-center ">
    <img className="sm:w-36 w-72 border-red-600 border-2 p-1 mt-4 flex justify-center items-center ml-3" src={tvs} />
    <img className="sm:w-36 border-gray-300 border-2 p-2" src={tvs} />  
    <img className="sm:w-36 border-gray-300 border-2 p-2" sr={tvs} />
    <img className="sm:w-36 border-gray-300 border-2 p-2" src={tvs} />
</div>
<div> <img className="sm:w-[500px] w-[300px] bg-gray-700" src={tvs} />
<p className="text-gray-300">Lorem ipsum, dolor sit amet consectetur adipisicing.</p>
</div>
<div className=" ml-4">
<p>Lorem, ipsum dolor.</p>
<p>Lorem, ipsum dolor.</p>
<p>Lorem, ipsum dolor.</p>
<p>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
  <i class="fa-solid fa-star text-orange-400 font-semibold"></i>
  <i class="fa-solid fa-star text-orange-400 font-semibold"></i>
  <i class="fa-solid fa-star text-orange-400 font-semibold"></i>
  <i class="fa-solid fa-star text-orange-400 font-semibold"></i>
  <ul>
    <li><i class="fa-solid fa-circle-dot"></i>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, eos?
    </li>
      <li><i class="fa-solid fa-circle-dot"></i>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, eos?
    </li>
      <li><i class="fa-solid fa-circle-dot"></i>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, eos?
    </li>
      <li><i class="fa-solid fa-circle-dot text-1xl"></i>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Non, eos?
    </li>
    
  </ul>
  <div className="ml-4">
    <div className="sm:flex flex-wrap gap-6 py-6">
    <p className="sm:border-2 sm:border-red-400 px-4 py-1 text-red-300">106 cm(97)</p>
    <p className="text-gray-400">106 cm(97)</p>
    <p className="text-gray-400">106 cm(97)</p>
     </div>
    <div className="sm:flex flex-col gap-6">
    <p className="text-gray-400">106 cm(97)</p>
    <p className="text-gray-400">106 cm(97)</p>
    <p className="text-gray-400">106 cm(97)</p>
     </div>
  </div>
  <div>
    <p>Lorem ipsum dolor sit:</p>
    <p className="sm:text-3xl">{(price*count).toFixed(2)} <del className="text-gray-400 text-2xl">$800.00</del> </p>
  </div>
  <div className="flex gap-5 py-2">
    <button onClick={decrement} className="sm:text-5xl">-</button>
    <button  className="sm:text-5xl text-2xl">{count}</button>
    <button onClick={increment} className="sm:text-5xl">+</button>
    <button className="bg-red-500 sm:text-3xl text-xl whitespace-nowrap text-white sm:px-4 px-2 sm:py-2 sm:font-semibold font-normal border-0 outline-none rounded-lg">buy now</button>
    <button className="text-red-500 sm:text-3xl px-2 sm:font-semibold border-2 sm:px-4 sm:py-3 rounded-lg">Add to cart</button>
</div>
</div>

</div>
<div className="flex py-5 justify-center gap-6 sm:font-semibold sm:text-3xl">
    <h1 className="after:content-[''] after:bottom-0 after:block after:w-full after:h-1 after:bg-red-400 after:mt-2 after:rounded-lg relative">description</h1>
    <h1>classification</h1>
    <h1>headache</h1>
</div>
<div className="text-center py-4">
    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit libero, ullam assumenda <br /> Lorem ipsum dolor sit amet consectetur,
     adipisicing elit. Fugit libero, ullam assumenda <br />architecto quod enim aliquid dolor accusamus recusandae nulla!</p>
     <p className="mt-10">*Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore possimus excepturi velit mollitia inventore blanditiis.</p>
     <p>**Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore possimus excepturi velit mollitia inventore blanditiis.</p>
     <p>***Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore possimus excepturi velit mollitia inventore blanditiis.</p>
     <p>****Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore possimus excepturi velit mollitia inventore blanditiis.</p>
</div>
<div>
<Qeebta/>
</div>

    </div>
}
export default App