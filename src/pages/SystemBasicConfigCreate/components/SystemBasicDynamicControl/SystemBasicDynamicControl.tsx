import { Form, Input } from "antd";
import type { ReqCreateSystemConfig } from "~/apis/SystemBasicConfigApi/dto/req-create-system-config";
import TinyMCEWrapper from "~/components/TinyMCEWrapper/TinyMCEWrapper";
import UploadImage from "~/components/UploadImage/UploadImage";
import { ENV } from "~/constant/Env";

export interface SystemBasicDynamicControlProps {
  name: keyof ReqCreateSystemConfig;
  label: string;
  type: "text" | "image" | "boolean" | "list" | "number" | "json";
  placeholder?: string;
}

export default function SystemBasicDynamicControl({
  type,
  placeholder,
  label,
  name,
}: SystemBasicDynamicControlProps) {

  const renderControl = () => {
    switch (type) {
      case "json": {
        return <Input placeholder={placeholder} />;
      }
      case "image": {
        return <UploadImage />;
      }
      default: {
        return (
          <TinyMCEWrapper
            apiKey={ENV.API_KEY_TINY_MCE}
            init={{
              plugins:
                "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount",
              toolbar:
                "fontfamily fontsize | bold italic underline strikethrough",
              entity_encoding: "raw",
              entities: "160,nbsp,38,amp,60,lt,62,gt",
              convert_urls: false,
            }}
          />
        );
      }
    }
  };

  return (
    <Form.Item<ReqCreateSystemConfig> label={label} name={name}>
      {renderControl()}
    </Form.Item>
  );
}
