import { Card, Table } from "antd";
import "./GhibliShow.css";

function GhibliShow({ title, genre, synopsis, main_characters }) {
  const columns = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Character Name", dataIndex: "name", key: "name" },
    { title: "Role", dataIndex: "role", key: "role" },
    { title: "Abilities / Power", dataIndex: "ability", key: "ability" },
  ];

  return (
    <Card className="ghibli-card" bordered>
      <h2 className="show-title">{title}</h2>
      <p className="show-genre"><em>{genre}</em></p>
      <p className="show-synopsis"><strong>Synopsis:</strong> {synopsis}</p>
      <p className="show-characters"><strong>Main Characters:</strong></p>
      <Table
        columns={columns}
        dataSource={main_characters}
        pagination={false}
        bordered
        size="middle"
        rowKey="id"
      />
    </Card>
  );
}

export default GhibliShow;
