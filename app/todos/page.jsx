import { CiBookmarkPlus } from "react-icons/ci";
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";

export default function todo() {
  return (
    <div className="h-screen w-full bg-[#2B1887]">
      <h1 className=" text-white text-center text-8xl p-10">Todo Kanban</h1>
      <div className="grid grid-cols-2 bg-[#2B1887] h-screen  pl-20">
        <div className="bg-[#D5CCFF] h-[50%] w-[85%] p-5    border rounded-4xl flex flex-col justify-between">
          <div className="flex justify-between">
            <h3 className="text-3xl text-[#2B1887] font-semibold flex items-center justify-center gap-2">
              <CiBookmarkPlus />
              To-do
            </h3>
            <button className="bg-[#2B1887] text-white px-3 py-2 rounded-2xl hover:scale-105 ease-in-out duration-300">
              Add +
            </button>
          </div>
          <div className="inner container mx-auto rounded-2xl w-[100%] h-[70%] bg-[#f5f4fc] px-6 py-4 mr-4">
            <div className="top flex justify-between ">
              <h1 className="text-2xl">hello World</h1>
              <MdDeleteOutline className="text-2xl text-red-500 hover:scale-110 ease-in-out duration-300" />
            </div>
            <h6>Helo</h6>
          </div>
        </div>
        <div className="bg-[#D5CCFF] h-[35%] w-[85%] p-5 border rounded-4xl ">
          <h3 className="text-3xl text-[#2B1887] font-semibold flex items-center gap-2">
            <IoCheckmarkDoneSharp />
            Done
          </h3>
          <h4 className="text-2xl text-black text-center pt-5 font-semibold">
            No Todo Here
          </h4>
        </div>
      </div>
    </div>
  );
}
