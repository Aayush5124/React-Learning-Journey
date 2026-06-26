import { useEffect, useState } from "react";

function useGithubInfo(username) {

    const [data, setData] = useState({});

    useEffect(() => {

        if (!username) return;

        fetch(`https://api.github.com/users/${username}`)
            .then((res) => res.json())
            .then((res) => setData(res));

    }, [username]);

    return data;
}

export default useGithubInfo;