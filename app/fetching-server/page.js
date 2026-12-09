import { getFoodsAction } from "../actions"; // chỉnh lại đường dẫn cho đúng vị trí actions.js

export default async function Page() {
    const data = await getFoodsAction();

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