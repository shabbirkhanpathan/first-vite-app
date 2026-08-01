function ProfileCard() {

    const users = [
  {
    id: 1,
    name: "Shabbir Pathan",
    profession: "Frontend Developer",
    city: "Ahmedabad",
    image: "https://i.pravatar.cc/150?img=12",
  },
  {
    id: 2,
    name: "Priya Sharma",
    profession: "UI/UX Designer",
    city: "Mumbai",
    image: "https://i.pravatar.cc/150?img=32",
  },
  {
    id: 3,
    name: "Rahul Verma",
    profession: "React Developer",
    city: "Delhi",
    image: "https://i.pravatar.cc/150?img=15",
  },
  {
    id: 4,
    name: "Ayesha Khan",
    profession: "Backend Developer",
    city: "Pune",
    image: "https://i.pravatar.cc/150?img=45",
  },
];


  return (
    <div className="max-w-sm mx-auto rounded-2xl bg-white shadow-lg overflow-hidden border hover:shadow-2xl transition duration-300">
     {users.map((user) => (
         <div className="p-6 text-center">
        <img
          src={user.image}
          alt={user.name}
          className="w-28 h-28 rounded-full mx-auto border-4 border-blue-500 object-cover"
        />

        <h2 className="mt-4 text-2xl font-bold text-gray-800">
        
          {user.name}
        </h2>

        <p className="text-blue-600 font-medium">
          {user.profession}
        </p>

        <p className="text-gray-500 mt-1">
          📍 {user.city}
        </p>

        <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition curser-pointer">
          Follow
        </button>
      </div>
     ))}
    </div>
  );
}

export default ProfileCard;