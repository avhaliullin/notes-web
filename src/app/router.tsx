import {Navigate, Route, Routes} from 'react-router-dom';
import InboxPage from '@/pages/inbox';
import BacklogPage from '@/pages/backlog';

export function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/inbox" replace/>}/>
            <Route path="/inbox" element={<InboxPage/>}/>
            <Route path="/backlog/:backlogId" element={<BacklogPage/>}/>
        </Routes>
    );
}
