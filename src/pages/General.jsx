import { useState, useEffect } from "react";
import {
  Table,
  Button,
  Dropdown,
  Menu,
  Modal,
  Form,
  Input,
  Upload,
  message,
  Spin,
  Layout,
} from "antd";
import { PlusOutlined, UploadOutlined } from "@ant-design/icons";
import {
  fetchForumImageId,
  fetchForumList,
} from "../features/forum/forumService";
import {
  createShop,
  fetchAllShops,
  fetchShopImageId,
} from "../features/inspection/inspectionService";
import { modelColumns, shopColumns } from "../component/Table/GeneralTable";
import { createMotorcycleModel } from "../features/listing/listingService";

const { Footer } = Layout;

const General = () => {
  // Motorcycle Model State
  const [modelData, setModelData] = useState([]);
  const [modelLoading, setModelLoading] = useState(false);
  const [modelModalVisible, setModelModalVisible] = useState(false);
  const [modelPagination, setModelPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  // Shop State (keep as before)
  const [shopData, setShopData] = useState([]);
  const [shopLoading, setShopLoading] = useState(false);
  const [shopModalVisible, setShopModalVisible] = useState(false);

  // Form refs
  const [modelForm] = Form.useForm();
  const [shopForm] = Form.useForm();

  // Fetch motorcycle models and their images
  const loadMotorcycleModels = async (page = 1, size = 10) => {
    setModelLoading(true);
    try {
      const data = await fetchForumList(page - 1, size, {});
      // Fetch images for each model
      const modelsWithImages = await Promise.all(
        data.data.content.map(async (item) => {
          const imageUrl = await fetchForumImageId(item.imageId);
          return {
            key: item.id,
            id: item.id,
            image: imageUrl,
            brand: item.brand,
            model: item.model,
            reviewIdCount: item.reviewsCount,
          };
        })
      );
      setModelData(modelsWithImages);
      setModelPagination((prev) => ({
        ...prev,
        current: data.data.pageable.pageNumber + 1,
        pageSize: data.data.pageable.pageSize,
        total: data.data.totalElements,
      }));
    } catch (error) {
      message.error(error.response?.data?.error ||
              error.message);
    } finally {
      setModelLoading(false);
    }
  };
  // Fetch shop data and images
  const loadShops = async () => {
    setShopLoading(true);
    try {
      const shops = await fetchAllShops();
      const shopsWithImages = await Promise.all(
        shops.data.map(async (shop) => ({
          ...shop,
          key: shop.id,
          image: await fetchShopImageId(shop.imageId),
        }))
      );
      setShopData(shopsWithImages);
    } catch (error) {
      message.error(error.response?.data?.error ||
              error.message);
    } finally {
      setShopLoading(false);
    }
  };

  const handleShopSubmit = async (values) => {
    try {
      const { image, name, address, mapUrl } = values;
      const file = image && image.fileList && image.fileList[0]?.originFileObj;
      const metadata = { name, address, mapUrl };
      await createShop(metadata, file);
      message.success("Shop added");
      setShopModalVisible(false);
      shopForm.resetFields();
      loadShops();
    } catch (error) {
      message.error(error.response?.data?.error ||
              error.message);
    }
  };

  useEffect(() => {
    loadMotorcycleModels(modelPagination.current, modelPagination.pageSize);
    loadShops();
    // eslint-disable-next-line
  }, []);

  // Table pagination handler
  const handleModelTableChange = (pagination) => {
    setModelPagination(pagination);
    loadMotorcycleModels(pagination.current, pagination.pageSize);
  };

  // Dropdown menu for add actions
  const addMenu = (
    <Menu>
      <Menu.Item key="model" onClick={() => setModelModalVisible(true)}>
        Model
      </Menu.Item>
      <Menu.Item key="shop" onClick={() => setShopModalVisible(true)}>
        Shop
      </Menu.Item>
    </Menu>
  );

  const handleModelSubmit = async (values) => {
    try {
      const { image, brand, model } = values;
      const file = image && image.fileList && image.fileList[0]?.originFileObj;
      await createMotorcycleModel(brand, model, file);
      message.success("Model added");
      setModelModalVisible(false);
      modelForm.resetFields();
      // Optionally reload data
      loadMotorcycleModels(modelPagination.current, modelPagination.pageSize);
    } catch (error) {
      message.error(error.response?.data?.error ||
              error.message);
    }
  };

  return (
    <Layout className="min-h-screen bg-gray-50">
      <div className="column p-4 pt-[80px] flex-1">
        <div className="flex bg-white p-4 rounded-lg shadow mb-4 items-center justify-between">
          <span className="text-lg font-semibold">Dashboard Overview</span>
          <Dropdown overlay={addMenu}>
            <Button type="primary" icon={<PlusOutlined />}>
              Add
            </Button>
          </Dropdown>
        </div>
        <div className="flex gap-6">
          {/* Motorcycle Model Table */}
          <div className="flex-1 bg-white p-4 rounded-lg shadow">
            <div className="mb-2 font-semibold">Motorcycle Models</div>
            <Spin spinning={modelLoading}>
              <Table
                columns={modelColumns()}
                dataSource={modelData}
                rowKey="id"
                pagination={{
                  ...modelPagination,
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50"],
                }}
                onChange={handleModelTableChange}
                bordered
              />
            </Spin>
          </div>
          {/* Shop Table (keep as before) */}
          <div className="flex-1 bg-white p-4 rounded-lg shadow">
            <div className="mb-2 font-semibold">Shops</div>
            <Spin spinning={shopLoading}>
              <Table
                columns={shopColumns()}
                dataSource={shopData}
                rowKey="id"
                pagination={{ pageSize: 10 }}
                bordered
              />
            </Spin>
          </div>
        </div>
        {/* Add Motorcycle Model Modal */}
        <Modal
          title="Add Motorcycle Model"
          open={modelModalVisible}
          onCancel={() => setModelModalVisible(false)}
          onOk={() => modelForm.submit()}
          okText="Add"
        >
          <Form form={modelForm} layout="vertical" onFinish={handleModelSubmit}>
            <Form.Item name="image" label="Image"  rules={[{ required: true, message: "Please upload an image" }]}>
              <Upload
                accept=".jpg,.jpeg,.png"
                maxCount={1}
                beforeUpload={(file) => {
                  const isAllowed =
                    file.type === "image/jpeg" ||
                    file.type === "image/png" ||
                    file.type === "image/jpg";
                  if (!isAllowed) {
                    message.error("Only JPG, JPEG, and PNG files are allowed!");
                  }
                  return isAllowed ? false : Upload.LIST_IGNORE;
                }}
              >
                <Button icon={<UploadOutlined />}>Select Image</Button>
              </Upload>
            </Form.Item>
            <Form.Item name="brand" label="Brand" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item name="model" label="Model" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
          </Form>
        </Modal>
        {/* Add Shop Modal */}
        <Modal
          title="Add Shop"
          open={shopModalVisible}
          onCancel={() => setShopModalVisible(false)}
          onOk={() => shopForm.submit()}
          okText="Add"
        >
          <Form form={shopForm} layout="vertical" onFinish={handleShopSubmit}>
            <Form.Item name="image" label="Image" rules={[{ required: true, message: "Please upload an image" }]}>
              <Upload
                accept=".jpg,.jpeg,.png"
                maxCount={1}
                beforeUpload={(file) => {
                  const isAllowed =
                    file.type === "image/jpeg" ||
                    file.type === "image/png" ||
                    file.type === "image/jpg";
                  if (!isAllowed) {
                    message.error("Only JPG, JPEG, and PNG files are allowed!");
                  }
                  return isAllowed ? false : Upload.LIST_IGNORE;
                }}
              >
                <Button icon={<UploadOutlined />}>Select Image</Button>
              </Upload>
            </Form.Item>
            <Form.Item name="name" label="Name" rules={[{ required: true }]}>
              <Input />
            </Form.Item>
            <Form.Item
              name="address"
              label="Address"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              name="mapUrl"
              label="Map URL"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
          </Form>
        </Modal>
      </div>
      <Footer className="text-center text-gray-500 text-sm bg-transparent mt-8">
        &copy; {new Date().getFullYear()} ReMo Admin. All rights reserved.
      </Footer>
    </Layout>
  );
};

export default General;
