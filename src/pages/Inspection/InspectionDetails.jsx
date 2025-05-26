import React, { useEffect, useState } from "react";
import { Input, Button, Card, Select, message } from "antd";
import { useParams } from "react-router-dom";
import {
  fetchInspectionsById,
  updateInspection,
} from "../../features/inspection/inspectionService";
import { PageHeader } from "../../component";

const { TextArea } = Input;
const { Option } = Select;

const categories = {
  identity: ["VIN Verification", "Registration", "Ownership"],
  electrical: ["Battery", "Lights", "Wiring", "Instruments"],
  mechanical: ["Brakes", "Suspension", "Transmission"],
  safety: ["Seat Belts", "Airbags", "Tires"],
  engine: ["Oil Level", "Coolant", "Belts", "Noise"],
  comfort: ["AC/Heating", "Seats", "Windows"],
  accidentHistory: ["Body Panels", "Frame", "Paint"],
  appearance: ["Exterior", "Interior", "Upholstery"],
};

const InspectionDetails = () => {
  const { id } = useParams();
  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [componentScores, setComponentScores] = useState({});
  const [remark, setRemark] = useState("");
  const [retry, setRetry] = useState(false);

  useEffect(() => {
    console.log("Fetching inspection data...", id);
    fetchInspectionsById(id)
      .then((res) => {
        const data = res.data;
        setInspection(data);
        if (data.vehicleComponentMap) {
          const flatScores = {};
          Object.entries(data.vehicleComponentMap).forEach(([_, comps]) => {
            Object.entries(comps).forEach(([key, value]) => {
              flatScores[key] = value;
            });
          });
          setComponentScores(flatScores);
          if (data.extInfo?.remark) setRemark(data.extInfo.remark);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        message.error("Failed to fetch inspection data");
        setLoading(false);
      });
  }, [id]);

  const handleScoreChange = (component, value) => {
    setComponentScores((prev) => ({ ...prev, [component]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      status: "completed",
      remark,
      componentScores,
      retry,
    };
    updateInspection(id, payload)
      .then(() => {
        message.success("Inspection updated successfully");
        setRetry(false);
      })
      .catch((err) => {
        console.error(err);
        message.error("Failed to update inspection");
      });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6 pt-[80px] sm:pt-[100px] rounded shadow">
      <PageHeader title="Inspection Details" id={id} />
      <Card
        title="General Info"
        extra={
          <div className="flex items-center">
            <label className="mr-2">Retry:</label>
            <input
              type="checkbox"
              checked={retry}
              onChange={(e) => setRetry(e.target.checked)}
            />
          </div>
        }
      >
        <p>
          <strong>Motorcycle Listing Id:</strong>{" "}
          <a href={`/listing/${inspection.motorcycleListingId}`}>
            {inspection.motorcycleListingId}
          </a>{" "}
        </p>
        <p>
          <strong>Date:</strong> {inspection.date}
        </p>
        <p>
          <strong>Shop:</strong> {inspection.shopName}
        </p>
        <p>
          <strong>Status:</strong> {inspection.status}
        </p>
        <p>
          <strong>Map:</strong>{" "}
          <a href={inspection.mapUrl} target="_blank" rel="noopener noreferrer">
            View on Google Maps
          </a>
        </p>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {Object.entries(categories).map(([category, components]) => (
          <Card
            key={category}
            title={category.charAt(0).toUpperCase() + category.slice(1)}
          >
            {components.map((component) => (
              <div
                key={component}
                className="flex items-center justify-between py-2"
              >
                <label>{component}</label>
                {inspection.status === "COMPLETED" && !retry ? (
                  <span>{componentScores[component]}</span>
                ) : (
                  <Select
                    value={componentScores[component] ?? 0}
                    onChange={(value) => handleScoreChange(component, value)}
                    style={{ width: 120 }}
                  >
                    {[0, 1, 2, 3, 4, 5].map((score) => (
                      <Option key={score} value={score}>
                        {score}
                      </Option>
                    ))}
                  </Select>
                )}
              </div>
            ))}
          </Card>
        ))}
      </div>

      <Card title="Additional Info">
        <p>
          <strong>Updated By:</strong> {inspection.extInfo?.updatedBy || "-"}
        </p>
        <p>
          <strong>Updated At:</strong> {inspection.extInfo?.updatedAt || "-"}
        </p>
        <p>
          <strong>Remark: </strong>
          {inspection.status === "COMPLETED" && !retry ? (
            <>{remark}</>
          ) : (
            <TextArea
              rows={3}
              value={remark}
              onChange={(e) => setRemark(e.target.value)}
            />
          )}
        </p>
      </Card>

      {inspection.status !== "COMPLETED" ||
        (retry && (
          <Button type="primary" onClick={handleSubmit}>
            Submit Inspection
          </Button>
        ))}
    </div>
  );
};

export default InspectionDetails;
