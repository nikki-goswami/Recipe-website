//  'use client'

// import { useParams, usePathname } from "next/navigation";
// import React, { useState } from 'react'

// import Link from "next/link";


//  export default function Header() {
//    const[nav,setNav]=useState(false)
   
//     const pathname= usePathname()
//     //console.log(pathname)

//     const navitem=[
//         {
//             name:"Home",
//             path:"/"
//         },
//         {
//             name:"Recipes",
//             path:"/recipes"
//         },
//         {
//             name:"About",
//             path:"/about"
//         },
//         {
//             name:"Contact",
//             path:"/contact"
//         }
//     ]




//   return (
//     <header className="w-full bg-white shadow-sm sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

//         {/* Logo */}
//         <h1 className="text-2xl font-bold text-gray-800">
//           Recipe<span className="text-orange-500">Book</span>
//         </h1>

//         {/* Navigation */}
//         <nav className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
//             {
//                 navitem.map((item,index)=>{
//                     return <Link key={index} href={item.path} className="hover:text-orange-500 transition">{item.name}</Link>

//                 })
              
//             }
          
//         </nav>

//         {/* Search */}
//         <div className="hidden md:flex items-center border rounded-full px-3 py-1">
//           <input
//             type="text"
//             placeholder="Search recipes..."
//             className="outline-none px-2 text-sm"
//           />
//         </div>

//         {/* Mobile Menu Icon */}
//         <button onClick={()=>setNav(!nav)} className="md:hidden text-gray-700 text-2xl">
//           ☰
//         </button>
//  {/* Mobile Menu */}
//       {nav && (
//         <div className="md:hidden bg-white shadow-md px-4 py-4 space-y-3">
//           {navitem.map((item, index) => (
//             <Link
//               key={index}
//               href={item.path}
//               onClick={() => setNav(false)}
//               className="block text-gray-600 hover:text-orange-500"
//             >
//               {item.name}
//             </Link>
//           ))}
//         </div>
//       )}

//       </div>
//     </header>
//  );
//  }



'use client'

import { usePathname } from "next/navigation"
import React, { useState } from 'react'
import Link from "next/link"

export default function Header() {
  const [nav, setNav] = useState(false)
  const pathname = usePathname()

  const navitem = [
    { name: "Home", path: "/" },
    { name: "Recipes", path: "/recipes" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ]

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-gray-800">
          Recipe<span className="text-orange-500">Book</span>
        </h1>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-gray-600 font-medium">
          {navitem.map((item, index) => (
            <Link
              key={index}
              href={item.path}
              className={`hover:text-orange-500 transition
              ${pathname === item.path ? "text-orange-500" : ""}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Search */}
        <div className="hidden md:flex items-center border rounded-full px-3 py-1">
          <input
            type="text"
            placeholder="Search recipes..."
            className="outline-none px-2 text-sm"
          />
        </div>

        {/* Mobile Menu Icon */}
        <button
          onClick={() => setNav(!nav)}
          className="md:hidden text-gray-700 text-2xl"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {nav && (
        <div className="md:hidden bg-white shadow-md px-4 py-4 space-y-3">
          {navitem.map((item, index) => (
            <Link
              key={index}
              href={item.path}
              onClick={() => setNav(false)}
              className="block text-gray-600 hover:text-orange-500"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
