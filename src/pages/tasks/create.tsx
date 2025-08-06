// src/pages/tasks/create.tsx

import { Create, useForm } from "@refinedev/antd";
import { Form, Input } from "antd";

export const TaskCreate = () => {
  const { formProps, saveButtonProps } = useForm();

  return (
    <Create saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label="Title" name="title">
          <Input />
        </Form.Item>
        <Form.Item label="Description" name="description">
          <Input.TextArea />
        </Form.Item>
      </Form>
    </Create>
  );
};
