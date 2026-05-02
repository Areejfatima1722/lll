"use client";
import { useState } from "react";

export default function Page(){
  const [page,setPage]=useState<"home" | "menu" | "orders" | "contact">("home");

  const img={
    home:"https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    menu:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
    orders:"https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7",
    contact:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
  };

  return(
    <div className="min-h-screen flex flex-col bg-yellow-100">
      <nav className="flex justify-between p-4 bg-yellow-500 text-white">
        <h1>Food App</h1>
        <div className="flex gap-6">
          {["home","menu","orders","contact"].map(p=>(
            <button key={p} onClick={()=>setPage(p as "home" | "menu" | "orders" | "contact")}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-yellow-500 text-white mt-auto">© 2026</footer>
    </div>
  );
}