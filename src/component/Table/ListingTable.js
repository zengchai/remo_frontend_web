import { Space, Tag, Button, Popconfirm, message } from "antd";
import { handleDeleteListing } from "../../features/listing/listingService";
import { handleDeleteInspection } from "../../features/inspection/inspectionService";
import { listingFilters } from "../../data/listingData";

export const listingTable = (refetch) => [
  {
    title: "Id",
    dataIndex: "id",
    key: "id",
    sorter: (a, b) => a.id.length - b.id.length,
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
    title: "Inspection Id",
    dataIndex: "inspectionId",
    key: "inspectionId",
    render: (_, record) => (
      <a href={`/inspection/${record.inspectionId}`}>
        {record.inspectionId}
      </a>
    ),
  },
  {
    title: "Created At",
    dataIndex: "createdAt",
    key: "createdAt",
    sorter: (a, b) => a.createdAt.length - b.createdAt.length,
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
    render: (_, record) => (
      <Space size="middle">
        <Button type="link" href={`/listing/${record.id}`}>
          View
        </Button>
        <Popconfirm
          title="Are you sure to delete this listing?"
          onConfirm={async () => {
            try {
              if(record.inspectionId !== null)
              await handleDeleteInspection(record.inspectionId);
              await handleDeleteListing(record.id);
              message.success("Listing deleted successfully");
              await refetch();
            } catch (error) {
              message.error("Failed to delete listing");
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
