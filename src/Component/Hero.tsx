
import { FiBookOpen } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
const Hero = () => {
    const navigate = useNavigate();

  return (
    <div className=" p-7">
        <div className=" h-100 lg:mx-20 inset-shadow-sm inset-shadow-gray-300 rounded-lg bg-white">
            <div className="py-10 flex flex-col gap-5 justify-center items-center">
                <FiBookOpen className="text-7xl text-gray-500 " />  
                <h1 className="text-2xl font-bold">Start Your Journal Journey</h1>
                <p className="text-center text-gray-600 ">Welcome to your personal journal! Create your first entry<br></br> to begin capturing your thoughts, feelings, and experiences</p>
                <button  onClick={() => navigate('new-entry')}
                className="text-white bg-gradient-to-r from-orange-400 to-orange-300  rounded-md  w-60 h-10"> 
                    <span className="mx-2">+</span>
                    Create Your First Entry</button>
            </div>
                   
        </div>
    
    </div>
  )
}

export default Hero
