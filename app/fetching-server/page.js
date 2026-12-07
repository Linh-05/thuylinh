import axios from "axios";

export default async function Page() {
    const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/foods`
    );

const data = response.data.data;
    return (
        <div>
            <h1>Danh sách món ăn</h1>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Tên món ăn</th>
                        <th>Giá</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.name}</td>
                            <td>{item.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}