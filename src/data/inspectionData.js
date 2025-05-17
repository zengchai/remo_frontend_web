import { Space, Tag } from "antd";
export const inspectionColumns = [
  {
    title: "Id",
    dataIndex: "id",
    key: "id",
    sorter: (a, b) => a.brand.localeCompare(b.brand),
  },
  {
    title: "Model Id",
    dataIndex: "modelId",
    key: "modelId",
    sorter: (a, b) => a.model.localeCompare(b.model),
  },
  {
    title: "Date",
    dataIndex: "date",
    key: "date",
    sorter: (a, b) => new Date(a.date) - new Date(b.date),
  },
  {
    title: "Time",
    dataIndex: "time",
    key: "time",
    sorter: (a, b) => {
      const timeToMinutes = (timeStr) => {
        const [time, modifier] = timeStr.split(" ");
        let [hours, minutes] = time.split(":");
        hours = parseInt(hours);
        minutes = parseInt(minutes);
        if (modifier === "PM" && hours < 12) hours += 12;
        if (modifier === "AM" && hours === 12) hours = 0;
        return hours * 60 + minutes;
      };
      return timeToMinutes(a.time) - timeToMinutes(b.time);
    },
  },
  {
    title: "Shop",
    dataIndex: "shop",
    key: "shop",
    sorter: (a, b) => a.shop.localeCompare(b.shop),
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    filters: [
      { text: "PENDING", value: "PENDING" },
      { text: "APPROVED", value: "APPROVED" },
      { text: "COMPLETED", value: "COMPLETED" },
    ],
    onFilter: (value, record) => record.status === value,
    render: (status) => {
      let color = "";
      switch (status) {
        case "COMPLETED":
          color = "green";
          break;
        case "APPROVED":
          color = "blue";
          break;
        case "PENDING":
          color = "orange";
          break;
        default:
          color = "default";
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
