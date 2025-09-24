import {useState} from "react"
import {CaretRight,MagnifyingGlass,BellRinging,UserCircle, Plus, ArrowsCounterClockwise,DotsThreeVertical, Clock} from "@phosphor-icons/react";
import AddWidget from "./AddWidget.jsx";
import WidgetsPage from "./WidgetsPage.jsx";


const Dashboard = () => {
  const [selectedOption, setSelectedOption] = useState("");
  const [showAddWidget, setShowAddWidget] = useState(false);

  const handleChange = (event) => {
    setSelectedOption(event.target.value);
  };



  const renderHeader = () => {
    return (
      <>
        <div className="flex justify-between items-center p-4 border-b border-gray-300">
          <div className="flex items-center gap-2">
            <h2>Home</h2>
            <CaretRight size={22} />
            <h2 className="text-blue-700 font-bold">Dashboard v2</h2>
          </div>
          <div className="w-[540px]  flex items-center gap-2 border border-gray-300 rounded-md px-2 py-1">
            <MagnifyingGlass size={22} />
            <input type="text" placeholder="Search anything..." className="w-[500px] outline-none" />
          </div>
          <div className="flex items-center gap-4">
            <BellRinging size={22} />
            <div className="flex items-center gap-2 border border-gray-300 rounded-md px-2 py-1">
               <UserCircle size={22} weight="fill" />
               <p>User Name</p>
            </div>
          </div>
        </div>
      </>
    )
  }

  return(
    <div className="relative w-full h-screen">
      {renderHeader()}
      <div className="flex flex-row items-center justify-between p-6">
        <h2 className="text-xl font-semibold">CNAPP Dashboard</h2>
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 bg-white-500 text-gray-700 px-4 py-2 rounded border-2 border-gray-300 cursor-pointer" onClick={() => setShowAddWidget(true)}>
            Add Widget <Plus size={22} />
          </button>
          <button className="flex items-center gap-2 bg-white-500 text-gray-700 px-1 py-2 rounded border-2 border-gray-300">
            <ArrowsCounterClockwise size={22} />
          </button>
          <button className="flex items-center gap-2 bg-white-500 text-gray-700 px-1 py-2 rounded border-2 border-gray-300">
            <DotsThreeVertical size={22} />
          </button>
        
          <div className="flex flex-row items-center gap-2 bg-white-500 text-gray-700 pl-2 pr-2 rounded border-2 border-blue-700">
            <Clock size={22} weight="fill" color="#808080"/>
            <select value={selectedOption} onChange={handleChange} className="flex flex-row outline-none border-l-2 text-gray-700  border-blue-700 px-4 py-2">
              <option value="">Sort By Days</option>
              <option value="option1">Last 2 Days</option>
              <option value="option2">Last 3 Days</option>
              <option value="option3">Last 4 Days</option>
            </select>
          </div>
        </div>
      </div>
      {showAddWidget && (
        <AddWidget onClose={() => setShowAddWidget(false)} />
      )}
      <WidgetsPage />
    </div>
    
  )
}

export default Dashboard