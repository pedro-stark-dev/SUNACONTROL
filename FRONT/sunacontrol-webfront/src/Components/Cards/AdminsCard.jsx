import { useEffect, useState } from "react";
import { FaUserTag } from "react-icons/fa";
import apiClient from "../../Services/Api";
const AdminsCard = () => {
    const [admins, setAdmins] = useState([])
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const fetchAdmins = async () => {
            try {
                const { data } = await apiClient.get('/users');

                const admins = data
                    .filter(u => u.roles?.some(r => r.role_name === 'ADMIN'))
                    .map(u => ({
                        role: 'ADMIN',
                    }));

                setAdmins(admins);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAdmins();
    }, []);

    return (
        <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm">Administradores</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{loading ? '...': admins.length}</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
                    <FaUserTag className="text-purple-600 text-xl" />
                </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
                <span className="text-sm text-gray-600">
                    Com acesso total
                </span>
            </div>
        </div>

    );
};

export default AdminsCard