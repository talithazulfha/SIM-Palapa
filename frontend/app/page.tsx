"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000") // port backend NestJS
      .then((res) => res.text())
      .then((res) => setData(res));
  }, []);

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">Frontend Next.js 🚀</h1>
        <p className="text-gray-600">Response dari backend:</p>
        <p className="mt-2 font-semibold text-blue-600">{data}</p>
      </div>
    </div>
  );
}