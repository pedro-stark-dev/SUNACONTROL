import {FaUsers} from 'react-icons/fa'
import { useEffect, useState } from "react";
import apiClient from "../../Services/Api";
const TotalUsersCard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await apiClient.get('/users');

                const totalUsers = data.filter(u =>
                    u.roles?.[0]?.role_name ?? 'DEFAULT',
                );

                setUsers(totalUsers);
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
                    <p className="text-gray-500 text-sm">Total de Usuários</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{loading? "...": users.length}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                    <FaUsers className="text-blue-600 text-xl" />
                </div>
            </div>
        </div>
    );
}

export default TotalUsersCard