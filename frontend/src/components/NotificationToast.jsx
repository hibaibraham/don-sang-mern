import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

// Notification affichée pendant 3 secondes
export default function NotificationToast() {
    const { message, visible, id } = useSelector((state) => state.ui);
    const dispatch = useDispatch();

    useEffect(() => {
        if (!visible) return;

        const timer = setTimeout(() => dispatch(hideToast()), 3000);

        // Nouvelle notification avant la fin : on annule l'ancien minuteur
        return () => clearTimeout(timer);
    }, [visible, id, dispatch]);

    if (!visible) return null;

    return <div className="toast">{message}</div>;
}
