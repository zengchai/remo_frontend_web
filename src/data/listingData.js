import { Space, Tag } from "antd";

export const brands = ["Yamaha", "Honda", "Suzuki", "Kawasaki"];

export const models = {
  Yamaha: ["YZF-R1", "YZF-R6", "MT-09"],
  Honda: ["CBR1000RR", "CBR600RR", "CB500F"],
  Suzuki: ["GSX-R1000", "GSX-R750", "SV650"],
  Kawasaki: ["Ninja ZX-10R", "Ninja 650", "Z900"],
};

export const listingFilters = [
  { text: "NON ACTIVE", value: "NON ACTIVE" },
  { text: "ACTIVE", value: "ACTIVE" },
  { text: "PENDING", value: "PENDING" },
  { text: "SUBMITTED", value: "SUBMITTED" },
]

export const listingTable = [
  {
    title: "Id",
    dataIndex: "id",
    key: "id",
    render: (text) => <a>{text}</a>,
  },
  {
    title: "Brand",
    dataIndex: "brand",
    key: "brand",
    sorter: (a, b) => a.brand.length - b.brand.length,
  },
  {
    title: "Model",
    dataIndex: "model",
    key: "model",
    sorter: (a, b) => a.model.length - b.model.length,
  },
  {
    title: "Manufactured Year",
    dataIndex: "manufacturedyear",
    key: "manufacturedyear",
    sorter: {
      compare: (a, b) => a.manufacturedyear - b.manufacturedyear,
      multiple: 1,
    },
  },
  {
    title: "Price (RM)",
    dataIndex: "price",
    key: "price",
    sorter: {
      compare: (a, b) => a.price - b.price,
      multiple: 1,
    },
  },
  {
    title: "State",
    dataIndex: "state",
    key: "state",
    sorter: (a, b) => a.state.length - b.state.length,
  },
  {
    title: "Area",
    dataIndex: "area",
    key: "area",
    sorter: (a, b) => a.area.length - b.area.length,
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    filters: listingFilters,
    onFilter: (value, record) => record.status === value,
    render: (status) => {
      let color;
      switch (status) {
        case "SUBMITTED":
          color = "default";
          break;
        case "PENDING":
          color = "orange";
          break;
        case "NON ACTIVE":
          color = "red";
          break;
        case "ACTIVE":
          color = "green";
          break;
        default:
          color = "gray";
      }
      return (
        <Tag color={color} key={status}>
          {status.toUpperCase()}
        </Tag>
      );
    },
  },
  {
    title: "Action",
    key: "action",
    render: () => (
      <Space size="middle">
        <a>View</a>
        <a>Delete</a>
      </Space>
    ),
  },
];
