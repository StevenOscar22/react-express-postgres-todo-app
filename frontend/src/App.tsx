import { useEffect, useState } from "react";
import "./index.css";
import NavigationBar from "./components/NavigationBar";

// icons
import { CiEdit } from "react-icons/ci";
import { TbCancel } from "react-icons/tb";
import { MdDownloadDone } from "react-icons/md";
// import { MdDone } from "react-icons/md";
import { MdOutlineDeleteForever } from "react-icons/md";

interface Task {
    id: string;
    description: string;
    completed: boolean;
    createdAt: string; // atau Date jika langsung convert
    isEditing: boolean;
}

function App() {
    const [theme, setTheme] = useState("dark");
    const [task, setTask] = useState("");
    const [updateTaskDescription, setUpdateTaskDescription] = useState("");
    const [taskFromDB, setTaskFromDB] = useState<Task[]>([]);
    const [refresh, setRefresh] = useState(false);

    const toggleTheme = () => {
        setTheme((theme) => (theme === "dark" ? "" : "dark"));
    };

    const handleAddTask = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log("Task added:", task);
        // Here you would typically send the task to your backend API
        // For example, using fetch or axios to post the task
        await fetch(`${import.meta.env.VITE_API_URL}/tasks`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ task }),
        });
        setTask(""); // Clear the input after adding the task
        setRefresh((prev) => !prev); // trigger refresh
    };

    const handleDeleteTask = async (id: string) => {
        console.log("Task deleted:", id);
        // Here you would typically send a delete request to your backend API
        await fetch(`${import.meta.env.VITE_API_URL}/tasks/${id}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
            },
        })
            .then((response) => response.json())
            .then(() => {
                // Optionally, you can update the state to remove the task from the UI
                setTaskFromDB((prevTasks) =>
                    prevTasks.filter((task) => task.id !== id)
                );
            })
            .catch((error) => console.error("Error deleting task:", error));
    };

    const handleUpdateTask = async (
        e: React.FormEvent<HTMLFormElement>,
        id: string
    ) => {
        e.preventDefault();
        console.log("Task updated:", id);
        // Here you would typically send an update request to your backend API
        await fetch(`${import.meta.env.VITE_API_URL}/tasks/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ description: updateTaskDescription }),
        })
            .then((response) => response.json())
            .then((updatedTask) => {
                // Optionally, you can update the state to reflect the updated task
                setTaskFromDB((prevTasks) =>
                    prevTasks.map((task) =>
                        task.id === id
                            ? { ...updatedTask, isEditing: false }
                            : task
                    )
                );
            })
            .catch((error) => console.error("Error updating task:", error));

        setUpdateTaskDescription(""); // Clear the input after updating the task
    };

    const toggleEditTask = (id: string) => {
        setTaskFromDB((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, isEditing: !task.isEditing } : task
            )
        );
    };

    const toggleCancelEditTask = (id: string) => {
        setTaskFromDB((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id ? { ...task, isEditing: false } : task
            )
        );
    };

    const handleFinishTask = async (id: string) => {
        console.log("Task Finish:", id);
        // Here you would typically send an update request to your backend API
        await fetch(`${import.meta.env.VITE_API_URL}/tasks/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                completed: true,
            }),
        })
            .then((response) => response.json())
            .then((finishedTask) => {
                // Optionally, you can update the state to reflect the updated task
                setTaskFromDB((prevTasks) =>
                    prevTasks.map((task) =>
                        task.id === id ? finishedTask : task
                    )
                );
            })
            .catch((error) => console.error("Error updating task:", error));
    };

    const handleCancelFinishTask = async (id: string) => {
        console.log("Task Cancel Finish:", id);
        // Here you would typically send an update request to your backend API
        await fetch(`${import.meta.env.VITE_API_URL}/tasks/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                completed: false,
            }),
        })
            .then((response) => response.json())
            .then((finishedTask) => {
                // Optionally, you can update the state to reflect the updated task
                setTaskFromDB((prevTasks) =>
                    prevTasks.map((task) =>
                        task.id === id ? finishedTask : task
                    )
                );
            })
            .catch((error) => console.error("Error updating task:", error));
    };

    // Get tasks from the backend
    const fetchTasks = async () => {
        await fetch(`${import.meta.env.VITE_API_URL}/tasks`)
            .then((response) => response.json())
            .then((data) => {
                const tasksWithEditing = data.map((task: Task) => ({
                    ...task,
                    isEditing: false,
                }));
                setTaskFromDB(tasksWithEditing);
            })
            .catch((error) => console.error("Error fetching tasks:", error));
    };

    useEffect(() => {
        fetchTasks();
    }, [refresh]); // fetch ulang setiap kali refresh berubah

    // Set initial theme based on system preference
    return (
        <div
            className={`${
                theme === "dark" ? "dark" : ""
            } dark:bg-slate-900 bg-amber-50 min-h-screen duration-300 transition-all`}
        >
            <NavigationBar props={{ theme, toggleTheme }}></NavigationBar>
            <div className="flex items-center flex-col min-h-[calc(100vh-4.5rem)]">
                <div className="mt-7 flex-1 min-w-[80vw] py-5">
                    <h1 className="font-mono text-xl dark:text-amber-500 dark:text-shadow-amber-600 text-stone-800 text-shadow-sm text-shadow-stone-400 text-center mb-4 -translate-x-20 transition-colors">
                        What's Up, Steven!
                    </h1>
                    <form
                        onSubmit={handleAddTask}
                        method="post"
                        className="flex justify-center items-center"
                    >
                        <input
                            type="text"
                            className="dark:bg-slate-200 bg-stone-400 text-black px-2 py-1 rounded-tl-sm rounded-bl-sm min-w-[18%]"
                            placeholder="Add your task here"
                            name="task"
                            onChange={(e) => setTask(e.target.value)}
                            autoComplete="off"
                            value={task}
                            required
                        />
                        <button
                            className="dark:bg-amber-600 bg-stone-600 text-white px-2 py-[4.1px] rounded-tr-sm rounded-br-sm hover:bg-amber-700 transition-colors duration-300 cursor-pointer"
                            type="submit"
                        >
                            Add Task
                        </button>
                    </form>
                    {taskFromDB.length > 0 ? (
                        <div className="flex flex-col items-center min-h-[62vh] mt-20 overflow-y-auto">
                            <h1 className="text-xl dark:text-amber-500 dark:text-shadow-amber-600 text-stone-800 text-shadow-sm text-shadow-stone-400 text-center">
                                You have {taskFromDB.length} task for today!
                            </h1>
                            {taskFromDB.map((task) =>
                                task.isEditing ? (
                                    <div
                                        className="flex items-center bg-stone-500 dark:bg-slate-800 p-4 rounded-lg shadow-md w-full max-w-md my-2"
                                        key={task.id}
                                    >
                                        <form
                                            onSubmit={(e) => {
                                                handleUpdateTask(e, task.id);
                                            }}
                                            method="post"
                                            className="w-full"
                                        >
                                            <div className="flex min-w-fit">
                                                <input
                                                    type="text"
                                                    className="bg-transparent text-white px-2 py-1 rounded-tl-sm rounded-bl-sm w-[85%]"
                                                    placeholder="Add your task here"
                                                    name="update_task"
                                                    onChange={(e) =>
                                                        setUpdateTaskDescription(
                                                            e.target.value
                                                        )
                                                    }
                                                    autoComplete="off"
                                                    defaultValue={
                                                        task.description
                                                    }
                                                    required
                                                />
                                                <button
                                                    className="dark:bg-amber-600 bg-stone-600 text-white px-2 rounded-sm hover:bg-amber-700 transition-colors duration-300 cursor-pointer text-xs"
                                                    type="submit"
                                                >
                                                    Update
                                                </button>
                                                <button
                                                    type="button"
                                                    className="dark:bg-red-600 bg-stone-700 text-white px-2 rounded-sm hover:bg-red-700 transition-colors duration-300 cursor-pointer ml-1 text-xs"
                                                    onClick={() =>
                                                        toggleCancelEditTask(
                                                            task.id
                                                        )
                                                    }
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                            <p className="text-sm text-gray-100 dark:text-gray-300">
                                                Created at:{" "}
                                                {new Date(
                                                    task.createdAt
                                                ).toLocaleString()}
                                            </p>
                                            <div
                                                className={`${
                                                    task.completed
                                                        ? "dark:bg-green-700 bg-green-800"
                                                        : "bg-gray-600"
                                                } px-1.5 max-w-fit rounded-full mt-2`}
                                            >
                                                <p className="text-sm text-gray-100 dark:text-gray-300">
                                                    Status:{" "}
                                                    {task.completed
                                                        ? "Completed"
                                                        : "Pending"}
                                                </p>
                                            </div>
                                        </form>
                                    </div>
                                ) : (
                                    <div
                                        className="flex justify-between items-center bg-stone-500 dark:bg-slate-800 px-4 pt-2 pb-3 rounded-lg shadow-md w-full max-w-md my-2"
                                        key={task.id}
                                    >
                                        <div>
                                            <h2 className="text-lg font-semibold dark:text-amber-500 text-yellow-200">
                                                {task.description}
                                            </h2>
                                            <p className="text-sm text-gray-100 dark:text-gray-300">
                                                Created at:{" "}
                                                {new Date(
                                                    task.createdAt
                                                ).toLocaleString()}
                                            </p>
                                            <div
                                                className={`${
                                                    task.completed
                                                        ? "dark:bg-green-700 bg-green-800"
                                                        : "bg-gray-600"
                                                } px-1.5 max-w-fit rounded-full mt-2`}
                                            >
                                                <p className="text-sm text-gray-100 dark:text-gray-300">
                                                    Status:{" "}
                                                    {task.completed
                                                        ? "Completed"
                                                        : "Pending"}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                type="button"
                                                className="cursor-pointer bg-red-400 p-1 rounded-full text-lg"
                                                onClick={() =>
                                                    handleDeleteTask(task.id)
                                                }
                                            >
                                                <MdOutlineDeleteForever />
                                            </button>
                                            <button
                                                type="button"
                                                className="cursor-pointer bg-blue-400 p-1 rounded-full text-lg"
                                                onClick={() =>
                                                    toggleEditTask(task.id)
                                                }
                                            >
                                                <CiEdit />
                                            </button>
                                            {task.completed ? (
                                                <button
                                                    type="button"
                                                    className="cursor-pointer bg-red-400 p-1 rounded-full text-lg"
                                                    onClick={() =>
                                                        handleCancelFinishTask(
                                                            task.id
                                                        )
                                                    }
                                                >
                                                    {/* <MdDone /> */}
                                                    <TbCancel />
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="cursor-pointer bg-green-400 p-1 rounded-full text-lg"
                                                    onClick={() =>
                                                        handleFinishTask(
                                                            task.id
                                                        )
                                                    }
                                                >
                                                    {/* <MdDone /> */}
                                                    <MdDownloadDone />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    ) : (
                        <div className="rounded-lg overflow-hidden max-w-screen min-h-[70vh] flex flex-col items-center justify-center mt-5">
                            <img
                                src="./svgs/6297060.svg"
                                alt=""
                                width={400}
                                height={400}
                            />
                            <h1 className="text-2xl dark:text-amber-500 dark:text-shadow-amber-600 text-stone-800 text-shadow-sm text-shadow-stone-400 text-center -translate-y-6 transition-colors">
                                You have no task for today!
                            </h1>
                        </div>
                    )}
                </div>
            </div>
            {/* <button
                onClick={() => toggleTheme()}
                className="bg-black text-white hover:cursor-pointer dark:bg-white dark:text-black px-4 py-2 rounded mt-4"
            >
                Set Theme
            </button> */}
        </div>
    );
}

export default App;
