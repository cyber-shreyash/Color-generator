import { useState } from "react";

export const Input = () => {
    const [entry, setEntry] = useState("");
    const [color, setColor] = useState("white");
    const [favourites, setFavourites] = useState([]);

    const clear = () => {
        setEntry("");
        setColor("white");
    };

    const copyCode = (text) => {
        navigator.clipboard.writeText(text);
        alert("Copied !!!");
    };

    const deleteindex = (i) => {
        const newArray = favourites.filter(
            (item, index) => index !== i
        );
        setFavourites(newArray);
    };

    const isValidHex = (value) => {
        return /^#[0-9A-Fa-f]{6}$/.test(value);
    };

    const addtoFavourite = () => {
        const clean = entry.trim();

        if (!isValidHex(clean)) {
            alert("Please enter a valid hex color (like #ff0000)");
            return;
        }

        setFavourites([
            ...favourites,
            { code: clean }
        ]);

        setEntry("");
    };

    return (
        <div className="flex items-center justify-center p-4">

            <div className="bg-slate-300 w-full max-w-md p-6 rounded-xl shadow-lg mb">

                {/* Input Section */}
                <div className="flex gap-2 mb-4">

                    <input
                        type="text"
                        placeholder="Enter hex code"
                        value={entry}
                        onChange={(e) => {
                            const value = e.target.value;
                            setEntry(value);

                            if (isValidHex(value)) {
                                setColor(value);
                            }
                        }}
                        className="flex-1 px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-blue-400"
                    />

                    <button
                        onClick={addtoFavourite}
                        className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                    >
                        Add
                    </button>

                    <button
                        onClick={clear}
                        className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-500"
                    >
                        Clear
                    </button>

                </div>

                {/* Preview Box */}
                <div
                    className="w-full h-36 border rounded-md mb-4"
                    style={{ backgroundColor: color }}
                ></div>

                {/* Favourites */}
                <div className="space-y-2 max-h-48 overflow-y-auto">

                    {favourites.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between p-2 bg-gray-100 rounded-md"
                        >

                            {/* Left Section */}
                            <div className="flex items-center gap-3">

                                <div
                                    className="w-6 h-6 border rounded"
                                    style={{ backgroundColor: item.code }}
                                ></div>

                                <span className="text-sm font-medium">
                                    {item.code}
                                </span>

                            </div>

                            {/* Buttons */}
                            <div className="flex gap-2">

                                <button
                                    onClick={() => copyCode(item.code)}
                                    className="bg-green-500 text-white px-2 py-1 text-sm rounded hover:bg-green-600"
                                >
                                    Copy
                                </button>

                                <button
                                    onClick={() => deleteindex(index)}
                                    className="bg-red-500 text-white px-2 py-1 text-sm rounded hover:bg-red-600"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </div>
    );
};
