// Node modules
import { Outlet } from 'react-router-dom';

// Custom components
import { SideBar } from './components/SideBar';

const MainLayout = () => {
    return (
        <div className="flex max-w-screen">
            <SideBar />
            <main className="w-full ml-[320px]">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
