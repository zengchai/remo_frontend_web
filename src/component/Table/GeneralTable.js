import { Space, Button, Popconfirm, message, Image } from "antd";

// Motorcycle Model Table Columns
export const modelColumns = () => [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
  },
  {
    title: "Image",
    dataIndex: "image",
    key: "image",
    render: (img) =>
      img ? (
        <Image
          src={img}
          alt="model"
          style={{ width: 60, height: 40, objectFit: "cover" }}
        />
      ) : (
        "-"
      ),
  },
  { title: "Brand", dataIndex: "brand", key: "brand" },
  { title: "Model", dataIndex: "model", key: "model" },
  { title: "Review Count", dataIndex: "reviewIdCount", key: "reviewIdCount" },
];

// Shop Table Columns
export const shopColumns = () => [
  {
    title: "ID",
    dataIndex: "id",
    key: "id",
  },
  {
    title: "Image",
    dataIndex: "image",
    key: "image",
    render: (img) =>
      img ? (
        <Image
          src={img}
          alt="shop"
          style={{ width: 60, height: 40, objectFit: "cover" }}
        />
      ) : (
        "-"
      ),
  },
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Address", dataIndex: "address", key: "address" },
  {
    title: "Map URL",
    dataIndex: "mapUrl",
    key: "mapUrl",
    render: (url) =>
      url ? (
        <a href={url} target="_blank" rel="noopener noreferrer">
          Map
        </a>
      ) : (
        "-"
      ),
  }
];