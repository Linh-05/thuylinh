"use server";

import axios from "axios";
import { redirect } from "next/navigation";

export async function getFoodsAction() {
    const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/foods`
    );
    return response.data.data;
}

export async function loginAction(prevState, formData) {
    const email = formData.get("email");
    const password = formData.get("password");

    try {
        const response = await axios.post(
            `${process.env.NEXT_PUBLIC_API_URL}/login`,
            {
                email,
                password
            }
        );

        console.log(response.data);
    } catch (error) {
        return {
            message:
                error.response?.data?.message ||
                "Đăng nhập thất bại"
        };
    }

    redirect("/fetching-server");
}