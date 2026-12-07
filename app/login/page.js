"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const router = useRouter();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_URL}/login`,
                {
                    email,
                    password
                }
            );

            console.log(response.data);

            router.push("/fetching-server");

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Đăng nhập thất bại"
            );
        }
    };

    return (
        <div>
            <h1>Đăng nhập</h1>

            <form onSubmit={handleLogin}>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Mật khẩu"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">
                    Đăng nhập
                </button>

                <p>{message}</p>
            </form>
        </div>
    );
}