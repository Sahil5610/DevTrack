import { NavLink } from "react-router-dom";
import { Layers, X } from "lucide-react";
import UserProfile from "./UserProfile";

export default function Sidebar({ links, close }) {

    return (

        <div className="flex h-full min-h-0 flex-col">

            {/* Brand */}
            <div className="flex h-20 shrink-0 items-center gap-3 px-6 text-xl font-bold tracking-tight">

                <Layers className="size-9 rounded-xl bg-primary p-2 text-white" />

                DevTrack

                {close && (

                    <button
                        className="ml-auto p-2"
                        onClick={close}
                        aria-label="Close navigation"
                    >
                        <X />
                    </button>

                )}

            </div>

            {/* Navigation */}
            <nav
                aria-label="Workspace"
                className="flex-1 space-y-2 overflow-y-auto px-4 pt-6"
            >

                {links.map(({ path, label, icon: Icon }) => (

                    <NavLink
                        key={path}
                        to={path}
                        end
                        onClick={close}
                        className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-canvas aria-[current=page]:bg-primary-light aria-[current=page]:text-primary-hover"
                    >

                        <Icon size={19} />

                        {label}

                    </NavLink>

                ))}

            </nav>

            {/* User profile and logout */}
            <div className="mt-auto shrink-0">
                <UserProfile />
            </div>

        </div>

    );
}