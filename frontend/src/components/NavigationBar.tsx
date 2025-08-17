// import { FaCrown } from "react-icons/fa6";
import ThemeButton from "./ThemeButton";
// import { FaCrown } from "react-icons/fa";
// import { GiLaurelCrown } from "react-icons/gi";
import { MdAddTask } from "react-icons/md";

interface NavigationBarProps {
    props: {
        theme: string;
        toggleTheme: () => void;
    };
}

export default function NavigationBar({ props }: NavigationBarProps) {
    return (
        <nav className="dark:bg-slate-800 bg-stone-600 p-3 flex justify-between items-center">
            <div className="text-white flex items-center gap-1">
                <div>
                    {/* <GiLaurelCrown /> */}
                    <MdAddTask />
                    {/* <FaCrown /> */}
                </div>
                <h1 className="font-mono">Tasking</h1>
            </div>
            <ThemeButton
                theme={props.theme}
                toggleTheme={props.toggleTheme}
            ></ThemeButton>
        </nav>
    );
}
