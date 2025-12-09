import Image from "next/image";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#373643]">
      <Navbar />
      <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white">
            Welcome to <span className="text-[#7678ed]">VNotes</span>
          </h1>
          <p className="mt-4 text-xl text-gray-300">
            Your modern voice notes application
          </p>
        </div>
      </main>
    </div>
  );
}
