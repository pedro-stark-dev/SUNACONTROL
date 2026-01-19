import { useEffect, useState } from "react";
import { FaUserCheck } from "react-icons/fa";
import apiClient from "../../Services/Api";

const UsersCard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await apiClient.get('/users');

                const defaultUsers = data.filter(u =>
                    u.roles?.some(r => r.role_name === 'DEFAULT')
                );

                setUsers(defaultUsers);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm">Usuários padrão</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        {loading ? '...' : users.length}
                    </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <FaUserCheck className="text-green-600 text-xl" />
                </div>
            </div>
        </div>
    );
};

export default UsersCard;
