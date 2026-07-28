import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { UsersIcon } from "lucide-react";

import { getUserFriends } from "../lib/api";
import FriendCard from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";

const FriendsPage = () => {
  const {
    data: friends = [],
    isLoading,
  } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Your Friends
            </h1>

            <p className="text-base-content/70 mt-2">
              Chat with and manage your language exchange friends.
            </p>
          </div>

          <Link to="/notifications" className="btn btn-outline">
            <UsersIcon className="size-5 mr-2" />
            Friend Requests
          </Link>
        </div>

        {/* Friends */}
        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <span className="loading loading-spinner loading-lg"></span>
          </div>
        ) : friends.length === 0 ? (
          <NoFriendsFound />
        ) : (
          <>
            <div className="mb-5">
              <h2 className="text-xl font-semibold">
                {friends.length} Friend{friends.length !== 1 && "s"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {friends.map((friend) => (
                <FriendCard
                  key={friend._id}
                  friend={friend}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default FriendsPage;