import { useState } from "react";
import { HiPlusSm } from "react-icons/hi";
import { MdOutlineCircle } from "react-icons/md";
import { PiCaretUpDownBold } from "react-icons/pi";

function AddNewTodo() {
  const [expanded, setExpanded] = useState(false);
  const [checkedInput , setCheckedInput] = useState(false)
  const optionColors = [
    { className: "ring-zinc-300", label: "Task type" },
    { className: "ring-purple-400", label: "Home" },
    { className: "ring-pink-400", label: "typeal" },
    { className: "ring-emerald-400", label: "school" },
    { className: "ring-amber-400", label: "Work" },
  ];

  const toggleTaskType = (e) => {
    e.preventDefault();
    setExpanded(!expanded);
  };

  return (
    <div className="bg-bodyColor-100 w-96 p-4 space-y-4">
      <div className="w-full flex items-cente justify-between">
        <h2 className="text-xl text-primaryColor font-bold">Todos</h2>
        <button className="flex items-center gap-x-3 bg-primaryColor text-bodyColor-100 border-2  py-1.5 px-3 rounded-lg text-lg ">
          <HiPlusSm />
          New
        </button>
      </div>
      <form className="space-y-1">
        <div className="border-2 border-primaryColor text-primaryColor flex items-center justify-start rounded-lg  ">
          <button className="  px-1.5 py-1  ">
            <HiPlusSm className="w-5 h-5 ml-2" />
          </button>
          <input
            type="text"
            placeholder="Task title..."
            className="px-1.5 py-1 border-none bg-transparent text-mainRed placeholder:text-primaryColor"
          />
        </div>
        <div>
          <div className="relative border-2 border-primaryColor text-primaryColor flex items-center justify-start rounded-lg overflow-hidden">
            <button
              aria-expanded={expanded}
              aria-controls="taskType"
              className="w-full  px-1.5 py-1 flex items-center "
              onClick={(e) => toggleTaskType(e)}
            >
              <span className="w-3 h-3 rounded-full inline-block  ring-4 ring-zinc-300 mr-4 ml-3 "></span>
              <span className="flex-1 text-left">Task type</span>
              <PiCaretUpDownBold />
            </button>
          </div>

          <ul
            id="taskType"
            className={`absolute flex flex-col bg-mainWhite  text-primaryColor items-start gap-y-1 ${
              expanded ? "" : "hidden"
            } `}
          >
            {optionColors.map((option) => {
              return (
                <li key={option.label} className="hover:bg-gray-200 w-full">
                  <div className="w-full flex items-center  justify-start py-2 px-4">
                    <span
                      className={`w-3 h-3 rounded-full inline-block  ring-4 ${option.className} mr-4 ml-3 `}
                    ></span>
                    <span className="flex-1 text-left">{option.label}</span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="flex flex-col">
          <div className="flex items-center px-1.5 py-2">
            <input id="add-desc" type="checkbox" onChange={()=>setCheckedInput(!checkedInput)} className="mr-2 w-3.5 h-3.5 border border-red-500" />
            <label htmlFor="add-desc" className="text-primaryColor">
              Add discription for this task
            </label>
          </div>
          <textarea  placeholder="Description..." className={`h-32 p-4 bg-transparent border-2 border-primaryColor rounded-lg placeholder:text-primaryColor ${checkedInput ? "" : "hidden"}`} />
        </div>
      </form>
    </div>
  );
}

export default AddNewTodo;
