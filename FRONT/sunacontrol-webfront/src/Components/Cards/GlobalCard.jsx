import React from 'react'
import { FaDotCircle } from 'react-icons/fa'

const GlobalCard = ({
    title = "Título",
    subtitle = "subtitulo",
    value = "0",
    icon: Icon = FaDotCircle, // default garantido
    iconColor = "text-blue-600",
    iconBg = "bg-purple-100"
}) => {
    return (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm font-medium">{title}</p>
                    <h3 className="text-2xl font-bold text-gray-900 mt-1">{value}</h3>
                </div>
                <div className={`w-12 h-12 rounded-full ${iconBg} flex items-center justify-center`}>
                    <Icon className={`text-xl ${iconColor}`} />
                </div>
            </div>

            {subtitle && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-600">{subtitle}</span>
                </div>
            )}
        </div>
    )
}

export default GlobalCard
