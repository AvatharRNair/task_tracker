import { Show } from "@refinedev/antd";
import { useShow } from "@refinedev/core";
import { Typography } from "antd";

const { Title, Paragraph } = Typography;

type Task = {
  id: string;
  title: string;
  description: string;
};

export const TaskShow = () => {
  const { queryResult } = useShow<Task>();
  const record = queryResult?.data?.data;

  return (
    <Show>
      <Title level={5}>Title</Title>
      <Paragraph>{record?.title}</Paragraph>

      <Title level={5}>Description</Title>
      <Paragraph>{record?.description}</Paragraph>
    </Show>
  );
};
