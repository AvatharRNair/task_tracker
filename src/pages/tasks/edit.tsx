// src/pages/tasks/edit.tsx

import { Edit, useForm } from "@refinedev/antd";
import { Form, Input } from "antd";

export const TaskEdit = () => {
  const { formProps, saveButtonProps } = useForm();

  return (
    <Edit saveButtonProps={saveButtonProps}>
      <Form {...formProps} layout="vertical">
        <Form.Item label="Title" name="title">
          <Input />
        </Form.Item>
        <Form.Item label="Description" name="description">
          <Input.TextArea />
        </Form.Item>
      </Form>
    </Edit>
  );
};
