/* eslint-disable @typescript-eslint/no-unsafe-function-type */
import { useState, type FC } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import type { IUser } from "../../types";

interface Props {
  data: IUser[];
  handleDelete: Function;
  handleUpdate: Function;
  searchInput: string;
}

const StudentView: FC<Props> = ({
  data,
  handleDelete,
  handleUpdate,
  searchInput,
}) => {
  const [tableMode, setTableMode] = useState(true);

  const handleTableMode = () => {
    setTableMode(!tableMode);
  };
  return (
    <>
      <div className="w-[150px] h-[75px] bg-[white] rounded-[40px] flex m-auto mt-[40px]">
        <div
          onClick={handleTableMode}
          className={`w-[50%] h-full rounded-[50%] flex items-center justify-center bg-[#2669ff] hover:opacity-85 ${
            !tableMode
              ? "transition-all bg-[white] text-[black] hover:text-[#2669ff]"
              : "transition-all text-[white] "
          } cursor-pointer`}
        >
          Table
        </div>
        <div
          onClick={handleTableMode}
          className={`w-[50%] h-full rounded-[50%] flex items-center justify-center hover:opacity-85 ${
            !tableMode
              ? "transition-all bg-[#2669ff] text-[white]"
              : "transition-all hover:text-[#2669ff]"
          } cursor-pointer`}
        >
          Card
        </div>
      </div>
      <div className="mt-[40px] pb-[40px]">
        {tableMode && (
          <table className="min-w-full table-auto rounded-md overflow-hidden">
            <thead className="bg-[#ffffff] text-[black]">
              <tr>
                <th className="px-11 py-4">#</th>
                <th className="px-11 py-4">Username</th>
                <th className="px-11 py-4">Email</th>
                <th className="px-11 py-4">Password</th>
                <th className="px-11 py-4">Age</th>
                <th className="px-11 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="text-center [&>tr:nth-child(even)]:bg-[#F3F3F3] [&>tr:nth-child(even)] [&>tr:nth-child(odd)]:text-[white] [&>tr:nth-child(odd)]">
              {data
                ?.filter(
                  (user) =>
                    user.username
                      ?.toLowerCase()
                      .includes(searchInput.toLowerCase()) ||
                    user.email
                      ?.toLowerCase()
                      .includes(searchInput.toLowerCase())
                )

                ?.map((user: IUser) => (
                  <tr key={user.id}>
                    <td className="data-cell py-4" data-cell="#">
                      {user.id}
                    </td>
                    <td className="data-cell py-4" data-cell="username">
                      {user.username}
                    </td>
                    <td className="data-cell py-4" data-cell="email">
                      {user.email}
                    </td>
                    <td className="data-cell py-4" data-cell="age">
                      {user.password}
                    </td>
                    <td className="data-cell py-4" data-cell="password">
                      {user.age}
                    </td>
                    <td className="py-4" data-cell="button">
                      <button
                        onClick={() => handleUpdate(user)}
                        className="px-3"
                      >
                        <FaEdit className="text-[green] text-[18px] cursor-pointer hover:opacity-70" />
                      </button>
                      <button
                        onClick={() => handleDelete(Number(user.id))}
                        className="px-3"
                      >
                        <FaTrash className="text-[red] text-[18px] cursor-pointer hover:opacity-70" />
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        )}

        {tableMode || (
          <div className="grid grid-cols-4 gap-[20px] rounded-md max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1">
            {data
              ?.filter(
                (user) =>
                  user.username
                    ?.toLowerCase()
                    .includes(searchInput.toLowerCase()) ||
                  user.email?.toLowerCase().includes(searchInput.toLowerCase())
              )
              ?.map((user) => (
                <div
                  key={user.id}
                  className="bg-white border border-gray-300 rounded-md shadow-md p-5 flex flex-col justify-between gap-[15px]"
                >
                  <h1 className="font-semibold">
                    #: <span className="text-[#555]">{user.id}</span>
                  </h1>
                  <p className="font-semibold">
                    Username:{" "}
                    <span className="text-[#555]">{user.username}</span>
                  </p>
                  <p className="font-semibold">
                    Email:{" "}
                    <span className="text-[#555] break-words">
                      {user.email}
                    </span>
                  </p>
                  <p className="font-semibold">
                    Password:{" "}
                    <span className="text-[#555]">{user.password}</span>
                  </p>
                  <p className="font-semibold">
                    Age: <span className="text-[#555]">{user.age}</span>
                  </p>
                  <div className="flex gap-10">
                    <button onClick={() => handleUpdate(user)} className="">
                      <FaEdit className="text-[green] text-[18px] cursor-pointer hover:opacity-70" />
                    </button>
                    <button
                      onClick={() => handleDelete(Number(user.id))}
                      className=""
                    >
                      <FaTrash className="text-[red] text-[18px] cursor-pointer hover:opacity-70" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </>
  );
};

export default StudentView;