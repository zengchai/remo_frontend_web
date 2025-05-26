import React, { useState, useEffect } from "react";
import { Table, Button, Space, Spin, message } from "antd";
import InspectionFilterBar from "../../component/filters/InspectionFilterBar";
import { inspectionColumns } from "../../component/Table/InspectionTable";
import { fetchFilteredListings } from "../../features/inspection/inspectionService";
const Inspection = () => {
  const [filters, setFilters] = useState({
    status: null,
    shopId: null,
    minDate: null,
    maxDate: null,
    minTime: null,
    maxTime: null,
  });
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });
  const [shops, setShops] = useState([]);

  const fetchData = async (page = 1, size = 10, activeFilters = filters) => {
    setLoading(true);
    try {
      const response = await fetchFilteredListings(page - 1, size, activeFilters);

      if (response.success) {
        const formatted = response.data.content.map(item => ({
          key: item.id,
          id: item.id,
          status: item.status,
          date: item.date,
          time: item.time,
          shop: item.shopName,
          motorcycleListingId: item.motorcycleLisitngId,
        }));
        console.log("Formatted data:", formatted);
        setData(formatted);
        setPagination({
          current: response.data.number + 1,
          pageSize: response.data.size,
          total: response.data.totalElements,
        });

        const uniqueShops = [
          ...new Set(response.data.content.map(item => item.shopName)),
        ].map(shop => ({ label: shop, value: shop }));

        setShops(uniqueShops);
      } else {
        message.error(response.error || "Failed to fetch inspections.");
      }
    } catch (error) {
      message.error("Fetch error: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const applyFilters = () => {
    fetchData(1, pagination.pageSize, filters);
  };

  const resetFilters = () => {
    const reset = {
      status: null,
      shopId: null,
      minDate: null,
      maxDate: null,
      minTime: null,
      maxTime: null,
    };
    setFilters(reset);
    fetchData(1, pagination.pageSize, reset);
  };

  const handleTableChange = (pagination) => {
    setPagination(pagination);
    fetchData(pagination.current, pagination.pageSize, filters);
  };

  return (
    <div className="column p-4 pt-[80px]">
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <InspectionFilterBar
          locations={shops}
          onFilterChange={handleFilterChange}
        />
        <Space className="mt-4">
          <Button type="primary" onClick={applyFilters} loading={loading}>Apply Filters</Button>
          <Button onClick={resetFilters} disabled={loading}>Reset</Button>
        </Space>
      </div>

      <div className="flex-1 bg-white p-4 rounded-lg shadow">
      <span className="text-lg font-semibold">Inspection</span>
        <Spin spinning={loading}>
          <Table
            className="mt-4"
            columns={inspectionColumns(applyFilters)}
            dataSource={data}
            rowKey="id"
            pagination={{
              ...pagination,
              showSizeChanger: true,
              pageSizeOptions: ["10", "20", "50"],
            }}
            onChange={handleTableChange}
            bordered
          />
        </Spin>
      </div>
    </div>
  );
};


export default Inspection;