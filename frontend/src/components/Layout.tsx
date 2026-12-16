import { NavLink, Outlet } from "react-router-dom";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/react";

export function Layout() {
    return (
        <>
            <header>
                <nav>
                    <NavLink to="/games">Games</NavLink>
                    <NavLink to="/game-reviews">Game Reviews</NavLink>
                    <NavLink to="/game-library">Game Library</NavLink>

                    <Show when="signed-out">
                        <SignInButton />
                        <SignUpButton />
                    </Show>

                    <Show when="signed-in">
                        <UserButton />
                    </Show>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </>
    );
}