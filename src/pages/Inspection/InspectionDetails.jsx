import { useEffect, useState } from "react";
import { Input, Button, Card, Select, message } from "antd";
import { useParams } from "react-router-dom";
import {
  fetchInspectionsById,
  updateInspectionReport,
  updateInspectionStatus,
} from "../../features/inspection/inspectionService";
import { PageHeader } from "../../component";

const { TextArea } = Input;
const { Option } = Select;

const categories = {
  identity: ["VIN Verification", "Registration", "Ownership"],
  electrical: ["Battery", "Lights", "Wiring", "Instruments"],
  mechanical: ["Brakes", "Suspension", "Transmission", "Chain/Belt Drive"],
  safety: ["Tires", "Horn", "Mirrors"],
  engine: ["Oil Level", "Coolant", "Belts", "Noise"],
  comfortControls: [
    "Seat",
    "Handlebar/Grips",
    "Foot Pegs",
    "Controls (Levers/Pedals)",
  ],
  bodyFrame: ["Body Panels", "Frame", "Paint"],
  appearance: ["Exterior", "Accessories"],
};

const InspectionDetails = () => {
  const { id } = useParams();
  const [inspection, setInspection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [componentScores, setComponentScores] = useState({});
  const [remark, setRemark] = useState("");
  const [edit, setEdit] = useState(false);

  // For status confirmation
  const [statusSelect, setStatusSelect] = useState("");
  const [remarkInput, setRemarkInput] = useState("");
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [retry, setRetry] = useState(false);

  useEffect(() => {
    setLoading(true);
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
        }
        setRemark(data.extInfo?.remark || "");
        setRemarkInput(data.extInfo?.remark || "");
        setLoading(false);
      })
      .catch((error) => {
        message.error(error.response?.data?.error || error.message);
        setLoading(false);
      });
  }, [id]);

  const handleScoreChange = (component, value) => {
    setComponentScores((prev) => ({ ...prev, [component]: value }));
  };

  const handleSubmit = () => {
    const payload = {
      status: "COMPLETED",
      remark,
      componentScores,
      edit,
    };

    if (retry) {
      payload.retry = true;
    }

    updateInspectionReport(id, payload)
      .then(() => {
        message.success("Inspection updated successfully");
        setEdit(false);
        setRetry(false);
      })
      .catch((error) => {
        message.error(error.response?.data?.error || error.message);
      });
  };

  const handleConfirmStatus = async () => {
    if (!statusSelect) {
      message.warning("Please select a status.");
      return;
    }
    if (remarkInput === "") {
      message.warning("Please write the remark.");
      return;
    }
    setConfirmLoading(true);
    try {
      await updateInspectionStatus(id, {
        status: statusSelect,
        remark: remarkInput,
      });
      message.success("Inspection status updated");
      // Refresh inspection details
      fetchInspectionsById(id).then((res) => {
        setInspection(res.data);
        setRemark(res.data.extInfo?.remark || "");
        setRemarkInput(res.data.extInfo?.remark || "");
        setRetry(false); // Reset retry checkbox
      });
    } catch (error) {
      message.error(error.response?.data?.error || error.message);
    } finally {
      setConfirmLoading(false);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-6 pt-[80px] sm:pt-[100px] rounded shadow">
      <PageHeader title="Inspection Details" id={id} />
      <Card
        title="General Info"
        extra={
          (inspection.status === "APPROVED" ||
            inspection.status === "COMPLETED") && (
            <div className="flex items-center">
              {edit && (
                <>
                  <label className="mr-2">Retry:</label>
                  <input
                    type="checkbox"
                    id="retry"
                    checked={retry}
                    onChange={(e) => setRetry(e.target.checked)}
                  />
                </>
              )}
              <label className="mx-2">Edit:</label>
              <input
                type="checkbox"
                checked={edit}
                onChange={(e) => setEdit(e.target.checked)}
              />
            </div>
          )
        }
        className="mb-4"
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
          <strong>Time:</strong> {inspection.time}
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
        {/* Show confirm UI if not COMPLETED */}
        {inspection.status !== "APPROVED" &&
          inspection.status !== "COMPLETED" && (
            <div className="mt-4 flex flex-col gap-2">
              <label>
                Status:{" "}
                <Select
                  value={statusSelect}
                  onChange={setStatusSelect}
                  style={{ width: 180 }}
                  placeholder="Select status"
                >
                  <Option value="APPROVED">APPROVED</Option>
                  <Option value="NOT APPROVED">NOT APPROVED</Option>
                </Select>
              </label>
              <label>
                Remark:{" "}
                <Input
                  value={remarkInput}
                  onChange={(e) => setRemarkInput(e.target.value)}
                  placeholder="Enter remark"
                />
              </label>
              <Button
                type="primary"
                onClick={handleConfirmStatus}
                loading={confirmLoading}
              >
                Confirm
              </Button>
            </div>
          )}
      </Card>
      {/* Only show edit and details if status is APPROVED OR COMPLETED*/}
      {(inspection.status === "COMPLETED" ||
        inspection.status === "APPROVED") && (
        <>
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
                    {!edit ? (
                      <span>{componentScores[component]}</span>
                    ) : (
                      <Select
                        value={componentScores[component] ?? 0}
                        onChange={(value) =>
                          handleScoreChange(component, value)
                        }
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

          <Card title="Additional Info" className="mt-4">
            <p>
              <strong>Updated By:</strong>{" "}
              {inspection.extInfo?.updatedBy || "-"}
            </p>
            <p>
              <strong>Updated At:</strong>{" "}
              {inspection.extInfo?.updatedAt || "-"}
            </p>
            <p>
              <strong>Remark: </strong>
              {inspection.status === "COMPLETED" && !edit ? (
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

          {edit && (
            <div className="mt-4 ml-2">
              <Button type="primary" onClick={handleSubmit}>
                Submit
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default InspectionDetails;
