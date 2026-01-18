import { FaUserCheck } from "react-icons/fa";

const UsersCard = () => {
    return (
        <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm">Usuários Ativos</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">ynh</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <FaUserCheck className="text-green-600 text-xl" />
                </div>
            </div>
        </div>
    );
}
export default UsersCard