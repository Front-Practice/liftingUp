import { FaSearch } from "react-icons/fa";
import StudentView from "./studentView";
import Popup from "../ui/popup";
import FormControl from "./studentForm";
import { useState } from "react";
import type { IUser } from "../../types";

const Main = () => {
  const [data, setData] = useState([]);
  const [formData, setFormData] = useState({});
  const [popupMode, setPopupMode] = useState(false);
  const [editing, setEditing] = useState<IUser | null>(null);
  const [searchInput, setSearchInput] = useState("");

  const handleOpen = () => {
    setPopupMode(true);
  };

  const handleClose = () => {
    setPopupMode(false);
    setFormData({});
    setEditing(null);
  };

  const handleUpdate = (user: IUser) => {
    setFormData(user);
    setEditing(user);
    setPopupMode(true);
  };

  const handleDelete = (id: number) => {
    setData(data.filter((user: IUser) => user.id !== id));
  };
  return (
    <>
      <main>
        <div className="container mt-[30px]">
          <div className="relative flex gap-[20px] max-xl:flex-col">
            <FaSearch className="absolute top-3 left-4 text-[#999]" />
            <input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              type="text"
              placeholder="Search for a user..."
              className="w-[90%] h-[40px] px-[50px] outline-none bg-[white] placeholder:text-[#999] text-[#999] rounded-2xl max-xl:w-[100%]"
            />
            <button
              onClick={handleOpen}
              className="px-[27px] bg-[white] text-[#555] rounded-sm cursor-pointer hover:opacity-87 max-xl:w-[90px] h-[40px] mx-auto "
            >
              New
            </button>
          </div>

          <StudentView
            data={data}
            handleDelete={handleDelete}
            handleUpdate={handleUpdate}
            searchInput={searchInput}
          />
        </div>
        <Popup isShow={popupMode} onClose={handleClose}>
          <FormControl
            setPopupMode={setPopupMode}
            setData={setData}
            data={data}
            formData={formData}
            setFormData={setFormData}
            setEditing={setEditing}
            editing={editing}
          />
        </Popup>
      </main>
    </>
  );
};

export default Main;