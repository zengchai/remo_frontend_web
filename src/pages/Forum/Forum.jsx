import React, { useState, useEffect } from "react";
import ForumFilterBar from "../../component/filters/ForumFilterBar";
import { Table, Button, Space, Spin, message } from "antd";
import { forumTable } from "../../data/forumData";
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

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const applyFilters = async () => {
    setLoading(true);
    try {
      // Client-side filtering
      const filtered = data.filter((item) => {
        return (
          (!filters.brand || item.brand === filters.brand) &&
          (!filters.model || item.model === filters.model) &&
          (!filters.status || item.status === filters.status)
        );
      });
      setData(filtered);
    } catch (error) {
      message.error("Filter error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const resetFilters = () => {
    setFilters({
      brand: null,
      model: null,
      status: null,
    });
    fetchData(pagination.current, pagination.pageSize);
  };

  const handleTableChange = (pagination) => {
    setPagination(pagination);
    fetchData(pagination.current, pagination.pageSize);
  };

  return (
    <div className="column p-4 pt-[80px] sm:pt-[100px]">
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <ForumFilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
        />
        <Space className="mt-4">
          <Button type="primary" onClick={applyFilters} loading={loading}>
            Apply Filters
          </Button>
          <Button onClick={resetFilters}>Reset</Button>
        </Space>
      </div>

      <div className="flex-1 bg-white p-4 rounded-lg shadow">
        <Spin spinning={loading}>
          <Table
            columns={forumTable}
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