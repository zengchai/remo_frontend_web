import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  Card,
  Spin,
  Descriptions,
  Image,
  message,
  Carousel,
  Button,
  Form,
  Select,
  Input,
} from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import {
  fetchListingDetail,
  fetchImageId,
  updateListingStatus,
} from "../../features/listing/listingService";
import { fetchInspectionStatusByIds } from "../../features/inspection/inspectionService";
import { PageHeader } from "../../component";

const ListingDetails = () => {
  const { id } = useParams();
  const [listing, setListing] = useState(null);
  const [images, setImages] = useState([]);
  const [inspectionStatus, setInspectionStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const carouselRef = useRef();
  const [newStatus, setNewStatus] = useState("");
  const [remark, setRemark] = useState("");
  const [updating, setUpdating] = useState(false);
  const { Option } = Select;
  const [imagesLoading, setImagesLoading] = useState(true); // Add this

  const handleStatusUpdate = async () => {
    if (!newStatus) return message.warning("Please select a status.");
    setUpdating(true);
    try {
      const response = await updateListingStatus(id, newStatus, remark);
      message.success(response.data.message || "Status updated successfully");
      setListing((prev) => ({ ...prev, status: newStatus }));
      setNewStatus("");
      setRemark("");
    } catch (err) {
      message.error(err.response?.data?.error || err.message);
    } finally {
      setUpdating(false);
    }
  };

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        setImagesLoading(true);
        const response = await fetchListingDetail(id);
        const listingData = response.data;
        setLoading(false);
        setListing(listingData);

        if (listingData.imagesIds?.length > 0) {
          const imageResponses = await Promise.all(
            listingData.imagesIds.map((imgId) => fetchImageId(imgId))
          );
          setImages(imageResponses.filter(Boolean)); // Fix here
        }
        setImagesLoading(false);

        if (listingData.inspectionId) {
          const inspectResponse = await fetchInspectionStatusByIds([
            listingData.inspectionId,
          ]);
          console.log("Inspection API:", inspectResponse.data); // Debug this
          const statusMap = inspectResponse.data;
          setInspectionStatus(statusMap[listingData.inspectionId] || "Unknown");
        }
      } catch (error) {
        console.error(error);
        message.error(
          error?.response?.data?.message || "Failed to fetch listing."
        );
        setImagesLoading(false);
      } finally {
        setLoading(false);
      }
    };

    fetchListing();
  }, [id]);

  if (loading) return <Spin className="mt-10" size="large" />;
  if (!listing) return <p>Listing not found.</p>;

  return (
    <div className="p-6 pt-[80px] sm:pt-[100px] rounded shadow">
      <PageHeader title="Motorcycle Listing Details" id={listing.id} />

      <div className="flex flex-col lg:flex-row gap-8 ">
                {/* Left: Carousel */}
        <div className="lg:w-1/2 w-full relative">
          {imagesLoading ? (
            <div className="flex justify-center items-center h-[300px]">
              <Spin size="large" />
            </div>
          ) : images.length > 0 ? (
            <div className="relative w-full max-h-[400px] rounded overflow-hidden">
              <Carousel
                ref={carouselRef}
                dots
                className="w-full max-w-full custom-carousel"
              >
                {images.map((src, index) => (
                  <div
                    key={index}
                    className="h-[300px] bg-gray-100 flex justify-center items-center w-full"
                  >
                    <div className="flex justify-center items-center w-full h-full">
                      <Image
                        src={src}
                        alt={`Motorcycle Image ${index + 1}`}
                        className="object-contain max-h-[300px] max-w-full rounded"
                      />
                    </div>
                  </div>
                ))}
              </Carousel>

              {/* Arrows */}
              <Button
                shape="circle"
                icon={<LeftOutlined />}
                onClick={() => carouselRef.current.prev()}
                className="absolute top-1/2 -translate-y-1/2 left-2 z-10 bg-white shadow"
              />
              <Button
                shape="circle"
                icon={<RightOutlined />}
                onClick={() => carouselRef.current.next()}
                className="absolute top-1/2 -translate-y-1/2 right-2 z-10 bg-white shadow"
              />
            </div>
          ) : (
            <p className="text-gray-500">No images available.</p>
          )}
          <Card title="Admin Actions" className="mt-6">
            <Form layout="vertical">
              <Form.Item label="Update Status">
                <Select
                  value={newStatus}
                  onChange={setNewStatus}
                  placeholder="Select status"
                  allowClear
                >
                  <Option value="Active">Active</Option>
                  <Option value="Pending">Rejected</Option>
                  <Option value="NOT ACTIVE">Not Active</Option>
                </Select>
              </Form.Item>

              <Form.Item label="Remark">
                <Input.TextArea
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  rows={3}
                  placeholder="Enter remark (optional)"
                />
              </Form.Item>

              <Button
                type="primary"
                loading={updating}
                onClick={handleStatusUpdate}
                disabled={!newStatus}
              >
                Update Status
              </Button>
            </Form>
          </Card>
        </div>

        {/* Right: Details */}
        <div className="lg:w-1/2 w-full">
          <Descriptions bordered column={1}>
            <Descriptions.Item label="Id">{listing.id}</Descriptions.Item>
            <Descriptions.Item label="Brand">{listing.brand}</Descriptions.Item>
            <Descriptions.Item label="Model">{listing.model}</Descriptions.Item>
            <Descriptions.Item label="User Id">
              {listing.userId}
            </Descriptions.Item>
            <Descriptions.Item label="Listing Status">
              {listing.status}
            </Descriptions.Item>
            <Descriptions.Item label="Cubic Capacity">
              {listing.cubicCapacity}
            </Descriptions.Item>
            <Descriptions.Item label="Transmission">
              {listing.transmission}
            </Descriptions.Item>
            <Descriptions.Item label="Manufactured Year">
              {listing.manufacturedYear}
            </Descriptions.Item>
            <Descriptions.Item label="State">{listing.state}</Descriptions.Item>
            <Descriptions.Item label="Area">{listing.area}</Descriptions.Item>
            <Descriptions.Item label="Mileage">
              {listing.mileage} km
            </Descriptions.Item>
            <Descriptions.Item label="Price">
              RM {listing.price}
            </Descriptions.Item>
            <Descriptions.Item label="Inspection Id">
              {listing.inspectionId == null ? (
                "-"
              ) : (
                <a href={`/inspection/${listing.inspectionId}`}>
                  {listing.inspectionId}
                </a>
              )}
            </Descriptions.Item>
            <Descriptions.Item label="Inspection Status">
              {listing.inspectionStatus || inspectionStatus || "Unknown"}
            </Descriptions.Item>
            <Descriptions.Item label="Plate Number">
              {listing.plateNumber}
            </Descriptions.Item>
            <Descriptions.Item label="Phone Number">
              {listing.phoneNumber}
            </Descriptions.Item>
          </Descriptions>
        </div>
      </div>
    </div>
  );
};

export default ListingDetails;
