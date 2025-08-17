import { FaMoon, FaSun } from "react-icons/fa";

interface ThemeButtonProps {
    theme: string;
    toggleTheme: () => void;
}

export default function ThemeButton({ theme, toggleTheme }: ThemeButtonProps) {
    return (
        <label className="inline-flex items-center cursor-pointer">
            <input
                type="checkbox"
                checked={theme === "dark"}
                className="sr-only peer"
                onChange={toggleTheme}
            />
            <div className="relative w-11 h-6 bg-stone-900 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-stone-800 dark:peer-focus:ring-blue-700 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600 flex items-center justify-center duration-500 transition-all">
                {theme === "dark" ? (
                    <FaMoon className="text-yellow-400 text-sm -translate-x-2.5" />
                ) : (
                    <FaSun className="text-yellow-500 text-sm translate-x-2.5" />
                )}
            </div>
            <span className="ms-3 text-sm font-medium text-gray-300">
                {theme === "dark" ? "Dark Mode" : "Light Mode"}
            </span>
        </label>
    );
}
