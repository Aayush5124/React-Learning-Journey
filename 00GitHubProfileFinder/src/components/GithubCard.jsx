function GithubCard({ user }) {

    if (!user?.login) {
        return (
            <h2 className="text-white text-center">
                Search a GitHub User
            </h2>
        );
    }

    return (

        <div className="bg-white rounded-xl shadow-xl p-6 w-[350px]">

            <img
                src={user.avatar_url}
                alt="avatar"
                className="w-32 h-32 rounded-full mx-auto"
            />

            <h2 className="text-2xl font-bold text-center mt-4">
                {user.name}
            </h2>

            <p className="text-center text-gray-500">
                @{user.login}
            </p>

            <p className="text-center mt-2">
                {user.bio}
            </p>

            <div className="flex justify-between mt-6">

                <div>

                    <h3 className="font-bold">
                        Followers
                    </h3>

                    <p>{user.followers}</p>

                </div>

                <div>

                    <h3 className="font-bold">
                        Following
                    </h3>

                    <p>{user.following}</p>

                </div>

                <div>

                    <h3 className="font-bold">
                        Repositories
                    </h3>

                    <p>{user.public_repos}</p>

                </div>

            </div>

        </div>

    );
}

export default GithubCard;