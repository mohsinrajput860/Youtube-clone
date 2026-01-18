import Header from './Header/Header'
import Sidebar from './Sidebar/Sidebar'

const MainLayout = ({ children, headerProps, sidebarProps, isWatchPage }) => {
    const isSidebarCollapsed = sidebarProps?.isCollapsed;

    return (
        <div className="min-h-screen overflow-x-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100 text-slate-900 transition-colors dark:from-slate-900 dark:via-slate-950 dark:to-black dark:text-slate-50">
            <Header {...headerProps} />

            <div className="flex pt-24">
                <Sidebar {...sidebarProps} />

                <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'md:ml-20' : 'md:ml-60'} ${isWatchPage ? 'px-0 py-0 sm:py-6 lg:px-4 xl:px-8' : 'px-4 py-6 sm:px-6 lg:px-12'}`}>
                    {children}
                </main>
            </div>
        </div>
    )
}

export default MainLayout
