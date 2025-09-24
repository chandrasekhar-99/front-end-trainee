import { useRef,useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { X } from "@phosphor-icons/react";

const AddWidget = ({onClose}) => {
  const [activeTab, setActiveTab] = useState("CSPM"); 
  const tabs = ["CSPM", "CWPP", "Image", "Ticket"];

  const panelRef = useRef(null);

  
  useGSAP(() => {
    gsap.fromTo(
      panelRef.current,
      { x: "100%" },
      { x: 0, duration: 0.6, ease: "power3.out" }
    );
  }, []);

  
  const handleClose = () => {
    gsap.to(panelRef.current, {
      x: "100%",
      duration: 0.5,
      ease: "power3.in",
      onComplete: onClose,
    });
  };

  return (
    <div
      ref={panelRef}
      className=" fixed top-0 right-0 w-2/5 h-full bg-white shadow-xl z-50" 
    >
      <div>
      <div className="p-4 flex justify-between items-center border-b bg-blue-900 text-white">
        <h2 className="text-lg font-semibold">Add Widget</h2>
        <button
          onClick={handleClose}
          className="text-white cursor-pointer"
        >
          <X size={32} weight="bold" />
        </button>
      </div>
      <nav className=" bg-gray-100">
        <ul className="flex">
          {tabs.map((tab) => (
            <li
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 text-center cursor-pointer py-3 transition-colors duration-200 ${
                activeTab === tab
                  ? "border-b-4 border-blue-600 text-blue-600 font-semibold"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {tab}
            </li>
          ))}
        </ul>
      </nav>
     

      <div className="p-4">
        <p>Widget form goes here...</p>
        <p>Active Tab: {activeTab}</p>
      </div>
      </div>
      <div className="absolute bottom-0 w-full p-4 flex justify-end ">
        <button className="px-4 py-2 bg-white border-2  border-blue-600 text-blue-600 rounded cursor-pointer">
          Cancel
        </button>
        <button className="ml-4 px-4 py-2 bg-blue-800 text-white rounded cursor-pointer">
          Confirm
        </button>
      </div>
    </div>
  )
}

export default AddWidget
