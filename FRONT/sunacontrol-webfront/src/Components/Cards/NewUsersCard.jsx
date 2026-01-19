import { useEffect, useState } from 'react';
import { FaPlus, FaChartLine } from 'react-icons/fa';
import apiClient from '../../Services/Api';

const NewUsersCard = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const { data } = await apiClient.get('/users');

                const now = new Date();
                const last30Days = new Date();
                last30Days.setDate(now.getDate() - 30);

                const recentUsers = data.filter(u => {
                    const createdAt = new Date(u.created_at);
                    return createdAt >= last30Days;
                });

                setUsers(recentUsers);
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
                    <p className="text-gray-500 text-sm">Novos (30 dias)</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                        {loading ? '...' : users.length}
                    </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                    <FaPlus className="text-orange-600 text-xl" />
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-green-600 flex items-center">
                    <FaChartLine className="mr-1" />
                    Crescimento recente
                </p>
            </div>
        </div>
    );
};

export default NewUsersCard;
