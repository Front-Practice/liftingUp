/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import React, { type FC } from "react";
import { FaTimes } from "react-icons/fa";
import type { IUser } from "../../types";

interface Props {
  data: IUser[];
  setData: Function;
  formData: IUser;
  setFormData: Function;
  setPopupMode: Function;
  setEditing: Function;
  editing: IUser | null;
}

const initialState: IUser = {
  id: "",
  username: "",
  email: "",
  password: "",
  age: "",
};

const StudentForm: FC<Props> = ({
  setPopupMode,
  setData,
  data,
  formData,
  setFormData,
  setEditing,
  editing,
}) => {
  const handleClose = () => {
    setEditing(null)
    setFormData(initialState)
    setPopupMode(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev: IUser) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (editing) {
      const updatedData = data?.map((user) =>
        user.id === editing.id
          ? {
              ...user,
              username: formData.username,
              email: formData.email,
              password: formData.password,
              age: formData.age,
            }
          : user
      );
      setData(updatedData);
      setFormData(initialState);
      setEditing(null);
      handleClose();
    } else {
      const lastId = data.length > 0 ? data[data.length - 1]?.id ?? 0 : 0;
      const newUser = {
        ...formData,
        id: Number(lastId) + 1,
      };
      setData((prev: IUser[]) => [...prev, newUser]);
      setFormData(initialState);
      handleClose();
    }
  };

  return (
    <div className="relative size-100 bg-white rounded-lg">
      <FaTimes
        onClick={handleClose}
        className="absolute right-2 top-2 cursor-pointer hover:opacity-70"
      />
      <h1 className="font-medium text-2xl text-center pt-[30px] text-[dodgerblue]">
        {editing ? "Update a user" : "Create a user"}
      </h1>

      <form
        className="flex flex-col items-center gap-[15px] pt-[20px]"
        onSubmit={handleSubmit}
      >
        <input
          name="username"
          value={formData.username ?? ""}
          onChange={handleChange}
          type="text"
          className="border w-[75%] h-[40px] outline-none px-[15px]"
          placeholder="Enter username..."
        />
        <input
          name="email"
          value={formData.email ?? ""}
          onChange={handleChange}
          type="email"
          className="border w-[75%] h-[40px] outline-none px-[15px]"
          placeholder="Enter email..."
        />
        <input
          name="password"
          value={formData.password ?? ""}
          onChange={handleChange}
          type="password"
          className="border w-[75%] h-[40px] outline-none px-[15px]"
          placeholder="Enter password..."
        />
        <input
          name="age"
          value={formData.age ?? ""}
          onChange={handleChange}
          type="number"
          className="border w-[75%] h-[40px] outline-none px-[15px]"
          placeholder="Enter Age..."
        />
        <button className="border w-[75%] h-[40px] mt-[5px] text-[white] bg-[dodgerblue] cursor-pointer hover:opacity-75">
          {editing ? "Save" : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default React.memo(StudentForm);