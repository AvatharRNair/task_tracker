// src/pages/tasks/list.tsx

import { List, useTable } from "@refinedev/antd";
import { Table } from "antd";

export const TaskList = () => {
  const { tableProps } = useTable();

  return (
    <List>
      <Table {...tableProps} rowKey="id" />
    </List>
  );
};
