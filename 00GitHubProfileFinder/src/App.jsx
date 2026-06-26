import { useState } from "react";
import { GithubCard } from "./components";
import useGithubInfo from "./hooks/useGithubInfo";

function App() {

    const [username, setUsername] = useState("Aayush5124");

    const user = useGithubInfo(username);

    const [input, setInput] = useState("");

    return (

        <div className="min-h-screen bg-gray-900 flex flex-col justify-center items-center">
          

            <h1 className="text-5xl text-white mb-10">
                GitHub Profile Finder
            </h1>

            <div className="flex gap-3 mb-10 bg-white rounded-lg ">

                <input
                    type="text"
                    placeholder="Enter Username..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="px-4 py-2 rounded-lg outline-none w-72"
                />

                <button

                    onClick={() => setUsername(input)}

                    className="bg-blue-600 text-white px-5 rounded-lg"

                >
                    Search
                </button>

            </div>

            <GithubCard user={user} />

        </div>

    );
}

export default App;