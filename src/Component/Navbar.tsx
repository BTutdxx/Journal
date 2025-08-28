import { useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();
  return (
    <div className="bg-gradient-to-r from-orange-400 to-orange-200 py-10
     w-full flex justify-between items-center">
        <div className="mx-5 text-white lg:mx-20">
            <h1 className="text-3xl font-bold">My Journal</h1>
            <p className="font-semibold">Capture your thoughts, one entry at a time </p>
        </div>
        <div>
            <button onClick={() => navigate('new-entry')}
             className="font-light text-gray-100  rounded w-40 h-10 shadow-xl/20 me-8 lg:me-20  hover:bg-orange-300 " >
            <span className="mx-2">+
            </span>
                New Entry
            </button>
        </div>

    </div>
    
  );
}

export default Navbar
