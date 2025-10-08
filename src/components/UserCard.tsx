import { FaUserCircle } from "react-icons/fa";

interface UserCardProps {
    person: {
        name: string;
        following: boolean;
    };
}

const UserCard = ({ person }: UserCardProps) => {
    return (
        <div className="flex items-center justify-between">
            <section className="flex items-center">
                <FaUserCircle className="text-3xl mr-3 text-gray-500" />
                <span>{person.name}</span>
            </section>

            <button className="text-blue-500 hover:text-blue-700">
                {person.following ? "Following" : "Follow"}
            </button>
        </div>
    );
};

export default UserCard;