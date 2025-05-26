import React, { useState, useEffect } from "react";
import { ListingFilterBar } from "../../component";
import { listingTable } from "../../component/Table/ListingTable";
import { Table, Button, Space, Spin, message } from "antd";
import {
  fetchFilteredListings,
} from "../../features/listing/listingService";
const Products = () => {
  const [filters, setFilters] = useState({
    brand: undefined,
    model: undefined,
    minYear: undefined,
    maxYear: undefined,
    minPrice: undefined,
    maxPrice: undefined,
    status: undefined,
  });
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const applyFilters = async (page = pagination.current, size = pagination.pageSize) => {
    setLoading(true);
    try {
      const requestBody = {
        brand: filters.brand,
        model: filters.model,
        minYear: filters.minYear,
        maxYear: filters.maxYear,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        status: filters.status,
      };

      // Remove undefined keys
      Object.keys(requestBody).forEach(
        (key) => requestBody[key] === undefined && delete requestBody[key]
      );

      const response = await fetchFilteredListings(page - 1, size, requestBody);

      if (response.success) {
        const formattedData = response.data.content.map((item) => ({
          key: item.id,
          id: item.id,
          brand: item.brand,
          model: item.model,
          manufacturedyear: item.manufacturedYear,
          state: item.state,
          area: item.area,
          price: parseFloat(item.price),
          status: item.status,
          mileage: item.mileage,
          inspectionId: item.inspectionId,
          phoneNumber: item.phoneNumber,
          createdAt: item.createdAt
        }));

        setData(formattedData);
        setPagination({
          current: response.data.number + 1,
          pageSize: response.data.size,
          total: response.data.totalElements,
        });
      } else {
        message.error(response.error || "Failed to fetch listings");
      }
    } catch (error) {
      message.error("Error fetching data: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    applyFilters(); // Initial fetch with no filters
  }, []);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleApplyFilters = () => {
    setPagination({ ...pagination, current: 1 }); // Reset to page 1
    applyFilters(1, pagination.pageSize);
  };

  const resetFilters = () => {
    const reset = {
      brand: undefined,
      model: undefined,
      minYear: undefined,
      maxYear: undefined,
      minPrice: undefined,
      maxPrice: undefined,
      status: undefined,
    };
    setFilters(reset);
    setPagination({ ...pagination, current: 1 });
    applyFilters(1, pagination.pageSize);
  };

  const handleTableChange = (newPagination) => {
    setPagination(newPagination);
    applyFilters(newPagination.current, newPagination.pageSize);
  };

  return (
    <div className="column p-4 pt-[80px]">
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <ListingFilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
        />
        <Space className="mt-4">
          <Button type="primary" onClick={handleApplyFilters} loading={loading}>
            Apply Filters
          </Button>
          <Button onClick={resetFilters}>Reset</Button>
        </Space>
      </div>

      <div className="flex-1 bg-white p-4 rounded-lg shadow">
        <span className="text-lg font-semibold">Products Listing</span>
        <Spin spinning={loading}>
          <Table
            className="mt-4"
            columns={listingTable(applyFilters)}
            dataSource={data}
            rowKey="id"
            pagination={{
              ...pagination,
              showSizeChanger: true,
              pageSizeOptions: ["10", "20", "50", "100"],
            }}
            onChange={handleTableChange}
            loading={loading}
          />
        </Spin>
      </div>
    </div>
  );
};


export default Products;
