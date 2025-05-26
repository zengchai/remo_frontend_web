import { Button } from "antd";
import { LeftOutlined } from "@ant-design/icons";

const PageHeader = ({ title, id }) => {
  return (
    <div className="flex gap-4 items-center mb-4">
      <div className="flex items-center gap-2">
        <Button
          type="text"
          icon={<LeftOutlined />}
          onClick={() => window.history.back()}
        />
        <h2 className="text-xl font-bold m-0">{title}</h2>
      </div>
      {id && <span className="text-sm text-gray-500 pt-1">{id}</span>}
    </div>
  );
};

export default PageHeader;
