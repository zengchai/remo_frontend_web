import React, { useState, useEffect } from "react";
import ForumFilterBar from "../../component/filters/ForumFilterBar";
import { Table, Button, Space, Spin, message } from "antd";
import { forumTable } from "../../component/Table/ForumTable";
import { fetchReviews } from "../../features/forum/forumService";

const Forum = () => {
  const [filters, setFilters] = useState({
    brand: null,
    model: null,
  });
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  // Fetch data from API
  const fetchData = async (page = 1, size = 10) => {
    setLoading(true);
    try {
        const response = await fetchReviews(page - 1, size);
      
      if (response.success) {
        const formattedData = response.data.content.map(item => ({
          key: item.id,
          id: item.id,
          brand: item.brand,
          model: item.model,
          review: item.review,
          date: item.createdAt,
          author: item.userName || "Anonymous"
        }));
        setData(formattedData);
        setPagination({
          current: response.data.number + 1,
          pageSize: response.data.size,
          total: response.data.totalElements,
        });
      } else {
        message.error(response.data.error || "Failed to fetch reviews");
      }
    } catch (error) {
      message.error("Error fetching reviews: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(pagination.current, pagination.pageSize);
  }, []);

  const handleTableChange = (pagination) => {
    setPagination(pagination);
    fetchData(pagination.current, pagination.pageSize);
  };

  return (
    <div className="column p-4 pt-[80px] sm:pt-[100px]">
      <div className="flex-1 bg-white p-4 rounded-lg shadow">
      <span className="text-lg font-semibold">Forum</span>
        <Spin spinning={loading}>
          <Table
            className="mt-4"
            columns={forumTable(fetchData)}
            dataSource={data}
            rowKey="id"
            pagination={{
              ...pagination,
              showSizeChanger: true,
              pageSizeOptions: ["10", "20", "30", "50"],
            }}
            onChange={handleTableChange}
          />
        </Spin>
      </div>
    </div>
  );
};

export default Forum;