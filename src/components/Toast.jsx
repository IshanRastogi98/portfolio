"use client";

import { Toaster as Sonner, toast } from "sonner";
import {
    CheckCircle2,
    XCircle,
    Info,
    Loader,
    AlertCircle,
} from "lucide-react";

const Toaster = (props) => {
    return (
        <Sonner
            theme="light"
            className="toaster"
            richColors
            toastOptions={{
                classNames: {
                    toast: "bg-white text-gray-900 border-gray-200 shadow-lg",
                    description: "text-gray-500",
                    actionButton: "bg-purple-500 text-white",
                    cancelButton: "bg-gray-200 text-gray-500",
                },
            }}
            icons={{
                success: <CheckCircle2 className="text-green-500" />,
                error: <XCircle className="text-red-500" />,
                info: <Info className="text-blue-500" />,
                loading: <Loader className="animate-spin text-purple-500" />,
                warning: <AlertCircle className="text-yellow-500" />,
            }}
            style={{ zIndex: 9999 }}
            {...props}
        />
    );
};

export { Toaster, toast };
