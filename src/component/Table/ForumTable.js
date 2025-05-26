import { Space, Button, Popconfirm, message } from "antd";
import { handleDeleteReview } from "../../features/forum/forumService";

export const forumTable = (refetch) => [
    {
      title: "Id",
      dataIndex: "id",
      key: "id",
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
      title: "Date",
      dataIndex: "date",
      key: "date",
      sorter: (a, b) => new Date(a.date) - new Date(b.date), // Fixed date sorting
    },
    {
      title: "Review",
      dataIndex: "review",
      key: "review",
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
        <Button type="link" href={`/review/${record.id}`}>
          View
        </Button>
        <Popconfirm
          title="Are you sure to delete this listing?"
          onConfirm={async () => {
            try {
              await handleDeleteReview(record.id);
              message.success("review deleted successfully");
              await refetch();
            } catch (error) {
              message.error("Failed to delete review");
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