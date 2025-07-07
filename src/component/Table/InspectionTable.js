import { Space, Tag, Button, Popconfirm, message } from "antd";
import { handleDeleteInspection } from "../../features/inspection/inspectionService";

export const inspectionColumns = (refetch) => [
  {
    title: "Id",
    dataIndex: "id",
    key: "id",
    sorter: (a, b) => a.id.localeCompare(b.id),
  },
  {
    title: "Motorcycle Listing Id",
    dataIndex: "motorcycleListingId",
    key: "motorcycleListingId",
    sorter: (a, b) => a.motorcycleListingId.localeCompare(b.motorcycleListingId),
    render: (_, record) => (
      <a href={`/listing/${record.motorcycleListingId}`}>
        {record.motorcycleListingId}
      </a>
    ),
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
    render: (_, record) => (
      <Space size="middle">
        <Button type="link" href={`/inspection/${record.id}`}>
          View
        </Button>
        <Popconfirm
          title="Are you sure to delete this inspection?"
          onConfirm={async () => {
            try {
              await handleDeleteInspection(record.id);
              message.success("Inspection deleted successfully");
              await refetch();
            } catch (error) {
              message.error("Failed to delete inspection");
            }
          }}
          okText="Yes"
          cancelText="No"
        >
          <Button danger>Delete</Button>
        </Popconfirm>
      </Space>
    ),
  },
];
