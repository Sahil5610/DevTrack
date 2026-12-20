import { useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import {
    LayoutDashboard,
    CircleDot,
    Columns3,
    MessagesSquare
} from "lucide-react";

// Navigation links
const links = [
    {
        path: "/",
        label: "Dashboard",
        icon: LayoutDashboard
    },
    {
        path: "/issues",
        label: "Issues",
        icon: CircleDot
    },
    {
        path: "/board",
        label: "Kanban board",
        icon: Columns3
    },
    {
        path: "/discussions",
        label: "Discussions",
        icon: MessagesSquare
    }
];

export default function MainLayout() {

    const menu = useRef(null);
    const { pathname } = useLocation();

    // Determine current page title
    const title = links.find(
        (link) =>
            link.path === (pathname.replace(/\/$/, "") || "/")
    )?.label || "Workspace";

    return (

        <div className="min-h-screen bg-canvas text-ink **:focus-visible:outline-2 **:focus-visible:outline-offset-2 **:focus-visible:outline-primary">

            {/* Browser page title */}
            <title>{title} | DevTrack</title>

            {/* Accessibility */}
            <a
                href="#content"
                className="sr-only focus:fixed focus:not-sr-only focus:z-10 focus:bg-white focus:p-3"
            >
                Skip to content
            </a>

            {/* Desktop sidebar */}
            <aside className="fixed inset-y-0 hidden w-60 border-r border-line bg-surface lg:block">

                <Sidebar links={links} />

            </aside>

            {/* Mobile sidebar */}
            <dialog
                ref={menu}
                id="menu"
                aria-label="Navigation"
                className="m-0 h-dvh max-h-none w-72 backdrop:bg-slate-950/40"
            >

                <Sidebar
                    links={links}
                    close={() => menu.current?.close()}
                />

            </dialog>

            {/* Main content */}
            <div className="lg:pl-60">

                <Navbar
                    title={title}
                    open={() => menu.current?.showModal()}
                />

                <main
                    id="content"
                    tabIndex={-1}
                    className="mx-auto max-w-7xl p-4 sm:p-8"
                >

                    <Outlet />

                </main>

            </div>

        </div>
    );
}