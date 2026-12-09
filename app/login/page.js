"use client";

import { useActionState } from "react";
import { loginAction } from "../actions"; // chỉnh lại đường dẫn cho đúng vị trí actions.js

export default function Login() {
    const [state, formAction, pending] = useActionState(
        loginAction,
        { message: "" }
    );

    return (
        <div>
            <h1>Đăng nhập</h1>

            <form action={formAction}>
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Mật khẩu"
                    required
                />

                <button type="submit" disabled={pending}>
                    {pending ? "Đang đăng nhập..." : "Đăng nhập"}
                </button>

                <p>{state?.message}</p>
            </form>
        </div>
    );
}