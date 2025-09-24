import initialData from "../data/initialData.json";
import {useState} from "react";
import { X } from "@phosphor-icons/react";



const WidgetsPage = () => {
  const [categories, setCategories] = useState(initialData.categories);
  

  

  const removeWidget = (categoryId, widgetId) => {
    const updated = categories.map((cat) =>
      cat.id === categoryId
        ? {
            ...cat,
            widgets: cat.widgets.filter((w) => w.id !== widgetId),
          }
        : cat
    );
    setCategories(updated);
  };

 
  const addWidget = (categoryId, newWidget) => {
    const updated = categories.map((cat) =>
      cat.id === categoryId
        ? {
            ...cat,
            widgets: [...cat.widgets, newWidget],
          }
        : cat
    );
    setCategories(updated);
  };

  return (
    <div className="pl-8 pr-8">

      {categories.map((category) => (
        <div key={category.id} className="mb-10">
          <h2 className="text-xl font-semibold mb-4">{category.name}</h2>

          <div className="flex flex-row gap-4 flex-wrap">
            {category.widgets.map((widget) => (
              <div
                key={widget.id}
                className="relative p-4 w-64   border-gray-200 border-2 rounded shadow bg-white"
              >
                <button
                  onClick={() => removeWidget(category.id, widget.id)}
                  className="absolute top-2 right-2 text-blue-500 font-bold cursor-pointer"
                >
                  <X size={20} weight="bold" />
                </button>

                <h3 className="font-bold mb-1">{widget.name}</h3>
                <p className="text-sm text-gray-600">{widget.text}</p>
              </div>
            ))}

           <div className="w-64 flex items-center justify-center border-gray-200 border-2 rounded shadow bg-white">
            <button
              className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer"
              onClick={() =>
                addWidget(category.id, {
                  id: `w${Date.now()}`,
                  name: "New Widget", 
                  text: "This is a dynamically added widget.",
                })
              }
            >
              + Add Widget
            </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WidgetsPage;
