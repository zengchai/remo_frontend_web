import { useEffect, useState } from "react";
import { Card, Row, Col, Statistic, Spin, Select, Layout } from "antd";
import { Pie, Line, Bar } from "@ant-design/charts";
import {
  fetchListingStatusCount,
  fetchModelCountAndAvgPrice,
} from "../features/listing/listingService";
import {
  fetchActiveUsersCount,
  fetchNewUsersCountPerMonth,
} from "../features/user/userService";

const { Option } = Select;
const PlotMaps = {};
const { Footer } = Layout;

const Dashboard = () => {
  const [modelStats, setModelStats] = useState([]);
  const [statusStats, setStatusStats] = useState([]);
  const [userMonthStats, setUserMonthStats] = useState([]);
  const [activeUserCount, setActiveUserCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [pieChartData, setPieChartData] = useState([]);
  const [activeUserDays, setActiveUserDays] = useState(10);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [res1, res2, res3, res4] = await Promise.all([
          fetchModelCountAndAvgPrice(),
          fetchListingStatusCount(),
          fetchNewUsersCountPerMonth(),
          fetchActiveUsersCount(activeUserDays),
        ]);

        setModelStats(res1.data || []);
        setStatusStats(res2.data || []);
        setUserMonthStats(res3.data || []);
        setActiveUserCount(res4.data || 0);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [activeUserDays]);

  useEffect(() => {
    const processPieChartData = () => {
      if (selectedBrand === "All") {
        // Aggregate by brand for "All" option
        const brandAggregation = modelStats.reduce((acc, item) => {
          const existingBrand = acc.find((d) => d.brand === item.brand);
          if (existingBrand) {
            existingBrand.count += item.count;
            existingBrand.totalAvgPrice += item.avgPrice;
            existingBrand.modelCount += 1;
          } else {
            acc.push({
              brand: item.brand,
              count: item.count,
              totalAvgPrice: item.avgPrice,
              modelCount: 1,
            });
          }
          return acc;
        }, []);

        return brandAggregation.map((item) => ({
          type: item.brand,
          count: item.count,
          brand: item.brand,
          avgPrice: item.totalAvgPrice / item.modelCount,
          modelCount: item.modelCount,
        }));
      } else {
        // Filter by selected brand
        return modelStats
          .filter((item) => item.brand === selectedBrand)
          .map((item) => ({
            type: item.model,
            count: item.count,
            brand: item.brand,
            avgPrice: item.avgPrice,
          }));
      }
    };
    setPieChartData(processPieChartData());
  }, [modelStats, selectedBrand]);

  const statusBarConfig = {
    data: statusStats,
    xField: "status",
    yField: "count",
    colorField: "status",
    legend: false,
    height: 300,
    tooltip: {
      title: "Listing Status",
    },
    label: false,
  };
  const userLineConfig = {
    data: userMonthStats,
    xField: "month",
    yField: "count",
    smooth: true,
    point: { size: 5, shape: "diamond" },
    interactions: [{ type: "active-region" }],
  };

  const handleActiveUserDaysChange = (value) => {
    setActiveUserDays(value);
  };

  const showTooltip = (evt, pie) => {
    Object.keys(PlotMaps).forEach((plot) => {
      if (plot !== pie) {
        PlotMaps[plot].chart.emit("tooltip:show", {
          data: { data: { type: evt.data.data.type } },
        });
        PlotMaps[plot].chart.emit("element:highlight", {
          data: { data: { type: evt.data.data.type } },
        });
      }
    });
  };

  const hideTooltip = (evt, pie) => {
    Object.keys(PlotMaps).forEach((plot) => {
      if (plot !== pie) {
        PlotMaps[plot].chart.emit("tooltip:hide", {
          data: { data: { type: evt.data.data.type } },
        });
        PlotMaps[plot].chart.emit("element:unhighlight", {
          data: { data: { type: evt.data.data.type } },
        });
      }
    });
  };

  const LeftConfig = {
    data: pieChartData,
    angleField: "count",
    colorField: "type",
    radius: 0.8,
    label: false,
    tooltip: {
      title: "type",
    },
    interaction: {
      elementHighlight: true,
    },
    state: {
      inactive: { opacity: 0.5 },
    },
  };
  const RightConfig = {
    data: pieChartData,
    angleField: "avgPrice",
    colorField: "type",
    radius: 0.8,
    label: false,
    tooltip: {
      title: "type",
    },
    interaction: {
      elementHighlight: true,
    },
    state: {
      inactive: { opacity: 0.5 },
    },
  };
  return (
    <Layout className="min-h-screen bg-gray-50">
      <div className="column p-4 pt-[80px] flex-1">
        <div className="flex-1 bg-white p-4 rounded-lg shadow">
          <span className="text-lg font-semibold">Dashboard Overview</span>
          <Spin spinning={loading}>
            <Row gutter={[24, 24]} className="mt-4">
              <Col xs={24} sm={12} md={6}>
                <Card
                  title="Active Users"
                  extra={
                    <Select
                      value={activeUserDays}
                      onChange={handleActiveUserDaysChange}
                      style={{ width: 120 }}
                    >
                      <Option value={10}>Last 10 days</Option>
                      <Option value={30}>Last 30 days</Option>
                      <Option value={60}>Last 60 days</Option>
                      <Option value={90}>Last 90 days</Option>
                    </Select>
                  }
                >
                  <Statistic
                    value={activeUserCount}
                    valueStyle={{ color: "#3f8600", fontSize: 24 }}
                  />
                </Card>
              </Col>
              <Col xs={24} sm={24} md={18}>
                <Card title="Listing Status Distribution">
                  <Bar {...statusBarConfig} />
                </Card>
              </Col>
            </Row>

            <Row gutter={[24, 24]} className="mt-6">
              <Col span={24}>
                <Card
                  title="Vehicle Listings by Brand/Model"
                  extra={
                    <Select
                      value={selectedBrand}
                      onChange={setSelectedBrand}
                      style={{ width: 200 }}
                    >
                      <Option value="All">All Brands</Option>
                      {Array.from(new Set(modelStats.map((item) => item.brand)))
                        .sort()
                        .map((brand) => (
                          <Option key={brand} value={brand}>
                            {brand}
                          </Option>
                        ))}
                    </Select>
                  }
                >
                  <div
                    style={{ display: "flex", justifyContent: "space-around" }}
                  >
                    <Pie
                      style={{ width: "50%" }}
                      {...LeftConfig}
                      onReady={(plot) => {
                        PlotMaps.leftPie = plot;
                        plot.chart.on("interval:pointerover", (evt) => {
                          showTooltip(evt, "leftPie");
                        });
                        plot.chart.on("interval:pointerout", (evt) => {
                          hideTooltip(evt, "leftPie");
                        });
                      }}
                    />
                    <Pie
                      style={{ width: "50%" }}
                      {...RightConfig}
                      onReady={(plot) => {
                        PlotMaps.rightPie = plot;
                        plot.chart.on("interval:pointerover", (evt) => {
                          showTooltip(evt, "rightPie");
                        });
                        plot.chart.on("interval:pointerout", (evt) => {
                          hideTooltip(evt, "rightPie");
                        });
                      }}
                    />
                  </div>
                </Card>
              </Col>
            </Row>

            <Row gutter={[24, 24]} className="mt-6">
              <Col span={24}>
                <Card title="New Users Per Month">
                  <Line {...userLineConfig} height={300} />
                </Card>
              </Col>
            </Row>
          </Spin>
        </div>
      </div>
      <Footer className="text-center text-gray-500 text-sm bg-transparent mt-8">
        &copy; {new Date().getFullYear()} ReMo Admin. All rights reserved.
      </Footer>
    </Layout>
  );
};

export default Dashboard;
